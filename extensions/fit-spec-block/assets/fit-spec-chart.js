(() => {
const root = document.querySelector(".fit-spec-wrapper");
if (!root) return;

const theme = root.dataset.resolvedTheme || "apparel";
const starterMode = root.dataset.starterMode || "apparel";
const isBottoms = root.dataset.isBottoms === "true";
const starterTable = root.querySelector("[data-fsc-starter-table]");
const measureSub = root.querySelector("[data-fsc-measure-sub]");
const measureSvg = root.querySelector("[data-fsc-measure-svg]");
const measureSteps = root.querySelector("[data-fsc-measure-steps]");
const finderBox = root.querySelector("[data-fsc-finder]");

const badge = (x, y, n, bg) => `<circle cx="${x}" cy="${y}" r="9.5" fill="${bg}"/><text x="${x}" y="${y + 3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${n}</text>`;

const MEASURE_DIAGRAMS = {
apparel: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity="0.2"/></svg>`,
bottoms: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity="0.2"/></svg>`,
gloves: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity="0.2"/></svg>`,
helmets: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity="0.2"/></svg>`,
sandals: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity="0.2"/></svg>`,
footwear: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity="0.2"/></svg>`,
snow_boots: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity="0.2"/></svg>`,
snow: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" opacity="0.2"/></svg>`
};

const MEASURE_COPY = {
gloves: ["Measure your dominant hand with a flexible tape├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥do not include the thumb when measuring around the knuckles.", MEASURE_DIAGRAMS.gloves, [
["1. Palm Circumference:", "Wrap a measuring tape around the widest part of your palm just below the knuckles, excluding your thumb."],
["2. Hand Length:", "Measure straight from the crease at the base of your wrist to the tip of your middle finger."],
["3. Liner Allowance:", "If you wear thin merino liner gloves inside mittens or ski gloves, add ~0.5 cm to your measurement."]
]],
helmets: ["Wrap a soft tape measure around the widest part of your head just above your eyebrows and ears.", MEASURE_DIAGRAMS.helmets, [
["1. Head Circumference:", "Place the tape ~2 cm (0.8 in) above your eyebrows, passing just above the ears and around the back of the head."],
["2. Goggle & Brow Fit:", "Ensure the front brim sits ~1├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£2 fingers above your eyebrows so your field of view and goggles stay clear."],
["3. Dial & Liner Adjustment:", "If between sizes, size up for room to wear a thin balaclava, cycling cap, or beanie liner."]
]],
bindings: ["Match your snowboard boot US size directly to the binding chassis range├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥check heelcup and toe-ramp adjustability.", MEASURE_DIAGRAMS.snow_boots, [
["1. Boot-to-Binding Match:", "Use your actual snowboard boot size (not street shoe size) to select S, M, L, or XL."],
["2. Toe & Heel Overhang:", "Center your boot on the footbed so toe and heel overhang are balanced (~1.5├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£2 cm)."],
["3. Highback & Strap Fit:", "Ensure ankle and toe straps center cleanly across your boot without maxing out the ladders."]
]],

shorts: ["Measure around your natural waist and fullest hip, then check desired short inseam (5 in / 12.7 cm or 7├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£8 in / 17.8├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£20.3 cm).", MEASURE_DIAGRAMS.bottoms, [
["1. Waist:", "Wrap tape snugly around your waist where you wear shorts, keeping one finger of breathing room."],
["2. Hip / Thigh:", "Measure around the fullest part of your hips/seat and check thigh clearance for active movement."],
["3. Inseam:", "Measure from the crotch seam straight down the inner leg to where you want the hem to hit."]
]],
bottoms: ["Measure around your natural waist where bottoms sit, fullest hip, and from crotch seam down to ankle/hem for inseam.", MEASURE_DIAGRAMS.bottoms, [
["1. Waist:", "Measure around your natural waist or where the waistband sits without pinching."],
["2. Hip / Thigh:", "Measure around the widest part of your seat and upper thigh for comfort."],
["3. Inseam:", "Measure from the base of the crotch down to the bottom of the ankle/hem."]
]],
snow_boots: ["Stand on a flat surface in ride socks, measure heel-to-longest-toe in cm for Mondopoint, and check forefoot width/flex.", MEASURE_DIAGRAMS.snow_boots, [
["1. Mondo Foot Length:", "Place heel against a wall, mark your longest toe on paper, and measure in cm (that's your Mondo)."],
["2. Shell & Last Width:", "Compare your forefoot width against narrow, medium, or wide lasts so toes lightly brush the front without curling."],
["3. Cuff & Socks:", "Wear thin-to-medium merino socks├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥thick cotton socks bunch and hurt response."]
]],
ski_matrix: ["Find your height row on the left and follow across to your rider weight column├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥beginner/park riders lean 3├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£5 cm shorter, expert/powder skiers lean 3├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£5 cm longer.", MEASURE_DIAGRAMS.snow, [
["1. Height ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┬á├â┬ó├óΓÇÜ┬¼├óΓÇ₧┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇÜ├é┬¥ Weight Intersection:", "Match your standing height on the left with your weight along the top to get your baseline ski length in cm."],
["2. Chin-to-Forehead Check:", "A baseline ski typically lands between your chin and forehead when stood upright on snow."],
["3. Waist & Terrain Adjustment:", "Drop 3├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£5 cm for agile park/mogul turns; add 3├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£5 cm for high-speed carving and deep powder."]
]],
snowboard: ["Stand tall against a wall and measure floor to chin/nose, paired with rider weight and terrain.", MEASURE_DIAGRAMS.snow, [
["1. Board Length:", "Weight is the biggest factor for board flex and float├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥start in the rider weight range first."],
["2. Chin-to-Nose Reference:", "All-mountain boards usually stand between your chin and nose when upright."],
["3. Waist Width:", "Match waist width to your boot size so toes and heels don't drag in deep carves."]
]],
sandals: ["Measure bare feet standing flat├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥for sandals, slides, and clogs, your toes and heel should sit inside the contoured footbed lip without hanging over.", MEASURE_DIAGRAMS.sandals, [
["1. Footbed Length:", "Stand on paper with heel against a wall and measure to the tip of your longest toe."],
["2. Strap & Forefoot Width:", "Measure across the ball of your foot├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥size up if you have a high instep or wide forefoot."],
["3. Rim Clearance:", "Leave ~0.5 cm at the heel and toes so wet or sandy feet don't rub the outer edge."]
]],
slippers: ["Measure your bare foot or with your favorite cozy winter lounge socks├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥plush shearling linings feel snug at first and mold to your foot.", MEASURE_DIAGRAMS.footwear, [
["1. Heel-to-Toe Length:", "Stand with heel against a wall on a piece of paper and measure to the tip of your longest toe."],
["2. Plush Lining & Width:", "Fleece and shearling interiors add cozy loft├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥size up if you have wide feet or are between half sizes."],
["3. Heel Cup & Comfort Room:", "Leave ~0.5├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£1 cm of easy slip-on room so your heel sits cleanly inside the footbed."]
]],
footwear: ["Measure both feet late in the day while wearing the socks you plan to wear├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥always size up to match your longer foot.", MEASURE_DIAGRAMS.footwear, [
["1. Heel-to-Toe Length:", "Stand with weight evenly distributed, trace both feet, and measure heel to longest toe."],
["2. Forefoot Width:", "Measure across the widest part of the ball of your foot, especially for wide feet or trail/hiking socks."],
["3. Toe Room:", "Leave about a thumb's width (~1 cm / 0.4 in) in front of your longest toe├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥especially on downhill hikes or long runs."]
]],
apparel: ["Lay a well-fitting sweater, jacket, or shirt flat and measure across the chest pit-to-pit and from high shoulder point to bottom hem.", MEASURE_DIAGRAMS.apparel, [
["1. Chest Width:", "Measure straight across the chest just under the armholes (or double it for full circumference)."],
["2. Body Length:", "Measure from the highest point of the shoulder next to the collar straight down to the bottom hem."],
["3. Sleeve & Layering:", "Measure from shoulder seam to cuff├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥size up if you plan to layer over hoodies or mid-layers."]
]]
};

const mHint = `${starterMode || ""} ${theme || ""} ${document.title || ""} ${location.pathname || ""}`.toLowerCase(); const mKey = (starterMode && starterMode !== "apparel" && MEASURE_COPY[starterMode]) ? starterMode : /(boot|shoe|slipper|footwear)/.test(mHint) ? "footwear" : (theme === "snow_helmets") ? "helmets" : MEASURE_COPY[theme] ? theme : "apparel";
if (measureSub && measureSteps && MEASURE_COPY[mKey]) {
measureSub.textContent = MEASURE_COPY[mKey][0];
if (measureSvg) measureSvg.innerHTML = MEASURE_COPY[mKey][1];
measureSteps.innerHTML = MEASURE_COPY[mKey][2].map(([b, t]) => `<div class="fsc-measure-step"><strong>${b}</strong> ${t}</div>`).join("");
}

if (starterTable) {
const td = (cm, imp) => `<td data-val-cm="${cm}" data-val-in="${imp}">${cm}</td>`;
const tr = (g, cells) => `<tr${g ? ` data-gender="${g}"` : ""}>${cells.join("")}</tr>`;
if (starterMode === "gloves") {
const m = [["XS",17.8,7.0,17.2,6.8],["S",19.1,7.5,18.2,7.2],["M",20.3,8.0,19.2,7.6],["L",21.6,8.5,20.2,8.0],["XL",22.9,9.0,21.2,8.3],["XXL",24.1,9.5,22.2,8.7]];
const w = [["XS",15.9,6.3,15.8,6.2],["S",17.1,6.7,16.8,6.6],["M",18.4,7.2,17.8,7.0],["L",19.7,7.8,18.8,7.4],["XL",21.0,8.3,19.8,7.8]];
const mk = (g, arr) => arr.map(([s,pC,pI,lC,lI]) => tr(g, [`<td>${s}</td>`, td(`${pC.toFixed(1)} cm`, `${pI.toFixed(1)} in`), td(`${lC.toFixed(1)} cm`, `${lI.toFixed(1)} in`)])).join("");
starterTable.innerHTML = `<thead><tr><th>Size</th><th>Palm Circumference</th><th>Hand Length</th></tr></thead><tbody>${mk("mens", m)}${mk("womens", w)}</tbody>`;
} else if (starterMode === "helmets") {
const rowsH = [["XS",51,52,20.1,20.5],["S",53,55,20.9,21.7],["M",55,58,21.7,22.8],["L",58,60,22.8,23.6],["XL",60,62,23.6,24.4],["XXL",62,64,24.4,25.2]];
starterTable.innerHTML = `<thead><tr><th>Size</th><th>Head Circumference</th><th>Hat Size (US)</th></tr></thead><tbody>${rowsH.map(([s,c1,c2,i1,i2], idx) => tr("", [`<td>${s}</td>`, td(`${c1}├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£${c2} cm`, `${i1}├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£${i2} in`), `<td>${["6 3/8├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£6 1/2","6 5/8├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£6 7/8","6 7/8├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£7 1/4","7 1/4├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£7 1/2","7 1/2├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£7 3/4","7 3/4├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£8"][idx]}</td>`])).join("")}</tbody>`;
} else if (starterMode === "bindings") {
const bRows = [
["Small (S)","US 6 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 8","USW 6 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 8","24.0 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 26.0 Mondo","9.4 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 10.2 in"],
["Medium (M)","US 8.5 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 10.5","USW 8.5 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 11","26.5 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 28.5 Mondo","10.4 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 11.2 in"],
["Large (L)","US 10.5 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 13","USW 11.5+","28.5 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 31.0 Mondo","11.2 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 12.2 in"],
["X-Large (XL)","US 13 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 15","├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¥","31.0 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 33.0 Mondo","12.2 ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£ 13.0 in"]
];
starterTable.innerHTML = `<thead><tr><th>Binding Size</th><th>Men's Boot</th><th>Women's Boot</th><th>Boot Sole / Mondo</th></tr></thead><tbody>${bRows.map(([s,m,w,mo,imp]) => tr("", [`<td>${s}</td>`,`<td>${m}</td>`,`<td>${w}</td>`,td(mo, imp)])).join("")}</tbody>`;
} else if (starterMode === "ski_matrix") {
starterTable.classList.add("fsc-matrix-table");
const wts = [[32,70],[36,80],[41,90],[45,100],[50,110],[54,120],[59,130],[64,140],[68,150],[73,160],[77,170],[82,180],[86,190],[91,200],[95,210],[100,220]];
const matrix = [
["132 cm","4 ft 4 in",["129","130","130","130","131","131","131","","","","","","","","",""]],
["137 cm","4 ft 6 in",["","135","135","135","135","136","136","136","","","","","","","",""]],
["142 cm","4 ft 8 in",["","","140","140","140","140","141","141","141","","","","","","",""]],
["147 cm","4 ft 10 in",["","","145","145","145","145","146","146","146","146","","","","","",""]],
["152 cm","5 ft 0 in",["","","","150","150","150","150","150","151","151","151","","","","",""]],
["157 cm","5 ft 2 in",["","","","154","155","155","155","155","155","156","156","156","156","","",""]],
["163 cm","5 ft 4 in",["","","","","160","160","160","160","160","161","161","161","161","161","",""]],
["168 cm","5 ft 6 in",["","","","","","165","165","165","165","165","166","166","166","166","166",""]],
["173 cm","5 ft 8 in",["","","","","","170","170","170","170","170","170","171","171","171","171","171"]],
["178 cm","5 ft 10 in",["","","","","","","175","175","175","175","175","176","176","176","176","176"]],
["183 cm","6 ft 0 in",["","","","","","","","180","180","180","180","180","181","181","181","181"]],
["188 cm","6 ft 2 in",["","","","","","","","","185","185","185","185","185","186","186","186"]],
["193 cm","6 ft 4 in",["","","","","","","","","190+","190+","190+","190+","190+","190+","190+","190+"]]
];
starterTable.innerHTML = `<thead><tr><th class="fsc-sticky-col" data-val-cm="Height (cm)" data-val-in="Height (ft/in)">Height (cm)</th>${wts.map(([kg,lb]) => `<th data-kg="${kg}" data-lb="${lb}" data-val-cm="${kg} kg" data-val-in="${lb} lb">${kg} kg</th>`).join("")}</tr></thead><tbody>${matrix.map(([hCm,hIn,vals]) => tr("", [`<td class="fsc-sticky-col" data-hcm="${parseFloat(hCm)}" data-val-cm="${hCm}" data-val-in="${hIn}">${hCm}</td>`, ...vals.map(v => `<td>${v || "├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£"}</td>`)])).join("")}</tbody>`;
} else if (starterMode === "pro_footwear") {
const isSnowB = theme === "snow_boots";
const isSlip = theme === "slippers";
const isSand = theme === "sandals";
const mens = [
["25.0","7","6","40",25.0,9.8,9.4,3.7],["25.5","7.5","6.5","40.5",25.4,10.0,9.5,3.7],["26.0","8","7","41",25.7,10.1,9.7,3.8],
["26.5","8.5","7.5","41.5",26.0,10.2,9.8,3.9],["27.0","9","8","42.5",26.7,10.5,10.0,3.9],["27.5","9.5","8.5","43",27.0,10.6,10.1,4.0],
["28.0","10","9","44",27.3,10.7,10.2,4.0],["28.5","10.5","9.5","44.5",27.9,11.0,10.4,4.1],["29.0","11","10","45",28.3,11.1,10.5,4.1],
["29.5","11.5","10.5","45.5",28.6,11.3,10.6,4.2],["30.0","12","11","46",29.0,11.4,10.7,4.2],["31.0","13","12","47",30.2,11.9,11.0,4.3],["32.0","14","13","48.5",31.0,12.2,11.2,4.4]
];
const womens = [
["22.0","5","3","35.5",22.0,8.7,8.4,3.3],["22.5","5.5","3.5","36",22.5,8.9,8.5,3.3],["23.0","6","4","36.5",23.0,9.1,8.6,3.4],
["23.5","6.5","4.5","37",23.5,9.3,8.8,3.5],["24.0","7","5","37.5",24.0,9.4,8.9,3.5],["24.5","7.5","5.5","38",24.5,9.6,9.0,3.5],
["25.0","8","6","38.5",25.0,9.8,9.1,3.6],["25.5","8.5","6.5","39",25.5,10.0,9.3,3.7],["26.0","9","7","40",26.0,10.2,9.4,3.7],
["26.5","9.5","7.5","40.5",26.5,10.4,9.6,3.8],["27.0","10","8","41",27.0,10.6,9.7,3.8],["28.0","11","9","42.5",28.0,11.0,9.9,3.9]
];
const buildRows = (g, list) => list.map(([mo,us,uk,eu,lCm,lIn,wCm,wIn]) => tr(g, [
`<td>${isSnowB ? mo : us}</td>`, `<td>${isSnowB ? us : uk}</td>`, `<td>${eu}</td>`,
td(`${lCm.toFixed(1)} cm`, `${lIn.toFixed(1)} in`), td(`${wCm.toFixed(1)} cm`, `${wIn.toFixed(1)} in`)
])).join("");
const c4 = isSand ? "Footbed Length" : "Foot Length";
const c5 = isSnowB ? "Last / Flex" : isSlip ? "Cozy Width" : isSand ? "Strap / Footbed Width" : "Forefoot Width";
starterTable.innerHTML = `<thead><tr><th>${isSnowB ? "Mondo" : "US Size"}</th><th>${isSnowB ? "US Size" : "UK Size"}</th><th>EU Size</th><th>${c4}</th><th>${c5}</th></tr></thead><tbody>${buildRows("mens", mens)}${buildRows("womens", womens)}</tbody>`;
} else if (starterMode === "shorts" || starterMode === "bottoms") {
const isSh = starterMode === "shorts";
const mW = [28,30,32,34,36,38,40,42], wW = [24,26,28,30,32,34];
const mIn = isSh ? [7,7,7,7,7,8,8,8] : [30,31,32,32,33,33,34,34];
const wIn = isSh ? [5,5,5,5,5,5] : [29,30,30,31,31,31];
const mRows = mW.map((w, i) => tr("mens", [td(`${(w*2.54).toFixed(1)} cm (${w} in)`, `${w} in`), td(`${((w+8)*2.54).toFixed(1)} cm`, `${(w+8).toFixed(1)} in`), td(`${(mIn[i]*2.54).toFixed(1)} cm`, `${mIn[i].toFixed(1)} in`)])).join("");
const wRows = wW.map((w, i) => tr("womens", [td(`${(w*2.54).toFixed(1)} cm (W${w})`, `W${w}`), td(`${((w+10)*2.54).toFixed(1)} cm`, `${(w+10).toFixed(1)} in`), td(`${(wIn[i]*2.54).toFixed(1)} cm`, `${wIn[i].toFixed(1)} in`)])).join("");
starterTable.innerHTML = `<thead><tr><th>Waist</th><th>Hip / Thigh</th><th>Inseam</th></tr></thead><tbody>${mRows}${wRows}</tbody>`;
} else if (starterMode === "snowboard") {
const m = [[152,116.0,"57-75 kg","125-165 lbs"],[156,120.0,"64-84 kg","140-185 lbs"],[159,122.5,"70-91 kg","155-200 lbs"],[162,125.0,"75-100 kg","165-220 lbs"],[165,127.5,"82-109 kg","180-240 lbs"],[168,130.0,"88-116 kg","195-255 lbs"]];
const w = [[140,106.5,"43-57 kg","95-125 lbs"],[144,110.0,"48-64 kg","105-140 lbs"],[148,113.0,"52-68 kg","115-150 lbs"],[152,116.0,"57-75 kg","125-165 lbs"],[156,119.5,"64-82 kg","140-180 lbs"]];
const mk = (g, arr) => arr.map(([l,e,kg,lb]) => tr(g, [td(`${l} cm`, `${(l/2.54).toFixed(1)} in`), td(`${e.toFixed(1)} cm`, `${(e/2.54).toFixed(1)} in`), td(kg, lb)])).join("");
starterTable.innerHTML = `<thead><tr><th>Length</th><th>Eff. Edge</th><th>Rider Wt.</th></tr></thead><tbody>${mk("mens", m)}${mk("womens", w)}</tbody>`;
} else {
const m = [["XS",49.5,66.5],["S",52.2,69.2],["M",55.2,71.2],["L",58.2,74.2],["XL",62.2,76.2],["XXL",66.0,78.7],["3XL",69.9,81.3]];
const w = [["XS",44.5,61.0],["S",47.0,63.5],["M",49.5,66.0],["L",53.3,68.6],["XL",57.2,71.1],["XXL",61.0,72.4],["3XL",64.8,74.0]];
const mk = (g, arr) => arr.map(([s,c,l]) => tr(g, [`<td>${s}</td>`, td(`${c.toFixed(1)} cm`, `${(c/2.54).toFixed(1)} in`), td(`${l.toFixed(1)} cm`, `${(l/2.54).toFixed(1)} in`)])).join("");
starterTable.innerHTML = `<thead><tr><th>Size</th><th>Chest Width</th><th>Body Length</th></tr></thead><tbody>${mk("mens", m)}${mk("womens", w)}</tbody>`;
}
}

const backdrop = root.querySelector("[data-fsc-backdrop]");
const openBtn = root.querySelector("[data-fsc-open]");
const closeBtn = root.querySelector("[data-fsc-close]");
const measureToggleBtn = root.querySelector("[data-fsc-measure-toggle]");
const backChartBtn = root.querySelector("[data-fsc-back-chart]");
const measurePanel = root.querySelector("[data-fsc-measure-panel]");
const chartView = root.querySelector("[data-fsc-chart-view]");
const genderBtns = root.querySelectorAll(".fsc-gender-btn");
const unitBtns = root.querySelectorAll(".fsc-unit-btn");
const pills = root.querySelectorAll(".fsc-pill");
const tableEl = root.querySelector(".fsc-table");
const rows = root.querySelectorAll(".fsc-table tbody tr");

let currentUnit = root.dataset.defaultUnit === "in" ? "in" : "cm";
let currentGender = root.dataset.defaultGender === "womens" ? "womens" : "mens";
let showingMeasure = false;
let prevDocOverflow = "";

const isSnowBoardOrSki = (theme === "snowboard" && starterMode !== "bindings") || starterMode === "ski_matrix";
const isFootTheme = theme === "shoes" || theme === "boots" || theme === "snow_boots" || theme === "slippers" || theme === "sandals" || starterMode === "bindings";

if (finderBox) {
if (isSnowBoardOrSki) {
finderBox.innerHTML = `<div class="fsc-finder-row"><span class="fsc-finder-title">Find My Size:</span><input type="number" step="any" class="fsc-finder-input" data-fsc-in1 placeholder="Height"><input type="number" step="any" class="fsc-finder-input fsc-finder-input-sm" data-fsc-in1b placeholder="in" hidden><input type="number" step="any" class="fsc-finder-input" data-fsc-in2 placeholder="Weight"><select class="fsc-finder-select" data-fsc-pref><option value="-1">Park / Playful</option><option value="0" selected>All-Mountain</option><option value="1">Freeride / Powder</option></select><button type="button" class="fsc-finder-btn" data-fsc-calc>Match</button></div><div class="fsc-finder-result" data-fsc-res hidden></div>`;
} else if (starterMode === "gloves" || starterMode === "helmets") {
finderBox.innerHTML = `<div class="fsc-finder-row"><span class="fsc-finder-title">Find My Size:</span><input type="number" step="any" class="fsc-finder-input" data-fsc-in1 placeholder="Measure"><select class="fsc-finder-select" data-fsc-pref><option value="-0.4">Snug Fit</option><option value="0" selected>Standard Fit</option><option value="0.6">Roomy / Liner Fit</option></select><button type="button" class="fsc-finder-btn" data-fsc-calc>Match</button></div><div class="fsc-finder-result" data-fsc-res hidden></div>`;
} else if (isFootTheme) {
const opt1 = theme === "slippers" ? "Barefoot / Snug" : theme === "sandals" ? "Exact Rim Fit" : "Snug / Performance";
const opt3 = theme === "slippers" ? "Plush Lining / Cozy Socks" : theme === "sandals" ? "Wide Strap / Roomy" : "Thick Socks / Roomy";
finderBox.innerHTML = `<div class="fsc-finder-row"><span class="fsc-finder-title">Find My Size:</span><input type="number" step="any" class="fsc-finder-input" data-fsc-in1 placeholder="Foot length"><select class="fsc-finder-select" data-fsc-pref><option value="-0.3">${opt1}</option><option value="0" selected>Standard Fit</option><option value="0.5">${opt3}</option></select><button type="button" class="fsc-finder-btn" data-fsc-calc>Match</button></div><div class="fsc-finder-result" data-fsc-res hidden></div>`;
} else {
finderBox.innerHTML = `<div class="fsc-finder-row"><span class="fsc-finder-title">Find My Size:</span><input type="number" step="any" class="fsc-finder-input" data-fsc-in1 placeholder="${isBottoms ? "Waist" : "Chest"}"><select class="fsc-finder-select" data-fsc-pref><option value="-1.5">Fitted / Slim</option><option value="0" selected>Regular Fit</option><option value="2.5">Relaxed / Layering</option></select><button type="button" class="fsc-finder-btn" data-fsc-calc>Match</button></div><div class="fsc-finder-result" data-fsc-res hidden></div>`;
}
}

const syncFinderPlaceholders = () => {
if (!finderBox) return;
const in1 = finderBox.querySelector("[data-fsc-in1]");
const in1b = finderBox.querySelector("[data-fsc-in1b]");
const in2 = finderBox.querySelector("[data-fsc-in2]");
if (isSnowBoardOrSki) {
const isImp = currentUnit === "in";
if (in1) { in1.placeholder = isImp ? "Feet (ft)" : "Height (cm)"; in1.classList.toggle("fsc-finder-input-sm", isImp); }
if (in1b) { in1b.hidden = !isImp; in1b.placeholder = "Inches (in)"; }
if (in2) in2.placeholder = isImp ? "Weight (lb)" : "Weight (kg)";
} else if (starterMode === "gloves") {
if (in1) in1.placeholder = currentUnit === "in" ? "Palm (in)" : "Palm (cm)";
} else if (starterMode === "helmets") {
if (in1) in1.placeholder = currentUnit === "in" ? "Head (in)" : "Head (cm)";
} else if (isFootTheme) {
if (in1) in1.placeholder = currentUnit === "in" ? "Foot (in)" : "Foot (cm)";
} else {
const lbl = isBottoms ? "Waist" : "Chest";
if (in1) in1.placeholder = currentUnit === "in" ? `${lbl} (in)` : `${lbl} (cm)`;
}
};

const clearHighlights = () => {
root.querySelectorAll(".is-best-row").forEach((el) => el.classList.remove("is-best-row"));
root.querySelectorAll(".is-best-cell").forEach((el) => el.classList.remove("is-best-cell"));
};

const runFinder = () => {
if (!finderBox || !tableEl) return;
const in1 = finderBox.querySelector("[data-fsc-in1]");
const in1b = finderBox.querySelector("[data-fsc-in1b]");
const in2 = finderBox.querySelector("[data-fsc-in2]");
const prefEl = finderBox.querySelector("[data-fsc-pref]");
const resEl = finderBox.querySelector("[data-fsc-res]");
const v1 = parseFloat(in1 && in1.value);
const v1b = parseFloat((in1b && in1b.value) || "0") || 0;
const pref = parseFloat((prefEl && prefEl.value) || "0");
if (!v1 || Number.isNaN(v1)) return;
clearHighlights();

if (starterMode === "ski_matrix") {
const v2 = parseFloat(in2 && in2.value);
if (!v2 || Number.isNaN(v2)) return;
const totalIn = v1 <= 8 ? (v1 * 12) + v1b : v1;
const hCm = currentUnit === "in" ? totalIn * 2.54 : v1;
const wKg = currentUnit === "in" ? v2 * 0.453592 : v2;
const bodyRows = Array.from(tableEl.querySelectorAll("tbody tr"));
let bestR = 0, bestRDiff = Infinity;
bodyRows.forEach((r, idx) => {
const rh = parseFloat(r.cells[0]?.dataset.hcm || "0");
const diff = Math.abs(rh - hCm);
if (diff < bestRDiff) { bestRDiff = diff; bestR = idx; }
});
const ths = Array.from(tableEl.querySelectorAll("thead th"));
let bestC = 1, bestCDiff = Infinity;
for (let c = 1; c < ths.length; c++) {
const wk = parseFloat(ths[c].dataset.kg || "0");
const diff = Math.abs(wk - wKg);
if (diff < bestCDiff) { bestCDiff = diff; bestC = c; }
}
const targetRow = bodyRows[bestR];
if (!targetRow) return;
let cell = targetRow.cells[bestC];
if (!cell || cell.textContent.trim() === "├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£") {
for (let offset = 1; offset < ths.length; offset++) {
const left = targetRow.cells[bestC - offset];
const right = targetRow.cells[bestC + offset];
if (left && left.textContent.trim() !== "├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£") { cell = left; break; }
if (right && right.textContent.trim() !== "├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£") { cell = right; break; }
}
}
if (cell) {
cell.classList.add("is-best-cell");
cell.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
const baseLen = parseInt(cell.textContent, 10) || 170;
const adjLen = baseLen + (pref * 4);
if (resEl) {
resEl.hidden = false;
resEl.innerHTML = `<span class="fsc-match-pill">Recommended: ~${adjLen} cm</span><span>Matrix baseline ${cell.textContent.trim()} cm (${targetRow.cells[0].textContent} / ${ths[bestC].textContent})</span>`;
}
}
return;
}

const targetCm = (currentUnit === "in" ? v1 * 2.54 : v1) + pref;
const visibleRows = Array.from(rows).filter((r) => !r.classList.contains("is-gender-hidden"));
let bestRow = null, bestDiff = Infinity;
visibleRows.forEach((r) => {
const idx = isFootTheme ? (r.cells.length >= 4 ? 3 : 1) : (isBottoms || theme === "snowboard" ? 0 : 1);
const raw = r.cells[idx]?.dataset.valCm || r.cells[idx]?.textContent || "";
const range = raw.match(/(\d+(?:\.\d+)?)\s*[├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓÇÜ┬¼├à┬í├âΓÇÜ├é┬¼├â╞Æ├óΓé¼┬ª├â┬ó├óΓÇÜ┬¼├àΓÇ£-]\s*(\d+(?:\.\d+)?)/);
const single = raw.match(/(\d+(?:\.\d+)?)/);
if (!single) return;
const num = range ? (parseFloat(range[1]) + parseFloat(range[2])) / 2 : parseFloat(single[1]);
const diff = Math.abs(num - targetCm);
if (diff < bestDiff) { bestDiff = diff; bestRow = r; }
});
if (bestRow) {
bestRow.classList.add("is-best-row");
bestRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
const label = Array.from(bestRow.cells).slice(0, 3).map((c) => c.textContent.trim()).join(" ├â╞Æ├åΓÇÖ├âΓÇá├óΓé¼Γäó├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó├â╞Æ├åΓÇÖ├âΓÇÜ├é┬ó├â╞Æ├é┬ó├â┬ó├óΓé¼┼í├é┬¼├âΓÇª├é┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬¼├â╞Æ├åΓÇÖ├â┬ó├óΓÇÜ┬¼├à┬í├â╞Æ├óΓé¼┼í├âΓÇÜ├é┬ó ");
if (resEl) {
resEl.hidden = false;
resEl.innerHTML = `<span class="fsc-match-pill">Best Match</span><span>${label}</span>`;
}
}
};

if (finderBox) {
const calcBtn = finderBox.querySelector("[data-fsc-calc]");
if (calcBtn) calcBtn.addEventListener("click", runFinder);
finderBox.querySelectorAll("input").forEach((inp) => {
inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); runFinder(); } });
});
}

