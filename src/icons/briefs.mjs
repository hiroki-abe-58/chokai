// 器と小さな絵の組の続き(契約書、仕事、対象の選択、音、履歴)。書式は vignettes.mjs と同じ
import { block, box, disc, dotted, draw, hide, inverted, line, rect, show } from "../parts.mjs";
import { engraved, placedGlyph } from "../glyphs.mjs";
import { each } from "./vignettes.mjs";

const SIGNED = line("M20 9V7l-5-5H4v20h7") + inverted(disc(17.5, 17.5, 5.5), "M15 17.5L17 19.5L20.5 15.5", "17.5 17.5");
export const contractTopics = each(
  "contract",
  "house office car shop smartphone wifi bolt gas drop briefcase camera film music game book pen palette code server cloud robot mic brush truck ship plane factory bank yen percent shield paw flower fork cup bed school medical wrench hammer broom key safe parking tractor train bus bicycle swimmer soccer runner dumbbell ring globe newspaper megaphone videocam printer laptop tv aircon washer solarpanel family stroller",
  (name, ja) => [`${ja}の契約書`, "未締結", "締結済み", SIGNED + placedGlyph(name, 10, 9.3, 0.8)],
);

export const jobTopics = each(
  "job",
  "house office car shop bolt gas drop flame user camera film music game book pen palette code server robot mic brush truck ship plane factory bank yen paw flower fork cup bed school medical wrench hammer broom key tractor train bus bicycle swimmer soccer runner dumbbell globe newspaper megaphone videocam printer laptop scissors stethoscope syringe scales gavel flask microscope calculator cake bread sushi ramen carrot fish cow tree siren cctv excavator crane forklift roller drill sewingmachine dress lipstick guitar piano painting rocket satellite anchor elevator taxi ambulance drone chat headphones keyboard database bug chip",
  (name, ja) => [`${ja}の仕事`, "募集中", "就業中", line("M8 7V4h8v3") + engraved(box(2, 7, 20, 14, 2), name, 12, 14, 1.05)],
);

const CORNERS = block(1, 1, 4, 4, 0) + block(19, 1, 4, 4, 0) + block(1, 19, 4, 4, 0) + block(19, 19, 4, 4, 0);
export const selections = each(
  "select",
  "user smile cat dog bird fish flower tree leaf house car bicycle plane ship mountain sun moon star cloud hat glasses shirt dress shoe bag watch ring cup bottle cake apple chair sofa lamp book smartphone camera guitar heart gem crown balloon bowl bread pizza burger hand eye lips window door fence bench signpost card key gift box teddy puzzle cube page film music",
  (name, _, item) => [`${item}だけを選択`, "未選択", "選択中", hide(dotted("M3 3H21V21H3Z", 16)) + show(rect(3, 3, 18, 18, 0), CORNERS) + placedGlyph(name, 12, 12, 1.2)],
);

export const soundscapes = each(
  "sound",
  "rain wave wind campfire bird cat dog frog duck cow sheep horse lion elephant monkey owl whale pig bee bell clock handset camera car train plane helicopter motorcycle ship truck siren ambulance tractor keyboard mouse printer washer fan hairdryer microwave toaster kettle pot faucet shower bath toilet door elevator piano guitar drum trumpet vinyl whistle heartbeat bomb robot rocket ghost sword treasure shoe hammer saw drill baseball tennis basketball bowling fountain",
  (name, _, item) => [`${item}の音`, "止める", "流す", placedGlyph(name, 7, 12, 1.25) + hide(line("M16 9.5l5 5M21 9.5l-5 5")) + show(line("M15.5 8.5a5.5 5.5 0 0 1 0 7M18.5 5a10 10 0 0 1 0 14"))],
);

export const histories = each(
  "history",
  "mail chat handset cart yen card book film music game camera bus train plane car taxi bicycle runner shoe dumbbell swimmer pill syringe tooth medical drop bed fork cup smartphone laptop wifi cloud key door user pen code page folder printer chart calculator gift heart map globe compass percent coupon battery bolt gas thermometer paw trophy palette mic link paperplane newspaper box truck house",
  (name, ja) => [
    `${ja}の履歴`, "記録なし", "記録あり",
    line("M3 3.5V8h4.5M3 8l2.2-2.6A9.3 9.3 0 0 1 12 2.7") + draw("M12 2.7a9.3 9.3 0 1 1-9.2 10.3") + placedGlyph(name, 12.6, 12.6, 0.95),
  ],
);
