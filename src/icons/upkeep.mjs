// 器と小さな絵の組の続き(注意、電源、残量、温度、掃除、充電、行き先、AI の支援)。書式は vignettes.mjs と同じ
import { disc, draw, fill, filled, filledCircle, hide, line, move, outline, rect, solid, star } from "../parts.mjs";
import { engraved, placedGlyph } from "../glyphs.mjs";
import { each } from "./vignettes.mjs";

const TRIANGLE = "M10.3 3.2a2 2 0 0 1 3.4 0l8.6 15a2 2 0 0 1-1.7 3H3.4a2 2 0 0 1-1.7-3Z";
export const cautions = each(
  "caution",
  "car bus train truck bird dog cat fish crab frog snail pig flame drop snow bolt wind fork scissors saw door stairs elevator soccer kite baseball golf drone bomb skull syringe tractor helicopter plane ship user stroller wheelchair shoe hand eye speaker mushroom volcano tornado trafficlight bug battery gas toilet beer cigarette glass egg milk skateboard tire cow elephant monkey shark squid snake ladybug knife bicycle excavator forklift submarine ropeway bridge chili acorn window drill pickaxe foot highheel lips lungs sailboat parachute horse bear deer bat jellyfish motorcycle scooter van crane rain wave campfire swing slide salt virus cursor heater kettle bee fox outlet tunnel surfboard iceskate blood switch nut family",
  (name, ja) => [`${ja}に注意`, "平常", "注意中", engraved(TRIANGLE, name, 12, 15.4, 0.8)],
);

// 電源の記号が、入れると明かりになる
const STEM = "M17.2 12.4V17";
const LIT = line("M13.8 13.8a4.8 4.8 0 1 0 6.8 0") + fill(disc(17.2, 17.2, 5.8) + outline(STEM), "17.2 17.2") + hide(line(STEM));
export const powered = each(
  "power",
  "tv aircon lamp washer fridge laptop camera speaker router printer robot microwave bulb game radio headphones smartphone server videocam cctv hairdryer mic drone vrheadset car siren elevator bath stopwatch keyboard mouse toaster fan drill excavator forklift bicycle toothbrush microscope telescope solarpanel windturbine ropeway dish crane sewingmachine curtain motorcycle scooter fountain ferriswheel van heater kettle ricecooker outlet switch flashlight",
  (name, _, item) => [`${item}の電源`, "切", "入", placedGlyph(name, 6.7, 6.8, 1.1) + LIT],
);

const LEVEL = rect(16.5, 3, 5, 18, 1.5) + move({ sy: 4.7, o: "19 20.5" }, solid("M17 17h4v3.5h-4Z"));
export const stocks = each(
  "stock",
  "milk egg bread toilet soap spray perfume pill bottle gas battery drop beer winebottle can candy cup juice onigiri bowl fish chicken carrot tomato apple banana cheese jam flower gift book shirt shoe sock bulb inkbottle page stamp card coupon barrel tire flame mask bandage paw chocolate cookie icecream popcorn onsen lipstick toiletpaper toothbrush corn eggplant pumpkin broccoli chili onion squid shell pudding pancake steak spoon knife underwear sweater barcode testtube sushi cupcake lollipop lemon pear pig ramen waffle peach radish cocktail honey salt bento jacket sandal necklace towel hanger thread button desk curtain painting motorcycle wheat peanut basket kettle ribbon mirror heater banknote eyedrop feather handset shrimp orange sunglasses ricecooker sdcard tissue nut blood newspaper paperclip apron shuttlecock flashlight oden",
  (name, _, item) => [`${item}の残り`, "残りわずか", "十分ある", placedGlyph(name, 7.2, 12, 1.2) + LEVEL],
);

