import { create } from "zustand";
import { rect, repeat, g, oval, defs, art, path } from "./art";
export const names = [
  "Bedroom",
  "Living Room",
  "Dining Area",
  "Kitchen",
  "Study",
  "Gaming Room",
  "Café Corner",
  "Blank Canvas",
];
export const walls = [
  "#ffd1bf",
  "#c9d8bb",
  "#ffdda6",
  "#bce0dd",
  "#eed2bc",
  "#afa6e2",
  "#f8b9b3",
  "#e9dfd4",
];
export const accents = [
  "#ff99ab",
  "#91b888",
  "#da9360",
  "#77bfb6",
  "#b4896b",
  "#9780ef",
  "#ed8e85",
  "#bea4ec",
];
export const floors = ["Oak", "Walnut", "Check", "Tile", "Carpet"];
export const colors = ["#efbb89", "#9d6652", "#cf9980", "#efe2d0", "#c5addd"];
export type Piece = {
  k: string;
  x: number;
  y: number;
  s: number;
  c: string;
  turn?: number;
  locked?: boolean;
  f: boolean;
  id: number;
};
export type Room = {
  size?: number;
  width?: number;
  depth?: number;
  items: Piece[];
  wall: string;
  floor: number;
  ground: string;
  time: number;
  hide: string[];
};
export const extras = ["Fairy lights", "Bunny", "Poster"];
export function color(k: string, i: number) {
  if (/Desk|table|shelf|Nightstand|Wardrobe/.test(k)) return "#eab178";
  if (/TV|PC/.test(k)) return "#403951";
  if (/Cat|Bunny|Poster|Fridge/.test(k)) return "#fff1db";
  if (/lamp|Pendant|Stars/.test(k)) return "#ffcd76";
  if (k === "Vine") return "#9cb95f";
  if (/plant|Monstera/.test(k)) return "#ed946d";
  return accents[i];
}
export function piece(
  k: string,
  i: number,
  x = 400,
  y = 415,
  s = 1,
  c = color(k, i),
  id = Math.random(),
): Piece {
  return { k, x, y, s, c, id, turn: 0, f: false };
}
export function preset(i: number): Room {
  const items: Piece[] = [];
  const add = (k: string, x: number, y: number, s = 1, c?: string) =>
    items.push(piece(k, i, x, y, s, c, items.length + 1));
  const desk = (x: number, y: number) => {
    add("Desk", x, y, 1.13, i === 5 ? "#594971" : undefined);
    add("PC setup", x + 19, y - 119, 1.02);
    add("Small plant", x - 79, y - 156);
    add("Mug set", x + 73, y - 83, 0.82);
    if (i === 0) add("Mushroom lamp", x + 118, y - 75, 0.57);
    add("Office chair", x - 71, y + 60, 1.16);
  };
  if (i !== 7) {
    add(
      "Window",
      201,
      294,
      1.2,
      i === 5 ? "#8077d6" : i === 0 ? "#fff1e4" : undefined,
    );
    add(
      i === 5 ? "Neon sign" : i === 2 ? "Clock" : "Poster",
      466,
      209,
      1.02,
      i === 5 ? "#ff7af7" : undefined,
    );
    add("Wall shelf", 650, 196, 1.04);
    add("Vine", 596, 265, 0.67);
    add("Vine", 320, 178, 0.82);
    add("Stars", 361, 137, 0.62, "#fff6bd");
    add("Fairy lights", 577, 97, 1.02, "#ffbe57");
    add("Rug", 391, 434, 0.88, i === 5 ? "#7059b1" : undefined);
  }
  switch (i) {
    case 0:
      add("Nightstand", 397, 315);
      add("Mushroom lamp", 397, 261, 0.81);
      add("Bed", 268, 406, 0.94);
      add("Bunny", 294, 350, 0.71);
      add("Monstera", 95, 427, 0.92);
      desk(587, 409);
      add("Book stack", 360, 495, 0.85);
      add("Cat", 419, 503, 0.76);
      add("Cushion", 492, 510, 0.66, "#f9ca79");
      break;
    case 1:
      add("Bookshelf", 351, 316, 0.93);
      add("Counter", 601, 396, 1.14, "#e9b07b");
      add("TV", 601, 290, 1.2);
      add("Sofa", 250, 411, 1.34);
      items.at(-1)!.f = true;
      add("Floor lamp", 102, 432);
      add("Armchair", 496, 479, 1.13);
      add("Cafe table", 371, 447, 0.89);
      add("Mug set", 371, 361);
      add("Cat", 327, 506);
      break;
    case 2:
    case 6:
      add(i === 2 ? "Counter" : "Bookshelf", 569, 359, 1.15);
      add("Monstera", 671, 426, 1.34);
      add("Pendant", 365, 170, 1.27);
      for (const x of i === 2 ? [374] : [249, 494]) {
        const y = x === 494 ? 443 : 396;
        add("Dining chair", x + 63, y - 34);
        add(i === 2 ? "Dining table" : "Cafe table", x, y, 1.13);
        add("Mug set", x + 28, y - 93);
        add("Small plant", x - 26, y - 123);
        add("Dining chair", x - 65, y + 46);
      }
      add("Monstera", 109, 432);
      break;
    case 3:
      add("Fridge", 363, 310, 1.12);
      ["Sink", "Counter", "Stove"].forEach((k, j) =>
        add(k, 465 + j * 99, 333 + j * 43, 0.94),
      );
      add("Small plant", 535, 276);
      add("Counter", 258, 405, 1.32);
      add("Mug set", 248, 285);
      add("Dining chair", 354, 475);
      add("Monstera", 115, 429);
      break;
    case 4:
    case 5:
      add("Bookshelf", 342, 316, 1.1);
      add("Floor lamp", 113, 425);
      add(i === 5 ? "Sofa" : "Armchair", 217, 423, 1.28);
      items.at(-1)!.f = true;
      desk(563, 394);
      add("Monstera", 689, 448);
      add("Book stack", 356, 475);
      add("Cat", 387, 519, 0.83);
  }
  const floor = i === 3 ? 2 : i === 5 ? 1 : 0;
  return {
    items,
    wall: walls[i],
    floor,
    ground: colors[floor],
    time: i === 5 ? 73 : 25,
    hide: [],
  };
}
export function facing(p: Piece) {
  const turn = p.turn ?? 0;
  const reverse = turn === 2 || turn === 3;
  return { back: reverse, mirrored: Boolean(p.f) !== (turn % 2 === 1) };
}

