// パス文字列を作る計算。SVG の要素にするのは parts.mjs の仕事

export const round = (n) => +n.toFixed(2);

// 円と角丸の四角。塗りの形に続けて書くと穴になる
export const disc = (cx, cy, r) => `M${round(cx - r)} ${cy}a${r} ${r} 0 1 0 ${round(2 * r)} 0 ${r} ${r} 0 1 0-${round(2 * r)} 0Z`;
export const box = (x, y, w, h, r) => {
  const [across, down] = [round(w - 2 * r), round(h - 2 * r)];
  const corner = (dx, dy) => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
  return `M${round(x + r)} ${y}h${across}${corner(r, r)}v${down}${corner(-r, r)}h${-across}${corner(-r, -r)}v${-down}${corner(r, -r)}Z`;
};

// 4つの角を持つ星
export function star(cx, cy, r) {
  const near = round(r * 0.18);
  const far = round(r * 0.82);
  const curves = [[near, far, r, r], [-far, near, -r, r], [-near, -far, -r, -r], [far, -near, r, -r]];
  return `M${cx} ${round(cy - r)}${curves.map((c) => `q${c.join(" ")}`).join("")}Z`;
}

// 5つの角を持つ星
export function fiveStar(cx, cy, r) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const [angle, length] = [(i * Math.PI) / 5, i % 2 ? r * 0.45 : r];
    return `${round(cx + Math.sin(angle) * length)} ${round(cy - Math.cos(angle) * length)}`;
  });
  return `M${points.join("L")}Z`;
}

// 幅が 2a のハート
export function heart(cx, cy, a) {
  const at = (ratio) => round(a * ratio);
  const lobe = `${at(0.53)} ${at(0.53)} 0 0 1`;
  return (
    `M${cx} ${round(cy + a * 0.89)}c${at(-0.68)} ${at(-0.49)} ${-a} ${at(-0.85)} ${-a} ${at(-1.28)}` +
    `A${lobe} ${cx} ${round(cy - a * 0.64)}a${lobe} ${a} ${at(0.25)}c0 ${at(0.43)} ${at(-0.32)} ${at(0.79)} ${-a} ${at(1.28)}Z`
  );
}

/**
 * 線の path を、太さ width の線と同じ輪郭の path に変える。塗りに続けて書くと、線と同じ形の白抜きになる。
 * 使えるのは直線と円弧 (M L H V Z A)。途中で交わってよい。端が別の線に触れるほど近いときは、つながっているとみなす。
 */
export function outline(d, width = 2) {
  const h = width / 2;
  const segments = parse(d);
  const isDot = ({ from, to }) => Math.hypot(to[0] - from[0], to[1] - from[1]) < 0.05;
  const dots = segments.filter(isDot).map(({ from }) => disc(...from, h));
  return dots.join("") + loops(splitCrossings(joinNear(segments.filter((s) => !isDot(s)), h))).map((loop) => trace(loop, h)).join("");
}

/** path の上に等間隔で並ぶ n 個の点。両端に点を置き、閉じた線では終点を始点と重ねない。使える線は outline と同じ */
export function along(d, n) {
  const pieces = parse(d).map(withAngles);
  const lengthOf = ({ from, to, r, start, end }) => (r ? r * Math.abs(end - start) : Math.hypot(to[0] - from[0], to[1] - from[1]));
  const total = pieces.reduce((sum, piece) => sum + lengthOf(piece), 0);
  const step = total / (/z$/i.test(d) ? n : n - 1);
  return Array.from({ length: n }, (_, i) => {
    let rest = i * step;
    let k = 0;
    while (k < pieces.length - 1 && rest > lengthOf(pieces[k])) rest -= lengthOf(pieces[k++]);
    return pointOn(pieces[k], rest).map(round);
  });
}

// 線の始まりから distance だけ進んだ点。円弧では、進んだぶんだけ向きが変わった弦をたどる
function pointOn({ from: [x, y], r, start, sweep }, distance) {
  const half = r ? distance / r / 2 : 0;
  const chord = r ? 2 * r * Math.sin(half) : distance;
  const angle = start + (sweep ? half : -half);
  return [x + Math.cos(angle) * chord, y + Math.sin(angle) * chord];
}

const LENGTH = { m: 2, l: 2, h: 1, v: 1, a: 7, z: 0 };

