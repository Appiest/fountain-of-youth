import type { ArtisanCard, Asset, Fact, Frame, Legend, LegendPin, Portrait, Section, TeamMember, VideoAsset } from "./types";

export const talk = {
  title: "Fountain of Youth",
  tagline: "Youth: poured by the ones who love you.",
  seconds: 60,
};

export const team: TeamMember[] = ["Alene", "Christine", "Sara", "Sam", "Brendan"];

/**
 * Every image and video of the deck is listed here.
 * When a file arrives, put it in public/media and replace `awaited(...)` or `standIn(...)` with `delivered("/media/<file>", ...)`.
 */
function awaited(needs: string, from: TeamMember, alt: string): Asset {
  return { src: null, needs, from, alt };
}

function delivered(src: string, needs: string, from: TeamMember, alt: string, credit?: string): Asset {
  return { src, needs, from, alt, credit };
}

/** A final image from the approved package, in public/media/approved. */
function approved(file: string, alt: string): Asset {
  return delivered(`/media/approved/${file}.webp`, alt, "Christine", alt);
}

/** A campaign photo of people from the approved package. It is generated, so it stands in for a real photo until the team shoots one. */
function campaign(file: string, alt: string): Asset {
  return { ...approved(`campaign/${file}`, alt), standIn: true, credit: "AI-generated campaign image" };
}

/** A campaign photo that Brendan generated with Gemini on Dec 14, with the approved photos as its references. It is a stand-in like the others. */
function generated(file: string, alt: string): Asset {
  return { ...delivered(`/media/campaign/${file}.webp`, alt, "Brendan", alt), standIn: true, credit: "AI-generated campaign image (Gemini)" };
}

/** The logo the team supplied, "Fountain of" over "Youth". Shown as the artwork itself, never retyped. */
const logo = delivered("/media/logo.png", "Logo", "Christine", "Fountain of Youth");

const postcards = {
  hebe: approved("postcards/hebe", "A vintage postcard titled Hebe: a painting of the Greek goddess of youth holding a jug"),
  ponce: approved("postcards/ponce-de-leon", "A vintage postcard titled Ponce de León: an engraving of the explorer beside a spring"),
  yoro: approved("postcards/yoro-falls", "A vintage postcard titled Yoro Falls: the waterfall falling through green forest"),
};

/** The three legends, in the order the speaker names them. */
const legends: Legend[] = [
  { card: postcards.hebe, country: "Greece" },
  { card: postcards.ponce, country: "Spain" },
  { card: postcards.yoro, country: "Japan" },
];

/** The cream limestone the postcards lie on: a still texture with grain, rendered once for the deck. */
const stone = delivered("/media/clay-grain.webp", "Terracotta clay texture", "Christine", "");

/** A photoreal image generated in Figma. */
const fountain = { ...delivered("/media/fountain-greek.webp", "A Greek marble fountain", "Christine", "A white marble fountain in a sunlit Greek courtyard, water rising from its top bowl and spilling into the basin"), credit: "AI-generated image (Figma)" };


/** The land of the world, drawn from the Natural Earth outlines by assets/tools/make-world-map.mjs. */
const worldLand = delivered("/media/world-map.svg", "World map", "Brendan", "The land of the world", "Natural Earth land outlines (public domain), Equal Earth projection");

/**
 * The cultures with a pin on the first slide. Each tells of water that makes people young again or lets them live very long.
 * The first three are the legends of the script. Every entry names the page that supports it, and the facts of the slide list them.
 */
