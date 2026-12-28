export const catalog = {
  Furniture:
    "Bed|Sofa|Makeup vanity|Vanity chair|Dresser|Ottoman|Bench|Clothes rack|Desk|Office chair|Armchair|Bookshelf|Nightstand|Wardrobe|Dining table|Dining chair|Cafe table|TV|PC setup|Wall shelf",
  Kitchen: "Counter|Stove|Fridge|Sink|Mug set",
  Decor:
    "Makeup tray|Standing mirror|Rug|Poster|Mirror|Clock|Window|Curtains|Cat|Bunny|Cushion|Books|Book stack",
  Lights: "Floor lamp|Mushroom lamp|Fairy lights|Neon sign|Pendant",
  Plants: "Monstera|Small plant|Vine",
  Stickers: "Stars|Hearts",
};
export const all = Object.values(catalog).flatMap((v) => v.split("|"));
export const repeat = (n: number, f: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => f(i)).join("");
const wood = "url(#wood)",
  white = "#fff5e5",
  dark = "#514054",
  ink = "#63394435",
  gold = "#ffd076";
export const path = (d: string, c: string, extra = "") =>
  `<path d="${d}" fill="${c}" ${extra}/>`;
const line = (d: string, c = ink, w = 2) =>
  path(d, "none", `stroke="${c}" stroke-width="${w}"`);
export const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  c: string,
  r = 3,
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
export const oval = (x: number, y: number, w: number, h: number, c: string) =>
  `<ellipse ${c === "url(#shade)" ? 'stroke="none" pointer-events="none"' : ""} cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
export const g = (t: string, s: string, a = "") =>
  `<g transform="${t}" ${a}>${s}</g>`;
const at = (x: number, y: number, s: number, a: string) =>
  g(`translate(${x} ${y}) scale(${s})`, a);
export function defs(n: number) {
  return `<defs>${Object.entries({
    wood: ["#ffdfac", "#e9ac7a", "#b77656"],
    shine: ["#ffffff80", "#ffffff05", "#55234448"],
    sky: ["#89cdf5", "#ffe9cf", "#ffc29d"],
    night: ["#111440", "#495396", "#ff948a"],
    glass: ["#cce8ed", "#fffdf7", "#bdcfe4"],
    leaf: ["#b6d279", "#719958", "#387461"],
  })
    .map(
      ([k, v]) =>
        `<linearGradient id="${k}" x2=".28" y2="1">${v.map((c, i) => `<stop offset="${i / 2}" stop-color="${c}"/>`).join("")}</linearGradient>`,
    )
    .join("")}