function parse(d) {
  const tokens = d.match(/[a-z]|-?(?:\d+\.?\d*|\.\d+)/gi);
  const segments = [];
  let [x, y, startX, startY, command] = [0, 0, 0, 0, ""];
  for (let i = 0; i < tokens.length; ) {
    if (/[a-z]/i.test(tokens[i])) command = tokens[i++];
    const type = command.toLowerCase();
    if (!(type in LENGTH)) throw new Error(`outline では ${command} を使えません: ${d}`);
    const values = tokens.slice(i, (i += LENGTH[type])).map(Number);
    if (type === "a" && values[0] !== values[1]) throw new Error(`outline では楕円の弧を使えません: ${d}`);
    const [baseX, baseY] = command === type ? [x, y] : [0, 0];
    const from = [x, y];
    if (type === "z") [x, y] = [startX, startY];
    else if (type === "h") x = baseX + values[0];
    else if (type === "v") y = baseY + values[0];
    else [x, y] = [baseX + values.at(-2), baseY + values.at(-1)];
    if (type === "m") {
      [startX, startY] = [x, y];
      command = command === type ? "l" : "L"; // M の後に続く座標は L とみなす
    } else if (type !== "z" || Math.hypot(x - from[0], y - from[1]) > 1e-6) {
      segments.push({ from, to: [x, y], ...(type === "a" && { r: values[0], large: values[3], sweep: values[4] }) });
    }
  }
  return segments;
}

const TURN = 2 * Math.PI;
const wrap = (angle) => ((angle % TURN) + TURN) % TURN;
const distance = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const bearing = (from, to) => Math.atan2(to[1] - from[1], to[0] - from[0]);
const move = ([x, y], angle, length) => [x + Math.cos(angle) * length, y + Math.sin(angle) * length];

// 線を延ばした先まで含めた形。直線は { from, angle }、円弧は { center, r }
function carrier(segment) {
  const { from, r, start, sweep } = withAngles(segment);
  return r ? { center: move(from, start + (sweep ? Math.PI / 2 : -Math.PI / 2), r), r } : { from, angle: start };
}

// 延ばした形どうしが交わる点。わずかに届かない接し方も、接しているとみなす
function meetings(a, b) {
  if (a.r && !b.r) return meetings(b, a);
  const pair = (foot, angle, squared) => {
    if (squared < -1e-3) return [];
    const reach = Math.sqrt(Math.max(0, squared));
    return reach < 1e-3 ? [foot] : [move(foot, angle, reach), move(foot, angle, -reach)];
  };
  if (a.r) {
    const gap = distance(a.center, b.center);
    if (gap < 1e-3) return [];
    const along = (a.r ** 2 - b.r ** 2 + gap ** 2) / (2 * gap);
    const angle = bearing(a.center, b.center);
    return pair(move(a.center, angle, along), angle + Math.PI / 2, a.r ** 2 - along ** 2);
  }
  const [ux, uy] = [Math.cos(a.angle), Math.sin(a.angle)];
  const [cx, cy] = b.r ? [b.center[0] - a.from[0], b.center[1] - a.from[1]] : [b.from[0] - a.from[0], b.from[1] - a.from[1]];
  if (b.r) return pair(move(a.from, a.angle, cx * ux + cy * uy), a.angle, b.r ** 2 - (cx * uy - cy * ux) ** 2);
  const [vx, vy] = [Math.cos(b.angle), Math.sin(b.angle)];
  const cross = ux * vy - uy * vx;
  return Math.abs(cross) < 1e-6 ? [] : [move(a.from, a.angle, (cx * vy - cy * vx) / cross)];
}

const sizeOf = ({ from, to, r, start, end }) => (r ? r * Math.abs(end - start) : distance(from, to));
// 点が線の始まりから何割の所にあるか。線の外なら undefined
function ratioAt(segment, point) {
  const line = withAngles(segment);
  const size = sizeOf(line);
  let along;
  if (line.r) {
    const { center } = carrier(segment);
    const passed = (bearing(center, point) - bearing(center, line.from)) * (line.sweep ? 1 : -1);
    along = wrap(passed + 1e-3 / line.r) * line.r - 1e-3;
  } else along = (point[0] - line.from[0]) * Math.cos(line.start) + (point[1] - line.from[1]) * Math.sin(line.start);
  return along < -2e-3 || along > size + 2e-3 ? undefined : Math.min(1, Math.max(0, along / size));
}
const crossings = (a, b) => meetings(carrier(a), carrier(b)).filter((point) => ratioAt(a, point) !== undefined && ratioAt(b, point) !== undefined);

