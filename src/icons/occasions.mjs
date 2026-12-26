// 器と小さな絵の組の続き(順位、仲間、生中継、ほしい物、贈り物、工場、展示館、栽培、祭り、スタンプ、ゲーム)。書式は vignettes.mjs と同じ
import { box, disc, draw, filled, filledCircle, filledRect, inverted, line, rect, solid } from "../parts.mjs";
import { engraved, placedGlyph } from "../glyphs.mjs";
import { each } from "./vignettes.mjs";

const PODIUM = filled("M2 21.5v-4h6v-3h8v4h6v3Z", "12 18");
export const rankings = each(
  "rank",
  "game music book film star crown car house shop school fork cup beer cake bowl bread burger pizza icecream fish flower cat dog tree mountain onsen castle train plane shoe shirt bag lipstick smartphone camera soccer baseball basketball tennis golf runner swimmer bolt chart code robot heart globe cow elephant shark steak pancake pudding sushi cupcake bicycle trumpet telescope swimsuit highheel sweater cart bridge drum guitar sailboat winebottle panda lion ramen waffle cocktail horse bear dinosaur motorcycle jacket ferriswheel campfire painting wave planet peach trend cube rugby feather basket ribbon ballot quote shrimp orange shuttlecock surfboard iceskate boxingglove oden newspaper sunglasses thumbsup family koala fox bee pagoda",
  (name, ja) => [`${ja}の順位`, "集計中", "発表", placedGlyph(name, 12, 6.5, 1.15) + PODIUM],
);

const PAIR = [6, 18].map((x) => filledCircle(x, 14.8, 2) + filled(`M${x - 4} 22a4 3.5 0 0 1 8 0Z`, `${x} 21`)).join("");
export const clubs = each(
  "club",
  "soccer baseball basketball tennis golf runner swimmer dumbbell music guitar piano drum mic film camera book pen brush palette flask code game pawn dice car plane train tent mountain fish cup beer winebottle fork flower leaf tree paw dog cat star robot rocket globe heart scissors chat briefcase bowling skateboard sailboat kite bicycle trumpet telescope microscope steak pancake sprout foot swimsuit shark ladybug knife drill calendar cart hotairballoon parachute butterfly vinyl horse easel painting sewingmachine motorcycle ramen planet wave cocktail campfire pinetree dinosaur rugby feather whistle quote cube ribbon trend ballot shuttlecock surfboard iceskate boxingglove newspaper bee family oden apron thumbsup",
  (name, ja) => [`${ja}の仲間`, "募集中", "参加中", placedGlyph(name, 12, 5.2, 0.95) + PAIR],
);

const ON_AIR = filledRect(6, 17.5, 12, 4.5, 2) + draw("M4.5 3a9 9 0 0 0 0 11") + draw("M19.5 3a9 9 0 0 1 0 11");
export const liveStreams = each(
  "live",
  "music guitar piano drum mic film camera game soccer baseball basketball tennis golf runner swimmer fork pot cup fish cat dog paw bird car train plane rocket sun moon star snow mountain volcano tornado flower book pen palette chat robot bag lipstick church school castle globe elephant monkey shark cow bicycle trumpet telescope submarine steak knife cart panda lion sunrise sailboat parachute hotairballoon horse easel painting ramen cocktail campfire planet comet ferriswheel motorcycle wave rain shuttlecock surfboard iceskate boxingglove family koala fox bee newspaper oden pagoda",
  (name, ja) => [`${ja}の生中継`, "待機中", "中継中", placedGlyph(name, 12, 8.5, 1.1) + ON_AIR],
);