const legendPins: LegendPin[] = [
  { place: "Greece", legend: "Hebe, the goddess of youth, gives Iolaus his youth back. Her myth has no fountain.", latitude: 37.98, longitude: 23.73, source: "Wikipedia, Hebe", url: "https://en.wikipedia.org/wiki/Hebe_(mythology)" },
  { place: "Spain", legend: "The chroniclers Oviedo (1535) and Gómara (1551) wrote that Ponce de León looked for a fountain of youth. He never wrote of one.", latitude: 40.42, longitude: -3.7, source: "Wikipedia, Fountain of Youth", url: "https://en.wikipedia.org/wiki/Fountain_of_Youth" },
  { place: "Japan", legend: "The water of Yōrō Falls is said to nourish the old, and in a folk tale a woodcutter drinks from a spring and turns young.", latitude: 35.28, longitude: 136.53, source: "Wikipedia, The Fountain of Youth (fairy tale)", url: "https://en.wikipedia.org/wiki/The_Fountain_of_Youth_(fairy_tale)" },
  { place: "Iran", legend: "Khidr drinks from the Water of Life, Āb-i Ḥayāt, and lives for ever.", latitude: 35.69, longitude: 51.39, source: "Wikipedia, Khidr", url: "https://en.wikipedia.org/wiki/Khidr" },
  { place: "Ethiopia", legend: "Herodotus tells of a spring whose water may be why the long-lived Ethiopians reach 120 years (Histories 3.23). His Ethiopia is not the country of today.", latitude: 9.03, longitude: 38.74, source: "Herodotus, Histories 3.23", url: "https://cts.perseids.org/read/greekLit/tlg0016/tlg001/perseus-eng2/3.23.1-3.23.4" },
  { place: "India", legend: "The old sage Chyavana bathes in a lake with the Ashvins and comes out young.", latitude: 28.61, longitude: 77.21, source: "Wikipedia, Chyavana", url: "https://en.wikipedia.org/wiki/Chyavana" },
  { place: "Korea", legend: "In the folk tale of the spring of youth, an old man drinks at a spring and becomes young.", latitude: 37.57, longitude: 126.98, source: "Weekly Kyunghyang", url: "https://weekly.khan.co.kr/article/8086" },
  { place: "Germany", legend: "The Jungbrunnen, the mythical fountain that brings back lost youth, which Lucas Cranach painted in 1546.", latitude: 52.52, longitude: 13.41, source: "Staatliche Museen zu Berlin", url: "https://www.smb.museum/en/online-offers/detail/looked-at-the-fountain-of-youth-from-lucas-cranach-dae/" },
  { place: "France", legend: "In the Roman d’Alexandre, of the 1170s, a spring makes 56 old companions of Alexander thirty again.", latitude: 48.86, longitude: 2.35, source: "Wikipedia, Fountain of Youth", url: "https://en.wikipedia.org/wiki/Fountain_of_Youth" },
  { place: "Hawaii", legend: "The Water of Life of Kāne makes a sick king as strong as in the days of his youth.", latitude: 21.31, longitude: -157.86, source: "Sacred Texts, The Water of Life of Ka-ne", url: "https://sacred-texts.com/pac/hloh/hloh10.htm" },
  { place: "Bimini, in the Bahamas", legend: "The chronicler Peter Martyr wrote in 1516 of an island here with a spring that makes old men young. Nobody knows if the Taíno told the story.", latitude: 25.73, longitude: -79.3, source: "Wikipedia, Fountain of Youth", url: "https://en.wikipedia.org/wiki/Fountain_of_Youth" },
  { place: "New Zealand", legend: "In the Māori story the Moon bathes in Te Waiora a Tāne, the living water of Tāne, and is made new. The water renews the Moon, not people.", latitude: -41.29, longitude: 174.78, source: "Encyclopedia Mythica, Waiora", url: "https://pantheon.org/articles/w/waiora.html" },
];

const pinFacts: Fact[] = legendPins.map(({ place, legend, source, url }) => ({ text: `Pin on ${place}: ${legend}`, source, url }));

const products = {
  lineup: approved("products/courtyard-lineup", "The three bottles stand side by side on a stone ledge in a sunny courtyard"),
  closing: approved("products/closing-product", "The three bottles stand by a glass of water on a stone ledge in warm light"),
};

