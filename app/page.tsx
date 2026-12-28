"use client";
import {
  useMemo,
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  memo,
} from "react";
import { motion } from "framer-motion";
import {
  House,
  Lock,
  Unlock,
  Maximize,
  PanelBottomClose,
  PanelBottomOpen,
  Heart,
  ArrowRight,
  Plus,
  ArrowLeft,
  Dices,
  Download,
  Undo2,
  Redo2,
  Sun,
  Moon,
  Layers,
  Palette,
  Sparkles,
  RotateCcw,
  RotateCw,
  FlipHorizontal,
  Copy,
  Trash2,
  BringToFront,
  SendToBack,
  X,
  Minus,
  Armchair,
  SlidersHorizontal,
  ChevronDown,
  Check,
  FolderHeart,
  Hand,
  MousePointer2,
  Scan,
  Maximize2,
  Minimize2,
} from "lucide-react";
import {
  names,
  project,
  dimensions,
  useStudio,
  preset,
  preview,
  scene,
  Room,
  Piece,
  extras,
  accents,
  walls,
  colors,
  floors,
  color,
  piece,
} from "./rooms";
import { art, defs, all, catalog } from "./art";

const thumbs = new Map<string, string>();
const Tile = memo(function Tile({ k, i }: { k: string; i: number }) {
  const key = i + k;
  const [src, set] = useState(thumbs.get(key));
  useEffect(() => {
    if (src) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.innerHTML = defs(0) + art(k, color(k, i), 0);
    svg.style.cssText = "position:absolute;visibility:hidden";
    document.body.append(svg);
    const b = svg.getBBox();
    svg.remove();
    const url = preview(
      svg.innerHTML,
      [b.x - 4, b.y - 4, b.width + 8, b.height + 8].join(" "),
    );
    thumbs.set(key, url);
    set(url);
  }, [i, k, src]);
  return (
    <>
      <img src={src} alt="" draggable={false} />
      {k}
    </>
  );
});
function Swatches({
  value,
  list,
  change,
}: {
  value: string;
  list: string[];
  change: (s: string) => void;
}) {
  return (
    <div className="swatches">
      {list.map((c) => (
        <button
          key={c}
          aria-label={c}
          style={{ background: c }}
          onClick={() => change(c)}
        >
          {value === c && <Check />}
        </button>
      ))}
      <label style={{ background: list.includes(value) ? undefined : value }}>
        <Plus />
        <input
          type="color"
          value={value}
          onChange={(e) => change(e.target.value)}
        />
      </label>
    </div>
  );
}
function Brand() {
  return (
    <div className="brand">
      <b>
        <House />
        <Heart fill="white" />
      </b>
      <span>
        DreamRoom <em>Designer</em>
      </span>
    </div>
  );
}
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(x, a));
type Save = { name: string; index: number; r: Room };
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
export default function Home() {
  const { index: i, rooms, edit, select, undo } = useStudio();
  const [id, sel] = useState<number>(),
    [cat, category] = useState("All"),
    [modal, show] = useState(""),
    [saved, save] = useState<Save[]>([]),
    [name, setName] = useState(""),
    [toast, say] = useState(""),
    [sheet, open] = useState(""),
    [zoom, setZoom] = useState(1),
    [wide, expand] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const svg = useRef<SVGSVGElement>(null),
    drag = useRef<{ p: Piece; x: number; y: number; moved: boolean } | null>(
      null,
    );
  const [map, toggleMap] = useState(false);
  const [compact, collapse] = useState(false);
  const [center, move] = useState({ x: 400, y: 310 });
  const home = i < 0;
  const [ratio, aspect] = useState(800 / 620);
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) =>
      aspect(entry.contentRect.width / Math.max(1, entry.contentRect.height)),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [home]);
  const [hand, pan] = useState(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  function fit() {
    setZoom(1);
    move({ x: 400, y: 310 });
    pan(false);
  }
  function navigate(x: number, y: number, z = zoom) {
    const marginX = Math.min(365, 315 / z),
      marginY = Math.min(280, 245 / z);
    move({
      x: clamp(x, marginX, 800 - marginX),
      y: clamp(y, marginY, 620 - marginY),
    });
  }
  function zoomAt(request: number, focus = center) {
    const next = clamp(request, 1, 5);
    if (next === 1) {
      fit();
      return;
    }
    navigate(
      focus.x + ((center.x - focus.x) * zoom) / next,
      focus.y + ((center.y - focus.y) * zoom) / next,
      next,
    );
    setZoom(next);
  }
  const hist = rooms[Math.max(i, 0)],
    r = hist.now;
  const { width, depth, scale: size, originX, originY } = dimensions(r);
  const resizing = useRef(false);
  function resizeRoom(w: number, d: number, dragging = false) {
    const next = { ...r, width: w, depth: d };
    if (
      (w < width || d < depth) &&
      r.items.some((v) => {
        const a = project(v, next);
        const u = (v.y - 264) / 0.42 + (v.x - 400),
          z = (v.y - 264) / 0.42 - (v.x - 400);
        const onFloor =
          u >= 0 && z >= 0 && u <= 740 * width && z <= 740 * depth;
        return (
          (onFloor && (u > 740 * w || z > 740 * d)) ||
          a.x < 10 ||
          a.x > 790 ||
          a.y < 10 ||
          a.y > 610
        );
      })
    ) {
      message("Move the outer furniture inward to shrink this room");
      return;
    }
    if (width === w && depth === d) return;
    edit(next, dragging && resizing.current);
    resizing.current = dragging;
    fit();
  }
  function toggleSize() {
    open(sheet === "size" ? "" : "size");
    if (sheet !== "size") fit();
  }

  const locked = r.items.filter((v) => v.locked);
  const worldX = (x: number) => 400 + (x - originX) * size,
    worldY = (y: number) => 264 + (y - originY) * size;
  const drawing = useMemo(() => ({ __html: scene(r, id) }), [r, id]);
  const mini = useMemo(
    () => (zoom > 1.25 ? preview(scene(r)) : ""),
    [r, zoom > 1.25],
  );
  const p = r.items.find((v) => v.id === id && !r.hide.includes(v.k));

  useEffect(() => {
    try {
      save(JSON.parse(localStorage.dreamSaved || "[]"));
    } catch {}
  }, []);
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    function wheel(e: WheelEvent) {
      e.preventDefault();
      zoomAt(zoom * Math.exp(-clamp(e.deltaY, -160, 160) * 0.002), point(e));
    }
    function key(e: KeyboardEvent) {
      if (modal || e.target instanceof HTMLInputElement) return;
      if (e.key === "Escape") {
        open("");
        sel(undefined);
        pan(false);
        expand(false);
      }
      if (e.key === "0") fit();
      if (e.key.toLowerCase() === "h") pan(true);
      if (e.key.toLowerCase() === "v") pan(false);
    }
    el.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    return () => {
      el.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
    };
  }, [home, zoom, center, modal]);
  function message(t: string) {
    say(t);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => say(""), 1800);
  }
  function go(j: number) {
    select(j);
    sel(undefined);
    category("All");
    open("");
    toggleMap(false);
    collapse(false);
    fit();
    setZoom(window.innerWidth < 650 ? 1.45 : 1);
    pointers.current.clear();
    expand(false);
    show("");
  }
  function persist(s: Save[]) {
    try {
      localStorage.dreamSaved = JSON.stringify(s);
      save(s);
      return true;
    } catch {
      message("Storage unavailable");
      return false;
    }
  }
  function patch(a: Partial<Room>, merge = false) {
    edit({ ...r, ...a }, merge);
  }
  function modify(a: Partial<Piece>, merge = false) {
    if (!p || (p.locked && a.locked !== false)) return;
    patch(
      { items: r.items.map((v) => (v.id === id ? { ...v, ...a } : v)) },
      merge,
    );
  }
  function add(
    k: string,
    x = center.x,
    y = clamp(center.y + 100 / zoom, 50, 565),
    copy?: Piece,
  ) {
    const v = copy
      ? {
          ...copy,
          x: clamp(copy.x + 35, worldX(40), worldX(760)),
          y: clamp(copy.y + 29, worldY(65), worldY(580)),
          id: Math.random(),
        }
      : piece(k, i, worldX(x), worldY(y));
    patch({ items: [...r.items, v], hide: r.hide.filter((a) => a !== k) });
    collapse(false);
    pan(false);
    sel(v.id);
    open("");
  }
  function layer(front: boolean) {
    if (!p || p.locked) return;
    const rest = r.items.filter((a) => a !== p);
    patch({ items: front ? [...rest, p] : [p, ...rest] });
    message(front ? "Brought to front" : "Sent to back");
  }
  function point(e: { clientX: number; clientY: number }) {
    return new DOMPoint(e.clientX, e.clientY).matrixTransform(
      svg.current!.getScreenCTM()!.inverse(),
    );
  }
  useLayoutEffect(() => {
    if (home || !p || wide || compact) return;
    const node = svg.current?.querySelector<SVGGElement>(".chosen");
    if (!node) return;
    const b = node.getBBox(),
      a = node.getCTM()!,
      m = svg.current!.getCTM()!.inverse().multiply(a);
    const corners = [b.x, b.x + b.width].flatMap((x) =>
      [b.y, b.y + b.height].map((y) => new DOMPoint(x, y).matrixTransform(m)),
    );
    const x = Math.min(...corners.map((v) => v.x)) - 6,
      y = Math.min(...corners.map((v) => v.y)) - 6;
    const w = Math.max(...corners.map((v) => v.x)) - x + 6,
      h = Math.max(...corners.map((v) => v.y)) - y + 6;
    svg.current!.insertAdjacentHTML(
      "beforeend",
      `<g class="outlineBox" pointer-events="none" stroke="none"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="#804cc6" stroke-width="3" stroke-dasharray="8 6"/></g>`,
    );
    return () => svg.current?.querySelector(".outlineBox")?.remove();
  }, [
    p,
    r,
    home,
    center,
    ratio,
    compact,
    hand,
    zoom,
    sheet,
    modal,
    wide,
    toast,
    cat,
    name,
  ]);
  async function download() {
    const img = new Image();
    img.src = preview(scene(r));
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 2400;
    canvas.height = 1860;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = r.time > 70 ? "#191d3c" : "#fff5eb";
    ctx.fillRect(0, 0, 2400, 1860);
    ctx.drawImage(img, 0, 0, 2400, 1860);
    const a = document.createElement("a");
    canvas.toBlob((blob) => {
      if (!blob) {
        message("Could not export");
        return;
      }
      a.href = URL.createObjectURL(blob);
      a.download = names[i] + ".png";
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      message("PNG ready");
    }, "image/png");
  }
  function randomize() {
    if (locked.length) {
      message("Unlock furniture before randomizing");
      return;
    }
    const t = preset(i === 7 ? Math.floor(Math.random() * 7) : i),
      floor = Math.floor(Math.random() * 5),
      flip = Math.random() < 0.5;
    edit({
      ...t,
      width,
      depth,
      wall: pick(walls),
      floor,
      ground: colors[floor],
      time: Math.floor(Math.random() * 101),
      items: t.items
        .map((v) => ({
          ...v,
          x: flip ? 800 - v.x : v.x,
          f: flip ? !v.f : v.f,
          c: accents.includes(v.c) ? pick(accents) : v.c,
        }))
        .concat(
          piece(
            pick(["Cat", "Bunny", "Book stack", "Small plant"]),
            i,
            275 + Math.random() * 235,
            490,
          ),
        ),
    });
    sel(undefined);
  }
  const minutes = Math.round(r.time * 9.6) + 360,
    hr = Math.floor(minutes / 60);
  const sorted = Array.from(
    new Set([
      ...(
        [
          "Bed|Makeup vanity|Vanity chair|Standing mirror|Sofa|Desk|Office chair|Mushroom lamp|Monstera|Bookshelf|Rug",
          "Sofa|Armchair|TV|Cafe table",
          "Dining table|Dining chair|Pendant",
          "Counter|Stove|Fridge|Sink",
          "Desk|Office chair|Bookshelf",
          "PC setup|Desk|Office chair|Neon sign",
          "Cafe table|Dining chair|Mug set",
          "",
        ][i] || ""
      )
        .split("|")
        .filter(Boolean),
      ...all,
    ]),
  );
  const library = (
    <button className="library" onClick={() => show("Saved rooms")}>
      <FolderHeart />
      Saved rooms
    </button>
  );
  return (
    <main
      className={
        home
          ? "home"
          : (wide ? "studio wide" : "studio") + (compact ? " compact" : "")
      }
    >
      <header>
        {!home && (
          <button title="All spaces" onClick={() => go(-1)}>
            <ArrowLeft />
          </button>
        )}
        <Brand />
        {home ? (
          library
        ) : (
          <>
            <label className="switch">
              {names[i]}
              <ChevronDown />
              <select
                aria-label="Switch space"
                value={i}
                onChange={(e) => go(+e.target.value)}
              >
                {names.map((k, j) => (
                  <option key={k} value={j}>
                    {k}
                  </option>
                ))}
              </select>
            </label>
            <button
              className="resizeRoom"
              aria-label="Resize room"
              aria-expanded={sheet === "size"}
              onClick={toggleSize}
            >
              <Maximize />
              Resize<span> room</span>
            </button>
            <div className="bar">
              <button
                title="Undo"
                disabled={!hist.past.length}
                onClick={() => undo(false)}
              >
                <Undo2 />
              </button>
              <button
                title="Redo"
                disabled={!hist.future.length}
                onClick={() => undo(true)}
              >
                <Redo2 />
              </button>
              <span className="divider" />
              <button
                aria-pressed={!hand}
                title="Select and move furniture (V)"
                onClick={() => pan(false)}
              >
                <MousePointer2 />
              </button>
              <button
                aria-pressed={hand}
                title="Pan room (H)"
                onClick={() => pan(true)}
              >
                <Hand />
              </button>
              <span className="divider" />
              <button title="Zoom out" onClick={() => zoomAt(zoom - 0.25)}>
                <Minus />
              </button>
              <button title="Fit room" onClick={fit}>
                {Math.round(zoom * 100)}%
              </button>
              <button title="Zoom in" onClick={() => zoomAt(zoom + 0.25)}>
                <Plus />
              </button>
              <button
                title={wide ? "Exit focus" : "Focus mode"}
                onClick={() => {
                  sel(undefined);
                  pan(wide ? false : true);
                  expand(!wide);
                  open("");
                }}
              >
                {wide ? <Minimize2 /> : <Maximize2 />}
              </button>
            </div>
            <nav>
              <button title="Randomize" onClick={randomize}>
                <Dices />
                <span>Randomize</span>
              </button>
              <button
                title="Save room"
                onClick={() => {
                  setName("My " + names[i]);
                  show("Save room");
                }}
              >
                <Heart />
                <span>Save</span>
              </button>
              <button
                className="primary"
                title="Export PNG"
                onClick={() =>
                  download().catch(() => message("Could not export"))
                }
              >
                <Download />
                <span>Export PNG</span>
              </button>
            </nav>
          </>
        )}
      </header>
      {home ? (
        <section className="welcome">
          <h1>What do you want to make first?</h1>
          <p>Pick a space to start designing your dream room.</p>
          <div className="cards">
            {names.map((k, j) => (
              <motion.button
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                key={k}
                onClick={() => go(j)}
                style={
                  {
                    "--tint": [
                      "#ffdfdf",
                      "#e3eedb",
                      "#ffebcf",
                      "#d7f2ee",
                      "#f8e4d3",
                      "#dedbff",
                      "#ffdfd2",
                      "#ebe3ff",
                    ][j],
                  } as React.CSSProperties
                }
              >
                <div className="picture">
                  <img alt="" src={preview(scene(rooms[j].now))} />
                  {j === 7 && !rooms[j].now.items.length && (
                    <b>
                      <Plus />
                    </b>
                  )}
                </div>
                <strong>
                  {k}
                  <i>
                    <ArrowRight />
                  </i>
                </strong>
              </motion.button>
            ))}
          </div>
        </section>
      ) : (
        <div
          className={
            "workspace " +
            (hand ? "panning " : "") +
            (r.time > 70 ? "night" : "")
          }
        >
          <aside className={sheet === "items" ? "show" : ""}>
            <h2>
              <Armchair />
              Furniture
              <button title="Close panel" onClick={() => open("")}>
                <X />
              </button>
            </h2>
            <select
              aria-label="Category"
              value={cat}
              onChange={(e) => category(e.target.value)}
            >
              {["All", ...Object.keys(catalog)].map((k) => (
                <option key={k} value={k}>
                  {k === "All"
                    ? "All items · " + all.length
                    : k === "Furniture"
                      ? "Furniture only"
                      : k}
                </option>
              ))}
            </select>
            <div className="gridItems">
              {(cat === "All"
                ? sorted
                : catalog[cat as keyof typeof catalog].split("|")
              ).map((k) => (
                <button
                  key={k}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData("text/plain", k)}
                  onClick={() => add(k)}
                >
                  <Tile key={i} k={k} i={i} />
                </button>
              ))}
            </div>
            <div className="tip">
              <Sparkles />
              Click or drag to place
            </div>
          </aside>
          <article>
            <div
              className="stage"
              style={{
                backgroundColor:
                  r.time > 32
                    ? "rgba(27,29,65," + (r.time - 32) / 68 + ")"
                    : "transparent",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox={`${center.x - 400 / zoom} ${center.y - 310 / zoom} ${800 / zoom} ${620 / zoom}`}
                ref={svg}
                stroke="#62324930"
                strokeWidth="1.5"
                strokeLinejoin="round"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const k = e.dataTransfer.getData("text/plain"),
                    v = point(e);
                  if (all.includes(k))
                    add(k, clamp(v.x, 40, 760), clamp(v.y + 35, 55, 575));
                }}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  pointers.current.set(e.pointerId, {
                    x: e.clientX,
                    y: e.clientY,
                  });
                  if (pointers.current.size > 1 || hand || wide) {
                    drag.current = null;
                    return;
                  }
                  if (sheet) {
                    open("");
                    return;
                  }
                  const a = (e.target as Element).closest("[data-id]"),
                    v = r.items.find(
                      (t) => t.id === Number(a?.getAttribute("data-id")),
                    );
                  if (v && compact) {
                    sel(v.id);
                    collapse(false);
                    return;
                  }
                  sel(v?.id);
                  if (v) {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    const q = point(e);
                    drag.current = { p: v, x: q.x, y: q.y, moved: false };
                  }
                }}
                onPointerMove={(e) => {
                  const before = pointers.current.get(e.pointerId);
                  if (!before) return;
                  pointers.current.set(e.pointerId, {
                    x: e.clientX,
                    y: e.clientY,
                  });
                  const scale = e.currentTarget.getScreenCTM()!.a;
                  if (pointers.current.size === 2) {
                    const other = Array.from(pointers.current.entries()).find(
                      ([key]) => key !== e.pointerId,
                    )![1];
                    const dist = Math.hypot(
                      before.x - other.x,
                      before.y - other.y,
                    );
                    if (dist > 4)
                      zoomAt(
                        (zoom *
                          Math.hypot(
                            e.clientX - other.x,
                            e.clientY - other.y,
                          )) /
                          dist,
                        point({
                          clientX: (other.x + e.clientX) / 2,
                          clientY: (other.y + e.clientY) / 2,
                        }),
                      );
                    return;
                  }
                  if (drag.current?.p.locked) return;
                  if (hand || wide || !drag.current) {
                    navigate(
                      center.x - (e.clientX - before.x) / scale,
                      center.y - (e.clientY - before.y) / scale,
                    );
                    return;
                  }
                  const d = drag.current;
                  if (!d) return;
                  const q = point(e);
                  if (!d.moved && Math.hypot(q.x - d.x, q.y - d.y) * scale < 8)
                    return;
                  modify(
                    {
                      x: clamp(
                        d.p.x + (q.x - d.x) * size,
                        worldX(15),
                        worldX(785),
                      ),
                      y: clamp(
                        d.p.y + (q.y - d.y) * size,
                        worldY(15),
                        worldY(603),
                      ),
                    },
                    d.moved,
                  );
                  d.moved = true;
                }}
                onLostPointerCapture={(e) => {
                  pointers.current.delete(e.pointerId);
                  drag.current = null;
                }}
                dangerouslySetInnerHTML={drawing}
              />
            </div>
            {zoom > 1.25 && map && !wide && (
              <button
                className="overview"
                title="Jump to area"
                onPointerDown={(e) => {
                  const b = e.currentTarget.getBoundingClientRect();
                  navigate(
                    ((e.clientX - b.left) * 800) / b.width,
                    ((e.clientY - b.top) * 620) / b.height,
                  );
                }}
              >
                <img alt="" draggable={false} src={mini} />
                <b
                  style={{
                    left: center.x / 8 + "%",
                    top: center.y / 6.2 + "%",
                    width:
                      Math.min(
                        100,
                        (100 * Math.max(1, (ratio * 620) / 800)) / zoom,
                      ) + "%",
                    height:
                      Math.min(
                        100,
                        (100 * Math.max(1, 800 / 620 / ratio)) / zoom,
                      ) + "%",
                  }}
                />
              </button>
            )}

            {!wide && (
              <div className="dock">
                {!compact &&
                  (p ? (
                    <section className="tools">
                      <strong>{p.k}</strong>
                      <button
                        title={p.locked ? "Unlock" : "Lock"}
                        className="lock"
                        aria-pressed={!!p.locked}
                        onClick={() => {
                          modify({ locked: !p.locked });
                          message(p.locked ? "Unlocked" : "Locked in place");
                        }}
                      >
                        {p.locked ? <Unlock /> : <Lock />}
                        {p.locked ? "Unlock" : "Lock"}
                      </button>
                      {!p.locked && (
                        <>
                          <button
                            title="Turn left"
                            onClick={() =>
                              modify({ turn: ((p.turn ?? 0) + 3) % 4 })
                            }
                          >
                            <RotateCcw />
                            Left
                          </button>
                          <button
                            title="Turn right"
                            onClick={() =>
                              modify({ turn: ((p.turn ?? 0) + 1) % 4 })
                            }
                          >
                            <RotateCw />
                            Right
                          </button>
                          <button
                            title="Flip"
                            onClick={() => modify({ f: !p.f })}
                          >
                            <FlipHorizontal />
                          </button>
                          <button
                            title="Send to back"
                            onClick={() => layer(false)}
                          >
                            <SendToBack />
                          </button>
                          <button
                            title="Bring to front"
                            onClick={() => layer(true)}
                          >
                            <BringToFront />
                          </button>
                          <button
                            title="Duplicate"
                            onClick={() => add(p.k, 0, 0, p)}
                          >
                            <Copy />
                          </button>
                          <button
                            title="Delete"
                            onClick={() => {
                              patch({ items: r.items.filter((v) => v !== p) });
                              sel(undefined);
                            }}
                          >
                            <Trash2 />
                          </button>
                          <div className="sizing">
                            <button
                              title="Shrink"
                              onClick={() =>
                                modify({ s: Math.max(0.25, p.s - 0.1) })
                              }
                            >
                              <Minus />
                            </button>
                            <input
                              type="range"
                              aria-label="Size"
                              min=".25"
                              max="3"
                              step=".01"
                              value={p.s}
                              onChange={(e) => modify({ s: +e.target.value })}
                            />
                            <button
                              title="Grow"
                              onClick={() =>
                                modify({ s: Math.min(3, p.s + 0.1) })
                              }
                            >
                              <Plus />
                            </button>
                          </div>
                          <Swatches
                            list={accents.slice(0, 5)}
                            value={p.c}
                            change={(c) => modify({ c })}
                          />
                        </>
                      )}
                      <button
                        title="Center selected item"
                        onClick={() => {
                          const v = project(p, r);
                          navigate(v.x, v.y - 55 * v.s, Math.max(zoom, 1.8));
                          setZoom(Math.max(zoom, 1.8));
                        }}
                      >
                        <Scan />
                      </button>
                      <button title="Deselect" onClick={() => sel(undefined)}>
                        <X />
                      </button>
                    </section>
                  ) : (
                    <footer>
                      <button title="Show whole room" onClick={fit}>
                        <Scan />
                        Fit room
                      </button>
                      <button onClick={() => open("items")}>
                        <Armchair />
                        Furniture
                      </button>
                      {library}
                      <button onClick={() => open("style")}>
                        <SlidersHorizontal />
                        Style
                      </button>
                      <button onClick={toggleSize}>
                        <Maximize />
                        Room size
                      </button>
                      <button onClick={() => open("locks")}>
                        <Lock />
                        Locks ({locked.length})
                      </button>
                      {zoom > 1.25 && (
                        <button
                          className="mapToggle"
                          aria-pressed={map}
                          onClick={() => toggleMap(!map)}
                        >
                          Map
                        </button>
                      )}
                    </footer>
                  ))}
                <button
                  className="dockToggle"
                  title={compact ? "Show controls" : "Hide controls"}
                  onClick={() => collapse(!compact)}
                >
                  {compact ? <PanelBottomOpen /> : <PanelBottomClose />}
                </button>
              </div>
            )}
          </article>
          {sheet === "size" && (
            <aside className="show sizePanel">
              <h2>
                <Maximize />
                Room size
                <button title="Close" onClick={() => open("")}>
                  <X />
                </button>
              </h2>

              <div className="roomDimensions">
                {(["Width", "Depth"] as const).map((label, index) => {
                  const value = Math.round((index ? depth : width) * 100);
                  const set = (pct: number, drag = false) =>
                    resizeRoom(
                      index ? width : pct / 100,
                      index ? pct / 100 : depth,
                      drag,
                    );
                  return (
                    <label key={label}>
                      {label}
                      <b>{value}%</b>
                      <span>
                        <button
                          aria-label={"Decrease " + label}
                          disabled={value <= 75}
                          onClick={() => set(value - 5)}
                        >
                          <Minus />
                        </button>
                        <input
                          type="range"
                          aria-label={"Room " + label.toLowerCase()}
                          min="75"
                          max="200"
                          step="5"
                          value={value}
                          onPointerDown={() => {
                            resizing.current = false;
                          }}
                          onPointerUp={() => {
                            resizing.current = false;
                          }}
                          onChange={(e) =>
                            set(+e.target.value, e.target.matches(":active"))
                          }
                        />
                        <button
                          aria-label={"Increase " + label}
                          disabled={value >= 200}
                          onClick={() => set(value + 5)}
                        >
                          <Plus />
                        </button>
                      </span>
                    </label>
                  );
                })}
              </div>
              <p>
                100% is the original wall length. Furniture stays the same size
                as the floor expands.
              </p>
              <h3>Square presets</h3>
              {[1, 1.3, 1.6, 2].map((value, j) => (
                <button
                  key={value}
                  aria-pressed={width === value && depth === value}
                  onClick={() => resizeRoom(value, value)}
                >
                  <Maximize style={{ width: 13 * value, height: 13 * value }} />
                  {["Standard", "Large", "Extra large", "Double"][j]}
                  <small>{Math.round(value * 100)}%</small>
                </button>
              ))}
            </aside>
          )}
          {sheet === "locks" && (
            <aside className="show sizePanel">
              <h2>
                <Lock />
                Furniture locks
                <button title="Close" onClick={() => open("")}>
                  <X />
                </button>
              </h2>
              <p>Lock finished pieces to prevent accidental edits.</p>
              <button
                disabled={!r.items.length}
                onClick={() =>
                  patch({
                    items: r.items.map((v) => ({
                      ...v,
                      locked: locked.length !== r.items.length,
                    })),
                  })
                }
              >
                {locked.length === r.items.length ? "Unlock all" : "Lock all"}
              </button>
              {r.items
                .slice()
                .reverse()
                .map((v, j) => (
                  <button
                    key={v.id}
                    aria-pressed={!!v.locked}
                    onClick={() =>
                      patch({
                        items: r.items.map((a) =>
                          a === v ? { ...a, locked: !a.locked } : a,
                        ),
                      })
                    }
                  >
                    {v.locked ? <Lock /> : <Unlock />}
                    {v.k}
                    <small>#{r.items.length - j}</small>
                  </button>
                ))}
            </aside>
          )}
          <aside className={"controls " + (sheet === "style" ? "show" : "")}>
            <h2>
              <Palette />
              Wall colour
              <button title="Close panel" onClick={() => open("")}>
                <X />
              </button>
            </h2>
            <Swatches
              list={walls.slice(0, 6)}
              value={r.wall}
              change={(wall) => patch({ wall })}
            />
            <hr />
            <h2>
              <Layers />
              Floor
            </h2>
            <div className="floors">
              {floors.map((k, j) => (
                <button
                  key={k}
                  aria-pressed={j === r.floor}
                  onClick={() => patch({ floor: j, ground: colors[j] })}
                >
                  <b style={{ backgroundColor: colors[j] }} />
                  {k}
                </button>
              ))}
            </div>
            <Swatches
              list={colors}
              value={r.ground}
              change={(ground) => patch({ ground })}
            />
            <hr />
            <h2>
              <Sun />
              Day to night
              <small>
                {hr % 12 || 12}:{String(minutes % 60).padStart(2, "0")}{" "}
                {hr >= 12 ? "PM" : "AM"}
              </small>
            </h2>
            <div className="time">
              <Sun />
              <input
                type="range"
                aria-label="Time"
                value={r.time}
                onChange={(e) => patch({ time: +e.target.value })}
              />
              <Moon />
            </div>
            <hr />
            <h2>
              <Sparkles />
              Extras
            </h2>
            {extras.map((k, j) => (
              <button
                key={k}
                role="switch"
                aria-checked={
                  r.items.some((v) => v.k === k) && !r.hide.includes(k)
                }
                onClick={() => {
                  if (!r.items.some((v) => v.k === k)) {
                    add(k, [575, 321, 465][j], [110, 453, 209][j]);
                    sel(undefined);
                  } else {
                    sel(undefined);
                    patch({
                      hide: r.hide.includes(k)
                        ? r.hide.filter((t) => t !== k)
                        : [...r.hide, k],
                    });
                  }
                }}
              >
                {["Fairy lights", "Plushies", "Posters"][j]}
                <i />
              </button>
            ))}
            <hr />
            <button
              className="reset"
              onClick={() => {
                if (locked.length) {
                  message("Unlock furniture before resetting");
                  return;
                }
                edit(preset(i));
                sel(undefined);
                fit();
              }}
            >
              <RotateCcw />
              Reset room
            </button>
            <button
              className="clear"
              onClick={() => {
                patch({ items: locked });
                sel(undefined);
              }}
            >
              {locked.length ? "Clear unlocked items" : "Clear room"}
            </button>
          </aside>
        </div>
      )}
      {modal && (
        <div className="backdrop" onClick={() => show("")}>
          <section onClick={(e) => e.stopPropagation()}>
            <h2>
              {modal}
              <button onClick={() => show("")}>
                <X />
              </button>
            </h2>
            {modal === "Save room" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (
                    name.trim() &&
                    persist([{ name: name.trim(), index: i, r }, ...saved])
                  ) {
                    message("Room saved");
                    show("");
                  }
                }}
              >
                <input
                  autoFocus
                  required
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <button className="primary">Save</button>
              </form>
            ) : saved.length ? (
              saved.map((s, j) => (
                <div className="entry" key={j}>
                  <button
                    onClick={() => {
                      go(s.index);
                      edit(s.r);
                    }}
                  >
                    <img width="74" src={preview(scene(s.r))} alt="" />
                    {s.name}
                  </button>
                  <button
                    title="Delete save"
                    onClick={() => persist(saved.filter((v) => v !== s))}
                  >
                    <Trash2 />
                  </button>
                </div>
              ))
            ) : (
              <p>Your saved designs will appear here.</p>
            )}
          </section>
        </div>
      )}
      {toast && <output>{toast}</output>}
    </main>
  );
}
