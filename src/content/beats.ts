import type { Asset, Legend, MapPin, Scene, Section, TeamMember, VideoAsset } from "./types";

/** The speaker says the tagline in two beats, so it is kept as its two halves. */
const taglineHalves = ["Youth: poured by", "the ones who love you."] as const;

export const talk = {
  title: "Fountain of Youth",
  taglineHalves,
  tagline: taglineHalves.join(" "),
  launchLine: "Launching spring 2027",
  seconds: 60,
  url: "appiest.github.io/fountain-of-youth",
};

export const team: TeamMember[] = ["Alene", "Christine", "Sara", "Sam", "Brendan"];

/**
 * Every image and video of the deck is listed here.
 * When a file arrives, put it in public/media and set `src` to its path, for example "/media/hebe.png".
 * Remove `standIn` when the file at `src` is the final one.
 */
function awaited(needs: string, from: TeamMember, alt: string): Asset {
  return { src: null, needs, from, alt };
}

function standIn(src: string, needs: string, from: TeamMember, alt: string): Asset {
  return { src, needs, from, alt, standIn: true };
}

const media = {
  hebeArt: standIn("/media/label-greek-oval.webp", "Greek label art at full size, no text", "Sara", "Hebe pours water from a jug for an old man, in the style of a Greek vase painting"),
  ponceArt: standIn("/media/label-spanish-oval.webp", "Spanish label art at full size, no text", "Sara", "A figure in a red boat fills a bowl at a fountain in a hollow tree, in the style of Remedios Varo"),
  yoroArt: standIn("/media/label-japanese-oval.webp", "Japanese label art at full size, no text", "Sara", "A son pours water for his father below Yoro Falls, in the style of a Hokusai woodblock print"),
  laPhoto: {
    src: "/media/la-hollywood-hills.jpg",
    needs: "Photo of Los Angeles",
    from: "Brendan",
    alt: "Houses on the Hollywood Hills under a clear blue sky, with the Hollywood Sign",
    credit: "Photo: Mundanemetal, CC BY-SA 4.0",
  } satisfies Asset,
  titleTreatment: awaited("Title treatment", "Christine", "The Fountain of Youth title treatment"),
  socialAd: {
    src: "/media/social-ad-blockout-v12.mp4",
    needs: "Final 15 s social ad",
    from: "Brendan",
    alt: "The 15 second social ad: four LA families share one clay vessel",
    standIn: true,
    seconds: 15,
    hasSound: false,
  } satisfies VideoAsset,
  vesselPlain: standIn("/media/vessel-plain.webp", "Final bottle render, no label", "Sam", "The clay vessel with no label"),
  vesselGreek: standIn("/media/vessel-greek-front.webp", "Final bottle render, Greek label", "Sam", "The clay vessel with the Greek label"),
  vesselGreekTurned: standIn("/media/vessel-greek-turned.webp", "Final bottle render, turned", "Sam", "The clay vessel, turned a little to the left"),
  vesselGreekSide: standIn("/media/vessel-greek-side.webp", "Final bottle render, side", "Sam", "The clay vessel from the side"),
  vesselSpanish: standIn("/media/vessel-spanish-front.webp", "Final bottle render, Spanish label", "Sam", "The clay vessel with the Spanish label"),
  vesselJapanese: standIn("/media/vessel-japanese-front.webp", "Final bottle render, Japanese label", "Sam", "The clay vessel with the Japanese label"),
  jordanPhoto: awaited("Photo of Jordan", "Alene", "Jordan, 26, from Silver Lake"),
  magazineSpread: awaited("Print ad as an LA Magazine spread", "Sara", "The print ad across two pages of LA Magazine"),
  mariaPhoto: awaited("Photo of Maria", "Alene", "Maria, 45, from Boyle Heights"),
  busShelter: awaited("Spanish print ad on a Metro bus shelter, 3000 px wide", "Sara", "The print ad in Spanish on a Metro bus shelter"),
  kidPainting: awaited("A kid painting a clay vessel", "Brendan", "A child paints a clay vessel at school"),
  fountainRender: awaited("Fountain installation render", "Brendan", "A handmade Fountain of Youth in an LA neighborhood"),
  refillCrowd: awaited("People refilling vessels at the fountain", "Brendan", "People refill their clay vessels at the fountain"),
  passItOn: awaited("A child hands a painted vessel to a grandparent", "Brendan", "A child gives a painted clay vessel to a grandparent"),
};