// 線の端が、つながっていない線に触れるほど近いときは、その線に届くまで延ばす。離したままだと重なった所が抜けずに残る
function joinNear(segments, h) {
  const REACH = h * 1.55;
  const nearest = (point, candidates) => candidates.toSorted((p, q) => distance(p, point) - distance(q, point))[0];
  const footOn = (segment, point) => {
    const base = carrier(segment);
    const foot = base.r ? move(base.center, bearing(base.center, point), base.r) : move(base.from, base.angle, (point[0] - base.from[0]) * Math.cos(base.angle) + (point[1] - base.from[1]) * Math.sin(base.angle));
    return nearest(point, [segment.from, segment.to, ...(ratioAt(segment, foot) === undefined ? [] : [foot])]);
  };
  const touches = (a, b) => [a.from, a.to].some((p) => distance(p, b.from) < 0.01 || distance(p, b.to) < 0.01);
  const extended = (all, a, end) => {
    const point = a[end];
    const others = all.filter((b) => b !== a);
    if (others.some((b) => distance(point, footOn(b, point)) < 0.01)) return point;
    const close = others
      .filter((b) => !touches(a, b) && !crossings(a, b).length)
      .map((b) => ({ b, foot: footOn(b, point) }))
      .filter(({ foot }) => distance(foot, point) < REACH)
      .sort((p, q) => distance(p.foot, point) - distance(q.foot, point))[0];
    if (!close) return point;
    const straight = nearest(point, meetings(carrier(a), carrier(close.b)).filter((p) => ratioAt(close.b, p) !== undefined && distance(p, point) < REACH * 1.5));
    return straight ?? (distance(close.foot, point) < h * 0.4 ? close.foot : point);
  };
  // 近い端どうしが互いに延びて行き過ぎないよう、延ばした結果を見ながら1つずつ進める
  return segments.reduce(
    (all, _, i) => ["from", "to"].reduce((now, end) => now.with(i, { ...now[i], [end]: extended(now, now[i], end) }), all),
    segments,
  );
}

// 途中で交わる点で分割する
function splitCrossings(segments) {
  const cuts = segments.map(() => [0, 1]);
  segments.forEach((a, i) =>
    segments.slice(i + 1).forEach((b, k) =>
      crossings(a, b).forEach((point) => {
        cuts[i].push(ratioAt(a, point));
        cuts[i + 1 + k].push(ratioAt(b, point));
      }),
    ),
  );
  return segments.flatMap((segment, i) => {
    const line = withAngles(segment);
    const size = sizeOf(line);
    const at = (t) => (t === 0 ? line.from : t === 1 ? line.to : pointOn(line, size * t));
    const stops = cuts[i].sort((p, q) => p - q).filter((t, n, all) => !n || (t - all[n - 1]) * size > 5e-3);
    if (stops.length > 1 && stops.at(-1) !== 1) stops[stops.length - 1] = 1;
    return stops.slice(1).map((t, n) => {
      const part = { from: at(stops[n]), to: at(t) };
      return line.r ? { ...part, r: line.r, sweep: line.sweep, large: ((t - stops[n]) * size) / line.r > Math.PI + 1e-6 ? 1 : 0 } : part;
    });
  });
}

// 端での進行方向を角度で持たせる。画面座標なので角度は時計回りに増える
function withAngles({ from, to, r, large, sweep }) {
  const chord = Math.atan2(to[1] - from[1], to[0] - from[0]);
  if (!r) return { from, to, start: chord, end: chord };
  // 半径が足りない円弧は、届く大きさまで広げて描かれる
  const radius = Math.max(r, distance(from, to) / 2);
  const half = Math.asin(Math.min(1, distance(from, to) / 2 / radius));
  const bend = (large ? Math.PI - half : half) * (sweep ? 1 : -1);
  return { from, to, r: radius, large, sweep, start: chord - bend, end: chord + bend };
}