const photos = {
  chalk: campaign("inner-child-chalk", "A girl draws on the screen with chalk while children play hopscotch in a park behind her"),
  newspaper: campaign("newspaper-toilet-water", "A made-up front page with the headline Introducing toilet water, over a toilet and a big drop of water"),
  family: campaign("family-candid", "A family laughs together at the dinner table"),
  community: campaign("la-artisan-community", "The three artisans smile at the camera in front of a collage of Los Angeles"),
  mei: campaign("mei-discovers-fountain", "Mei photographs a tiled fountain in Little Tokyo, her bottle in her other hand"),
  lupe: campaign("lupe-homecoming", "Abuela Lupe, delighted, as her granddaughter shows her the bottle she decorated at school"),
  firstPour: campaign("family-first-pour", "Abuela Lupe pours the first glass from the bottle for her granddaughter"),
  plant: campaign("plant-growth-closeup", "A plant grows from the bottle while Abuela Lupe and her granddaughter look on"),
  jumpRope: generated("children-jump-rope", "Four children play jump rope in a park, with the Los Angeles skyline behind them"),
  hopscotch: generated("grandfather-hopscotch", "A grandfather hops through a chalk hopscotch grid with a Fountain of Youth bottle in his hand, and three children cheer"),
  grandmotherRope: generated("grandmother-jump-rope", "A grandmother jumps rope with four children and holds a Fountain of Youth bottle up"),
  meiHeadshot: generated("mei-headshot", "Mei smiles at the camera in front of the tiled fountain in Little Tokyo"),
  bottleAtHome: generated("family-bottle-at-home", "The family stands close around the bottle that the granddaughter brought home"),
  planting: generated("planting-cutting", "Abuela Lupe holds the bottle steady while her granddaughter puts a plant cutting in it"),
};

/** Abuela Lupe's face, from the photo of her story. */
const lupePortrait: Portrait = { photo: photos.lupe, name: "Abuela Lupe", face: { x: 0.76, y: 0.308 }, span: 0.66 };
const meiPortrait: Portrait = { photo: photos.meiHeadshot, name: "Mei", face: { x: 0.5, y: 0.5 }, span: 0.72 };

/** The ones who love you, from left to right on the wall of the closing slide. */
const family: Portrait[] = [
  { photo: photos.family, name: "The father", face: { x: 0.2, y: 0.25 }, span: 0.5 },
  { photo: photos.family, name: "The granddaughter", face: { x: 0.492, y: 0.37 }, span: 0.42 },
  { photo: photos.family, name: "The mother", face: { x: 0.82, y: 0.31 }, span: 0.5 },
  { photo: photos.firstPour, name: "Abuela Lupe", face: { x: 0.532, y: 0.244 }, span: 0.5 },
];

/** The three artisans, in the order of the legends: the first stands in the middle of the fan, the second to its left and the third to its right. */
const artisans: ArtisanCard[] = [
  { studio: campaign("greek-artisan-studio", "The Greek artisan paints olive tiles in her studio"), face: { x: 0.535, y: 0.23 } },
  { studio: campaign("spanish-artisan-studio", "The Spanish artisan paints geometric tiles in his studio"), face: { x: 0.515, y: 0.32 } },
  { studio: campaign("japanese-artisan-studio", "The Japanese artisan paints waterfall tiles in her studio"), face: { x: 0.54, y: 0.25 } },
];

const media = {
  hebeArt: delivered("/media/label-greek-oval.webp", "Greek label art", "Sara", "Hebe pours water from a jug for an old man, in the style of a Greek vase painting"),
  socialAd: {
    src: "/media/social-ad.mp4",
    needs: "Final 15 s social ad",
    from: "Brendan",
    alt: "The 15 second social ad: on a Los Angeles beach a boy brings his grandmother the clay bottle, she drinks and becomes a young girl, and they put his flowers in the bottle",
    seconds: 15.06,
    hasSound: true,
  } satisfies VideoAsset,
  vesselGreek: delivered("/media/approved/products/greek.webp", "Final bottle render, Greek label", "Sam", "The clay vessel with the Greek edition label"),
  vesselSpanish: delivered("/media/approved/products/spanish.webp", "Final bottle render, Spanish label", "Sam", "The clay vessel with the Spanish edition label"),
  vesselJapanese: delivered("/media/approved/products/japanese.webp", "Final bottle render, Japanese label", "Sam", "The clay vessel with the Japanese edition label"),
  labelGreek: delivered("/media/label-greek.webp", "Greek label", "Sara", "The Greek edition label: Hebe pours water for an old man, in a cream oval on turquoise glaze"),
  labelSpanish: delivered("/media/label-spanish.webp", "Spanish label", "Sara", "The Spanish edition label"),
  labelJapanese: delivered("/media/label-japanese.webp", "Japanese label", "Sara", "The Japanese edition label"),
  kidDrawing: awaited("A real drawing by a child, for the oval of the label", "Brendan", "A child’s drawing in the oval of the label"),
};


