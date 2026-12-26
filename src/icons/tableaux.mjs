// 器と小さな絵の組の続き(丸ボタン、値札、買い物袋、荷物、クラウド、カード、動画、ごみ箱、トラック、ハート、しおり、優勝杯、時刻)。書式は vignettes.mjs と同じ
import { box, disc, inverted, line, move, solid } from "../parts.mjs";
import { engraved, placedGlyph } from "../glyphs.mjs";
import { CLOUD, HEART } from "../shapes.mjs";
import { each } from "./vignettes.mjs";

const DISC = disc(12, 12, 10);
export const roundButtons = each(
  "circle",
  "house shop medical tree train bus ship car truck plane bed bath sofa door fork cup glass bottle fish apple cake paw leaf flower drop flame sun moon snow umbrella cloud wifi music camera film game mic speaker headphones book school pen brush palette scissors bag shirt gift box mail chat yen bank chart calculator briefcase idcard page stamp scales gavel gear wrench hammer roller key clock flag target trophy bulb robot puzzle rocket pill tooth toilet dumbbell tent mountain gas factory smile globe crown gem onigiri bowl bread burger pizza beer icecream egg carrot piano soccer compass anchor coupon map ghost dice syringe flask plug battery smartphone laptop printer trash washer fridge tv lock eye bell wheelchair glasses helicopter broom candy shoe hat lipstick pot cat dog rabbit bird mushroom grape cherry strawberry dango teapot clover cactus basketball tennis swimmer ring watch tie dress pants sock backpack stethoscope thermometer bandage bone stroller skull cigarette chair lamp microwave faucet comb candle magnet ruler hourglass megaphone shield safe passport suitcase taxi ambulance stairs office shrine onsen watermelon banana cheese donut jam tulip folder iron bucket ladder screwdriver cone hairdryer shower videocam chip server database bug terminal wallet card receipt piggy medal daruma lantern balloon teddy ufo mask helmet extinguisher siren cctv hand trafficlight steering tractor castle lighthouse tower elevator restroom runner crab whale turtle penguin frog tomato pineapple avocado fries sandwich cookie chocolate popsicle milk can popcorn palmtree volcano rainbow tornado bench hydrant postbox vending church baseball bowling golf spade pawn skateboard kite blocks clapper satellite drone vrheadset joystick qrcode remote radio cassette router aircon perfume spray soap pushpin inkbottle pig panda lion snail butterfly owl lemon pear sushi chicken winebottle juice cupcake lollipop guitar drum vinyl shovel saw tire mouse keyboard stopwatch mitten boots kimono cap sword wand bomb treasure barrel sailboat hotairballoon parachute windmill snowman sunrise wind infinity lips lungs brickwall fence cow elephant monkey shark squid ladybug snake corn eggplant pumpkin broccoli chili onion acorn sprout shell pudding pancake steak sweater skirt swimsuit highheel spoon knife toaster fan toothbrush toiletpaper underwear cart barcode calendar bicycle excavator forklift submarine ropeway trumpet telescope microscope testtube drill pickaxe bridge windturbine solarpanel foot signpost window sheep horse bear duck jellyfish dinosaur bat spider deer caterpillar ramen waffle peach radish cocktail honey salt bento jacket sandal necklace towel hanger sewingmachine thread button desk bookshelf curtain swing slide motorcycle scooter van crane fountain ferriswheel campfire comet planet rain wave pinetree easel painting brain heartbeat dish cube layers cursor crop quote virus feather ballot piechart trend banknote ribbon basket kettle whistle lifebuoy handset maple rugby wheat peanut heater mirror eyedrop thumbsup paperclip newspaper ricecooker sdcard sunglasses shrimp orange shuttlecock surfboard iceskate boxingglove apron nut pagoda outlet bee family koala fox oden tissue switch flashlight blood tunnel paperplane link pricetag funnel grid",
  (name, _, item) => [`丸に${item}`, "未選択", "選択中", engraved(DISC, name, 12, 12, 1.15)],
);

