// 立体の造形と質感(3D モデリング、CAD、動きの付け方)のうち、ほかの組から漏れていた題材。書式は controls.mjs と同じ
import { dot, draw, fill, hide, line, move, ring, show } from "../parts.mjs";
import { seal, SHEET } from "../seals.mjs";

const matter = (label, off, on, body) => [label, off, on, body];

export const solidWork = {
  extrude: matter("面の押し出し", "平らな面", "立体になった",
    line("M4 17l8 4 8-4") + hide(line("M4 17l8-4 8 4M12 9V3M9 6l3-3 3 3")) + draw("M4 17V8") + draw("M12 21v-9") + draw("M20 17V8") + show(line("M4 8l8-4 8 4-8 4Z"))),
  subdivide: matter("面の細分割", "一枚の面", "細かく割った",
    line("M12 4l10 8-10 8-10-8Z") + draw("M7 8l10 8") + draw("M17 8 7 16")),
  "face-select": matter("立体の面の選択", "未選択", "面を選択",
    line("M12 2 21 7v10l-9 5-9-5V7ZM3 7l9 5 9-5M12 12v10") + fill("M12 2l9 5-9 5-9-5Z", "12 7")),
  "exploded-view": matter("部品の分解図", "組んだ状態", "分解した状態",
    line("M4 12l8-3 8 3-8 3Z") + move({ y: -4 }, line("M4 9l8-3 8 3")) + move({ y: 4 }, line("M4 15l8 3 8-3"))),
  "parts-list": matter("部品表", "未作成", "作成済み", SHEET + seal("screw", 0.95)),
};

export const surfaceLooks = {
  "surface-roughness": matter("表面の粗さ", "なめらか", "ざらざら",
    ring(12, 12, 9) + hide(line("M7 11a5 5 0 0 1 4-4")) + show(dot(8, 9, 1) + dot(13, 7, 1) + dot(16, 11, 1) + dot(11, 12, 1) + dot(7, 14, 1) + dot(15, 16, 1) + dot(11, 17, 1))),
  "ray-tracing": matter("光線の追跡", "計算前", "反射を計算",
    line("M2 21h20") + dot(4, 4, 2) + ring(20, 5, 2) + draw("M5.5 7 12 18") + draw("M12 18 18.5 8")),
};

export const motionRig = {
  "inverse-kinematics": matter("手先から決める関節の動き", "離れている", "目標に届いた",
    dot(5, 20, 2) + ring(19, 5, 2) + hide(line("M5 20 7 11l7 4")) + show(line("M5 20l3-9 9-4"))),
  "motion-capture": matter("人の動きの記録", "印なし", "計測中",
    dot(12, 4, 2) + line("M12 9v6M5 10h14M8 21l4-6 4 6") + show(dot(5, 10, 2) + dot(19, 10, 2) + dot(8, 20, 2) + dot(16, 20, 2))),
  "particle-emitter": matter("粒の発生", "停止", "放出中",
    line("M9 21h6l-1-5h-4Z") + dot(12, 12, 1) + move({ y: -4 }, dot(12, 11, 1)) + show(dot(7, 11, 1) + dot(17, 11, 1) + dot(4, 6, 1) + dot(9, 5, 1) + dot(15, 5, 1) + dot(20, 6, 1))),
  "cloth-simulation": matter("布の揺れの計算", "張ったまま", "揺れている",
    line("M2 4h20") + hide(line("M5 4v15h14V4")) + show(line("M5 4c3 6-2 9 0 16 3-3 4-3 7 0 3 3 4 3 7 0 2-7-3-10 0-16"))),
};
