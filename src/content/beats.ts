import type { ArtisanCard, Asset, Frame, Legend, Section, TeamMember, VideoAsset } from "./types";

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


const products = {
  lineup: approved("products/courtyard-lineup", "The three bottles stand side by side on a stone ledge in a sunny courtyard"),
  closing: approved("products/closing-product", "The three bottles stand by a glass of water on a stone ledge in warm light"),
  windowsill: approved("products/windowsill-vase", "The Japanese bottle holds a plant cutting on a sunlit windowsill"),
};

const photos = {
  chalk: campaign("inner-child-chalk", "A girl draws on the screen with chalk while children play hopscotch in a park behind her"),
  newspaper: campaign("newspaper-toilet-water", "A made-up front page with the headline Introducing toilet water, over a toilet and a big drop of water"),
  family: campaign("family-candid", "A family laughs together at the dinner table"),
  community: campaign("la-artisan-community", "The three artisans smile at the camera in front of a collage of Los Angeles"),
  mei: campaign("mei-discovers-fountain", "Mei photographs a tiled fountain in Little Tokyo, her bottle in her other hand"),
  lupe: campaign("lupe-homecoming", "Abuela Lupe, delighted, as her granddaughter shows her the bottle she decorated at school"),
  classroom: campaign("classroom-drawing", "Children draw on the bottles at a classroom table"),
  firstPour: campaign("family-first-pour", "Abuela Lupe pours the first glass from the bottle for her granddaughter"),
  plant: campaign("plant-growth-closeup", "A plant grows from the bottle while Abuela Lupe and her granddaughter look on"),
};

/** The three artisans, from left to right on the slide, in the order of the legends. */
const artisans: ArtisanCard[] = [
  { studio: campaign("greek-artisan-studio", "The Greek artisan paints olive tiles in her studio"), place: "St. Sophia" },
  { studio: campaign("spanish-artisan-studio", "The Spanish artisan paints geometric tiles in his studio"), place: "Boyle Heights" },
  { studio: campaign("japanese-artisan-studio", "The Japanese artisan paints waterfall tiles in her studio"), place: "Little Tokyo" },
];

const media = {
  hebeArt: delivered("/media/label-greek-oval.webp", "Greek label art", "Sara", "Hebe pours water from a jug for an old man, in the style of a Greek vase painting"),
  socialAd: {
    src: "/media/social-ad-blockout-v12.mp4",
    needs: "Final 15 s social ad",
    from: "Brendan",
    alt: "The 15 second social ad: four LA families share one clay vessel",
    standIn: true,
    seconds: 15,
    hasSound: false,
  } satisfies VideoAsset,
  vesselGreek: delivered("/media/approved/products/greek.webp", "Final bottle render, Greek label", "Sam", "The clay vessel with the Greek edition label"),
  vesselSpanish: delivered("/media/approved/products/spanish.webp", "Final bottle render, Spanish label", "Sam", "The clay vessel with the Spanish edition label"),
  vesselJapanese: delivered("/media/approved/products/japanese.webp", "Final bottle render, Japanese label", "Sam", "The clay vessel with the Japanese edition label"),
  labelGreek: delivered("/media/label-greek.webp", "Greek label", "Sara", "The Greek edition label: Hebe pours water for an old man, in a cream oval on turquoise glaze"),
  labelSpanish: delivered("/media/label-spanish.webp", "Spanish label", "Sara", "The Spanish edition label"),
  labelJapanese: delivered("/media/label-japanese.webp", "Japanese label", "Sara", "The Japanese edition label"),
  kidDrawing: awaited("A real drawing by a child, for the oval of the label", "Brendan", "A child’s drawing in the oval of the label"),
};


/** The label in front has the sticker. Its oval picture is the sticker that comes off. */
const stickerLabels = { front: media.labelGreek, sticker: media.hebeArt, behind: [media.labelSpanish, media.labelJapanese] };

const closingShot: Frame = { art: products.closing };

