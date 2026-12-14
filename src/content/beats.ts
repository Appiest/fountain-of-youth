import type { Asset, Legend, MapPin, Planting, Reach, Section, TeamMember, VideoAsset } from "./types";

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
 * When a file arrives, put it in public/media and replace `awaited(...)` or `standIn(...)` with `delivered("/media/<file>", ...)`.
 */
function awaited(needs: string, from: TeamMember, alt: string): Asset {
  return { src: null, needs, from, alt };
}

function standIn(src: string, needs: string, from: TeamMember, alt: string): Asset {
  return { src, needs, from, alt, standIn: true };
}

function delivered(src: string, needs: string, from: TeamMember, alt: string): Asset {
  return { src, needs, from, alt };
}

const media = {
  hebeArt: delivered("/media/label-greek-oval.webp", "Greek label art", "Sara", "Hebe pours water from a jug for an old man, in the style of a Greek vase painting"),
  ponceArt: delivered("/media/label-spanish-oval.webp", "Spanish label art", "Sara", "A figure in a red boat fills a bowl at a fountain in a hollow tree, in the style of Remedios Varo"),
  yoroArt: delivered("/media/label-japanese-oval.webp", "Japanese label art", "Sara", "A son pours water for his father below Yoro Falls, in the style of a Hokusai woodblock print"),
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
  flowers: delivered("/media/plant-flowers.webp", "Flowers for the bottle as a vase", "Brendan", "Yellow flowers stand in the clay vessel"),
  youngPlant: delivered("/media/plant-young.webp", "A young plant for the bottle as a planter", "Brendan", "A young plant grows in the clay vessel"),
  grownPlant: delivered("/media/plant-grown.webp", "A grown plant for the bottle as a planter", "Brendan", "A tall, full plant grows in the clay vessel"),
  jordanPhoto: awaited("Photo of Jordan", "Alene", "Jordan, 26, from Silver Lake"),
  magazineSpread: awaited("Print ad as an LA Magazine spread", "Sara", "The print ad across two pages of LA Magazine"),
  mariaPhoto: awaited("Photo of Maria", "Alene", "Maria, 45, from Boyle Heights"),
  busShelter: awaited("Spanish print ad on a Metro bus shelter", "Sara", "The print ad in Spanish on a Metro bus shelter"),
  fountainRender: awaited("Picture of a handmade fountain", "Brendan", "A handmade Fountain of Youth in an LA neighborhood"),
  labelGreek: delivered("/media/label-greek.webp", "Greek label", "Sara", "The Greek edition label: Hebe pours water for an old man, in a cream oval on turquoise glaze"),
  labelSpanish: delivered("/media/label-spanish.webp", "Spanish label", "Sara", "The Spanish edition label"),
  labelJapanese: delivered("/media/label-japanese.webp", "Japanese label", "Sara", "The Japanese edition label"),
  kidDrawing: awaited("A real drawing by a child, for the oval of the label", "Brendan", "A child’s drawing in the oval of the label"),
};

const legends: Legend[] = [
  { name: "Hebe", art: media.hebeArt },
  { name: "Ponce de León", art: media.ponceArt },
  { name: "Yoro Falls", art: media.yoroArt },
];

/** The three communities are candidates for the first fountains. The speaker names none of them, so all three labels are large from the start. */
const fountainPins: MapPin[] = [
  { name: "St. Sophia", lon: -118.29959, lat: 34.04577, grows: 0, labelSide: "left" },
  { name: "Little Tokyo", lon: -118.23988, lat: 34.04905, grows: 0, labelSide: "above" },
  { name: "Boyle Heights", lon: -118.21908, lat: 34.04748, grows: 0, labelSide: "below" },
];

const reaches: Reach[] = [
  {
    persona: { name: "Jordan", age: 26, home: "Silver Lake", photo: media.jordanPhoto },
    places: ["TikTok", "Instagram", "LA Magazine"],
    ad: media.magazineSpread,
  },
  {
    persona: { name: "Maria", age: 45, home: "Boyle Heights", photo: media.mariaPhoto },
    places: ["Metro bus shelters", "Ads in Spanish", "Her kids’ school"],
    ad: media.busShelter,
  },
];

const bouquet: Planting = { art: media.flowers, height: 0.6, sunk: 0.2 };
const youngPlant: Planting = { art: media.youngPlant, height: 0.3, sunk: 0.08 };
const grownPlant: Planting = { art: media.grownPlant, height: 0.5, sunk: 0.05 };

