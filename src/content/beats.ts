import type { Asset, Beat, Legend, MapPin, Slide, TeamMember, VideoAsset } from "./types";

export const talk = {
  title: "Fountain of Youth",
  tagline: "Water, reborn.",
  launchLine: "Launching spring 2027",
  seconds: 60,
  url: "appiest.github.io/fountain-of-youth",
};

export const team: TeamMember[] = ["Alene", "Christine", "Sara", "Sam", "Brendan"];

/**
 * Every image and video of the deck is listed here.
 * When a file arrives, put it in public/media and change `src: null` to its path, for example "/media/hebe.png".
 */
function awaited(needs: string, from: TeamMember, alt: string): Asset {
  return { src: null, needs, from, alt };
}

const media = {
  hebeArt: awaited("Greek label art, no text", "Sara", "Hebe pours water from a jug, in the style of a Greek vase painting"),
  ponceArt: awaited("Spanish label art, no text", "Sara", "A robed figure in a boat inside a hollow tree, in the style of Remedios Varo"),
  yoroArt: awaited("Japanese label art, no text", "Sara", "Travellers drink at a waterfall, in the style of a Hokusai woodblock print"),
  laPhoto: {
    src: "/media/la-hollywood-hills.jpg",
    needs: "Photo of Los Angeles",
    from: "Brendan",
    alt: "Houses on the Hollywood Hills under a clear blue sky, with the Hollywood Sign",
    credit: "Photo: Mundanemetal, CC BY-SA 4.0",
  } satisfies Asset,
  titleOnBottle: awaited("Title treatment on the bottle render", "Christine", "The Fountain of Youth title on the clay vessel"),
  socialAd: {
    src: "/media/social-ad-blockout-v8.mp4",
    needs: "Final 15 s social ad",
    from: "Brendan",
    alt: "The 15 second social ad: four LA families share one clay vessel",
    standIn: true,
    seconds: 15,
    hasSound: false,
  } satisfies VideoAsset,
  bottleRender: awaited("Bottle render", "Sam", "The refillable clay vessel"),
  labelledBottles: awaited("Three finished labels on three bottles", "Sara", "Three clay vessels, one with each label"),
  drinkStill: awaited("Still from the ad: a hand drinks from the vessel", "Brendan", "A hand lifts the clay vessel to drink"),
  refillStill: awaited("Still from the ad: the vessel under a tap", "Brendan", "Water fills the clay vessel"),
  growStill: awaited("Still from the ad: the vessel as a planter", "Brendan", "A plant grows in the clay vessel on a windowsill"),
  jordanPhoto: awaited("Photo of Jordan", "Alene", "Jordan, 26, from Silver Lake"),
  magazineSpread: awaited("Print ad as an LA Magazine spread", "Sara", "The print ad across two pages of LA Magazine"),
  mariaPhoto: awaited("Photo of Maria", "Alene", "Maria, 45, from Boyle Heights"),
  busShelter: awaited("Spanish print ad on a Metro bus shelter", "Sara", "The print ad in Spanish on a Metro bus shelter"),
  kidPainting: awaited("A kid painting a clay vessel", "Brendan", "A child paints a clay vessel at school"),
  fountainRender: awaited("Fountain installation render", "Brendan", "A handmade Fountain of Youth in an LA neighborhood"),
  refillCrowd: awaited("People refilling vessels at the fountain", "Brendan", "People refill their clay vessels at the fountain"),
  passItOn: awaited("A child hands a painted vessel to a grandparent", "Brendan", "A child gives a painted clay vessel to a grandparent"),
};

const legends: Legend[] = [
  { name: "Hebe", art: media.hebeArt, ground: "earth" },
  { name: "Ponce de León", art: media.ponceArt, ground: "clay" },
  { name: "Yoro Falls", art: media.yoroArt, ground: "water" },
];

const fountainPins: MapPin[] = [
  { name: "Venice", lon: -118.46877, lat: 33.97996, spoken: true, labelSide: "right" },
  { name: "Leimert Park", lon: -118.33149, lat: 34.00393, spoken: true, labelSide: "right" },
  { name: "St. Sophia", lon: -118.29959, lat: 34.04577, spoken: false, labelSide: "above" },
  { name: "Little Tokyo", lon: -118.23988, lat: 34.04905, spoken: false, labelSide: "above" },
  { name: "Boyle Heights", lon: -118.21908, lat: 34.04748, spoken: false, labelSide: "below" },
];