if (starterMode === "ski_matrix" && tableEl) {
const clearCross = () => tableEl.querySelectorAll(".is-crosshair").forEach((el) => el.classList.remove("is-crosshair"));
tableEl.addEventListener("mouseover", (e) => {
const cell = e.target.closest("td, th");
if (!cell) return;
clearCross();
const colIdx = cell.cellIndex;
const row = cell.parentElement;
if (row && row.parentElement.tagName === "TBODY") Array.from(row.cells).forEach((c) => c.classList.add("is-crosshair"));
if (colIdx > 0) tableEl.querySelectorAll("tr").forEach((r) => { if (r.cells[colIdx]) r.cells[colIdx].classList.add("is-crosshair"); });
});
tableEl.addEventListener("mouseleave", clearCross);
}

const setBackdropOpen = (isOpen) => {
if (!backdrop) return;
backdrop.hidden = !isOpen;
if (isOpen) {
prevDocOverflow = document.documentElement.style.overflow;
document.documentElement.style.overflow = "hidden";
} else {
document.documentElement.style.overflow = prevDocOverflow;
}
};

const setMeasureView = (open) => {
showingMeasure = Boolean(open);
if (measurePanel) measurePanel.hidden = !showingMeasure;
if (chartView) chartView.hidden = showingMeasure;
if (measureToggleBtn) {
measureToggleBtn.classList.toggle("is-active", showingMeasure);
measureToggleBtn.setAttribute("aria-expanded", String(showingMeasure));
}
};