export function dimensions(r: Room) {
  // Older designs store one multiplier for both walls.
  const width = r.width ?? r.size ?? 1,
    depth = r.depth ?? r.size ?? 1;
  const span = width + depth;
  const scale = Math.max(span / 2, (277 + 155.4 * span) / 588);
  const originX = 400 - (185 * (width - depth)) / scale;
  const originY = 310 + (233 - 155.4 * span) / (2 * scale);
  return { width, depth, scale, originX, originY };
}
export function project(p: Piece, r: Room) {
  const { scale, originX, originY } = dimensions(r);
  return {
    ...p,
    x: originX + (p.x - 400) / scale,
    y: originY + (p.y - 264) / scale,
    s: p.s / scale,
  };
}
export function base(r: Room) {
  const { width, depth, originX, originY, scale } = dimensions(r);
  const right = 370 * width,
    left = 370 * depth,
    front = right - left;
  const bottom = (right + left) * 0.42;
  const w = right * 2,
    d = left * 2;
  const boards = r.floor < 2,
    carpet = r.floor === 4;
  const h = carpet ? d : boards ? 37 : 74;
  const tile = carpet ? w : boards ? 185 : 74;
  const flooring = repeat(Math.ceil(d / h), (i) =>
    repeat(Math.ceil(w / tile) + (boards ? 1 : 0), (j) => {
      const start = j * tile - (boards && i % 2 ? 92 : 0);
      const x = Math.max(0, start),
        length = Math.min(w, start + tile) - x;
      const rowHeight = Math.min(h, d - i * h);
      if (length <= 0) return "";
      const fill =
        r.floor === 2
          ? (i + j) % 2
            ? "#fff3de"
            : "none"
          : (i + j) % 3
            ? "#fff9e91a"
            : "#8b402814";
      return (
        rect(x, i * h, length, rowHeight, fill, 0) +
        (boards && length >= 85 && rowHeight > 17
          ? path(
              "M" + x + " " + (i * h + 14) + "q35 -6 81 0",
              "none",
              'stroke="#8a45252b"',
            )
          : "")
      );
    }),
  );
  const walls = [-1, 1]
    .map((side) => {
      const length = side === 1 ? right : left;
      return g(
        "matrix(" + side + " .42 0 1 0 0)",
        rect(-5, -255, length + 10, 257, r.wall, 5) +
          rect(-5, -255, length + 10, 257, "url(#shine)", 5) +
          rect(
            0,
            -246,
            length - 5,
            246,
            side === 1 ? "#a75c4e16" : "#ffffff31",
          ) +
          rect(0, -16, length, 16, "#fff0df") +
          rect(0, -1, length, 22, "#a96950"),
      );
    })
    .join("");
  const edge = (x: number, c: string) =>
    path(
      "M" +
        x +
        " " +
        Math.abs(x) * 0.42 +
        "L" +
        front +
        " " +
        bottom +
        "v22L" +
        x +
        " " +
        (Math.abs(x) * 0.42 + 22) +
        "Z",
      c,
    );
  return g(
    "translate(" + originX + " " + originY + ") scale(" + 1 / scale + ")",
    oval(
      front / 2,
      bottom * 0.62,
      (left + right) * 0.53,
      bottom * 0.52,
      "url(#shade)",
    ) +
      walls +
      g(
        "matrix(.5 .21 -.5 .21 0 0)",
        rect(0, 0, w, d, r.ground) + flooring,
        'stroke="#79432e38" stroke-width="1.8"',
      ) +
      edge(-left, "#c88968") +
      edge(right, "#a96b56"),
  );
}
export function scene(r: Room, sel?: number) {
  const n = Math.max(0, (r.time - 32) / 68);
  const shade = n ? 'filter="url(#dusk)"' : "";
  return (
    defs(n) +
    g("", base(r), shade) +
    g(
      "translate(" +
        dimensions(r).originX +
        " " +
        dimensions(r).originY +
        ") scale(" +
        Math.min(1, dimensions(r).width, dimensions(r).depth) /
          dimensions(r).scale +
        ") translate(-400 -264)",
      path("M46 395L300 291L606 420L356 529Z", "#fff7cc"),
      'stroke="none" pointer-events="none" opacity="' + 0.19 * (1 - n) + '"',
    ) +
    r.items
      .map((v) => project(v, r))
      .filter((p) => !r.hide.includes(p.k))
      .map((p) => {
        const { mirrored, back } = facing(p);
        const t = `translate(${p.x} ${p.y}) scale(${mirrored ? -p.s : p.s} ${p.s})`;
        const glow = /lamp|Fairy|Neon|Window|PC|Pendant/.test(p.k);
        return g(
          t,
          /Fairy|Neon|lamp|Pendant|Rug/.test(p.k)
            ? art(p.k, p.c, n, back)
            : g("", art(p.k, p.c, n, back), 'filter="url(#soft)"'),
          `data-id="${p.id}" data-locked="${!!p.locked}" ${glow ? "" : shade} ${p.id === sel ? 'class="chosen"' : ""}`,
        );
      })
      .join("") +
    r.items
      .map((v) => project(v, r))
      .filter((p) => /lamp|Pendant/.test(p.k))
      .map((p) =>
        oval(
          p.x,
          p.y - (p.k === "Floor lamp" ? 145 : p.k === "Pendant" ? 0 : 39) * p.s,
          180 * p.s,
          160 * p.s,
          "url(#halo)",
        ).replace(
          "<ellipse",
          '<ellipse stroke="none" pointer-events="none" opacity="' +
            (0.08 + 0.34 * n) +
            '"',
        ),
      )
      .join("")
  );
}
export function preview(s: string, view = "0 0 800 620") {
  return (
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" stroke="#62324930" stroke-linejoin="round" stroke-width="1.5">${s}</svg>`,
    )
  );
}
type History = { now: Room; past: Room[]; future: Room[] };
type State = {
  index: number;
  rooms: History[];
  select: (i: number) => void;
  edit: (r: Room, merge?: boolean) => void;
  undo: (redo: boolean) => void;
};
export const useStudio = create<State>((set, get) => {
  function update(h: History) {
    set((s) => ({ rooms: s.rooms.map((v, i) => (i === s.index ? h : v)) }));
  }
  return {
    index: -1,
    rooms: names.map((_, i) => ({ now: preset(i), past: [], future: [] })),
    select: (index) => set({ index }),
    edit(now, merge) {
      const h = get().rooms[get().index];
      update({
        now,
        past: merge ? h.past : [...h.past.slice(-59), h.now],
        future: [],
      });
    },
    undo(redo) {
      const { now, past, future } = get().rooms[get().index];
      if (redo && future.length)
        update({
          now: future[0],
          past: [...past, now],
          future: future.slice(1),
        });
      if (!redo && past.length)
        update({
          now: past.at(-1)!,
          past: past.slice(0, -1),
          future: [now, ...future],
        });
    },
  };
});