const [, , stSophia, littleTokyo, boyleHeights] = fountainPins;

const communityPins: MapPin[] = [
  { ...stSophia, spoken: true, labelSide: "left" },
  { ...littleTokyo, spoken: true },
  { ...boyleHeights, spoken: true },
];

const unassigned = { speaker: null } as const;

/** The guerrilla line is not final. Change GUERRILLA_LINE to switch between the two drafts. */
const guerrillaDrafts: Record<"popUp" | "coCreated", Beat[]> = {
  popUp: [
    { id: "real", time: 51, phrase: "Then we build the real thing:", ...unassigned, ground: "night", visual: { kind: "words", words: "Real." } },
    {
      id: "fountain",
      time: 52,
      phrase: "a Fountain of Youth that pops up across LA,",
      ...unassigned,
      ground: "clay",
      visual: { kind: "picture", art: media.fountainRender, standInWords: "A real Fountain of Youth" },
    },
    { id: "map", time: 54, phrase: "from Leimert Park to Venice.", ...unassigned, ground: "water", visual: { kind: "map", pins: fountainPins } },
    {
      id: "refill-forever",
      time: 56,
      phrase: "Taste it free, refill forever.",
      ...unassigned,
      ground: "teal",
      visual: { kind: "picture", art: media.refillCrowd, standInWords: "Taste it free. Refill forever." },
    },
  ],
  coCreated: [
    { id: "artists", time: 51, phrase: "With artists from each culture,", ...unassigned, ground: "night", visual: { kind: "legends", legends } },
    {
      id: "fountain",
      time: 52,
      phrase: "we build real, handmade Fountains of Youth",
      ...unassigned,
      ground: "clay",
      visual: { kind: "picture", art: media.fountainRender, standInWords: "Real, handmade Fountains of Youth" },
    },
    {
      id: "map",
      time: 54,
      phrase: "in their own LA neighborhoods, pouring reclaimed water.",
      ...unassigned,
      ground: "water",
      visual: { kind: "map", pins: communityPins },
    },
    {
      id: "pass-it-on",
      time: 56,
      phrase: "And the vessel? Your kid paints it at school and gives it to you.",
      ...unassigned,
      ground: "ochre",
      visual: { kind: "picture", art: media.passItOn, standInWords: "Pass It On" },
    },
  ],
};

const GUERRILLA_LINE: keyof typeof guerrillaDrafts = "popUp";