/** The Spanish vessel stands in the middle, with the Greek on its left and the Japanese on its right. */
const threeVessels = [media.vesselSpanish, media.vesselGreek, media.vesselJapanese];

/** The label in front has the sticker. Its oval picture is the sticker that comes off. */
const stickerLabels = { front: media.labelGreek, sticker: media.hebeArt, behind: [media.labelSpanish, media.labelJapanese] };

const closingShot: Frame = { art: products.closing };

const aiPhotoNote = {
  text: "The photos of people are AI-generated campaign stand-ins. Most are from the approved image package, and Brendan made six more with Gemini on Dec 14 with those photos as references. Replace them with photos of real LA families before the campaign runs. Their bottles can have imperfect small print; the product shots use the real bottle renders.",
};

/**
 * Each scene is one line of the pitch script, and each beat is one press of the right arrow.
 * A scene has one beat for each part of its line that brings a change of the picture.
 */
export const sections: Section[] = [
  {
    id: "title",
    name: "Title",
    scenes: [{ id: "cover", speaker: null, ground: "cream", beats: [null], visual: { kind: "cover", logo, picture: fountain, surface: stone } }],
    facts: [],
  },
  {
    id: "hook",
    name: "Hook",
    scenes: [
      {
        id: "every-culture",
        speaker: "Brendan",
        ground: "white",
        beats: ["Every culture", "has a legend", "about a Fountain of Youth."],
        visual: { kind: "legendMap", land: worldLand, surface: stone, pins: legendPins, fountain },
      },
      {
        id: "legends",
        speaker: ["Sara", "Sam", "Brendan"],
        ground: "cream",
        beats: ["The Greeks had Hebe.", "Spain had Ponce de León.", "Japan had Yoro Falls."],
        visual: { kind: "legend", legends, surface: stone },
      },
      {
        id: "youth",
        speaker: "Christine",
        ground: "white",
        beats: ["But youth", "isn’t about age.", "It’s about exciting", "your inner child."],
        visual: { kind: "photo", frames: [{ art: photos.chalk }, { art: photos.jumpRope }, { art: photos.hopscotch }, { art: photos.grandmotherRope }] },
      },
      {
        id: "toilet-to-tap",
        speaker: "Brendan",
        ground: "white",
        beats: ["So instead of “toilet-to-tap”"],
        visual: { kind: "photo", frames: [{ art: photos.newspaper }] },
      },
      {
        id: "a-story",
        speaker: "Brendan",
        ground: "white",
        beats: ["We want to tell a more youthful and playful story."],
        visual: { kind: "photo", frames: [{ art: photos.family }] },
      },
      {
        id: "introducing",
        speaker: "Sara",
        ground: "white",
        beats: ["Introducing: Fountain of Youth."],
        visual: { kind: "reveal", backdrop: { art: products.lineup } },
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
      { text: "The newspaper is made up: The Daily Splash is not a real paper." },
      { text: "The postcards tell the legends as cultural stories. They are not photos of confirmed places." },
      { text: "Postcard pictures: Hebe by Élisabeth Vigée Le Brun (public domain), Ponce de León from a hand-coloured engraving, Yoro Falls from a photo. Check the licences of the engraving and the photo before the deck is shared." },
      { text: "The fountain on the first slide is an AI-generated image (Figma). Its water is animated in the deck." },
      { text: "The world map on the first slide is drawn from the Natural Earth land outlines (public domain), in the Equal Earth projection. A pin marks a culture, not an exact place." },
      ...pinFacts,
      aiPhotoNote,
    ],
  },
  {
    id: "social-ad",
    name: "Social ad",
    scenes: [{ id: "ad", speaker: null, ground: "white", beats: [null], visual: { kind: "video", video: media.socialAd } }],
    facts: [
      { text: "The ad is 15 seconds and vertical (9:16), for Instagram Reels and TikTok. It works with the sound off." },
      { text: "The video on this slide is blockout version 12. The final video replaces it." },
    ],
  },
  {
    id: "bottle",
    name: "Bottle",
    scenes: [
      {
        id: "vessel",
        speaker: "Sam",
        ground: "dark",
        beats: ["The water comes in a refillable clay vessel with", "limited edition artwork from each culture’s legend."],
        visual: {
          kind: "vessel",
          shots: [{ vessels: threeVessels }, { vessels: threeVessels, closeOnLabels: true }],
        },
      },
      {
        id: "sticker",
        speaker: "Alene",
        ground: "white",
        beats: ["The picture on every label", "is a peelable sticker,", "so kids can draw underneath."],
        visual: {
          kind: "sticker",
          ...stickerLabels,
          drawing: media.kidDrawing,
          steps: [
            { pose: "on", editions: 3 },
            { pose: "lifted", editions: 3 },
            { pose: "drawn", editions: 3 },
          ],
        },
      },
    ],
    facts: [
      { text: "The vessel is refillable earthenware. After the water is gone, it is a jug, a vase or a planter." },
      { text: "The three limited-edition labels are Greek (Hebe, vase painting), Spanish (Remedios Varo) and Japanese (Yoro Falls, Hokusai)." },
      { text: "The oval on each label is a sticker. Kids peel it off and draw in its place. Until a real child’s drawing arrives, a pencil marks the empty oval." },
      aiPhotoNote,
    ],
  },
  {
    id: "people",
    name: "People",
    scenes: [
      {
        id: "communities",
        speaker: "Brendan",
        ground: "white",
        beats: ["Our campaign is grounded in LA’s communities."],
        visual: { kind: "photo", frames: [{ art: photos.community }] },
      },
      {
        id: "mei",
        speaker: "Sara",
        ground: "white",
        beats: ["Mei", "discovers the brand at our real Fountains of Youth:"],
        visual: { kind: "persona", portrait: meiPortrait, scene: { art: photos.mei } },
      },
      {
        id: "artisans",
        speaker: "Sara",
        ground: "cream",
        beats: ["Built by local artisans", "representing the cultures", "the legends are from."],
        visual: { kind: "collage", cards: artisans, surface: stone },
      },
      {
        id: "lupe",
        speaker: "Sam",
        ground: "white",
        beats: ["Abuela Lupe", "discovers the brand when her granddaughter brings home a bottle she decorated at school."],
        visual: { kind: "persona", portrait: lupePortrait, scene: { art: photos.lupe } },
      },
    ],
    facts: [
      { text: "Mei and Abuela Lupe are our two audiences. Mei finds the brand at a Fountain of Youth; Abuela Lupe finds it through her granddaughter’s school." },
      { text: "Each Fountain of Youth pours purified reclaimed water, and anyone with a vessel refills for free. The communities named on the slides are candidates and are not contacted yet." },
      { text: "The vessels go to LAUSD classrooms as an arts project in spring 2027. LAUSD is not contacted yet." },
      { text: "The three artisans are recurring fictional campaign characters, not commissioned partners. The proposed communities are St. Sophia, a named venue, and Little Tokyo and Boyle Heights, neighbourhoods with no sites chosen yet." },
      aiPhotoNote,
    ],
  },
  {
    id: "home",
    name: "Home",
    scenes: [
      {
        id: "first-glass",
        speaker: "Christine",
        ground: "white",
        beats: ["They take the bottle home,", "pour the first glass for their family,"],
        visual: { kind: "photo", frames: [{ art: photos.bottleAtHome }, { art: photos.firstPour }] },
      },
      {
        id: "grow",
        speaker: "Christine",
        ground: "white",
        beats: ["then plant something in it", "and watch it grow."],
        visual: { kind: "photo", frames: [{ art: photos.planting }, { art: photos.plant }] },
      },
    ],
    facts: [aiPhotoNote],
  },
  {
    id: "close",
    name: "Close",
    scenes: [
      {
        id: "close",
        speaker: "Brendan",
        ground: "white",
        beats: [`This is ${talk.tagline}`, null],
        visual: { kind: "thanks", backdrop: closingShot, logo, family },
      },
    ],
    facts: [{ text: "The campaign launches in spring 2027, before the LADWP recycling plant opens at the end of 2027.", source: "Pando brief, Prompt 4" }],
  },
];