const THOUGHT = "M7 16.5A5.5 5.5 0 0 1 4.5 7.5A5.5 5.5 0 0 1 12 3.5A5.5 5.5 0 0 1 19.5 7.5A5.5 5.5 0 0 1 17 16.5Z";
export const wishes = each(
  "want",
  "cup glass bread bowl burger pizza onigiri cake icecream apple banana candy bottle pill bed bath toilet book game music tv smartphone shoe shirt umbrella house car bus train plane flower cat dog gift yen heart chat camera teddy ring watch bag moon sun snow tent pudding pancake steak spoon sweater skirt swimsuit highheel bicycle cart toothbrush toiletpaper fan calendar elephant monkey corn juice cupcake lollipop sushi mitten boots cap guitar drum underwear foot window ramen waffle peach cocktail bento jacket sandal necklace towel sewingmachine desk bookshelf curtain motorcycle scooter van painting bear dinosaur basket ribbon kettle heater mirror feather whistle rugby cube lifebuoy sunglasses shrimp orange ricecooker sdcard shuttlecock surfboard iceskate boxingglove apron flashlight tissue",
  (name, _, item) => [`${item}がほしい`, "言わない", "伝える", solid(disc(6.5, 19.8, 1.5) + disc(3.2, 22, 1)) + engraved(THOUGHT, name, 12, 10.2, 1.05)],
);

const WRAPPED = rect(2, 7, 20, 4, 1) + line("M12 7c-2-5-7-5-7-2s4 2 7 2c3 0 7 1 7-2s-5-3-7 2");
export const presents = each(
  "gift",
  "flower cake winebottle beer cup watch ring gem book teddy game music chocolate cookie candy fish apple grape strawberry shirt hat bag lipstick perfume soap wallet coupon star camera headphones smartphone pen balloon bottle blocks kimono mitten sock tie umbrella tulip cat onsen pudding steak sweater highheel swimsuit bicycle telescope trumpet calendar juice cupcake sushi guitar mitten boots vinyl lemon toaster knife spoon ramen waffle peach honey cocktail jacket necklace towel painting bear dinosaur button sandal basket ribbon kettle mirror feather banknote rugby cube sunglasses shrimp orange ricecooker apron shuttlecock surfboard family tissue flashlight koala",
  (name, _, item) => [`${item}を贈る`, "用意中", "贈った", WRAPPED + engraved(box(3, 11, 18, 11, 1), name, 12, 16.5, 0.85)],
);

const SAWTOOTH = "M2 22V6l6.5 4V6L15 10V6l7 4v12Z";
export const manufacturing = each(
  "factory",
  "bread car shirt chip beer pill cookie chocolate milk cheese shoe plane ship train robot battery bulb smartphone laptop tv soap perfume page book glass can juice winebottle candy icecream onigiri fish chicken egg tire gear hammer sofa teddy blocks camera watch drop flame leaf bolt syringe pudding pancake steak sweater skirt highheel spoon knife toaster fan toothbrush toiletpaper underwear bicycle excavator forklift submarine trumpet microscope testtube drill windturbine solarpanel window barcode squid corn guitar keyboard barrel cupcake ramen bento waffle honey salt jacket towel thread button desk motorcycle van curtain sandal kettle heater mirror wheat basket cube ribbon eyedrop sunglasses ricecooker nut outlet switch sdcard tissue flashlight apron newspaper surfboard oden paperclip",
  (name, _, item) => [`${item}の工場`, "停止", "稼働中", engraved(SAWTOOTH, name, 12, 16.2, 0.9)],
);

const HALL = filled("M2 8l10-6 10 6Z", "12 6") + line("M4 8v13M20 8v13M2 22h20");
export const exhibitions = each(
  "museum",
  "palette train bone rocket book car plane ship fish gem crown sword camera film music piano castle flask robot teddy game kimono daruma lantern volcano tree flower butterfly globe trophy soccer baseball yen beer cup chocolate stamp mail clock map elephant shark ladybug shell acorn bicycle excavator submarine ropeway trumpet telescope microscope bridge windturbine foot pickaxe steak guitar sailboat hotairballoon drum vinyl dinosaur horse planet painting motorcycle ramen spider jellyfish crane sewingmachine comet necklace button wave feather banknote kettle maple cube mirror newspaper nut bee fox koala pagoda surfboard sunglasses shuttlecock family shrimp blood",
  (name, _, item) => [`${item}の展示館`, "休館", "開館中", HALL + placedGlyph(name, 12, 15, 1.05)],
);