export const slides: Slide[] = [
  {
    id: "hook",
    name: "Hook and concept",
    beats: [
      {
        id: "every-culture",
        time: 0,
        phrase: "Every culture has a legend about a Fountain of Youth.",
        ...unassigned,
        ground: "earth",
        visual: { kind: "wordmark" },
      },
      { id: "hebe", time: 3, phrase: "The Greeks had Hebe.", ...unassigned, ground: "earth", visual: { kind: "legend", legend: legends[0] } },
      { id: "ponce", time: 5, phrase: "Spain had Ponce de León.", ...unassigned, ground: "clay", visual: { kind: "legend", legend: legends[1] } },
      { id: "yoro", time: 7, phrase: "Japan had Yoro Falls.", ...unassigned, ground: "water", visual: { kind: "legend", legend: legends[2] } },
      {
        id: "soon",
        time: 9,
        phrase: "Soon, LA will drink its own recycled water.",
        ...unassigned,
        ground: "night",
        visual: { kind: "photoWords", words: "2032", photo: media.laPhoto },
      },
      { id: "safe", time: 11, phrase: "It’s safe,", ...unassigned, ground: "water", visual: { kind: "words", words: "Safe.", ripples: true } },
      {
        id: "toilet-to-tap",
        time: 12,
        phrase: "but people hear “toilet-to-tap,”",
        ...unassigned,
        ground: "night",
        visual: {
          kind: "headline",
          clipping: { before: "", marked: "‘Toilet-to-Tap’", after: " Water Project Ready to Begin", paper: "Los Angeles Daily News", date: "April 16, 2000" },
        },
      },
      { id: "distrust", time: 14, phrase: "and many don’t trust the government on it.", ...unassigned, ground: "earth", visual: { kind: "notice" } },
      {
        id: "a-story",
        time: 16,
        phrase: "So we’re giving it a story they already trust.",
        ...unassigned,
        ground: "paper",
        visual: { kind: "legends", legends },
      },
      {
        id: "title",
        time: 17,
        phrase: "Fountain of Youth. Water, reborn.",
        ...unassigned,
        ground: "teal",
        visual: { kind: "title", art: media.titleOnBottle },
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
    ],
  },
  {
    id: "social-ad",
    name: "Social ad",
    beats: [{ id: "ad", time: 18, phrase: null, ...unassigned, ground: "night", visual: { kind: "video", video: media.socialAd } }],
    facts: [
      { text: "The ad is 15 seconds and vertical (9:16), for Instagram Reels and TikTok. It works with the sound off." },
      { text: "Four LA families share one clay vessel at Santa Monica Beach, in Little Tokyo, on Olvera Street and in a kitchen in the hills." },
      { text: "The video on this slide is blockout version 8. The final video replaces it." },
    ],
  },
  {
    id: "product",
    name: "Product",
    beats: [
      { id: "vessel", time: 33, phrase: "It comes in a refillable clay vessel,", ...unassigned, ground: "paper", visual: { kind: "bottle", art: media.bottleRender } },
      {
        id: "labels",
        time: 35,
        phrase: "with limited-edition labels from each culture’s legend.",
        ...unassigned,
        ground: "ochre",
        visual: { kind: "bottles", art: media.labelledBottles, legends },
      },
      { id: "drink", time: 37, phrase: "Drink it,", ...unassigned, ground: "water", visual: { kind: "picture", art: media.drinkStill, standInWords: "Drink it." } },
      { id: "refill", time: 38, phrase: "refill it,", ...unassigned, ground: "teal", visual: { kind: "picture", art: media.refillStill, standInWords: "Refill it." } },
      {
        id: "grow",
        time: 39,
        phrase: "then grow something in it.",
        ...unassigned,
        ground: "clay",
        visual: { kind: "picture", art: media.growStill, standInWords: "Grow something in it." },
      },
    ],
    facts: [
      { text: "The vessel is refillable earthenware. After the water is gone, it is a vase or a planter." },
      { text: "The three limited-edition labels are Greek (Hebe, vase painting), Spanish (Remedios Varo) and Japanese (Yoro Falls, Hokusai)." },
      { text: "Sam holds the real bottle while this slide is on the screen." },
    ],
  },
  {
    id: "people",
    name: "Personas and placements",
    beats: [
      {
        id: "jordan",
        time: 40,
        phrase: "Jordan, 26, buys water as a lifestyle.",
        ...unassigned,
        ground: "aqua",
        visual: { kind: "persona", persona: { name: "Jordan", age: 26, home: "Silver Lake", photo: media.jordanPhoto } },
      },
      { id: "social", time: 43, phrase: "We meet her on TikTok, Instagram", ...unassigned, ground: "clay", visual: { kind: "phone", video: media.socialAd } },
      {
        id: "magazine",
        time: 44,
        phrase: "and in LA Magazine.",
        ...unassigned,
        ground: "paper",
        visual: { kind: "picture", art: media.magazineSpread, standInWords: "LA Magazine" },
      },
      {
        id: "maria",
        time: 45,
        phrase: "Maria, 45, stopped trusting the tap.",
        ...unassigned,
        ground: "ochre",
        visual: { kind: "persona", persona: { name: "Maria", age: 45, home: "Boyle Heights", photo: media.mariaPhoto } },
      },
      {
        id: "bus-stop",
        time: 48,
        phrase: "We meet her at her bus stop, in Spanish,",
        ...unassigned,
        ground: "earth",
        visual: { kind: "picture", art: media.busShelter, standInWords: "Her bus stop, in Spanish" },
      },
      {
        id: "school",
        time: 50,
        phrase: "and through her kids’ school.",
        ...unassigned,
        ground: "teal",
        visual: { kind: "picture", art: media.kidPainting, standInWords: "Her kids’ school" },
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
    beats: guerrillaDrafts[GUERRILLA_LINE],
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
    beats: [
      {
        id: "close",
        time: 57,
        phrase: "Fountain of Youth. Water, reborn.",
        ...unassigned,
        ground: "teal",
        visual: { kind: "title", art: media.titleOnBottle, launchLine: talk.launchLine },
      },
      {
        id: "thanks",
        time: 60,
        phrase: null,
        ...unassigned,
        ground: "teal",
        visual: { kind: "title", art: media.titleOnBottle, launchLine: talk.launchLine, thanks: true },
      },
    ],
    facts: [{ text: "The campaign launches in spring 2027, before the LADWP recycling plant opens at the end of 2027.", source: "Pando brief, Prompt 4" }],
  },
];