const legends: Legend[] = [
  { name: "Hebe", art: media.hebeArt },
  { name: "Ponce de León", art: media.ponceArt },
  { name: "Yoro Falls", art: media.yoroArt },
];

const fountainPins: MapPin[] = [
  { name: "Leimert Park", lon: -118.33149, lat: 34.00393, grows: 0, labelSide: "right" },
  { name: "Venice", lon: -118.46877, lat: 33.97996, grows: 1, labelSide: "right" },
  { name: "St. Sophia", lon: -118.29959, lat: 34.04577, grows: null, labelSide: "above" },
  { name: "Little Tokyo", lon: -118.23988, lat: 34.04905, grows: null, labelSide: "above" },
  { name: "Boyle Heights", lon: -118.21908, lat: 34.04748, grows: null, labelSide: "below" },
];

const [, , stSophia, littleTokyo, boyleHeights] = fountainPins;

const communityPins: MapPin[] = [
  { ...stSophia, grows: 0, labelSide: "left" },
  { ...littleTokyo, grows: 0 },
  { ...boyleHeights, grows: 0 },
];

/** Alene assigns the lines. Put a team member's name in place of `unassigned.speaker` on a scene. */
const unassigned = { speaker: null } as const;

/** The guerrilla line is not final. Change GUERRILLA_LINE to switch between the two drafts. */
const guerrillaDrafts: Record<"popUp" | "coCreated", Scene[]> = {
  popUp: [
    {
      id: "real",
      ...unassigned,
      ground: "navy",
      beats: ["Then we build", "the real thing:", "a Fountain of Youth", "that pops up across LA,"],
      visual: { kind: "picture", art: media.fountainRender, standInWords: ["We build", "the real thing", talk.title, "across LA"] },
    },
    { id: "map", ...unassigned, ground: "glaze", beats: ["from Leimert Park", "to Venice."], visual: { kind: "map", pins: fountainPins } },
    {
      id: "refill-forever",
      ...unassigned,
      ground: "cream",
      beats: ["Taste it free,", "refill forever."],
      visual: { kind: "picture", art: media.refillCrowd, standInWords: ["Taste it free", "Refill forever"] },
    },
  ],
  coCreated: [
    {
      id: "artists",
      ...unassigned,
      ground: "cream",
      beats: ["With artists", "from each culture,"],
      visual: { kind: "legends", legends, counts: [1, 3] },
    },
    {
      id: "fountain",
      ...unassigned,
      ground: "navy",
      beats: ["we build real, handmade", "Fountains of Youth"],
      visual: { kind: "picture", art: media.fountainRender, standInWords: ["Real, handmade", "Fountains of Youth"] },
    },
    {
      id: "map",
      ...unassigned,
      ground: "glaze",
      beats: ["in their own LA neighborhoods,", "pouring reclaimed water."],
      visual: { kind: "map", pins: communityPins },
    },
    {
      id: "pass-it-on",
      ...unassigned,
      ground: "cream",
      beats: ["And the vessel?", "Your kid paints it", "at school", "and gives it to you."],
      visual: { kind: "picture", art: media.passItOn, standInWords: ["The vessel?", "Your kid paints it", "at school", "Pass It On"] },
    },
  ],
};

const GUERRILLA_LINE: keyof typeof guerrillaDrafts = "popUp";

/**
 * The presenter clicks on the first word of each scene. The deck then makes the changes of that scene, one for each beat.
 * A beat is one phrase of about one second.
 */