const TAG = "M9 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9L1.5 12Z";
export const categoryTags = each(
  "tag",
  "yen percent gift shirt bag cup fork glass fish apple cake flower leaf paw bottle book music film game camera house sofa bed bath car plane pill dumbbell box snow sun flame onigiri bread burger pizza beer icecream egg carrot gem glasses shoe hat lipstick candy soccer piano smartphone laptop tv washer fridge battery pot dice cat dog mushroom grape cherry strawberry teapot cactus basketball tennis ring watch tie dress pants sock backpack chair lamp microwave comb candle ruler suitcase stroller banana donut cheese watermelon jam tulip iron bucket screwdriver hairdryer videocam chip wallet teddy balloon helmet mask lantern medal crab tomato pineapple avocado fries sandwich cookie chocolate popsicle milk can popcorn blocks drone vrheadset remote radio cassette router aircon perfume spray soap inkbottle skateboard baseball lemon pear sushi chicken winebottle juice cupcake lollipop guitar drum vinyl shovel saw tire mouse keyboard stopwatch mitten boots kimono cap barrel squid corn eggplant pumpkin broccoli chili onion shell pudding pancake steak sweater skirt swimsuit highheel spoon knife toaster fan toothbrush toiletpaper underwear barcode bicycle trumpet telescope drill sheep horse bear dinosaur ramen waffle peach radish cocktail honey salt bento jacket sandal necklace towel hanger sewingmachine thread button desk curtain motorcycle painting wheat peanut kettle ribbon basket heater mirror banknote virus eyedrop feather shrimp orange sunglasses shuttlecock surfboard iceskate apron nut newspaper ricecooker sdcard oden outlet tissue flashlight thumbsup koala",
  (name, _, item) => [`${item}の値札`, "通常", "特価", engraved(TAG, name, 14.5, 12, 1, "M6 12h.01")],
);

const SACK = "M4 8h16l1.5 12a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2Z";
export const shoppingBags = each(
  "bag",
  "yen percent gift shirt cup fork fish apple cake flower leaf paw bottle book music game camera pill house bolt star truck onigiri bread burger pizza beer icecream egg carrot gem glasses shoe hat lipstick candy soccer smartphone battery pot cat dog mushroom grape cherry strawberry dango teapot cactus ring watch tie dress pants sock comb candle bandage banana donut cheese watermelon jam tulip iron hairdryer wallet teddy balloon mask tomato pineapple avocado fries sandwich cookie chocolate popsicle milk can perfume spray soap blocks crab lemon pear sushi chicken winebottle juice cupcake lollipop mitten boots cap vinyl corn eggplant pumpkin broccoli onion pudding steak sweater skirt swimsuit highheel knife toothbrush toiletpaper ramen waffle peach radish honey salt bento jacket sandal necklace towel hanger thread button bear dinosaur painting desk wheat peanut ribbon basket kettle mirror eyedrop feather banknote shrimp orange sunglasses newspaper ricecooker tissue apron thumbsup link pricetag flashlight oden nut sdcard",
  (name, _, item) => [`${item}の買い物袋`, "空", "購入済み", engraved(SACK, name, 12, 15) + line("M8 8V6a4 4 0 0 1 8 0v2")],
);

const CARTON = "M5 2h14l3 6v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8Z";
export const parcels = each(
  "package",
  "gift shirt cup fork glass fish apple cake flower leaf paw bottle book music game camera pill house snow flame umbrella bolt plane ship truck sofa wrench gear key onigiri bread beer egg carrot glasses shoe hat lipstick candy soccer smartphone laptop tv battery pot dice printer washer fridge cat dog mushroom grape cherry strawberry teapot cactus basketball ring watch tie dress pants sock backpack chair lamp microwave candle suitcase stroller skull banana donut cheese jam tulip iron bucket screwdriver hairdryer videocam chip wallet teddy helmet mask medal lantern server crab tomato pineapple avocado cookie chocolate milk can blocks drone vrheadset remote radio router aircon perfume spray soap inkbottle skateboard baseball turtle qrcode lemon pear chicken winebottle cupcake guitar drum vinyl shovel saw tire mouse keyboard stopwatch mitten boots kimono cap barrel bomb corn pumpkin onion pudding steak sweater skirt swimsuit highheel knife toaster fan toothbrush toiletpaper bicycle trumpet telescope microscope drill barcode ramen waffle peach radish honey salt bento jacket sandal necklace towel hanger sewingmachine thread button desk bookshelf curtain motorcycle painting bear dinosaur kettle heater mirror wheat peanut ribbon rugby whistle feather lifebuoy cube eyedrop sunglasses shrimp orange shuttlecock ricecooker sdcard tissue flashlight nut apron blood newspaper outlet pricetag surfboard iceskate",
  (name, _, item) => [`${item}の荷物`, "未着", "到着", engraved(CARTON, name, 12, 15, 1, "M5 7.5h14")],
);

export const cloudServices = each(
  "cloud",
  "code key user mail chat music film camera game house book page gear chart yen bank robot puzzle mic calculator idcard box eye bell globe map trash printer smartphone laptop tv battery flask server database terminal bug videocam card receipt chip cctv folder brain heartbeat rain planet painting easel dish motorcycle van desk comet spider campfire trend piechart cursor layers cube virus handset ballot quote crop paperclip newspaper link pricetag grid funnel paperplane thumbsup family sdcard switch outlet",
  (name, ja) => [`クラウドの${ja}`, "未接続", "接続中", engraved(CLOUD, name, 12, 13.5, 0.75)],
);