const shiftMetricText = (str, deltaCm) => String(str || "").replace(/(-?\d+(?:\.\d+)?)(\s*cm\b)/i, (_, n, u) => `${Math.max(0, parseFloat(n) + deltaCm).toFixed(1)}${u}`);
const shiftImperialText = (str, deltaIn) => String(str || "").replace(/(-?\d+(?:\.\d+)?)(\s*in\b)/i, (_, n, u) => `${Math.max(0, parseFloat(n) + deltaIn).toFixed(1)}${u}`);
const shiftUsShoeSize = (str, toW) => !toW ? str : String(str || "").replace(/\bUS\s*(\d+(?:\.\d+)?)\b/gi, (_, n) => { const x = parseFloat(n) + 1.5; return `USW ${Number.isInteger(x) ? x : x.toFixed(1)}`; });

const applyUnit = (unit) => {
currentUnit = unit === "in" ? "in" : "cm";
unitBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.unit === currentUnit));
root.querySelectorAll("[data-val-cm]").forEach((el) => {
const val = currentUnit === "in" ? el.dataset.valIn : el.dataset.valCm;
if (val) el.textContent = val;
});
pills.forEach((p) => {
if (p.dataset.pill === "all") return;
const lbl = currentUnit === "in" ? p.dataset.labelIn : p.dataset.labelCm;
if (lbl) p.textContent = lbl;
});
syncFinderPlaceholders();
};