const aiPhotoNote = {
  text: "The photos of people are AI-generated campaign stand-ins from the approved image package. Replace them with photos of real LA families before the campaign runs. Their bottles can have imperfect small print; the product shots use the real bottle renders.",
};

/**
 * Each scene is one line of the pitch script, and each beat is one click. A scene has more than one beat only where
 * the picture changes on the click: the legends, the sticker, and the slogan turning into the thanks.
 */
export const sections: Section[] = [
  {
    id: "hook",
    name: "Hook",
    scenes: [
      {
        id: "every-culture",
        speaker: "Brendan",
        ground: "white",
        beats: ["Every culture has a legend about a Fountain of Youth."],
        visual: { kind: "fountain", photo: fountain },
      },
      {
        id: "legends",
        speaker: ["Sara", "Sam", "Alene"],
        ground: "cream",
        beats: ["The Greeks had Hebe.", "Spain had Ponce de León.", "Japan had Yoro Falls."],
        visual: { kind: "legend", legends, surface: stone },
      },
      {
        id: "youth",
        speaker: "Christine",
        ground: "white",
        beats: ["But youth isn’t about age. It’s about exciting your inner child."],
        visual: { kind: "photo", frames: [{ art: photos.chalk }] },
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
        ground: "white",
        beats: ["The water comes in a refillable clay vessel with limited edition artwork from each culture’s legend."],
        visual: {
          kind: "vessel",
          shots: [{ vessels: [media.vesselSpanish, media.vesselGreek, media.vesselJapanese] }],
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
      {
        id: "reuse",
        speaker: "Christine",
        ground: "white",
        beats: ["Reuse the bottle as a jug, vase, decoration, and more."],
        visual: { kind: "photo", frames: [{ art: products.windowsill }] },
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
        beats: ["Mei discovers the brand at our real Fountains of Youth:"],
        visual: { kind: "photo", frames: [{ art: photos.mei }] },
      },
      {
        id: "artisans",
        speaker: "Sara",
        ground: "cream",
        beats: ["Built by local artisans representing the cultures the legends are from."],
        visual: { kind: "collage", cards: artisans, surface: stone },
      },
      {
        id: "lupe",
        speaker: "Sam",
        ground: "white",
        beats: ["Abuela Lupe discovers the brand when her granddaughter brings home a bottle she decorated at school."],
        visual: { kind: "photo", frames: [{ art: photos.lupe }] },
      },
      {
        id: "students",
        speaker: "Alene",
        ground: "white",
        beats: ["Students had drawn what joy looked like in their cultures."],
        visual: { kind: "photo", frames: [{ art: photos.classroom }] },
      },
    ],
    facts: [
      { text: "Mei and Abuela Lupe are our two audiences. Mei finds the brand at a Fountain of Youth; Abuela Lupe finds it through her granddaughter’s school." },
      { text: "Each Fountain of Youth pours purified reclaimed water, and anyone with a vessel refills for free. The communities named on the slides are candidates and are not contacted yet." },
      { text: "The vessels go to LAUSD classrooms as an arts project in spring 2027. LAUSD is not contacted yet." },
      { text: "The three artisans are recurring fictional campaign characters, not commissioned partners. Their pins name the proposed communities: St. Sophia is a named venue; Little Tokyo and Boyle Heights are neighbourhoods, with no sites chosen yet." },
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
        beats: ["They take the bottle home, pour the first glass for their family,"],
        visual: { kind: "photo", frames: [{ art: photos.firstPour }] },
      },
      {
        id: "grow",
        speaker: "Christine",
        ground: "white",
        beats: ["then plant something in it and watch it grow."],
        visual: { kind: "photo", frames: [{ art: photos.plant }] },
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
        visual: { kind: "thanks", backdrop: closingShot, logo },
      },
    ],
    facts: [{ text: "The campaign launches in spring 2027, before the LADWP recycling plant opens at the end of 2027.", source: "Pando brief, Prompt 4" }],
  },
];