const PLASTIC = box(1.5, 4, 21, 16, 2.5);
export const memberCards = each(
  "card",
  "house shop medical pill tooth school book bank yen percent train bus plane car gas fork cup glass bag shirt gift film music game dumbbell bath bed paw flower scissors star smile key gear onigiri bowl bread burger beer icecream soccer coupon glasses shoe lipstick washer globe crown gem smartphone wheelchair cat dog cherry strawberry teapot basketball tennis swimmer ring watch dress stethoscope stroller taxi suitcase office shrine onsen shield safe donut piggy medal runner steering castle tower teddy wallet ramen bento cocktail jacket desk motorcycle van horse heartbeat brain painting planet waffle ferriswheel necklace sewingmachine basket trend cube layers handset banknote lifebuoy piechart ribbon family sunglasses paperplane link pricetag blood newspaper surfboard shrimp pagoda thumbsup tunnel",
  (name, ja) => [`${ja}のカード`, "未登録", "登録済み", engraved(PLASTIC, name, 8, 12, 0.9, "M15.5 9.5h3.5M15.5 14.5h2")],
);

const SCREEN = box(1.5, 2.5, 21, 14, 2);
export const videoGenres = each(
  "video",
  "house medical school book fork cup cake fish paw flower tree mountain tent sun moon snow music mic game camera dumbbell car train plane ship shirt scissors palette code chart yen robot rocket bulb smile star trophy wrench chat globe bowl bread burger icecream egg carrot piano soccer compass map ghost dice flask smartphone laptop printer broom eye glasses shoe lipstick pot washer cat dog rabbit bird mushroom teapot basketball tennis swimmer dress stethoscope stroller skull taxi suitcase shrine onsen megaphone candle donut cheese bug terminal chip runner castle ufo teddy balloon tractor medal mask steering hairdryer crab whale turtle penguin frog tomato avocado sandwich cookie chocolate popcorn palmtree volcano tornado baseball bowling golf spade pawn skateboard blocks clapper satellite drone vrheadset joystick radio perfume pig panda lion butterfly owl sushi chicken winebottle juice cupcake guitar drum vinyl saw kimono sword wand treasure sailboat hotairballoon parachute snowman sunrise wind lips keyboard cow elephant monkey shark snake pancake steak pudding sweater swimsuit highheel knife bicycle excavator submarine ropeway trumpet telescope drill horse bear dinosaur jellyfish ramen bento cocktail sewingmachine motorcycle crane campfire comet planet rain wave easel painting brain ferriswheel deer spider rugby trend quote cube layers cursor whistle maple ballot virus crop thumbsup family shuttlecock surfboard iceskate boxingglove koala fox bee oden shrimp orange link pricetag newspaper paperplane blood pagoda",
  (name, ja) => [`${ja}の動画`, "停止中", "再生中", engraved(SCREEN, name, 12, 9.5) + line("M2 21h20") + move({ x: 9 }, solid(disc(6, 21, 2)))],
);

const BIN = "M5 7.5h14l-1.2 12.7a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8Z";
export const sortedWaste = each(
  "trash",
  "leaf bottle page glass battery shirt flame bulb smartphone box tv sofa book cup fish syringe scissors laptop shoe apple banana receipt iron teddy mask jam card folder bucket can milk spray remote radio cassette perfume tomato winebottle juice tire keyboard mouse boots saw lemon toaster fan toothbrush sweater skirt highheel bicycle steak onion knife towel jacket sandal hanger curtain button desk bookshelf bento ramen salt peach radish painting motorcycle thread basket kettle heater mirror feather peanut handset newspaper tissue shrimp orange sunglasses sdcard paperclip link apron nut flashlight ricecooker",
  (name, _, item) => [`${item}の分別`, "捨てる前", "捨てた", engraved(BIN, name, 12, 14.5, 0.85) + line("M3 4.5h18M10 2h4")],
);

const CARGO = box(1.5, 4, 13.5, 12, 1.5);
export const deliveries = each(
  "truck",
  "snow drop bolt leaf fish gift bread flower sofa trash medical box shirt book bottle beer apple washer fridge flame paw house car music bowl icecream mail gas banana donut cheese watermelon tulip iron helmet teddy chip tractor server milk can tomato pineapple sandwich popsicle aircon drone vending soap crab sushi winebottle barrel tire juice chicken pear guitar pig cow corn pumpkin steak squid bicycle toiletpaper fan ramen bento peach radish honey salt horse sheep jacket towel hanger desk bookshelf curtain motorcycle painting crane pinetree wheat peanut basket kettle heater mirror cube banknote ribbon newspaper shrimp orange tissue ricecooker blood nut surfboard oden pricetag family",
  (name, _, item) => [`${item}の配送`, "積み込み前", "配送中", engraved(CARGO, name, 8.25, 10, 0.85) + line("M15 8.5h3.5L22 12v4h-7") + solid(disc(6.5, 20, 2) + disc(17.5, 20, 2))],
);

