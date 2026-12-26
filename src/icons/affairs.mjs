// 器と小さな絵の組の続き(保険、費用、修理、交換、ニュース、通知、申請書、施錠、特売、教室)。書式は vignettes.mjs と同じ
import { box, disc, draw, fill, filled, hide, line, outline } from "../parts.mjs";
import { CORNER_BELL, CORNER_PEN } from "../shapes.mjs";
import { engraved, placedGlyph } from "../glyphs.mjs";
import { each } from "./vignettes.mjs";

const CANOPY = filled("M2 9.5a10 7.5 0 0 1 20 0c-1.2-1.5-3.8-1.5-5 0-1.2-1.5-3.8-1.5-5 0-1.2-1.5-3.8-1.5-5 0-1.2-1.5-3.8-1.5-5 0Z", "12 6");
export const insured = each(
  "insured",
  "car house user paw plane smartphone medical bus ship train tent sailboat drone laptop camera bag gem ring watch shop factory office cat dog tooth heart school soccer gift truck tractor suitcase flame wheelchair stroller bone snow bicycle excavator cow calendar window ropeway solarpanel bridge guitar tire horse sheep motorcycle scooter van crane rain wave jacket necklace painting brain heartbeat desk bento dish handset virus lifebuoy banknote heater mirror cube rugby sunglasses family blood ricecooker bee surfboard outlet iceskate shuttlecock",
  (name, _, item) => [`${item}の保険`, "未加入", "加入中", CANOPY + placedGlyph(name, 12, 16.6, 1.15)],
);

// 円の記号が、支払うと硬貨になる
const PRICE = "M14.2 13.4L17.2 17.2L20.2 13.4M17.2 17.2V21.2M14.7 18.6H19.7";
const COIN = fill(disc(17.2, 17.2, 5.8) + outline(PRICE), "17.2 17.2") + hide(line(PRICE));
export const costs = each(
  "cost",
  "train fork house bolt wifi medical bus car plane gas drop flame smartphone shirt book school paw cup beer film game music gift pill tooth scissors lipstick bottle bed parking trash bag dumbbell soccer washer sofa wrench hammer flower cat dog glasses shoe hat umbrella tent ship truck taxi globe server cloud chat briefcase printer mail camera heart church stroller wheelchair syringe icecream cake burger onigiri bicycle cart toothbrush toiletpaper sweater highheel swimsuit steak ropeway excavator window calendar solarpanel winebottle guitar tire keyboard lungs kimono sushi ramen bento cocktail jacket towel motorcycle scooter van crane rain desk bookshelf curtain painting heartbeat horse dish salt heater kettle basket handset virus wheat ribbon cube layers trend ricecooker shrimp orange newspaper family blood outlet tissue sunglasses surfboard oden nut paperplane",
  (name, ja) => [`${ja}の費用`, "未払い", "支払済み", placedGlyph(name, 6.7, 6.8, 1.1) + COIN],
);

const SPANNER = filled("M21.4 13.4a3.8 3.8 0 0 1-4.9 4.3l-3.8 3.8a1.6 1.6 0 0 1-2.3-2.3l3.8-3.8a3.8 3.8 0 0 1 4.3-4.9l-2 2.2.4 2 2 .4Z", "16 16");
export const repairs = each(
  "repair",
  "car smartphone laptop house shoe watch tv fridge washer camera glasses bag umbrella door faucet toilet aircon printer bus train ship plane piano guitar chair sofa lamp microwave key lock ring tire tooth shirt helicopter tractor battery wifi router server robot drone headphones speaker radio stairs elevator game shower bath roller brickwall fence clock mouse keyboard joystick bicycle toaster fan window excavator forklift submarine trumpet telescope microscope drill bridge solarpanel windturbine ropeway highheel sweater barcode drum vinyl motorcycle scooter van crane curtain desk bookshelf sewingmachine jacket button necklace dish painting sandal hanger heater mirror handset kettle basket sunglasses ricecooker outlet switch flashlight surfboard iceskate link nut boxingglove",
  (name, _, item) => [`${item}の修理`, "修理待ち", "直った", placedGlyph(name, 6.8, 7, 1.15) + SPANNER],
);

const OFFER = line("M3 4h17M17 1l3 3-3 3M21 20h.01M16 20h.01M11 20h.01M6 20h.01"), RETURNED = draw("M21 20H4M7 17l-3 3 3 3");
export const swaps = each(
  "swap",
  "car book shirt battery tire coupon shoe bag game music card key gift teddy watch ring glasses smartphone laptop camera dress hat stamp page yen gem puzzle bulb drop cookie chocolate flower plug house bottle baseball vinyl cassette medal pawn dice idcard toothbrush toiletpaper bicycle sweater highheel corn calendar sprout guitar kimono window spoon underwear jacket desk curtain towel button bento motorcycle scooter van painting sandal thread ribbon basket banknote cube layers handset kettle feather sunglasses sdcard orange newspaper pricetag shuttlecock surfboard iceskate boxingglove link tissue",
  (name, _, item) => [`${item}を交換する`, "申し込み中", "交換成立", OFFER + RETURNED + placedGlyph(name, 12, 12, 0.95)],
);

export const newsTopics = each(
  "news",
  "soccer sun chart globe film flask music game car house yen medical plane train cloud snow umbrella fish leaf paw heart star trophy baseball basketball tennis golf school factory shop bank scales robot chip smartphone rocket satellite fork cup shirt lipstick book palette flame volcano tornado mountain ship bolt bug shield user crown tractor office church bicycle cow elephant shark sprout corn cart telescope microscope testtube windturbine solarpanel submarine bridge pumpkin steak guitar sunrise wind lungs brush camera horse ramen motorcycle van crane planet comet rain wave painting brain heartbeat dinosaur jacket trend virus wheat ballot rugby banknote piechart quote cube heater shuttlecock surfboard iceskate boxingglove family koala fox bee blood pagoda tunnel thumbsup link pricetag shrimp orange",
  (name, ja) => [`${ja}のニュース`, "未読", "既読", engraved(box(2, 3, 20, 18, 1.5), name, 8.4, 14.4, 0.85, "M6 7H18M15.5 12H18M15.5 16H18")],
);