const applyGender = (gender) => {
currentGender = gender === "womens" ? "womens" : "mens";
genderBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.gender === currentGender));
clearHighlights();
const tagged = Array.from(rows).filter((r) => Boolean(r.dataset.gender));
if (tagged.length > 0) {
const match = tagged.filter((r) => r.dataset.gender === currentGender);
rows.forEach((r) => r.classList.toggle("is-gender-hidden", Boolean(r.dataset.gender) && match.length > 0 && r.dataset.gender !== currentGender));
applyUnit(currentUnit);
return;
}
const toW = currentGender === "womens";
const d2 = isFootTheme ? -1.7 : theme === "snowboard" ? -8.0 : -5.1;
const d3 = isFootTheme ? -0.6 : theme === "snowboard" ? -6.0 : -5.1;
rows.forEach((r) => {
r.querySelectorAll("td[data-val-cm]").forEach((td, idx) => {
if (!td.dataset.origCm) { td.dataset.origCm = td.dataset.valCm || ""; td.dataset.origIn = td.dataset.valIn || ""; }
if (!toW) { td.dataset.valCm = td.dataset.origCm; td.dataset.valIn = td.dataset.origIn; return; }
if (idx === 0) {
td.dataset.valCm = shiftUsShoeSize(shiftMetricText(td.dataset.origCm, theme === "snowboard" ? -10.0 : -5.1), true);
td.dataset.valIn = shiftUsShoeSize(shiftImperialText(td.dataset.origIn, theme === "snowboard" ? -3.9 : -2.0), true);
} else if (idx === 1) {
td.dataset.valCm = shiftMetricText(td.dataset.origCm, d2);
td.dataset.valIn = shiftImperialText(td.dataset.origIn, d2 / 2.54);
} else {
td.dataset.valCm = shiftMetricText(td.dataset.origCm, d3);
td.dataset.valIn = shiftImperialText(td.dataset.origIn, d3 / 2.54);
}
});
});
applyUnit(currentUnit);
};

if (measureToggleBtn) measureToggleBtn.addEventListener("click", () => setMeasureView(!showingMeasure));
if (backChartBtn) backChartBtn.addEventListener("click", () => setMeasureView(false));
genderBtns.forEach((b) => b.addEventListener("click", () => { setMeasureView(false); applyGender(b.dataset.gender); }));
unitBtns.forEach((b) => b.addEventListener("click", () => applyUnit(b.dataset.unit)));
pills.forEach((p) => p.addEventListener("click", () => {
pills.forEach((x) => x.classList.remove("is-active"));
p.classList.add("is-active");
const t = p.dataset.pill;
rows.forEach((r) => r.classList.toggle("is-dimmed", t !== "all" && r.dataset.rowIndex !== t));
}));

applyGender(currentGender);
if (openBtn && backdrop) openBtn.addEventListener("click", () => { setMeasureView(false); setBackdropOpen(true); });
if (closeBtn && backdrop) closeBtn.addEventListener("click", () => setBackdropOpen(false));
if (backdrop) backdrop.addEventListener("click", (e) => { if (e.target === backdrop) setBackdropOpen(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && backdrop && !backdrop.hidden) setBackdropOpen(false); });
})();