/** The label in front has the sticker. Its oval picture is the sticker that comes off. */
const stickerLabels = { front: media.labelGreek, sticker: media.hebeArt, behind: [media.labelSpanish, media.labelJapanese] };

/** Alene assigns the lines. Put a team member's name in place of `unassigned.speaker` on a scene. */
const unassigned = { speaker: null } as const;

/**
 * The presenter clicks on the first word of each scene. The deck then makes the changes of that scene, one for each beat.
 * A beat is one phrase of about one second. Each scene is one row of the table "Script in the deck" in the pitch script.
 */
export const sections: Section[] = [
  {
    id: "hook",
    name: "Hook",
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
        id: "youth",
        ...unassigned,
        ground: "cream",
        beats: ["But youth", "isn’t about age.", "It’s about exciting", "your inner child."],
        visual: { kind: "words", steps: ["Youth", "isn’t about age", "It’s about exciting", "your inner child"] },
      },
      {
        id: "toilet-to-tap",
        ...unassigned,
        ground: "navy",
        beats: ["So instead of", "“toilet-to-tap”"],
        visual: {
          kind: "headline",
          clipping: { marked: "‘Toilet-to-Tap’", after: "Water Project Ready to Begin", paper: "Los Angeles Daily News", date: "April 16, 2000" },
        },
      },
      {
        id: "a-story",
        ...unassigned,
        ground: "cream",
        beats: ["We want to tell", "a more youthful", "and playful story."],
        visual: { kind: "legends", legends, counts: [1, 2, 3] },
      },
      {
        id: "title",
        ...unassigned,
        ground: "glaze",
        beats: ["Introducing: Fountain of Youth."],
        visual: { kind: "title", treatment: media.titleTreatment, vessel: media.vesselGreek },
      },
    ],
    facts: [
      {
        text: "The Metropolitan Water District plans to distribute reclaimed water for drinking by 2032, through its Pure Water program.",
        source: "Pando brief, Prompt 4",
      },
      {
        text: "The brief names two barriers: the “toilet-to-tap” name, and distrust in communities with fresh memories of mistreatment by public agencies on public health.",
        source: "Pando brief, Prompt 4",
      },
      {
        text: "The Los Angeles Daily News ran “‘Toilet-to-Tap’ Water Project Ready to Begin” on April 16, 2000. We take the headline from a history of the phrase and did not check the original article.",
        source: "California Water Environment Association",
        url: "https://www.cwea.org/news/whats-the-origin-of-toilet-to-tap/",
      },
      { text: "The three pictures in the ovals are cut from Sara’s final labels." },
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
    id: "bottle",
    name: "Bottle",
    scenes: [
      {
        id: "vessel",
        ...unassigned,
        ground: "glaze",
        beats: ["It comes in", "a refillable clay vessel."],
        visual: {
          kind: "vessel",
          shots: [
            { words: null, vessels: [media.vesselPlain] },
            { words: "Clay.", vessels: [media.vesselPlain] },
          ],
        },
      },
      {
        id: "uses",
        ...unassigned,
        ground: "cream",
        beats: ["It’s beautiful,", "refillable, and", "isn’t just a vessel", "for water."],
        visual: {
          kind: "planted",
          vessel: media.vesselGreek,
          shots: [
            { words: "Beautiful.", planting: null },
            { words: "Refillable.", planting: null },
            { words: "A vase.", planting: bouquet },
            { words: "A planter.", planting: grownPlant },
          ],
        },
      },
    ],
    facts: [
      { text: "The vessel is refillable earthenware. After the water is gone, it is a vase or a planter." },
      { text: "The flowers and the plants are renders of scanned plants from Poly Haven (CC0), put behind the bottle render. A photo of the real bottle with real plants replaces them." },
      { text: "The three limited-edition labels are Greek (Hebe, vase painting), Spanish (Remedios Varo) and Japanese (Yoro Falls, Hokusai)." },
      { text: "The glaze artwork on the label is by N. Moses, an artist from Los Angeles." },
      { text: "The bottle pictures are early renders of Sam’s model with the final label. Sam’s final render replaces them." },
      { text: "Sam holds the real bottle while the first bottle slide is on the screen." },
    ],
  },
  {
    id: "people",
    name: "People and ads",
    scenes: [
      {
        id: "audience",
        ...unassigned,
        ground: "glaze",
        beats: ["Our campaign", "works together", "with the people of LA."],
        visual: { kind: "audience", reaches },
      },
    ],
    facts: [
      { text: "Jordan is a Silver Lake creative who buys premium water as a style object. Her barrier is that recycled water seems gross to her." },
      {
        text: "Maria is a first-generation mother of two in Boyle Heights. She buys bottled water by the case because she remembers unsafe tap water. Her barrier is distrust of agencies.",
      },
      { text: "Jordan sees the campaign on TikTok, on Instagram and in LA Magazine. Maria sees it on Metro bus shelters in Spanish and through her kids’ school." },
      { text: "The print ad runs as an LA Magazine spread and, in Spanish, on Metro bus shelters. Sara makes both." },
    ],
  },
  {
    id: "fountains",
    name: "Fountains",
    scenes: [
      {
        id: "fountains",
        ...unassigned,
        ground: "navy",
        beats: ["Collaborating with local artists", "from each culture,", "we build handmade", "Fountains of Youth"],
        visual: { kind: "picture", art: media.fountainRender, standInWords: ["Local artists", "from each culture", "Handmade", "Fountains of Youth"] },
      },
      { id: "map", ...unassigned, ground: "glaze", beats: ["in every neighborhood."], visual: { kind: "map", pins: fountainPins } },
    ],
    facts: [
      { text: "Each Fountain of Youth pours purified reclaimed water. Anyone with a vessel refills for free." },
      { text: "The fountains open in summer 2027. A flagship fountain opens with the LADWP plant at the end of 2027." },
      { text: "The communities on the map are candidates and are not contacted yet: the Greek community around St. Sophia Cathedral, Little Tokyo and Boyle Heights." },
      { text: "The map outlines are from the US Census Bureau (2023). The pin positions are from OpenStreetMap contributors." },
    ],
  },
  {
    id: "kids",
    name: "Kids",
    scenes: [
      {
        id: "sticker",
        ...unassigned,
        ground: "cream",
        beats: ["The picture", "on every label", "is a sticker.", "Through a partnership", "with LAUSD,"],
        visual: {
          kind: "sticker",
          ...stickerLabels,
          drawing: media.kidDrawing,
          steps: [
            { words: "The picture", pose: "on", editions: 1 },
            { words: "on every label", pose: "on", editions: 3 },
            { words: "A sticker.", pose: "lifted", editions: 3 },
            { words: "A partnership", pose: "lifted", editions: 3 },
            { words: "with LAUSD", pose: "lifted", editions: 3 },
          ],
        },
      },
      {
        id: "students",
        ...unassigned,
        ground: "cream",
        beats: ["We’ll give bottles", "to students,", "where they can peel it off", "and draw what joy looks like", "in their culture."],
        visual: {
          kind: "sticker",
          ...stickerLabels,
          drawing: media.kidDrawing,
          steps: [
            { words: "Bottles", pose: "lifted", editions: 3 },
            { words: "for students", pose: "lifted", editions: 3 },
            { words: "Peel it off", pose: "off", editions: 3 },
            { words: "Draw joy", pose: "drawn", editions: 3 },
            { words: "in their culture", pose: "drawn", editions: 3 },
          ],
        },
      },
      {
        id: "home",
        ...unassigned,
        ground: "glaze",
        beats: ["They take it home,", "pour the first glass", "for their family,", "then plant something in it", "and watch it grow."],
        visual: {
          kind: "planted",
          vessel: media.vesselGreek,
          shots: [
            { words: "Take it home", planting: null },
            { words: "The first glass", planting: null },
            { words: "For their family", planting: null },
            { words: "Plant something", planting: youngPlant },
            { words: "Watch it grow", planting: grownPlant },
          ],
        },
      },
    ],
    facts: [
      { text: "The oval on each label is a sticker. Kids peel it off and draw their own design from their own culture in its place." },
      { text: "The vessels go to LAUSD classrooms as an arts project in spring 2027. LAUSD is not contacted yet." },
      { text: "The drawing on these slides must be a real drawing by a child. Until one arrives, the oval stays empty." },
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
        beats: [...taglineHalves],
        visual: { kind: "title", treatment: media.titleTreatment, vessel: media.vesselGreek, taglineStep: 0, launchLine: talk.launchLine },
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