export const favorites = each(
  "heart",
  "music paw cup book film game camera car plane train dumbbell flower fish fork cake house shirt pen palette soccer tent mountain bread beer cat dog rabbit bird piano code star smile sun moon gem crown shoe onsen strawberry donut watermelon banana cheese tulip daruma balloon teddy ufo castle tower lighthouse runner steering crab whale turtle penguin frog tomato pineapple avocado fries sandwich cookie chocolate popsicle milk popcorn palmtree rainbow baseball bowling golf skateboard radio perfume pig panda lion butterfly owl lemon pear sushi chicken winebottle juice cupcake lollipop guitar drum vinyl kimono sailboat hotairballoon snowman sunrise lungs cow elephant monkey shark squid ladybug snake corn eggplant pumpkin broccoli chili onion acorn sprout shell pudding pancake steak sweater skirt highheel bicycle trumpet telescope foot sheep horse bear duck jellyfish dinosaur bat deer caterpillar ramen waffle peach cocktail honey bento jacket necklace sewingmachine motorcycle ferriswheel campfire planet comet rain wave pinetree easel painting feather ribbon maple rugby kettle wheat quote handset basket lifebuoy cube family thumbsup shrimp orange surfboard shuttlecock iceskate boxingglove koala fox bee oden pagoda link pricetag newspaper sunglasses",
  (name, ja) => [`好きな${ja}`, "未登録", "登録済み", engraved(HEART, name, 12, 11.7, 0.78)],
);

const RIBBON = "M6 2h12a2 2 0 0 1 2 2v18l-8-5-8 5V4a2 2 0 0 1 2-2Z";
export const readLater = each(
  "bookmark",
  "music paw cup book film game camera car plane train dumbbell flower fish fork cake house shirt pen palette soccer tent mountain bread beer cat dog code smile user sun moon gem crown shoe onsen donut tulip castle tower lighthouse runner ufo medal card terminal bug database horse bear dinosaur ramen waffle cocktail bento jacket necklace desk motorcycle van campfire planet comet wave pinetree easel painting brain quote feather maple cube rugby trend wheat piechart cursor family shrimp orange surfboard shuttlecock koala fox bee oden pagoda link pricetag newspaper paperclip",
  (name, ja) => [`${ja}のしおり`, "未保存", "保存済み", engraved(RIBBON, name, 12, 9, 0.95)],
);

const CHALICE = "M5 2h14v7a7 7 0 0 1-14 0Z";
export const championships = each(
  "trophy",
  "soccer basketball tennis swimmer dumbbell game music palette code book car fish cup paw chart school runner steering castle teddy donut cheese chip baseball bowling golf pawn spade skateboard joystick drone clapper vrheadset sushi cupcake guitar drum sword sailboat parachute keyboard stopwatch lion bicycle trumpet knife steak foot spoon horse sheep dinosaur ramen waffle cocktail bento sewingmachine motorcycle scooter crane easel painting brain wave planet rugby whistle trend ballot cube feather ribbon quote shuttlecock surfboard iceskate boxingglove thumbsup family bee fox koala orange shrimp newspaper",
  (name, ja) => [`${ja}の優勝杯`, "挑戦中", "優勝", engraved(CHALICE, name, 12, 8, 0.85) + line("M12 16v5M7 22h10M2 4v2a5 5 0 0 0 2 4M22 4v2a5 5 0 0 1-2 4")],
);

// 左上の時計に、その時刻にすることを添える
const CLOCK = inverted(disc(7.5, 7.5, 6.5), "M7.5 4.5v3h2.5", "7.5 7.5");
export const timesFor = each(
  "time",
  "fork cup glass bottle pill tooth bed bath book pen school briefcase train bus plane truck shop mail chat dumbbell paw film music game sun moon gift cake yen wrench bowl bread beer icecream egg soccer piano trash washer syringe broom pot glasses tv lipstick coupon dice bell cat dog teapot basketball tennis swimmer stethoscope thermometer stroller taxi suitcase office shrine onsen megaphone cigarette candle search donut shower hairdryer iron bucket runner mask siren steering receipt elevator restroom card videocam bug ramen bento cocktail horse sheep motorcycle van crane campfire ferriswheel rain wave towel sewingmachine desk brain easel comet ballot trend virus kettle rugby basket handset eyedrop heater newspaper ricecooker shuttlecock surfboard iceskate boxingglove family blood paperplane tissue apron oden switch link pricetag",
  (name, ja) => [`${ja}の時間`, "まだ", "いま", CLOCK + placedGlyph(name, 18, 18, 0.9)],
);