<filter id="soft" x="-35%" y="-35%" width="175%" height="175%"><feDropShadow dx="4" dy="7" stdDeviation="5" flood-color="#662c41" flood-opacity=".23"/></filter>
<radialGradient id="halo"><stop stop-color="#ffffbc"/><stop offset="1" stop-color="#ffad49" stop-opacity="0"/></radialGradient>
<radialGradient id="shade"><stop stop-color="#682c42" stop-opacity=".36"/><stop offset="1" stop-color="#782c33" stop-opacity="0"/></radialGradient>
<filter id="dusk" color-interpolation-filters="sRGB"><feColorMatrix values="${1 - 0.69 * n} 0 0 0 .02 0 ${1 - 0.65 * n} 0 0 .01 0 0 ${1 - 0.48 * n} 0 .04 0 0 0 1 0"/></filter></defs>`;
}
function pad(x: number, y: number, w: number, h: number, c: string, r = 8) {
  return (
    rect(x, y, w, h, c, r) +
    rect(x, y, w, h, "url(#shine)", r) +
    line(`M${x + r} ${y + 2}h${w - 2 * r}`, "#ffffff66", 1.6)
  );
}
const heart = path("M0 6C-19 -6 -4 -12 0 -5C6 -13 17 -5 0 6", white);
const star = path("M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12", gold);
const shadow = (w: number) => oval(0, 0, w, w * 0.39, "url(#shade)");
const front = (x: number, y: number, s: string) =>
  g(`matrix(1 .42 0 1 ${x} ${y})`, s);
const top = (x: number, y: number, s: string) =>
  g(`matrix(1 .42 -1 .42 ${x} ${y})`, s);
function box(w: number, d: number, h: number, c = wood) {
  const x = (d - w) / 2,
    y = -(w + d) * 0.21;
  return g(
    `translate(${x} ${y})`,
    front(-d, 0.42 * d, rect(0, -h, w, h, c) + rect(0, -h, w, h, "#6e334014")) +
      g(
        `matrix(1 -.42 0 1 ${w - d} ${-y * 2})`,
        rect(0, -h, d, h, c) + rect(0, -h, d, h, "#53233741"),
      ) +
      top(0, -h, rect(0, 0, w, d, c) + rect(0, 0, w, d, "#ffedd344")),
  );
}
const books = repeat(
  7,
  (i) =>
    pad(
      i * 10 - 35,
      -32 - ((i * 13) % 15),
      10,
      32 + ((i * 13) % 15),
      ["#ffab93", "#98b395", "#db967d", white, "#cdabdb"][i % 5],
      2,
    ) + rect(i * 10 - 33, -10, 6, 2, white),
);
const stack = repeat(
  3,
  (i) =>
    pad(
      -30 + (i % 2) * 6,
      -10 - i * 10,
      55,
      10,
      [dark, "#ffac96", "#9abda1"][i],
      3,
    ) + rect(-25 + (i % 2) * 6, -8 - i * 10, 49, 6, white),
);
function plant(c: string) {
  return (
    shadow(42) +
    pad(-25, -46, 50, 46, c, 13) +
    pad(-28, -50, 56, 12, c, 5) +
    oval(0, -47, 24, 5, "#855338") +
    repeat(9, (i) =>
      g(
        `translate(0 -46) rotate(${((i * 47) % 150) - 75}) scale(${1 - i * 0.048})`,
        line("M0 0Q6 -30 0 -69", "#477653", 3) +
          path(
            "M0 -47C-30 -35 -33 -67 -9 -66L-26 -71Q-25 -86 -9 -78L-20 -87Q0 -114 19 -87L9 -78Q29 -84 25 -70L12 -65Q32 -68 22 -53Q15 -42 0 -47",
            "url(#leaf)",
          ) +
          line("M0 -50V-91", "#f3f5be77"),
      ),
    )
  );
}
function pet(b: boolean, c: string) {
  return (
    shadow(45) +
    oval(0, -22, 28, 24, c) +
    oval(0, -22, 28, 24, "url(#shine)") +
    [-1, 1]
      .map((i) =>
        g(
          "scale(" + i + " 1)",
          oval(20, -7, 11, 8, c) +
            (b
              ? oval(16, -75, 10, 27, c) + oval(16, -77, 5, 18, "#fcb6ac")
              : path("M10 -57L27 -71L29 -42", c)),
        ),
      )
      .join("") +
    oval(0, -44, 32, 26, c) +
    oval(0, -44, 32, 26, "url(#shine)") +
    [-1, 1]
      .map(
        (i) =>
          oval(i * 19, -38, 6, 3, "#ffaaa3") +
          (b
            ? oval(i * 12, -45, 2.6, 3, dark)
            : line("M" + (i * 12 - 5) + " -44q5 6 10 0", dark)),
      )
      .join("") +
    line("M-5 -38q3 4 5 0q2 4 5 0", dark)
  );
}
function landscape(n: number) {
  return (
    rect(0, 0, 160, 145, "url(#sky)") +
    oval(101, 35, 15, 15, "#fffab8") +
    path(
      "M20 37Q24 25 32 30C33 13 56 14 57 28Q72 25 73 37Z M88 70Q90 60 98 63C102 51 113 50 118 60Q132 55 135 70Z",
      "#fffbf2ec",
      'stroke="none"',
    ) +
    g(
      "",
      rect(0, 0, 160, 145, "url(#night)") +
        path("M105 16A17 17 0 1 0 120 39Q101 42 105 16", white) +
        repeat(24, (i) =>
          at(8 + ((i * 37) % 143), 8 + ((i * 29) % 70), 0.23, star),
        ),
      `opacity="${n}"`,
    ) +
    path(
      "M0 96L38 56L80 102L111 69L160 110V145H0Z",
      n > 0.55 ? "#4a4581" : "#d4abd4",
    ) +
    path("M0 91Q44 117 84 96T160 94V145H0Z", n > 0.55 ? "#292858" : "#9bb4b0") +
    path(
      "M0 128Q39 94 85 121T160 119V145H0Z",
      n > 0.55 ? "#151b45" : "#759884",
    ) +
    g(
      "",
      repeat(13, (i) => {
        const h = 17 + ((i * 19) % 38);
        return (
          rect(i * 12, 145 - h, 13, h, "#171b45", 0) +
          repeat(3, (j) => rect(i * 12 + 3, 151 - h + j * 7, 3, 3, gold, 0))
        );
      }),
      `opacity="${n}"`,
    )
  );
}
export function art(k: string, c: string, n = 0, back = false): string {
  const light = (x: number, y: number, r: number) =>
    g(
      "",
      oval(x, y, r, r, "url(#halo)"),
      `opacity="${0.48 + n * 0.52}" pointer-events="none" stroke="none"`,
    );
  const feet = (w: number, d: number, h: number) =>
    shadow(w + d) +
    [-1, 1]
      .map((i) =>
        [-1, 1]
          .map((j) =>
            pad(i * w + j * d - 5, (i * w - j * d) * 0.42 - h, 10, h, wood, 4),
          )
          .join(""),
      )
      .join("");
  const curtain =
    rect(-12, -158, 184, 6, wood) +
    [0, 160]
      .map((i) =>
        g(
          "translate(" + i + " -154) scale(" + (i ? -1 : 1) + " 1)",
          repeat(4, (j) =>
            g(
              "translate(" + j * 10 + " 0)",
              path("M0 0H16Q13 86 3 108L12 170Q0 176 -8 170L-4 108Z", c) +
                path(
                  "M0 0H16Q13 86 3 108L12 170Q0 176 -8 170L-4 108Z",
                  "url(#shine)",
                ),
            ),
          ) + rect(-5, 105, 40, 8, wood),
        ),
      )
      .join("");
  switch (k) {
    case "Window":
      return g(
        "matrix(1 -.42 0 1 -80 34)",
        rect(-6, -151, 172, 158, wood) +
          g("translate(0 -145)", landscape(n)) +
          rect(77, -145, 6, 146, white) +
          rect(0, -91, 160, 6, white) +
          pad(-13, 0, 186, 10, wood) +
          g("", curtain, n > 0.5 ? 'filter="url(#dusk)"' : ""),
      );
    case "Curtains":
      return g("matrix(1 -.42 0 1 -80 34)", curtain);

    case "Makeup tray":
      return (
        shadow(51) +
        box(68, 32, 5, "#efd392") +
        [-24, -3, 18]
          .map((x, i) =>
            at(
              x,
              -6 + x * 0.4,
              1,
              pad(
                -8,
                -22 - i * 3,
                16,
                22 + i * 3,
                [c, "#dbaacf", "#ffccb8"][i],
                5,
              ) +
                pad(-5, -32 - i * 3, 10, 11, gold, 2) +
                rect(-4, -15, 8, 8, white),
            ),
          )
          .join("")
      );
    case "Makeup vanity": {
      const mirror = front(
        -24,
        -141,
        pad(0, -125, 117, 126, c, 34) +
          pad(9, -116, 99, 108, back ? wood : "url(#glass)", 28) +
          (back
            ? ""
            : line("M26 -49l49 -53M42 -41l37 -41", white, 4) +
              repeat(12, (i) =>
                oval(
                  i < 8 ? (i % 2 ? 109 : 8) : 22 + (i - 8) * 24,
                  i < 8 ? -88 + Math.floor(i / 2) * 23 : -115,
                  5,
                  5,
                  "#fffcca",
                ),
              )),
      );
      const legs =
        feet(83, 30, 88) + g("translate(0 -81)", box(186, 78, 15, c));
      const drawer = front(
        -132,
        -111,
        repeat(
          3,
          (i) =>
            pad(3 + i * 61, 1, 58, 23, c, 4) +
            oval(33 + i * 61, 12, 5, 4, gold),
        ),
      );
      return (
        legs +
        (back
          ? front(
              -97,
              -115,
              pad(0, -125, 117, 126, wood, 34) + pad(10, -114, 97, 104, c, 26),
            )
          : mirror +
            drawer +
            at(-74, -125, 0.62, art("Makeup tray", c)) +
            at(71, -63, 0.38, plant(white)) +
            at(
              34,
              -74,
              0.72,
              oval(0, -4, 20, 7, gold) + oval(0, -9, 20, 7, white),
            ))
      );
    }
    case "Standing mirror":
      return (
        shadow(70) +
        feet(32, 17, 48) +
        front(
          -48,
          -36,
          pad(0, -182, 96, 187, c, 45) +
            pad(8, -174, 80, 170, back ? wood : "url(#glass)", 40) +
            (back ? "" : line("M21 -74l52 -66M26 -54l46 -54", white, 5)),
        )
      );
    case "Vanity chair": {
      const shell = front(
        back ? -57 : 2,
        back ? -57 : -85,
        repeat(5, (i) =>
          pad(i * 13, -62 - Math.sin((i * Math.PI) / 4) * 14, 22, 80, c, 11),
        ) + oval(37, -27, 5, 5, gold),
      );
      return (
        feet(26, 20, 46) +
        (back ? "" : shell) +
        oval(0, -46, 53, 22, c) +
        oval(0, -54, 53, 22, c) +
        oval(0, -55, 52, 21, "url(#shine)") +
        (back ? shell : "")
      );
    }
    case "Ottoman":
    case "Bench": {
      const w = k === "Bench" ? 131 : 66;
      return (
        feet(w / 2 - 7, 22, 37) +
        g("translate(0 -22)", box(w, 62, 26, c)) +
        top(
          31 - w / 2,
          -48 - (w + 62) * 0.21,
          pad(-2, -2, w + 4, 66, c, 12) +
            repeat(k === "Bench" ? 8 : 4, (i) =>
              oval(
                15 + (i % Math.round(w / 32)) * 32,
                15 + Math.floor(i / Math.round(w / 32)) * 31,
                4,
                4,
                gold,
              ),
            ),
        )
      );
    }
    case "Clothes rack":
      return (
        shadow(117) +
        front(
          -74,
          -31,
          pad(0, -169, 8, 167, wood) +
            pad(144, -169, 8, 167, wood) +
            pad(-6, -174, 165, 9, gold) +
            repeat(5, (i) =>
              at(
                24 + i * 25,
                -166,
                1,
                line("M0 12q12 -16 -1 -12q-6 1 -3 6", dark, 2) +
                  path(
                    "M0 10l25 14 -8 23 -6 -3 6 55h-37l6 -55 -7 3 -7 -23Z",
                    [c, "#b4cfb3", white, "#b99cd9", "#ffac9a"][i],
                  ) +
                  path(
                    "M0 10l25 14 -8 23 -6 -3 6 55h-37l6 -55 -7 3 -7 -23Z",
                    "url(#shine)",
                  ),
              ),
            ),
        ) +
        box(160, 54, 9)
      );
    case "Dresser":
      return (
        shadow(113) +
        box(155, 58, 105, c) +
        (back
          ? ""
          : front(
              -106,
              -125,
              repeat(
                3,
                (i) =>
                  pad(4, 4 + i * 33, 147, 30, c, 5) +
                  oval(43, 19 + i * 33, 5, 4, gold) +
                  oval(111, 19 + i * 33, 5, 4, gold),
              ),
            ))
      );
    case "Bed":
      if (back)
        return (
          feet(81, 110, 33) +
          g("translate(0 -20)", box(177, 240, 23)) +
          g("translate(0 -43)", box(182, 240, 33, c)) +
          top(
            30,
            -164,
            repeat(24, (i) =>
              at(18 + (i % 6) * 30, 20 + Math.floor(i / 6) * 36, 1, heart),
            ) + pad(0, 127, 182, 24, white),
          ) +
          front(
            -210,
            -7,
            pad(0, -134, 182, 133, wood, 14) + pad(8, -126, 166, 95, c, 12),
          )
        );

      return (
        feet(81, 110, 33) +
        g("translate(0 -20)", box(177, 240, 23)) +
        front(
          26,
          -145,
          pad(-1, -88, 182, 99, wood, 16) + pad(7, -80, 165, 74, c, 16),
        ) +
        g("translate(0 -39)", box(178, 237, 33, white)) +
        front(
          -22,
          -127,
          pad(0, -65, 83, 62, white, 17) +
            pad(85, -65, 83, 62, white, 17) +
            line("M8 -54Q26 -60 70 -55M95 -54Q124 -59 156 -54", "#e6c7b7", 2) +
            pad(45, -42, 73, 45, c, 15) +
            at(81, -20, 1, heart),
        ) +
        front(
          -207,
          -34,
          pad(0, -24, 183, 54, c, 10) +
            repeat(9, (i) =>
              line("M" + (10 + i * 20) + " -13q-4 15 1 37", "#ffffff52", 3),
            ),
        ) +
        g("matrix(1 -.42 0 1 -24 43)", pad(0, -25, 159, 52, c, 9)) +
        top(
          37,
          -161,
          pad(0, 82, 184, 163, c, 14) +
            repeat(24, (i) =>
              at(18 + (i % 6) * 29, 112 + Math.floor(i / 6) * 34, 0.93, heart),
            ) +
            pad(-3, 75, 190, 23, white, 9) +
            repeat(6, (i) =>
              line("M" + (i * 31 + 7) + " 236q6 -21 0 -43", "#843d5519", 5),
            ) +
            pad(-2, 188, 188, 37, "#fff3e7dc", 8) +
            repeat(30, (i) =>
              line("M" + (i * 6 + 5) + " 220l-2 11", "#fff5ddee", 3),
            ) +
            repeat(15, (i) =>
              line("M" + (i * 12 + 5) + " 191l6 11 -6 12", "#df9e8588", 2),
            ) +
            repeat(4, (i) =>
              line("M3 " + (194 + i * 8) + "h176", "#ffffff80", 2),
            ),
        )
      );
    case "Sofa":
    case "Armchair": {
      const w = k === "Sofa" ? 180 : 88;
      if (back)
        return (
          feet(w / 2 - 9, 31, 23) +
          g("translate(0 -19)", box(w, 84, 45, c)) +
          front(
            -42 - w / 2,
            13 - w * 0.21,
            pad(0, -113, w, 100, c, 15) + pad(8, -104, w - 16, 78, c, 10),
          )
        );
      return (
        feet(w / 2 - 9, 31, 23) +
        g("translate(0 -14)", box(w, 85, 35, c)) +
        front(
          33 - w / 2,
          -w * 0.21 - 14,
          pad(0, -96, w, 79, c, 18) +
            repeat(w > 100 ? 2 : 1, (i) => pad(i * 86 + 5, -90, 81, 68, c, 15)),
        ) +
        top(42 - w / 2, -w * 0.21 - 66, pad(0, 12, w, 78, c, 15)) +
        front(-42 - w / 2, 13 - w * 0.21, pad(0, -62, w, 27, c, 11)) +
        [0, w - 18]
          .map((i) =>
            g(
              `matrix(1 -.42 0 1 ${i - w / 2 - 45} ${(i - w / 2 + 45) * 0.42})`,
              pad(0, -83, 86, 62, c, 14) + pad(-2, -86, 87, 18, c, 9),
            ),
          )
          .join("") +
        at(8, -89, 0.74, art("Cushion", white))
      );
    }
    case "Rug":
      return top(
        0,
        -121,
        pad(0, 0, 290, 290, c, 52) +
          rect(12, 12, 266, 266, "none", 48).replace(
            "fill=",
            'stroke="#fff3d5" stroke-width="5" fill=',
          ) +
          repeat(3, (i) =>
            line(
              "M" + (70 + i * 65) + " 34q-40 55 0 107t0 112",
              "#fff1db99",
              29,
            ),
          ),
      );
    case "Desk":
    case "Dining table":
      return (
        feet(95, 37, 97) +
        g("translate(0 -88)", box(210, 90, 14, c)) +
        (back
          ? front(-145, -123, pad(0, 0, 210, 17, c))
          : front(
              -145,
              -123,
              pad(0, 0, 68, 26, wood, 4) + rect(25, 9, 20, 4, dark),
            ))
      );
    case "PC setup":
    case "TV":
      return (
        front(
          -65,
          -27,
          pad(38, -7, 54, 9, dark, 4) +
            rect(58, -30, 14, 26, dark) +
            pad(-4, -101, 139, 86, c, 6) +
            (back
              ? pad(28, -82, 72, 47, dark, 7)
              : g("translate(1 -96) scale(.81 .52)", landscape(0.85))),
        ) +
        (k === "TV"
          ? ""
          : top(
              -69,
              -36,
              pad(0, 0, 95, 30, dark, 4) +
                repeat(36, (i) =>
                  rect(
                    4 + (i % 12) * 7.4,
                    4 + Math.floor(i / 12) * 8,
                    6,
                    6,
                    "#dab5ff",
                    1,
                  ),
                ) +
                oval(115, 14, 9, 13, dark),
            ))
      );
    case "Office chair":
    case "Dining chair":
      return (
        (k === "Office chair"
          ? shadow(62) +
            repeat(5, (i) =>
              g(
                "rotate(" + i * 72 + ") scale(1 .45)",
                line("M0 0H39", dark, 6) + oval(39, 0, 6, 7, dark),
              ),
            ).replaceAll(
              /rotate\((\d+)\) scale\(1 .45\)/g,
              "scale(1 .45) rotate($1)",
            ) +
            pad(-6, -57, 12, 58, dark, 3)
          : feet(27, 24, 55)) +
        g("translate(0 -50)", box(65, 57, 12, c)) +
        front(
          back ? 0 : -47,
          back ? -81 : -56,
          pad(0, -87, 67, 93, c, 20) +
            pad(6, -80, 55, 59, c, 17) +
            at(33, -53, 1, heart),
        )
      );
    case "Monstera":
      return plant(c);
    case "Small plant":
      return at(0, 0, 0.41, plant(c));
    case "Book stack":
      return stack.replace(dark, c);
    case "Books":
      return books.replaceAll("#ffab93", c);
    case "Bunny":
    case "Cat":
      return pet(k === "Bunny", c);
    case "Cushion":
      return g(
        "rotate(-12)",
        pad(-30, -52, 60, 52, c, 12) + at(0, -26, 1.4, heart),
      );
    case "Wall shelf":
      return (
        box(126, 32, 10) + front(-23, -19, books + at(63, 0, 0.4, plant(c)))
      );
    case "Vine":
      return (
        line("M0 -141Q-11 -106 0 -79T0 -7", "#648152", 3) +
        repeat(14, (i) =>
          at(
            Math.sin(i * 0.43) * -6 + (i % 2 ? 7 : -7),
            i * 9 - 135,
            0.98,
            g(
              "rotate(" + (i % 2 ? -35 : 35) + ")",
              heart.replace(white, i % 2 ? c : "#739459") +
                line("M0 -4V4", "#e2efb8aa", 1),
            ),
          ),
        )
      );
    case "Fairy lights":
      return front(
        -170,
        -72,
        line("M0 0Q170 125 340 0", dark, 1.6) +
          repeat(16, (i) => {
            const x = i / 15,
              y = 250 * x * (1 - x);
            return (
              light(340 * x, y, 13 + n * 10) +
              oval(340 * x, y, 5, 6, "#fffabd") +
              oval(340 * x, y, 2, 3, c)
            );
          }),
      );
    case "Poster":
      return front(
        -41,
        -17,
        pad(0, -110, 82, 110, c, 2) +
          g("translate(6 -104) scale(.44 .53)", landscape(0.79)) +
          '<text x="40" y="-9" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="19" fill="#925872">dream</text>',
      );
    case "Clock":
      return front(
        0,
        0,
        oval(0, -39, 38, 38, c) +
          oval(0, -39, 32, 32, white) +
          line("M0 -63V-39L15 -33", dark, 4),
      );
    case "Mirror":
      return front(
        0,
        0,
        pad(-42, -150, 84, 152, c, 40) +
          pad(-35, -143, 70, 138, "url(#glass)", 35) +
          line("M-19 -68l39 -44M-11 -55l32 -36", white, 4),
      );
    case "Floor lamp":
    case "Mushroom lamp":
    case "Pendant": {
      const h = k === "Floor lamp" ? 153 : k === "Pendant" ? 0 : 52;
      return (
        (h
          ? shadow(40) + oval(0, 0, 27, 9, wood) + pad(-5, -h, 10, h, gold, 4)
          : line("M0 -120V-22", dark, 3)) +
        light(0, -h, 94 + n * 63) +
        at(
          0,
          -h,
          1,
          path("M-42 0A42 40 0 0 1 42 0Q0 20 -42 0", c) +
            path("M-42 0A42 40 0 0 1 42 0Q0 20 -42 0", "url(#shine)") +
            oval(0, 1, 41, 8, "#fff9ba"),
        )
      );
    }
    case "Neon sign":
      return light(0, -34, 89) + at(0, -35, 5, heart.replace(white, c));
    case "Stars":
    case "Hearts":
      return repeat(3, (i) =>
        at(
          i * 35 - 35,
          i === 1 ? -42 : -14,
          i === 1 ? 2 : 1.2,
          (k === "Stars" ? star : heart).replace(gold, c).replace(white, c),
        ),
      );
    case "Cafe table":
      return (
        shadow(67) +
        oval(0, 0, 39, 17, wood) +
        pad(-8, -94, 16, 94, wood) +
        oval(0, -89, 75, 32, wood) +
        oval(0, -96, 75, 32, c)
      );
    case "Mug set":
      return (
        shadow(30) +
        oval(15, -13, 10, 10, c) +
        oval(15, -13, 6, 6, white) +
        pad(-16, -28, 32, 30, c, 8) +
        oval(0, -27, 16, 6, white) +
        oval(0, -26, 13, 4, "#905744")
      );
    default: {
      const tall = ["Bookshelf", "Wardrobe", "Fridge"].includes(k),
        h = tall ? 184 : k === "Nightstand" ? 54 : 92,
        w = k === "Nightstand" ? 66 : 110,
        d = tall ? 48 : w === 66 ? 53 : 72;
      return (
        shadow(w) +
        box(w, d, h, c) +
        front(
          -(w + d) / 2,
          (d - w) * 0.21 - h,
          back
            ? pad(4, 5, w - 8, h - 10, c)
            : k === "Bookshelf"
              ? rect(5, 6, 100, 174, "#935b4a") +
                repeat(3, (i) =>
                  at(53, 55 + i * 58, 1, books + rect(-48, 0, 101, 10, wood)),
                )
              : repeat(
                  2,
                  (i) =>
                    pad(
                      4,
                      4 + i * h * 0.5,
                      w - 8,
                      h * 0.5 - 7,
                      k === "Stove" && i ? dark : c,
                      4,
                    ) + rect(w / 2 - 12, 9 + i * h * 0.5, 24, 4, dark),
                ),
        ) +
        top(
          (d - w) / 2,
          -h - (d + w) * 0.21,
          k === "Sink"
            ? pad(10, 8, 90, 56, "#8095a2") +
                line("M55 21v-24q21 -17 18 12", white, 6)
            : k === "Stove"
              ? repeat(4, (i) =>
                  oval(
                    28 + (i % 2) * 53,
                    19 + Math.floor(i / 2) * 34,
                    15,
                    15,
                    dark,
                  ),
                )
              : "",
        )
      );
    }
  }
}