const THERMOMETER = filled("M16 13V5a2.5 2.5 0 0 1 5 0v8a4.5 4.5 0 1 1-5 0Z", "18.5 17");
export const temperatureOf = each(
  "temp",
  "house bath bed car fridge server battery bowl cup aircon flower fish onsen shower beer winebottle milk egg bread cake icecream teapot pot microwave washer chip drop flame glass factory plane paw bottle toilet office school steak pudding pancake toaster fan sprout window testtube cow squid juice winebottle chicken sushi tire snowman foot bento ramen cocktail honey towel desk campfire wave rain motorcycle van peach kettle heater eyedrop ricecooker shrimp orange blood oden outlet tunnel surfboard",
  (name, _, item) => [`${item}の温度`, "低い", "高い", placedGlyph(name, 6.7, 7.8, 1.15) + THERMOMETER],
);

const FOAM = filledCircle(17.5, 17.5, 4) + filledCircle(20, 9.5, 2) + solid(disc(11, 20.5, 1.4));
export const cleanings = each(
  "clean",
  "house bath toilet car aircon shoe glasses keyboard sofa bed camera door washer fridge shirt tooth hand paw dog cat glass cup pot smartphone laptop tv mouse faucet hat bag fish stroller chair lamp mask trash teddy window fan toaster bicycle toothbrush highheel sweater underwear swimsuit foot knife spoon solarpanel microscope telescope trumpet tire boots kimono curtain desk bookshelf towel jacket motorcycle van fountain sandal swing slide painting mirror heater basket kettle handset sunglasses ricecooker apron outlet switch iceskate pagoda tunnel surfboard",
  (name, _, item) => [`${item}の掃除`, "掃除前", "掃除済み", placedGlyph(name, 6.7, 6.8, 1.1) + FOAM],
);

const GAUGE = rect(2, 16, 17, 6, 1.5) + line("M22 18v2") + move({ sx: 5, o: "4 19" }, solid("M4 18h2.6v2H4Z"));
export const chargings = each(
  "charge",
  "smartphone laptop car watch headphones drone camera robot game speaker mouse keyboard lamp bus card shoe broom videocam mic glasses vrheadset skateboard bicycle toothbrush drill fan forklift excavator submarine wheelchair stroller hairdryer motorcycle scooter van sewingmachine crane handset heater flashlight ricecooker sunglasses",
  (name, _, item) => [`${item}の充電`, "残りわずか", "充電済み", placedGlyph(name, 11, 7.6, 1.25) + GAUGE],
);

const HEADING = line("M3 20h.01M8 20h.01M13 20h.01M18 17l3 3-3 3") + draw("M3 20h18");
export const headings = each(
  "go",
  "house office school medical shop train bus plane ship parking toilet shrine church castle mountain tent onsen tree bank factory gas cup fork beer film game music soccer golf swimmer dumbbell bed flag globe moon rocket car lighthouse tower palmtree bridge signpost ropeway bicycle cart elephant shark sailboat hotairballoon windmill snowman sunrise steak pancake swimsuit horse motorcycle scooter van fountain ferriswheel campfire ramen cocktail wave pinetree swing slide planet ballot cube basket lifebuoy trend handset pagoda tunnel family surfboard iceskate shuttlecock boxingglove blood link paperplane newspaper bee fox",
  (name, ja) => [`${ja}へ向かう`, "出発前", "移動中", placedGlyph(name, 11, 8, 1.35) + HEADING],
);

const ASSIST = filled(star(17.5, 6.5, 5.5), "17.5 6.5");
export const assisted = each(
  "ai",
  "car house medical school chart scales camera film music palette pen book code clock map shop yen factory flask cup fork tractor shield user game plane truck leaf globe calculator key bug database server mic speaker eye hand paw shirt lipstick printer heart trophy briefcase dumbbell calendar cart barcode bicycle microscope testtube telescope excavator forklift sprout cow windturbine solarpanel foot guitar stopwatch lungs keyboard window brain heartbeat painting easel jacket desk rain planet horse dinosaur motorcycle van ramen crane dish sewingmachine cube layers cursor crop quote piechart trend virus handset feather ballot banknote family newspaper link pricetag grid funnel paperplane thumbsup blood shrimp ricecooker switch paperclip sunglasses",
  (name, ja) => [`AI による${ja}の支援`, "使わない", "使う", placedGlyph(name, 7.5, 16, 1.2) + ASSIST],
);
