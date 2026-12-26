// 器と小さな絵の組の続き(写真、画像の認識、画像の生成、資格の証書)。書式は vignettes.mjs と同じ
import { box, draw, filled, line, solid, star } from "../parts.mjs";
import { SCAN_FRAME } from "../shapes.mjs";
import { engraved, placedGlyph } from "../glyphs.mjs";
import { each } from "./vignettes.mjs";

// 重なった二枚の写真
const BEHIND = line("M2 7v13a2 2 0 0 0 2 2h13");
export const photoSubjects = each(
  "photo",
  "user smile cat dog rabbit bird fish paw house tree flower leaf sun moon snow rainbow mountain volcano palmtree castle tower lighthouse church shrine car train plane ship bus rocket cake bread burger pizza onigiri bowl cup glass beer icecream donut fork apple strawberry cherry egg soccer baseball tennis swimmer runner shirt dress shoe hat bag ring watch glasses gem teddy balloon tulip cactus mushroom ghost whale turtle penguin frog crab robot music game stroller medal trophy flag tent lantern daruma onsen idcard receipt page pig panda lion snail butterfly owl sushi winebottle juice cupcake guitar kimono sailboat hotairballoon parachute windmill snowman sunrise cow elephant monkey shark ladybug snake pumpkin sprout shell pudding pancake steak swimsuit bicycle ropeway bridge windturbine foot acorn corn sheep horse bear duck jellyfish dinosaur deer caterpillar ramen waffle peach cocktail bento jacket necklace motorcycle van fountain ferriswheel campfire comet planet rain wave pinetree maple rugby ribbon cube feather wheat kettle basket family bee koala fox oden shrimp orange surfboard pagoda tunnel sunglasses newspaper shuttlecock iceskate apron",
  (name, _, item) => [`${item}の写真`, "未選択", "選択中", BEHIND + engraved(box(6, 2, 16, 16, 2), name, 14, 10, 1.05)],
);

// 四隅の枠が、見つけると閉じた四角になる
const FOUND = draw("M7 3h10M21 7v10M17 21H7M3 17V7");
export const recognized = each(
  "scan",
  "smile hand cat dog bird fish paw bus train plane ship truck taxi house tree flower apple banana tomato carrot egg bread burger bowl bottle can milk pill tooth bone skull bag shirt shoe hat glasses ring watch gem book page receipt idcard passport coupon stamp bug chip lock key gear music mic chart map globe code helmet mask extinguisher trafficlight cone drone robot medal game soccer chair sofa tv laptop smartphone trash pig butterfly owl lemon pear winebottle guitar tire mouse keyboard mitten boots cap bomb lungs lips brickwall cow elephant monkey snake ladybug corn eggplant pumpkin broccoli chili onion acorn sprout shell steak sweater skirt highheel knife cart barcode bicycle excavator forklift foot signpost window testtube calendar sheep horse bear duck deer spider caterpillar ramen peach bento jacket necklace button motorcycle scooter van crane pinetree painting brain desk cube virus banknote handset layers crop quote ballot maple feather wheat family bee koala fox shrimp orange sunglasses newspaper link pricetag grid blood sdcard nut paperclip",
  (name, _, item) => [`${item}を認識する`, "探索中", "見つけた", SCAN_FRAME + FOUND + placedGlyph(name, 12, 12, 1.1)],
);

const EASEL = line("M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5");
export const generated = each(
  "generate",
  "user smile cat dog rabbit bird fish paw house office tree flower leaf sun moon mountain castle car plane ship rocket robot ghost shirt dress shoe hat bag cake bread burger bowl cup icecream apple book page pen brush palette film music mic speaker headphones camera videocam chat mail code database chart map globe game puzzle bulb flag gift coupon idcard stamp sofa lamp door teddy balloon tulip gem crown trophy medal qrcode clapper calculator key smartphone laptop tv pig panda lion butterfly owl lemon sushi winebottle juice cupcake guitar drum vinyl kimono sword wand treasure sailboat hotairballoon windmill snowman sunrise brickwall lips cow elephant monkey shark snake pumpkin sprout pudding pancake steak sweater skirt swimsuit highheel bicycle submarine trumpet bridge windturbine window calendar sheep horse bear duck jellyfish dinosaur deer ramen waffle peach cocktail bento jacket necklace desk bookshelf motorcycle van fountain ferriswheel campfire comet planet rain wave pinetree painting brain cube layers quote piechart trend crop feather ribbon maple cursor newspaper family bee koala fox oden shrimp orange sunglasses link pricetag grid pagoda funnel thumbsup surfboard paperplane",
  (name, _, item) => [`${item}を生成する`, "生成前", "生成済み", EASEL + filled(star(17.5, 6.5, 5.5), "17.5 6.5") + placedGlyph(name, 11, 13.5, 1.05)],
);

const RIBBON = solid("M14 17.5h6V23l-3-2-3 2Z");
export const licences = each(
  "licence",
  "car bus train plane ship truck taxi tractor helicopter drone steering syringe stethoscope pill tooth bone eye glasses wheelchair stroller bottle bath scissors comb lipstick fork pot bread cake cup glass beer fish onigiri flower tree paw dog scales gavel house key calculator yen piggy chart code robot chip database server wrench hammer screwdriver ladder bolt flame drop extinguisher shield roller helmet globe book pen palette camera music piano mic swimmer dumbbell soccer mountain compass flask sun heart sushi winebottle guitar drum kimono sailboat hotairballoon parachute keyboard saw shovel tire brickwall lungs bomb knife steak bicycle excavator forklift submarine ropeway trumpet telescope microscope testtube drill bridge windturbine solarpanel cow foot barcode motorcycle scooter van crane horse sewingmachine painting dish campfire lifebuoy whistle cube feather bee boxingglove surfboard shrimp blood nut outlet iceskate",
  (name, ja) => [`${ja}の資格`, "未取得", "取得済み", RIBBON + engraved(box(2, 2, 20, 14, 1.5), name, 12, 9, 0.95)],
);
