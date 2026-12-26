// 器と小さな絵の組の続き(習慣の輪、設定の歯車、店構え、実績の六角)。書式は vignettes.mjs と同じ
import { block, box, disc, draw, line, solid, turn } from "../parts.mjs";
import { tradeLabel } from "../callnames.mjs";
import { engraved, placedGlyph } from "../glyphs.mjs";
import { each } from "./vignettes.mjs";

// 点の輪が、達成すると一周つながる
const STARTED = line("M12 2a10 10 0 0 1 10 10M19 19h.01M12 22h.01M5 19h.01M2 12h.01M5 5h.01");
export const habits = each(
  "habit",
  "shoe runner swimmer dumbbell pill tooth drop moon bed bath sun book pen music piano paw dog cat cup glass fork bowl apple carrot egg flower leaf broom trash washer chat mail code calculator camera palette yen piggy smartphone flame heart syringe stethoscope thermometer candle soccer tennis basketball cigarette beer mask milk tomato chocolate cookie baseball golf radio soap joystick lemon juice guitar drum lungs stopwatch keyboard sunrise lips winebottle toothbrush bicycle foot broccoli trumpet calendar horse sewingmachine easel painting desk brain heartbeat ramen bento peach radish salt cocktail motorcycle towel wave campfire duck feather kettle eyedrop handset trend basket whistle rugby quote newspaper shuttlecock surfboard iceskate boxingglove apron ricecooker family orange thumbsup paperplane",
  (name, ja) => [`${ja}の習慣`, "途中", "達成", STARTED + draw("M22 12a10 10 0 1 1-10-10") + placedGlyph(name, 12, 12, 1.1)],
);

const TEETH = [0, 45, 90, 135].map((deg) => turn(deg, "12 12", block(10, 1, 4, 4, 1), block(10, 19, 4, 4, 1))).join("");
export const preferences = each(
  "settings",
  "bell sun moon camera mic speaker wifi battery key user mail chat film music printer globe clock map eye bolt code game smartphone laptop tv car house palette pen server database terminal card yen lamp fridge thermometer headphones robot bug videocam siren cctv plane flame drop folder chart box washer faucet router aircon remote radio drone satellite vrheadset joystick qrcode keyboard mouse stopwatch wand wind infinity calendar cart fan toaster bicycle barcode solarpanel window brain heartbeat rain dish motorcycle scooter van crane curtain desk sewingmachine campfire fountain wave painting cursor heater layers cube crop virus handset trend piechart quote mirror link switch outlet grid funnel flashlight sdcard family paperplane newspaper thumbsup paperclip pricetag",
  (name, ja) => [`${ja}を設定する`, "初期値", "変更済み", TEETH + engraved(disc(12, 12, 8), name, 12, 12, 0.82)],
);

const SHOPFRONT = box(3, 9.5, 18, 12, 1);
export const storefronts = each(
  "store",
  "fork cup bread fish apple cake flower book shirt shoe glasses pill scissors paw gem beer bowl icecream music camera game smartphone wrench yen washer car hat lipstick teddy donut cheese pizza burger onigiri bottle candy sofa pen printer ring watch cat dog bag gift medical hairdryer box strawberry dango teapot key bed bath crab tomato fries sandwich cookie chocolate popsicle popcorn perfume soap blocks skateboard baseball golf radio sushi chicken winebottle juice cupcake lollipop guitar drum vinyl shovel saw tire keyboard kimono cap sailboat lemon squid corn pudding pancake steak sweater skirt swimsuit highheel knife toiletpaper bicycle trumpet telescope drill ramen waffle peach radish cocktail honey salt bento jacket sandal necklace towel hanger sewingmachine thread button desk bookshelf curtain motorcycle scooter van painting easel horse cube wheat peanut ribbon basket kettle feather heater mirror whistle rugby lifebuoy eyedrop maple newspaper ricecooker sdcard sunglasses shrimp orange shuttlecock surfboard iceskate boxingglove apron nut outlet oden tissue flashlight pricetag bee family koala",
  (name, _, item) => [tradeLabel("store", name, item) ?? `${item}の店`, "準備中", "営業中", solid("M5 1h14l3 6H2Z") + engraved(SHOPFRONT, name, 12, 15.5, 0.85)],
);

const HEXAGON = "M12 1.5 21.5 7v10L12 22.5 2.5 17V7Z";
export const achievements = each(
  "achievement",
  "star crown flame bolt book code bug rocket mountain globe heart chat camera music game soccer runner swimmer dumbbell basketball tennis paw leaf tree sun moon plane car palette pen robot bulb flask school puzzle gem fish cup dice key compass map gear eye medal yen baseball bowling golf spade pawn skateboard drone satellite joystick clapper palmtree volcano whale penguin turtle sword wand bomb treasure sailboat hotairballoon parachute lion owl butterfly guitar drum infinity stopwatch keyboard sunrise elephant monkey shark ladybug snake bicycle submarine telescope microscope trumpet pickaxe bridge foot sprout acorn cart horse bear dinosaur bat spider deer ramen waffle cocktail motorcycle scooter crane ferriswheel campfire comet planet wave pinetree easel painting brain feather cube trend rugby whistle lifebuoy maple basket ballot ribbon layers thumbsup family shuttlecock surfboard iceskate boxingglove pagoda bee fox koala orange shrimp link paperplane grid",
  (name, ja) => [`${ja}の実績`, "未達成", "獲得", engraved(HEXAGON, name, 12, 12, 1.1)],
);