export const sections: Section[] = [
  {
    id: "hook",
    name: "Hook and concept",
    scenes: [
      {
        id: "every-culture",
        ...unassigned,
        ground: "glaze",
        beats: ["Every culture", "has a legend", "about a Fountain of Youth."],
        visual: { kind: "words", steps: ["Every culture", "a legend", talk.title] },
      },
      {
        id: "legends",
        ...unassigned,
        ground: "glaze",
        beats: ["The Greeks had Hebe.", "Spain had Ponce de León.", "Japan had Yoro Falls."],
        visual: { kind: "legend", legends },
      },
      {
        id: "soon",
        ...unassigned,
        ground: "navy",
        beats: ["Soon, LA will drink", "its own recycled water."],
        visual: { kind: "photoWords", photo: media.laPhoto, steps: [null, "2032"] },
      },
      { id: "safe", ...unassigned, ground: "glaze", beats: ["It’s safe,"], visual: { kind: "words", steps: ["Safe."], ripples: true } },
      {
        id: "toilet-to-tap",
        ...unassigned,
        ground: "navy",
        beats: ["but people hear", "“toilet-to-tap,”"],
        visual: {
          kind: "headline",
          clipping: { marked: "‘Toilet-to-Tap’", after: "Water Project Ready to Begin", paper: "Los Angeles Daily News", date: "April 16, 2000" },
        },
      },
      {
        id: "distrust",
        ...unassigned,
        ground: "navy",
        beats: ["and many don’t trust", "the government on it."],
        visual: { kind: "words", steps: ["Trust", "Trust?"] },
      },
      {
        id: "a-story",
        ...unassigned,
        ground: "cream",
        beats: ["So we’re giving it", "a story", "they already trust."],
        visual: { kind: "legends", legends, counts: [1, 2, 3] },
      },
      {
        id: "title",
        ...unassigned,
        ground: "glaze",
        beats: ["Fountain of Youth.", ...taglineHalves],
        visual: { kind: "title", treatment: media.titleTreatment, vessel: media.vesselGreek },
      },
    ],
    facts: [
      {
        text: "The Metropolitan Water District plans to distribute reclaimed water for drinking by 2032, through its Pure Water program.",
        source: "Pando brief, Prompt 4",
      },
      { text: "LADWP aims to have its own local water recycling plant in operation by the end of 2027.", source: "Pando brief, Prompt 4" },
      {
        text: "The brief names two barriers: the “toilet-to-tap” name, and distrust in communities with fresh memories of mistreatment by public agencies on public health.",
        source: "Pando brief, Prompt 4",
      },
      {
        text: "The Los Angeles Daily News ran “‘Toilet-to-Tap’ Water Project Ready to Begin” on April 16, 2000. We take the headline from a history of the phrase and did not check the original article.",
        source: "California Water Environment Association",
        url: "https://www.cwea.org/news/whats-the-origin-of-toilet-to-tap/",
      },
      {
        text: "The photo of the Hollywood Hills is by Mundanemetal, under CC BY-SA 4.0. We changed its colour.",
        source: "Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:Hollywood_Hills_with_view_of_the_Hollywood_Sign.jpg",
      },
      { text: "The three pictures in the ovals are cut from the final label sheet. They are soft until Sara sends the art at full size." },
    ],
  },
  {
    id: "social-ad",
    name: "Social ad",
    scenes: [{ id: "ad", ...unassigned, ground: "navy", beats: [null], visual: { kind: "video", video: media.socialAd } }],
    facts: [
      { text: "The ad is 15 seconds and vertical (9:16), for Instagram Reels and TikTok. It works with the sound off." },
      { text: "Four LA families share one clay vessel at Santa Monica Beach, in Little Tokyo, on Olvera Street and in a kitchen in the hills." },
      { text: "The video on this slide is blockout version 12. The final video replaces it." },
    ],
  },
  {
    id: "product",
    name: "Product",
    scenes: [
      {
        id: "vessel",
        ...unassigned,
        ground: "cream",
        beats: ["It comes in", "a refillable clay vessel,", "with limited-edition labels", "from each culture’s legend."],
        visual: {
          kind: "vessel",
          shots: [
            { words: null, vessels: [media.vesselPlain] },
            { words: "Clay.", vessels: [media.vesselPlain] },
            { words: "Limited edition", vessels: [media.vesselGreek] },
            { words: "Three legends", vessels: [media.vesselGreek, media.vesselSpanish, media.vesselJapanese] },
          ],
        },
      },
      {
        id: "uses",
        ...unassigned,
        ground: "glaze",
        beats: ["Drink it,", "refill it,", "then grow something in it."],
        visual: {
          kind: "vessel",
          shots: [
            { words: "Drink it.", vessels: [media.vesselGreek] },
            { words: "Refill it.", vessels: [media.vesselGreekTurned] },
            { words: "Grow in it.", vessels: [media.vesselGreekSide] },
          ],
        },
      },
    ],
    facts: [
      { text: "The vessel is refillable earthenware. After the water is gone, it is a vase or a planter." },
      { text: "The three limited-edition labels are Greek (Hebe, vase painting), Spanish (Remedios Varo) and Japanese (Yoro Falls, Hokusai)." },
      { text: "The glaze artwork on the label is by N. Moses, an artist from Los Angeles." },
      { text: "The bottle pictures are early renders of Sam’s model with the final label. Sam’s final render replaces them." },
      { text: "Sam holds the real bottle while this slide is on the screen." },
    ],
  },
  {
    id: "people",
    name: "Personas and placements",
    scenes: [
      {
        id: "jordan",
        ...unassigned,
        ground: "cream",
        beats: ["Jordan, 26,", "buys water as a lifestyle."],
        visual: { kind: "persona", persona: { name: "Jordan", age: 26, home: "Silver Lake", photo: media.jordanPhoto } },
      },
      { id: "social", ...unassigned, ground: "navy", beats: ["We meet her on TikTok,", "Instagram"], visual: { kind: "phone", video: media.socialAd } },
      {
        id: "magazine",
        ...unassigned,
        ground: "glaze",
        beats: ["and in LA Magazine."],
        visual: { kind: "picture", art: media.magazineSpread, standInWords: ["LA Magazine"] },
      },
      {
        id: "maria",
        ...unassigned,
        ground: "cream",
        beats: ["Maria, 45,", "stopped trusting the tap."],
        visual: { kind: "persona", persona: { name: "Maria", age: 45, home: "Boyle Heights", photo: media.mariaPhoto } },
      },
      {
        id: "bus-stop",
        ...unassigned,
        ground: "navy",
        beats: ["We meet her", "at her bus stop,", "in Spanish,"],
        visual: { kind: "picture", art: media.busShelter, standInWords: ["We meet her", "at her bus stop", "En español"] },
      },
      {
        id: "school",
        ...unassigned,
        ground: "glaze",
        beats: ["and through her kids’ school."],
        visual: { kind: "picture", art: media.kidPainting, standInWords: ["Her kids’ school"] },
      },
    ],
    facts: [
      { text: "Jordan is a Silver Lake creative who buys premium water as a style object. Her barrier is that recycled water seems gross to her." },
      {
        text: "Maria is a first-generation mother of two in Boyle Heights. She buys bottled water by the case because she remembers unsafe tap water. Her barrier is distrust of agencies.",
      },
      { text: "Jordan sees the campaign on TikTok, on Instagram and in LA Magazine. Maria sees it on Metro bus shelters in Spanish and through her kids’ school." },
    ],
  },
  {
    id: "guerrilla",
    name: "Guerrilla",
    scenes: guerrillaDrafts[GUERRILLA_LINE],
    facts: [
      { text: "Each Fountain of Youth pours purified reclaimed water. Anyone with a vessel refills for free." },
      { text: "In Pass It On, kids paint a vessel at school and give it to a parent or grandparent on Mother’s Day, May 9, 2027." },
      { text: "Pass It On starts in spring 2027. The fountains open in summer 2027. A flagship fountain opens with the LADWP plant at the end of 2027." },
      { text: "The communities are candidates and are not contacted yet: the Greek community around St. Sophia Cathedral, Boyle Heights and Little Tokyo." },
      { text: "The map outlines are from the US Census Bureau (2023). The pin positions are from OpenStreetMap contributors." },
    ],
  },
  {
    id: "close",
    name: "Close",
    scenes: [
      {
        id: "close",
        ...unassigned,
        ground: "glaze",
        beats: ["Fountain of Youth.", ...taglineHalves],
        visual: { kind: "title", treatment: media.titleTreatment, vessel: media.vesselGreek, launchLine: talk.launchLine },
      },
      {
        id: "thanks",
        ...unassigned,
        ground: "glaze",
        beats: [null],
        visual: { kind: "title", treatment: media.titleTreatment, vessel: media.vesselGreek, launchLine: talk.launchLine, thanks: true },
      },
    ],
    facts: [{ text: "The campaign launches in spring 2027, before the LADWP recycling plant opens at the end of 2027.", source: "Pando brief, Prompt 4" }],
  },
];