// 線の両側をたどって、輪郭になる閉じた道順に分ける
function loops(segments) {
  const edges = segments.flatMap((segment) => {
    const there = withAngles(segment);
    const { from, to, start, end, sweep } = there;
    return [there, { ...there, from: to, to: from, start: end + Math.PI, end: start + Math.PI, sweep: sweep ? 0 : 1 }];
  });
  const key = ([x, y]) => `${round(x)},${round(y)}`;
  // 着いた点から、来た道を基準に時計回りで最初に見つかる線へ進む。turn はその角度
  const nextOf = (edge) => {
    const back = edges[edges.indexOf(edge) ^ 1];
    return edges
      .filter((other) => key(other.from) === key(edge.to))
      .map((other) => ({ other, turn: other === back ? TURN : turnBetween(back, other) }))
      .sort((a, b) => a.turn - b.turn)[0];
  };
  const left = new Set(edges);
  const result = [];
  while (left.size) {
    const loop = [];
    for (let edge = left.values().next().value; left.has(edge); ) {
      left.delete(edge);
      const { other, turn } = nextOf(edge);
      loop.push({ ...edge, turn, next: other });
      edge = other;
    }
    result.push(loop);
  }
  return result;
}

// 同じ点から出る2本の線の間の角。同じ向きに出るときは、少し進んだ所の曲がり方でどちら側かを決める
function turnBetween(back, other) {
  const turn = wrap(other.start - back.start);
  if (turn > 1e-3 && turn < TURN - 1e-3) return turn;
  const ahead = (edge) => bearing(edge.from, pointOn(edge, 0.1));
  return wrap(ahead(other) - ahead(back));
}

// 半円では、半径を丸めて少しでも大きくなると膨らみが目に見えて減る。小さめに丸めれば、端に届く大きさへ広げて描かれる
const fitted = (r, swept) => (Math.abs(swept - Math.PI) < 0.03 ? Math.floor(r * 100 + 1e-6) / 100 : round(r));

// 道順の左側に h だけ離れた線を引く。外側の角は丸め、内側の角は交点でつなぐ
function trace(loop, h) {
  const side = (point, angle) => move(point, angle - Math.PI / 2, h);
  const text = ([x, y]) => `${round(x)} ${round(y)}`;
  const isInner = ({ turn }) => turn < Math.PI - 0.01;
  const isOuter = ({ turn }) => turn > Math.PI + 0.01;
  // 線を h だけ左にずらした形
  const shifted = (edge) => {
    const base = carrier(edge);
    return base.r ? { center: base.center, r: Math.abs(base.r + (edge.sweep ? h : -h)) } : { from: side(edge.from, edge.start), angle: edge.start };
  };
  const corner = (edge) => {
    const middle = edge.end + Math.PI + edge.turn / 2;
    const inside = ([x, y]) => (x - edge.to[0]) * Math.cos(middle) + (y - edge.to[1]) * Math.sin(middle) > 0;
    const points = meetings(shifted(edge), shifted(edge.next)).filter(inside);
    return points.sort((p, q) => distance(p, edge.to) - distance(q, edge.to))[0] ?? move(edge.to, middle, h / Math.sin(edge.turn / 2));
  };
  const endOf = (edge) => (isInner(edge) ? corner(edge) : side(edge.to, edge.end));
  const after = (edge) => (isOuter(edge) ? side(edge.to, edge.next.start) : endOf(edge));
  const start = after(loop.at(-1));
  const steps = loop.map((edge, i) => {
    const [begin, stop] = [i ? after(loop[i - 1]) : start, endOf(edge)];
    let run = `L${text(stop)}`;
    if (edge.r) {
      const { center, r } = shifted(edge);
      const swept = wrap((bearing(center, stop) - bearing(center, begin)) * (edge.sweep ? 1 : -1));
      // 両端の角に削られて残らない円弧は、直線で済ませる
      const radius = fitted(r, swept);
      if (swept < Math.abs(edge.end - edge.start) + 1) run = `A${radius} ${radius} 0 ${swept > Math.PI ? 1 : 0} ${edge.sweep} ${text(stop)}`;
    }
    return isOuter(edge) ? `${run}A${h} ${h} 0 0 1 ${text(side(edge.to, edge.next.start))}` : run;
  });
  return `M${text(start)}${steps.join("")}Z`.replaceAll(" -", "-").replace(/(^|[^\d.])0\./g, "$1.");
}