export const notifications = each(
  "notify",
  "sun train car trash drop washer bus plane ship cloud umbrella snow flame bolt wifi battery pill syringe tooth cup fork cake gift heart star flag book school shop gas parking bed bath door key camera chat yen coupon music film game soccer paw cat dog flower leaf moon tornado volcano dumbbell shoe fish siren cctv baseball onsen ufo calendar cart bicycle foot toothbrush toaster toiletpaper window sprout telescope wind sunrise stopwatch steak knife rain wave heartbeat brain bento ramen motorcycle van campfire planet comet towel horse curtain dish sewingmachine virus trend handset ballot kettle quote eyedrop heater lifebuoy banknote basket newspaper ricecooker family blood paperplane link pricetag thumbsup bee tunnel outlet shuttlecock paperclip",
  (name, ja) => [`${ja}を知らせる`, "通知しない", "通知する", placedGlyph(name, 7, 7.2, 1.2) + CORNER_BELL],
);

const FORM = line("M9 21H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M6 17h3");
export const applications = each(
  "apply",
  "house car passport heart school shop user bottle stroller wheelchair paw dog medical pill bed plane ship train parking tent drop gas bolt flame trash tree flower factory office bank yen card idcard book film music soccer fish tractor drone church bone tooth globe key hammer beer cigarette calendar bicycle excavator bridge solarpanel windturbine cow sprout signpost window drill winebottle bomb brickwall motorcycle scooter van crane horse sheep desk painting dish jacket bento brain heartbeat ballot banknote handset lifebuoy cube cursor rugby family surfboard boxingglove iceskate shuttlecock newspaper blood outlet link bee",
  (name, ja) => [`${ja}の申請書`, "記入前", "提出済み", FORM + placedGlyph(name, 10.5, 8.6, 0.9) + CORNER_PEN],
);

export const locks = each(
  "lock",
  "car house door smartphone laptop safe camera wifi cloud server database folder card wallet mail chat page film music game key user suitcase bag briefcase office shop school tv cctv battery bolt drop gas shower toilet bed bank bus truck ship plane pill bottle gem gift cookie robot calendar cart bicycle window excavator treasure keyboard mouse knife barcode motorcycle scooter van desk bookshelf painting necklace jacket curtain brain dish layers cube cursor handset banknote heater ballot quote piechart link sdcard outlet switch newspaper paperclip grid paperplane family pricetag",
  (name, _, item) => [`${item}のロック`, "開いている", "施錠中", line("M7 10V6.5a5 5 0 0 1 9.4-2.4") + draw("M16.4 4.1a5 5 0 0 1 .6 2.4V10") + engraved(box(2, 10, 20, 12, 2), name, 12, 16, 0.85)],
);

// 16 の角をもつ値引きの印
const BURST = `M${Array.from({ length: 32 }, (_, i) => [Math.sin, (a) => -Math.cos(a)].map((f) => Number((12 + f((i * Math.PI) / 16) * (i % 2 ? 8.8 : 10.5)).toFixed(2))).join(" ")).join("L")}Z`;
export const sales = each(
  "sale",
  "fish shirt tv apple bread shoe bag hat dress lipstick watch ring gem cake donut icecream cup beer winebottle glass burger pizza sushi onigiri chicken egg milk cheese carrot tomato banana grape strawberry watermelon flower smartphone laptop camera headphones game book fridge washer sofa bed lamp car tent soccer teddy pill bottle plane bus glasses perfume popcorn cookie chocolate candy cow squid corn eggplant pumpkin broccoli chili onion shell pudding pancake steak sweater skirt swimsuit highheel spoon knife toaster fan toothbrush toiletpaper underwear bicycle telescope drill cart calendar juice cupcake lollipop lemon pear pig guitar tire kimono mitten boots ramen waffle peach radish cocktail honey salt bento jacket sandal necklace towel hanger sewingmachine thread button desk bookshelf curtain motorcycle painting basket ribbon kettle heater mirror wheat peanut feather lifebuoy rugby cube sunglasses shrimp orange ricecooker sdcard shuttlecock surfboard iceskate boxingglove apron nut tissue flashlight oden newspaper",
  (name, _, item) => [`${item}の特売`, "予告", "開催中", engraved(BURST, name, 12, 12, 1)],
);

const LEGS = line("M8 16l-2 6M16 16l2 6");
export const classes = each(
  "class",
  "piano pot swimmer pen globe flower guitar drum music palette scissors book chart flask code robot yen heart runner tennis golf soccer basketball baseball dumbbell bread cake onigiri sushi cup teapot winebottle camera film mic lipstick shirt kimono car paw dog pawn calculator hammer leaf star brush clock laptop keyboard trumpet telescope microscope testtube bicycle swimsuit knife steak pancake drill sprout foot calendar vinyl mouse sailboat horse ramen waffle cocktail bento sewingmachine thread motorcycle easel painting brain heartbeat planet wave necklace campfire feather quote cube ribbon rugby whistle layers trend cursor crop wheat kettle shuttlecock surfboard iceskate boxingglove apron family ricecooker shrimp newspaper paperplane link grid bee",
  (name, ja) => [`${ja}の教室`, "募集中", "開講中", LEGS + engraved(box(2, 2, 20, 14, 1), name, 12, 9, 0.95)],
);
