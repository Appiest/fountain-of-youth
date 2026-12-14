/*
 * Relay between the deck's Feedback card and Claude Code. The routine's fire endpoint does not accept browser calls
 * and its token must stay secret, so the card posts here and this Worker starts the routine with the note as text.
 */
const FIRE_URL = (id) => `https://api.anthropic.com/v1/claude_code/routines/${id}/fire`;
const TEXT_MAX = 2000;
const FIELD_MAX = 600;

function corsHeaders(env) {
  return {
    "access-control-allow-origin": env.ALLOWED_ORIGIN,
    "access-control-allow-methods": "POST, OPTIONS",
    "access-control-allow-headers": "content-type",
    "access-control-max-age": "86400",
    vary: "origin",
  };
}

function reply(env, body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...corsHeaders(env) } });
}

function sameKey(given, expected) {
  const encoder = new TextEncoder();
  const a = encoder.encode(String(given ?? ""));
  const b = encoder.encode(String(expected ?? ""));
  if (b.length < 16 || a.length !== b.length) return false;
  return crypto.subtle.timingSafeEqual(a, b);
}

function short(value) {
  return String(value ?? "").slice(0, FIELD_MAX);
}

/** The note as the routine reads it, or an error message when a field is missing. */
function noteFrom(body) {
  const text = String(body.text ?? "").trim();
  if (!text) return { error: "Write a few words first." };
  if (text.length > TEXT_MAX) return { error: `Keep it under ${TEXT_MAX} characters.` };
  const slide = Number(body.slide);
  const beat = Number(body.beat);
  if (!Number.isInteger(slide) || !Number.isInteger(beat) || slide < 1 || beat < 1) return { error: "That isn't a slide in the deck." };
  return {
    message: [
      "Deck feedback from the Feedback card (no GitHub issue).",
      `Slide: ${slide}, ${short(body.slideTitle)} (beat ${beat} of ${Number(body.beats) || beat})`,
      `Script on this beat: ${short(body.script)}`,
      "",
      "Request:",
      text,
    ].join("\n"),
  };
}

async function fireRoutine(env, text) {
  const response = await fetch(FIRE_URL(env.ROUTINE_ID), {
    method: "POST",
    headers: {
      authorization: `Bearer ${env.ROUTINE_TOKEN}`,
      "anthropic-version": "2023-06-01",
      "anthropic-beta": "experimental-cc-routine-2026-04-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({ text }),
  });
  if (response.status === 429) return { status: 429, error: "Claude Code is busy with a lot of feedback. Try again in a while." };
  if (!response.ok) {
    console.log("routine fire refused", response.status, (await response.text()).slice(0, 300));
    return { status: 502, error: `Claude Code didn't accept the note (${response.status}). Try again.` };
  }
  return { status: 200 };
}

async function handleFeedback(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return reply(env, { error: "Send JSON." }, 400);
  }
  if (!sameKey(body.key, env.REVIEW_KEY)) return reply(env, { error: "This review link isn't valid. Ask Brendan for a new one." }, 401);
  const note = noteFrom(body);
  if (note.error) return reply(env, { error: note.error }, 400);
  const fired = await fireRoutine(env, note.message);
  return fired.error ? reply(env, { error: fired.error }, fired.status) : reply(env, { ok: true });
}

const relay = {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(env) });
    if (request.method === "POST" && pathname === "/feedback") return handleFeedback(request, env);
    return reply(env, { error: "Not found." }, 404);
  },
};

export default relay;
