// 器と小さな絵の組の続き(電話窓口、リサイクル、貸し出し、落とし物、注文票、見学ツアー)。書式は vignettes.mjs と同じ
import { box, disc, draw, filled, filledCircle, inverted, line } from "../parts.mjs";
import { engraved, placedGlyph } from "../glyphs.mjs";
import { HANDSET } from "../shapes.mjs";
import { each } from "./vignettes.mjs";

export const hotlines = each(
  "hotline",
  "medical pill tooth house shop school bank yen car train bus plane ship wrench bolt gas drop flame wifi laptop smartphone printer key shield user bottle stroller wheelchair paw heart brain scales briefcase calculator passport globe mail truck box cart coupon clock bug gear question bed fork cake flower gift camera film music game tv washer fridge aircon toilet bath door sofa trash snow siren extinguisher family blood syringe virus newspaper",
  (name, ja) => [`${ja}の電話窓口`, "待機中", "通話中", filled(HANDSET, "8 16") + placedGlyph(name, 18.3, 5.7, 0.9)],
);

export const recycled = each(
  "recycle",
  "bottle page glass battery shirt smartphone laptop box book can milk tire printer tv washer fridge aircon chair sofa bag shoe umbrella teddy bulb tree leaf drop juice winebottle beer newspaper glasses watch camera game cup bowl pot bicycle car desk curtain towel hanger jam spray perfume lipstick inkbottle candle receipt vinyl nut keyboard mouse headphones carrot fish",
  (name, _, item) => [
    `${item}のリサイクル`, "回収前", "循環",
    line("M4 10.4a8.2 8.2 0 0 1 14.4-3.1L20 9M20 4.4V9h-4.6") + draw("M20 13.6a8.2 8.2 0 0 1-14.4 3.1L4 15") + draw("M4 19.6V15h4.6") + placedGlyph(name, 12, 12, 0.85),
  ],
);

export const rentals = each(
  "rent",
  "car bicycle umbrella kimono dress suitcase camera laptop smartphone router bed tent skateboard surfboard iceskate game book film shirt tie jacket hat bag watch necklace sofa chair desk tv fridge washer microwave crane excavator forklift drill ladder truck van scooter motorcycle sailboat helmet wheelchair stroller speaker mic guitar piano drum swimsuit boots telescope drone vrheadset house office parking safe battery lamp heater fan",
  (name, _, item) => [`${item}のレンタル`, "空きあり", "貸出中", placedGlyph(name, 12, 7, 1.3) + filledCircle(6, 19, 3) + line("M9 19h12v2.5M16.5 19v2")],
);

export const lostItems = each(
  "lost",
  "umbrella wallet key smartphone bag hat glasses ring watch passport suitcase card idcard mitten sock shoe book camera headphones laptop dog cat bird teddy jacket necklace pen coupon bicycle towel bottle mask backpack sunglasses sdcard box gift",
  (name, _, item) => [`${item}の落とし物`, "探している", "届け出済み", placedGlyph(name, 7, 16.5, 1.25) + inverted(disc(17.5, 6.5, 5.5), "M15.7 5.5A1.8 1.8 0 1 1 17.5 7.3M17.5 9.8h.01", "17.5 6.5")],
);

export const orderSlips = each(
  "order",
  "bento pizza burger sushi ramen bowl cup beer glass cocktail juice bread cake icecream donut cookie steak chicken fish shrimp egg pancake waffle sandwich fries onigiri oden cheese candy chocolate fork book shirt shoe flower pill box page pen printer laptop smartphone sofa bed glasses game music ring kimono teddy",
  (name, _, item) => [`${item}の注文`, "選択中", "注文済み", engraved("M4 2h16v19l-2.7-2-2.6 2-2.7-2-2.7 2-2.6-2L4 21Z", name, 12, 10, 1.2)],
);

export const guidedTours = each(
  "tour",
  "factory castle shrine pagoda church tower lighthouse palette school house office bank tractor beer winebottle glass cheese bread strawberry apple grape fish whale turtle bird paw flower tree leaf mountain volcano snow sun moon star onsen bus bicycle ship sailboat submarine helicopter hotairballoon train camera film music book crown rocket telescope planet bone dinosaur tunnel bridge campfire wave cow horse sheep elephant lion penguin",
  (name, ja) => [`${ja}の見学ツアー`, "申し込み前", "参加する", line("M3 2v20") + engraved(box(3, 3, 19, 13, 1), name, 12.7, 9.5, 1)],
);