const FURROWS = filled("M2 21.5a3.3 4.5 0 0 1 6.6 0a3.3 4.5 0 0 1 6.7 0a3.3 4.5 0 0 1 6.7 0Z", "12 20");
export const cultivations = each(
  "farm",
  "apple grape carrot tomato flower strawberry mushroom watermelon banana lemon pear pineapple avocado cherry tulip leaf tree cup drop pig chicken egg milk fish drone tractor sun chart clover cactus dog cow corn eggplant pumpkin broccoli chili onion acorn sprout ladybug windturbine solarpanel excavator signpost shovel windmill butterfly snail horse sheep duck deer honey peach radish pinetree caterpillar salt wheat peanut maple basket bee orange shrimp fox family koala",
  (name, _, item) => [`${item}の農場`, "準備中", "育成中", placedGlyph(name, 12, 7.8, 1.3) + FURROWS],
);

const LANTERN = "M2 12a10 7 0 0 1 20 0a10 7 0 0 1-20 0Z";
export const festivals = each(
  "festival",
  "beer music flower film fish bowl burger pizza bread cup winebottle book game soccer star heart snow drum onigiri dango icecream chocolate palette camera car dog cat school shrine flame moon sun balloon kite daruma mask gift mic guitar sushi crab apple grape strawberry steak pancake squid corn pumpkin cow bicycle trumpet telescope foot elephant shell onion sprout sailboat hotairballoon sunrise juice cupcake kimono ramen waffle cocktail horse painting campfire peach bento rain wave honey ferriswheel maple wheat rugby ribbon oden shrimp orange surfboard family bee koala newspaper",
  (name, ja) => [`${ja}の祭り`, "開催前", "開催中", line("M8 4h8M8 20h8M12 2v2M12 20v2") + engraved(LANTERN, name, 12, 12, 0.95)],
);

// 縁に目打ちのある切手
const side = (dx, dy) => `l${1.5 * dx} ${1.5 * dy}${Array(3).fill(`a2 2 0 0 0 ${4 * dx} ${4 * dy}l${1.5 * dx} ${1.5 * dy}`).join("")}`;
const PERFORATED = `M3 3${side(1, 0)}${side(0, 1)}${side(-1, 0)}${side(0, -1)}Z`;
export const collectibles = each(
  "stamp",
  "flower bird fish butterfly train plane ship castle tower shrine mountain volcano onsen lighthouse church heart star sun moon snow cat dog rabbit panda lion owl crab whale turtle penguin apple cherry bread cup cake burger soccer baseball rocket globe map house shop school bus car sailboat hotairballoon windmill tree palmtree tulip rainbow daruma lantern smile paw crown bowl book camera music cow elephant monkey shark squid ladybug snake corn pumpkin acorn sprout shell pudding pancake bicycle submarine ropeway trumpet telescope bridge windturbine foot signpost calendar swimsuit snail pig snowman sunrise guitar horse deer duck bear jellyfish dinosaur ramen fountain ferriswheel campfire pinetree wave planet comet painting maple rugby ribbon feather wheat lifebuoy cube kettle bee fox koala pagoda shrimp orange oden shuttlecock surfboard paperplane family",
  (name, _, item) => [`${item}のスタンプ`, "未入手", "入手済み", engraved(PERFORATED, name, 12, 12, 0.95)],
);

const PAD = inverted(box(2, 14, 20, 8, 4), "M6 18H9M7.5 16.5V19.5M15 18H15.01M18 18H18.01", "12 18");
export const playings = each(
  "game",
  "car soccer baseball basketball tennis golf puzzle dice pawn sword bomb rocket fish tractor house heart music plane train ghost ufo skull castle treasure cat dog bug star bolt robot shield trophy brush fork flask book map key crown runner bowling skateboard globe spade blocks bicycle excavator submarine shark monkey snake cow pickaxe bridge sprout steak pancake cart trumpet telescope sailboat parachute wand stopwatch butterfly horse bear duck dinosaur bat spider jellyfish motorcycle van crane campfire planet comet waffle ramen brain cube rugby feather lifebuoy banknote whistle shuttlecock surfboard iceskate boxingglove bee fox koala shrimp orange link flashlight family blood switch nut",
  (name, ja) => [`${ja}のゲーム`, "休止", "プレイ中", placedGlyph(name, 12, 6.5, 1.15) + PAD],
);
