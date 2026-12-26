// 小さな絵(glyphs.mjs)を大きく置いて斜線を引く。no-* は持ち込みや行為の禁止、*-off は休みや停止
import { glyphName, placedGlyph } from "../glyphs.mjs";
import { off } from "./switches.mjs";

const large = (name) => placedGlyph(name, 12, 12, 2);

export const bans = Object.fromEntries(
  "paw bread egg burger pizza icecream candy apple onigiri bowl cake beer bottle soccer tent music mic film game hat glasses scissors hammer laptop gas flower wheelchair car gift pill dice broom snow cat dog bird mushroom strawberry basketball tennis swimmer suitcase backpack candle cigarette magnet chair banana donut cheese videocam hand balloon iron hairdryer shower card runner ladder baseball golf skateboard drone radio perfume spray fries sandwich cookie chocolate popcorn milk frog turtle qrcode kite chicken winebottle juice cupcake lollipop guitar drum boots cap sword bomb hotairballoon parachute lips squid pudding pancake steak onion chili swimsuit highheel knife toothbrush cart excavator trumpet submarine foot drill horse sheep bear duck jellyfish spider caterpillar ramen waffle peach radish cocktail honey salt bento jacket sandal towel hanger swing slide motorcycle scooter van campfire pinetree painting peanut wheat banknote basket whistle rugby kettle heater mirror feather newspaper sunglasses shrimp orange surfboard shuttlecock iceskate boxingglove bee fox family tissue"
    .split(" ")
    .map((name) => [`no-${name}`, off(`${glyphName(name)}は禁止`, "できる", "禁止", large(name))]),
);

export const closures = Object.fromEntries(
  "shop school bank factory bus ship helicopter toilet bath washer fridge pot sofa briefcase chat cloud sun leaf eye crown rocket target puzzle piano coupon trophy syringe roller bed taxi ambulance stairs office faucet lamp microwave onsen shrine safe megaphone stethoscope elevator restroom trafficlight terminal chip tower lighthouse castle satellite aircon vending church joystick vrheadset remote fountain ferriswheel crane sewingmachine heartbeat rain dish cube quote trend piechart ballot thumbsup paperclip switch sdcard ricecooker paperplane funnel pricetag blood"
    .split(" ")
    .map((name) => [`${name}-off`, off(`${glyphName(name)}は休み`, "あり", "休み", large(name))]),
);
