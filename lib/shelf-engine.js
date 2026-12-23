import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function mountShelf(root, assetBase = "") {
  const ac = new AbortController();
  const { signal } = ac;
  const $ = (id) => root.querySelector("#" + id);
  const app = root;
  const canvas = $("scene");
  let paused = false;
  let alive = true;
  let ready = false;
  let rafId = 0;

const N = 7;
const SPACING = 0.25;
const SHELF_TOP = 0;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const CATALOG = [
  {
    title: "活着",
    cover: `${assetBase}/covers/huozhe.jpg`,
    author: "余华",
    year: "1993",
    vol: "卷一",
    subtitle: "在被掏空的日子里，仍把一个人过完。",
    blurb: "福贵从阔少爷变成一无所有的老人。亲人陆续离开，他却还在把日子过下去。故事把苦难写得很白，也把“活着”留成一种态度。",
    authorNote: "余华，1960年生于浙江海盐。写这部小说时，他已从早期的实验叙事里走出来，改用一种极平的声音讲一个人的一生。",
    clues: ["留意福贵如何一次次失去，又如何把失去之后的日子过完。", "叙述很平，平得让事情自己站出来。", "最后仍在场的，是一个人，以及他与动物相伴的晚年。"],
    binding: "赭石布面 · 米白烫印",
    format: "140 × 210 mm · 想象版",
    theme: "活下去本身",
    motif: "一条路，一棵树",
    motifId: "tree",
    cloth: "#7c342c",
    foil: "#f3e1c8",
    accent: "#e3a48c",
    bg: "#161214",
    ribbon: "#c4553a",
    width: 0.152,
    height: 0.222,
    depth: 0.032
  },
  {
    title: "围城",
    cover: `${assetBase}/covers/weicheng.jpg`,
    author: "钱钟书",
    year: "1947",
    vol: "卷二",
    subtitle: "进退都不算安稳的人生处境。",
    blurb: "方鸿渐游学归来，在职业、恋爱和婚姻里一再碰壁。钱钟书用又密又利的句子，写一种走进去和走出来都不踏实的生活。",
    authorNote: "钱钟书（1910–1998），学者、作家。这部长篇完成于抗战之后，写的是一群知识分子的婚恋、谋生和自我解嘲。",
    clues: ["看方鸿渐每一次“差不多”的选择，怎样把他送进下一重围困。", "比喻本身就像城墙，又亮又挡人。", "城里城外，并不是一个可以真正抵达的方向。"],
    binding: "墨蓝布面 · 金箔",
    format: "148 × 210 mm · 想象版",
    theme: "围困与玩笑",
    motif: "回字形城垣",
    motifId: "wall",
    cloth: "#1d2a4a",
    foil: "#e4c27a",
    accent: "#e4c27a",
    bg: "#12141c",
    ribbon: "#c9a15b",
    width: 0.156,
    height: 0.226,
    depth: 0.034
  },
  {
    title: "我与地坛",
    cover: `${assetBase}/covers/ditan.jpg`,
    author: "史铁生",
    year: "1991",
    vol: "卷三",
    subtitle: "在园子里，与命运慢慢对坐。",
    blurb: "史铁生在地坛里度过最难的岁月。古柏、光阴和母亲叠在一起，这座园子成了可以安放命运的地方。",
    authorNote: "史铁生（1951–2010），北京人。二十一岁双腿瘫痪，此后长久坐在地坛里，也在那里把句子写了下来。",
    clues: ["园子里的时间几乎不动，动的是坐在里面的人。", "母亲出现的次数不多，分量却压过整座园子。", "这不是游记，是一个人与命运谈判的记录。"],
    binding: "苔绿布面 · 石色烫印",
    format: "150 × 220 mm · 想象版",
    theme: "园子与命运",
    motif: "祭坛与柏",
    motifId: "altar",
    cloth: "#3d5344",
    foil: "#e7e0d2",
    accent: "#c9d3c2",
    bg: "#121614",
    ribbon: "#d7c7a1",
    width: 0.15,
    height: 0.23,
    depth: 0.028
  },
  {
    title: "黄金时代",
    cover: `${assetBase}/covers/huangjin.jpg`,
    author: "王小波",
    year: "1994",
    vol: "卷四",
    subtitle: "荒唐年代里，还没被安排掉的日子。",
    blurb: "王二与陈清扬在被规定的年代里相爱。权力想给身体和名誉命名，他们用玩笑，把日子从规定里夺回来一点。",
    authorNote: "王小波（1952–1997）。这一篇写知青岁月里的王二与陈清扬，后来收进同名小说集。",
    clues: ["权力想给关系命名，两个人用玩笑把名字拆开。", "所谓黄金时代并不闪亮，它只是尚未被完全安排掉。", "叙述人一再声明自己不可靠，阅读时不必急着站队。"],
    binding: "琥珀布面 · 黑墨",
    format: "145 × 210 mm · 想象版",
    theme: "自由与荒诞",
    motif: "一轮日",
    motifId: "sun",
    cloth: "#c6a15b",
    foil: "#24180e",
    accent: "#e6c98a",
    bg: "#16140f",
    ribbon: "#8c3d2a",
    width: 0.148,
    height: 0.216,
    depth: 0.03
  },
  {
    title: "献给阿尔吉侬的花束",
    cover: `${assetBase}/covers/huashu.jpg`,
    author: "丹尼尔·凯斯",
    year: "1966",
    vol: "卷五",
    subtitle: "聪明来过，也没有换来被温柔对待。",
    blurb: "查理接受手术后变得异常聪明，又不得不看着这份聪明退去。小说问的是：一个人被看见，是否只发生在他显得有用的时候。",
    authorNote: "丹尼尔·凯斯（Daniel Keyes，1927–2014），美国作家。故事先以中篇面世，再写成长篇。中文世界常以这个译名读到它。",
    clues: ["注意查理的句子怎样变长，又怎样变回短的。", "聪明增长时，他开始看见别人如何对待从前的自己。", "花束是礼物，也是一个期限。"],
    binding: "暮紫布面 · 象牙烫印",
    format: "140 × 210 mm · 想象版",
    theme: "智力与被看见",
    motif: "一束花",
    motifId: "flower",
    cloth: "#6d587f",
    foil: "#f6f0e6",
    accent: "#e3d3ef",
    bg: "#16141a",
    ribbon: "#d7b15a",
    width: 0.15,
    height: 0.22,
    depth: 0.03
  },
  {
    title: "撒哈拉的故事",
    cover: `${assetBase}/covers/sahala.jpg`,
    author: "三毛",
    year: "1976",
    vol: "卷六",
    subtitle: "沙漠不是奇观，是会来客人的家。",
    blurb: "三毛写沙漠里的家。灶火、邻居、风沙和远行放在同一页里，荒凉因此有了温度。",
    authorNote: "三毛（1943–1991），原名陈懋平，后改名陈平。这些散文写她与荷西在撒哈拉过日子的片段。",
    clues: ["沙漠在这里会刮风、会断水，也会有人敲门。", "邻居的名字反复出现，远方就有了日常。", "语气很轻，里面放得下害怕，也放得下喜欢。"],
    binding: "沙色布面 · 青绿烫印",
    format: "148 × 210 mm · 想象版",
    theme: "远方与安家",
    motif: "沙丘",
    motifId: "dune",
    cloth: "#c4a574",
    foil: "#1c4d4a",
    accent: "#d7c09a",
    bg: "#16140f",
    ribbon: "#1f6f6a",
    width: 0.154,
    height: 0.218,
    depth: 0.026
  },
  {
    title: "沉默的大多数",
    cover: `${assetBase}/covers/chenmo.jpg`,
    author: "王小波",
    year: "1997",
    vol: "卷七",
    subtitle: "宁可把一件事想清楚，再决定说不说。",
    blurb: "这是王小波的杂文集。他不信任人云亦云，宁可站在喧哗旁边，用自己的头脑把事情想明白。",
    authorNote: "这部杂文出版于 1997 年。王小波写文化、道德和说话的权利，站在口号边上，坚持把推理留在句子里。",
    clues: ["看他如何拒绝“人人都这么说”。", "幽默是方法，不是把问题轻轻放过去。", "沉默不是没有想法，是不肯把想法换成掌声。"],
    binding: "炭黑布面 · 骨色烫印",
    format: "145 × 210 mm · 想象版",
    theme: "独立思考",
    motif: "安静的点阵",
    motifId: "dots",
    cloth: "#2a2a2e",
    foil: "#efe6d6",
    accent: "#d9d0c2",
    bg: "#121214",
    ribbon: "#b5523a",
    width: 0.15,
    height: 0.22,
    depth: 0.033
  }
];

const PAGE_NAMES = ["扉页", "关于这本书", "作者", "装帧", "阅读线索", "留白", "版本记录", "环衬"];

const state = {
  mode: "shelf",
  active: 0,
  conceal: 0,
  viewShift: 0,
  scrollCurrent: 0,
  scrollTarget: 0,
  hover: 0,
  muted: false,
  volume: 0.55,
  uiKey: "",
  cameraMode: "shelf",
  anims: [],
  pointer: null
};

const orbit = { yaw: 0.4, pitch: 0.16, dist: 0.98 };
const look = new THREE.Vector3();
const tmp = new THREE.Vector3();
let renderer, scene, camera, books, shelfMark, pmrem, environmentTarget;
const ownedTextures = new Set();
const raycaster = new THREE.Raycaster();
let audioCtx, masterGain, noiseBuffer, ambientStarted = false;
let last = performance.now();
let wheelAcc = 0;
let shownIndex = -1;
let pendingPointerMove = null;

function invalidate() {
  if (!alive || paused || !ready || document.hidden || rafId) return;
  if (root.dataset.shelfLoop !== "running") last = performance.now();
  root.dataset.shelfLoop = "running";
  rafId = requestAnimationFrame(frame);
}


function mod(n, m) {
  return ((n % m) + m) % m;
}

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

function smooth(t) {
  return t * t * (3 - 2 * t);
}

function dur(ms) {
  return reduceMotion ? 1 : ms;
}

function play(id, ms, apply, done) {
  state.anims = state.anims.filter((a) => a.id !== id);
  const fromTime = performance.now();
  state.anims.push({ id, fromTime, ms: dur(ms), apply, done });
  invalidate();
}

function stepAnims(now) {
  state.anims = state.anims.filter((a) => {
    const u = a.ms <= 1 ? 1 : clamp((now - a.fromTime) / a.ms, 0, 1);
    a.apply(smooth(u));
    if (u >= 1) {
      a.apply(1);
      if (a.done) a.done();
      return false;
    }
    return true;
  });
}

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasOf(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function splitTitle(title) {
  if (title.length <= 3) return [title];
  if (title.length === 4) return [title.slice(0, 2), title.slice(2)];
  if (title.length === 6) return [title.slice(0, 3), title.slice(3)];
  if (title.length >= 8) return [title.slice(0, 2), title.slice(2, 6), title.slice(6)];
  return [title];
}

function drawMotif(g, book, s) {
  g.save();
  g.strokeStyle = book.foil;
  g.fillStyle = book.foil;
  g.lineWidth = Math.max(2, s * 0.012);
  g.lineCap = "round";
  g.lineJoin = "round";
  const u = s * 0.34;
  if (book.motifId === "tree") {
    g.beginPath();
    g.moveTo(-u * 0.7, u * 0.85);
    g.lineTo(u * 0.7, u * 0.85);
    g.moveTo(0, u * 0.85);
    g.lineTo(0, -u * 0.15);
    g.moveTo(0, u * 0.15);
    g.lineTo(-u * 0.38, -u * 0.15);
    g.moveTo(0, -u * 0.05);
    g.lineTo(u * 0.42, -u * 0.42);
    g.moveTo(0, -u * 0.15);
    g.lineTo(-u * 0.16, -u * 0.62);
    g.stroke();
    g.beginPath();
    g.arc(0, -u * 0.78, u * 0.06, 0, Math.PI * 2);
    g.fill();
  } else if (book.motifId === "wall") {
    for (let i = 4; i >= 1; i -= 1) {
      const rw = u * 0.42 * i;
      const rh = u * 0.5 * i;
      g.strokeRect(-rw / 2, -rh / 2, rw, rh);
    }
    g.strokeRect(-u * 0.12, u * 0.35, u * 0.24, u * 0.28);
  } else if (book.motifId === "altar") {
    g.beginPath();
    g.arc(0, 0, u * 0.72, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(0, 0, u * 0.18, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.moveTo(-u * 0.85, u * 0.15);
    g.lineTo(u * 0.85, u * 0.15);
    g.moveTo(0, -u * 0.85);
    g.lineTo(0, u * 0.85);
    g.stroke();
  } else if (book.motifId === "sun") {
    g.beginPath();
    g.arc(0, 0, u * 0.28, 0, Math.PI * 2);
    g.stroke();
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      g.beginPath();
      g.moveTo(Math.cos(a) * u * 0.4, Math.sin(a) * u * 0.4);
      g.lineTo(Math.cos(a) * u * 0.78, Math.sin(a) * u * 0.78);
      g.stroke();
    }
  } else if (book.motifId === "flower") {
    for (let i = 0; i < 5; i += 1) {
      const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
      g.beginPath();
      g.ellipse(Math.cos(a) * u * 0.28, Math.sin(a) * u * 0.28, u * 0.16, u * 0.28, a, 0, Math.PI * 2);
      g.stroke();
    }
    g.beginPath();
    g.arc(0, 0, u * 0.08, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.moveTo(0, u * 0.2);
    g.quadraticCurveTo(u * 0.2, u * 0.7, 0, u * 0.95);
    g.stroke();
  } else if (book.motifId === "dune") {
    g.beginPath();
    for (let row = 0; row < 4; row += 1) {
      const y = -u * 0.45 + row * u * 0.32;
      g.moveTo(-u, y);
      for (let x = -u; x <= u; x += u * 0.08) {
        const yy = y + Math.sin((x / u) * Math.PI * 2 + row) * u * 0.08;
        g.lineTo(x, yy);
      }
    }
    g.stroke();
  } else {
    const step = u * 0.18;
    for (let y = -u; y <= u; y += step) {
      for (let x = -u * 0.85; x <= u * 0.85; x += step) {
        const hole = Math.hypot(x, y) < u * 0.22;
        if (hole) continue;
        g.beginPath();
        g.arc(x, y, u * 0.025, 0, Math.PI * 2);
        g.fill();
      }
    }
  }
  g.restore();
}

function weave(g, w, h) {
  g.save();
  g.globalAlpha = 0.045;
  g.strokeStyle = "#000";
  g.lineWidth = 1;
  for (let y = 0; y < h; y += 4) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(w, y);
    g.stroke();
  }
  g.strokeStyle = "#fff";
  for (let x = 0; x < w; x += 4) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, h);
    g.stroke();
  }
  g.restore();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(src));
    image.src = src;
  });
}

function paintPhotoCover(image) {
  const w = 820;
  const h = 1180;
  const c = canvasOf(w, h);
  const g = c.getContext("2d");
  const scale = Math.max(w / image.width, h / image.height);
  const dw = image.width * scale;
  const dh = image.height * scale;
  g.drawImage(image, (w - dw) / 2, (h - dh) / 2, dw, dh);
  return c;
}

function paintEndpaper(book) {
  const c = canvasOf(820, 1180);
  const g = c.getContext("2d");
  g.fillStyle = "#f3ecdf";
  g.fillRect(0, 0, 820, 1180);
  g.save();
  g.translate(410, 560);
  g.globalAlpha = 0.18;
  g.strokeStyle = book.cloth;
  g.fillStyle = book.cloth;
  drawMotif(g, book, 900);
  g.restore();
  g.globalAlpha = 1;
  g.fillStyle = "#5c5146";
  g.font = '500 22px "Noto Sans SC"';
  g.fillText(book.vol, 78, 120);
  g.font = '600 42px "Noto Serif SC"';
  g.fillStyle = "#2c241c";
  g.fillText(book.title, 78, 980);
  g.font = '500 24px "Noto Serif SC"';
  g.fillStyle = "#6a5e52";
  g.fillText(book.author, 78, 1030);
  return c;
}

function paintBack(book) {
  const c = canvasOf(820, 1180);
  const g = c.getContext("2d");
  g.fillStyle = book.cloth;
  g.fillRect(0, 0, 820, 1180);
  weave(g, 820, 1180);
  g.fillStyle = book.foil;
  g.font = '500 22px "Noto Sans SC"';
  g.fillText("纸上七卷", 78, 140);
  g.font = '600 48px "Noto Serif SC"';
  splitTitle(book.title).forEach((line, i) => g.fillText(line, 78, 230 + i * 64));
  g.font = '500 24px "Noto Sans SC"';
  wrapText(g, book.subtitle, 78, 520, 640, 40);
  g.font = '500 22px "Noto Sans SC"';
  g.fillText(`${book.author}  ·  ${book.year}`, 78, 1040);
  return c;
}

function paintSpine(book) {
  const c = canvasOf(180, 980);
  const g = c.getContext("2d");
  g.fillStyle = book.cloth;
  g.fillRect(0, 0, 180, 980);
  weave(g, 180, 980);
  g.fillStyle = book.foil;
  g.textAlign = "center";
  const chars = [...book.title];
  const size = chars.length > 6 ? 48 : 60;
  g.font = `600 ${size}px "Noto Serif SC"`;
  const start = (980 - chars.length * (size + 8)) / 2;
  chars.forEach((ch, i) => g.fillText(ch, 90, start + i * (size + 8)));
  return c;
}

function wrapText(g, text, x, y, maxW, lineH) {
  let line = "";
  let yy = y;
  for (const ch of text) {
    const test = line + ch;
    if (g.measureText(test).width > maxW && line) {
      g.fillText(line, x, yy);
      yy += lineH;
      line = ch;
    } else line = test;
  }
  if (line) g.fillText(line, x, yy);
  return yy;
}

function paperBase(seed) {
  const c = canvasOf(680, 960);
  const g = c.getContext("2d");
  g.fillStyle = "#f4efe4";
  g.fillRect(0, 0, 680, 960);
  const rand = rng(seed);
  g.fillStyle = "rgba(80, 60, 40, 0.045)";
  for (let i = 0; i < 900; i += 1) {
    g.fillRect(rand() * 680, rand() * 960, 1.2, 1.2);
  }
  g.strokeStyle = "rgba(90, 70, 50, 0.35)";
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(56, 78);
  g.lineTo(180, 78);
  g.stroke();
  return { c, g };
}

function paintLeaf(book, spec, seed) {
  const { c, g } = paperBase(seed);
  g.fillStyle = "#8a7b6c";
  g.font = '500 18px "Noto Sans SC"';
  g.textAlign = "left";
  if (spec.kicker) g.fillText(spec.kicker, 64, 112);
  g.fillStyle = "#2a241e";
  if (spec.layout === "title") {
    g.font = '600 64px "Noto Serif SC"';
    let y = 420;
    splitTitle(book.title).forEach((line) => {
      g.fillText(line, 64, y);
      y += 78;
    });
    g.font = '500 28px "Noto Serif SC"';
    g.fillStyle = "#5c5148";
    g.fillText(`${book.author}  ·  ${book.year}`, 64, y + 24);
    g.font = '500 24px "Noto Serif SC"';
    wrapText(g, book.subtitle, 64, 760, 540, 38);
  } else if (spec.layout === "end") {
    g.save();
    g.translate(340, 470);
    g.globalAlpha = 0.2;
    g.strokeStyle = book.cloth;
    g.fillStyle = book.cloth;
    drawMotif(g, book, 640);
    g.restore();
  } else if (spec.layout === "blank") {
    g.fillStyle = "#b3a89a";
    g.font = '500 18px "Noto Sans SC"';
    g.fillText(book.title, 64, 860);
  } else {
    g.font = '600 40px "Noto Serif SC"';
    g.fillText(spec.title || "", 64, 180);
    g.font = '500 26px "Noto Serif SC"';
    g.fillStyle = "#3a332c";
    let y = 250;
    (spec.paragraphs || []).forEach((p) => {
      y = wrapText(g, p, 64, y, 540, 42) + 28;
    });
  }
  g.fillStyle = "#a3988c";
  g.font = '500 16px "Noto Sans SC"';
  g.textAlign = "right";
  g.fillText(spec.folio || "", 616, 900);
  return c;
}

function leavesFor(book, index) {
  return [
    {
      front: { layout: "title", kicker: book.vol, folio: "01" },
      back: { layout: "prose", kicker: "关于", title: "这本书", paragraphs: [book.blurb], folio: "02" }
    },
    {
      front: { layout: "prose", kicker: "作者", title: book.author, paragraphs: [book.authorNote], folio: "03" },
      back: {
        layout: "prose",
        kicker: "装帧",
        title: "这一册",
        paragraphs: [`装帧 ${book.binding}`, `开本 ${book.format}`, `主题 ${book.theme}`, `纹样 ${book.motif}`],
        folio: "04"
      }
    },
    {
      front: { layout: "prose", kicker: "线索", title: "阅读时可以留意", paragraphs: book.clues, folio: "05" },
      back: { layout: "blank", kicker: "留白", folio: "06" }
    },
    {
      front: {
        layout: "prose",
        kicker: "版本",
        title: "想象的布面版",
        paragraphs: [`《${book.title}》收入纸上七卷。这一册的封面、纹样和内页说明都是为这套书架新做的，不是出版社的原封面。`, "内页只写阅读向导，不摘录原书。"],
        folio: "07"
      },
      back: { layout: "end", kicker: "环衬", folio: "08" }
    }
  ].map((leaf, i) => ({
    front: paintLeaf(book, leaf.front, index * 20 + i * 2 + 1),
    back: paintLeaf(book, leaf.back, index * 20 + i * 2 + 2)
  }));
}

function makeTexture(source, anisotropy, color) {
  const tex = new THREE.CanvasTexture(source);
  tex.colorSpace = color ? THREE.SRGBColorSpace : THREE.LinearSRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  ownedTextures.add(tex);
  return tex;
}

function makeRoughness() {
  const c = canvasOf(256, 256);
  const g = c.getContext("2d");
  const img = g.createImageData(256, 256);
  const rand = rng(11);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = 150 + rand() * 80;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = n;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}

function makeWood() {
  const c = canvasOf(512, 256);
  const g = c.getContext("2d");
  g.fillStyle = "#3a2618";
  g.fillRect(0, 0, 512, 256);
  const rand = rng(4);
  for (let y = 0; y < 256; y += 1) {
    g.strokeStyle = `rgba(20, 10, 6, ${0.15 + rand() * 0.25})`;
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(140, y + rand() * 6, 320, y - rand() * 6, 512, y);
    g.stroke();
  }
  return c;
}

function makeShadow() {
  const c = canvasOf(256, 128);
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(128, 64, 10, 128, 64, 120);
  grd.addColorStop(0, "rgba(0,0,0,0.55)");
  grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 128);
  return c;
}

function relFor(index) {
  let rel = index - state.scrollCurrent;
  rel = mod(rel, N);
  if (rel > N / 2) rel -= N;
  return rel;
}

function shelfPose(index) {
  const book = books[index];
  const rel = relFor(index);
  const focus = clamp(1 - Math.abs(rel), 0, 1);
  const conceal = book.userData.held ? 0 : state.conceal;
  return {
    x: rel * SPACING + Math.sign(rel || 1) * conceal * (rel === 0 ? 0 : 0.45),
    y: SHELF_TOP + book.spec.height / 2 + focus * 0.012 - conceal * 0.35,
    z: -Math.abs(rel) * 0.045 - conceal * 0.2,
    rot: clamp(rel, -1.15, 1.15) * 0.28,
    scale: 0.9 + focus * 0.14
  };
}

function detailPose(open) {
  const narrow = innerWidth < 900;
  const spec = books[state.active].spec;
  return {
    x: narrow ? 0 : open ? -0.02 : -0.12,
    y: SHELF_TOP + spec.height / 2,
    z: 0.02,
    rot: narrow ? -0.22 : open ? -0.16 : -0.46,
    scale: narrow ? 1.05 : 1.12,
    lookX: narrow ? 0 : open ? -0.02 : -0.08,
    cam: narrow
      ? new THREE.Vector3(0.04, SHELF_TOP + 0.16, 0.98)
      : new THREE.Vector3(open ? 0.18 : 0.36, SHELF_TOP + 0.18, open ? 0.92 : 0.86),
    shift: narrow ? 0 : 0.16
  };
}

const shelfCam = new THREE.Vector3(0, 0.16, 1.62);
const shelfLook = new THREE.Vector3(0, 0.08, 0);

function applyArticulation(book) {
  const data = book.userData;
  const angle = Math.max(data.coverOpen, data.hoverCrack);
  data.coverHinge.rotation.y = -angle * Math.PI * 0.985;
  data.pages.forEach((page, i) => {
    page.hinge.visible = angle > 0.001 || data.turns.some((turn) => turn > 0.001);
    page.hinge.rotation.y = -data.turns[i] * Math.PI;
    page.uniform.value = data.turns[i];
  });
}

function layoutBooks() {
  books.forEach((book, index) => {
    if (!book.userData.held) {
      const pose = shelfPose(index);
      book.root.position.set(pose.x, pose.y, pose.z);
      book.root.rotation.y = pose.rot;
      book.root.scale.setScalar(pose.scale);
    }
    book.userData.hit.visible = state.mode === "shelf";
    book.userData.shadow.visible = !book.userData.held && state.conceal < 0.85;
    applyArticulation(book);
  });
}

function applyView() {
  const w = innerWidth;
  const h = innerHeight;
  camera.aspect = w / Math.max(1, h);
  if (state.viewShift > 0.001 && w >= 900) {
    camera.setViewOffset(w, h, w * state.viewShift, 0, w, h);
  } else {
    camera.clearViewOffset();
  }
  camera.updateProjectionMatrix();
  if (state.cameraMode === "orbit") {
    const cp = Math.cos(orbit.pitch);
    camera.position.set(
      look.x + Math.sin(orbit.yaw) * cp * orbit.dist,
      look.y + Math.sin(orbit.pitch) * orbit.dist,
      look.z + Math.cos(orbit.yaw) * cp * orbit.dist
    );
    camera.lookAt(look);
  } else {
    camera.lookAt(look);
  }
}

function syncOrbit() {
  const dx = camera.position.x - look.x;
  const dy = camera.position.y - look.y;
  const dz = camera.position.z - look.z;
  orbit.dist = Math.max(0.45, Math.hypot(dx, dy, dz));
  orbit.pitch = clamp(Math.asin(clamp(dy / orbit.dist, -1, 1)), -0.35, 0.55);
  orbit.yaw = Math.atan2(dx, dz);
}

function activeData() {
  return books[state.active].userData;
}

function tweenNumber(id, get, set, to, ms, done) {
  const from = get();
  play(id, ms, (e) => set(from + (to - from) * e), done);
}

function tweenPose(target, ms, done) {
  const book = books[state.active];
  const p0 = book.root.position.clone();
  const r0 = book.root.rotation.y;
  const s0 = book.root.scale.x;
  const c0 = camera.position.clone();
  const l0 = look.clone();
  const sh0 = state.viewShift;
  play("pose", ms, (e) => {
    book.root.position.lerpVectors(p0, tmp.set(target.x, target.y, target.z), e);
    book.root.rotation.y = r0 + (target.rot - r0) * e;
    const s = s0 + (target.scale - s0) * e;
    book.root.scale.setScalar(s);
    camera.position.lerpVectors(c0, target.cam, e);
    look.set(l0.x + (target.lookX - l0.x) * e, l0.y + ((target.y - 0.02) - l0.y) * e, l0.z + (0 - l0.z) * e);
    state.viewShift = sh0 + (target.shift - sh0) * e;
    state.cameraMode = "tween";
  }, () => {
    book.root.position.set(target.x, target.y, target.z);
    book.root.rotation.y = target.rot;
    book.root.scale.setScalar(target.scale);
    camera.position.copy(target.cam);
    look.set(target.lookX, target.y - 0.02, 0);
    state.viewShift = target.shift;
    syncOrbit();
    state.cameraMode = "orbit";
    if (done) done();
  });
}

function goShelfCamera(ms, done) {
  const c0 = camera.position.clone();
  const l0 = look.clone();
  const sh0 = state.viewShift;
  play("cam", ms, (e) => {
    camera.position.lerpVectors(c0, shelfCam, e);
    look.lerpVectors(l0, shelfLook, e);
    state.viewShift = sh0 * (1 - e);
    state.cameraMode = "tween";
  }, () => {
    camera.position.copy(shelfCam);
    look.copy(shelfLook);
    state.viewShift = 0;
    state.cameraMode = "shelf";
    if (done) done();
  });
}

function requestOpen() {
  if (state.mode !== "shelf") return;
  const index = mod(Math.round(state.scrollCurrent), N);
  const delta = index - mod(state.scrollCurrent, N);
  const wrapped = delta > N / 2 ? delta - N : delta < -N / 2 ? delta + N : delta;
  state.scrollTarget = state.scrollCurrent + wrapped;
  state.pendingOpen = true;
}

function openDetail() {
  if (state.mode !== "shelf") return;
  state.pendingOpen = false;
  state.mode = "opening";
  state.active = mod(Math.round(state.scrollCurrent), N);
  const book = books[state.active];
  book.userData.ensureLeaves();
  book.userData.held = true;
  app.classList.add("is-opening");
  const target = detailPose(false);
  tweenPose(target, 900, () => {
    state.mode = "inspect";
    app.classList.remove("is-opening");
    app.classList.add("is-detail");
    document.querySelector(".detail").setAttribute("aria-hidden", "false");
  });
  tweenNumber("conceal", () => state.conceal, (v) => { state.conceal = v; }, 1, 900);
  say(`取下《${book.spec.title}》`);
  rustle("cloth");
}

function returnToShelf() {
  if (state.mode === "shelf" || state.mode === "closing" || state.mode === "opening") return;
  state.mode = "closing";
  const book = books[state.active];
  const data = book.userData;
  tweenNumber("cover", () => data.coverOpen, (v) => { data.coverOpen = v; }, 0, 700);
  data.turns.forEach((turn, i) => {
    tweenNumber(`turn-${i}`, () => data.turns[i], (v) => { data.turns[i] = v; }, 0, 650);
  });
  const pose = shelfPose(state.active);
  tweenPose({
    x: pose.x,
    y: pose.y,
    z: pose.z,
    rot: pose.rot,
    scale: pose.scale,
    lookX: 0,
    cam: shelfCam.clone(),
    shift: 0
  }, 900, () => {
    data.held = false;
    data.coverOpen = 0;
    data.turns.fill(0);
    state.mode = "shelf";
    state.cameraMode = "shelf";
    camera.position.copy(shelfCam);
    look.copy(shelfLook);
    state.viewShift = 0;
    app.classList.remove("is-detail", "is-opening");
    document.querySelector(".detail").setAttribute("aria-hidden", "true");
    say(`《${book.spec.title}》已放回书架`);
  });
  tweenNumber("conceal", () => state.conceal, (v) => { state.conceal = v; }, 0, 900);
  rustle("cloth");
}

function setCover(to) {
  const data = activeData();
  tweenNumber("cover", () => data.coverOpen, (v) => { data.coverOpen = v; }, to, 700, () => {
    state.mode = to > 0.5 ? "reading" : "inspect";
  });
  if (state.mode === "inspect" || state.mode === "reading") {
    tweenPose(detailPose(to > 0.5), 700);
  }
  rustle(to > 0.5 ? "page" : "close");
}

function flip(dir) {
  if (state.mode !== "inspect" && state.mode !== "reading") return;
  const data = activeData();
  if (data.coverOpen < 0.5 && dir > 0) {
    setCover(1);
    return;
  }
  if (dir > 0) {
    const i = data.turns.findIndex((t) => t < 0.5);
    if (i === -1) return;
    tweenNumber(`turn-${i}`, () => data.turns[i], (v) => { data.turns[i] = v; }, 1, 520);
    rustle("page");
    return;
  }
  let i = -1;
  for (let k = data.turns.length - 1; k >= 0; k -= 1) {
    if (data.turns[k] > 0.5) { i = k; break; }
  }
  if (i === -1) {
    setCover(0);
    return;
  }
  tweenNumber(`turn-${i}`, () => data.turns[i], (v) => { data.turns[i] = v; }, 0, 520);
  rustle("page");
}

function scrub(delta) {
  const data = activeData();
  state.anims = state.anims.filter((a) => a.id !== "cover" && !String(a.id).startsWith("turn-"));
  if (delta > 0) {
    let left = delta;
    if (data.coverOpen < 1) {
      const use = Math.min(1 - data.coverOpen, left);
      data.coverOpen += use;
      left -= use;
    }
    for (let i = 0; i < data.turns.length && left > 0; i += 1) {
      if (data.turns[i] < 1) {
        const use = Math.min(1 - data.turns[i], left);
        data.turns[i] += use;
        left -= use;
      }
    }
  } else {
    let left = -delta;
    for (let i = data.turns.length - 1; i >= 0 && left > 0; i -= 1) {
      if (data.turns[i] > 0) {
        const use = Math.min(data.turns[i], left);
        data.turns[i] -= use;
        left -= use;
      }
    }
    if (left > 0) data.coverOpen = Math.max(0, data.coverOpen - left);
  }
}

function settleDrag() {
  const data = activeData();
  const coverTo = data.coverOpen >= 0.5 ? 1 : 0;
  tweenNumber("cover", () => data.coverOpen, (v) => { data.coverOpen = v; }, coverTo, 360, () => {
    state.mode = data.coverOpen > 0.5 ? "reading" : "inspect";
  });
  data.turns.forEach((turn, i) => {
    tweenNumber(`turn-${i}`, () => data.turns[i], (v) => { data.turns[i] = v; }, turn >= 0.5 ? 1 : 0, 360);
  });
  tweenPose(detailPose(coverTo > 0.5), 420);
  rustle("page");
}

function stepShelf(dt) {
  if (state.mode !== "shelf") return;
  if (reduceMotion) {
    state.scrollCurrent = state.scrollTarget;
  } else {
    const diff = state.scrollTarget - state.scrollCurrent;
    state.scrollCurrent += diff * (1 - Math.exp(-10 * dt));
    if (Math.abs(diff) < 0.0008) state.scrollCurrent = state.scrollTarget;
  }
  if (state.pendingOpen && Math.abs(state.scrollTarget - state.scrollCurrent) < 0.01) openDetail();
}

function createBook(spec, index, textures) {
  const { W, H, D } = { W: spec.width, H: spec.height, D: spec.depth };
  const BT = 0.0046;
  const root = new THREE.Group();
  const cloth = new THREE.MeshStandardMaterial({
    color: new THREE.Color(spec.cloth),
    roughness: 0.86,
    metalness: 0.04,
    roughnessMap: textures.rough,
    bumpMap: textures.rough,
    bumpScale: 0.012
  });
  const boardMat = cloth.clone();
  const spineMat = cloth.clone();
  const blockMat = new THREE.MeshStandardMaterial({ color: "#efe6d4", roughness: 0.92, metalness: 0 });
  const edgeMat = new THREE.MeshStandardMaterial({ map: textures.edge, roughness: 0.95, metalness: 0 });

  const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, BT), boardMat);
  back.position.set(0, 0, -(D / 2 + BT / 2));
  back.castShadow = true;
  root.add(back);

  const backFace = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 0.985, H * 0.985),
    new THREE.MeshStandardMaterial({ map: textures.back, roughness: 0.84, metalness: 0.03 })
  );
  backFace.position.set(0, 0, -(D / 2 + BT) - 0.0005);
  backFace.rotation.y = Math.PI;
  root.add(backFace);

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.007, H, D + 0.002), spineMat);
  spine.position.set(-W / 2 - 0.0035, 0, 0);
  spine.castShadow = true;
  root.add(spine);

  const spineFace = new THREE.Mesh(
    new THREE.PlaneGeometry(D * 0.86, H * 0.94),
    new THREE.MeshStandardMaterial({ map: textures.spine, roughness: 0.8, metalness: 0.05 })
  );
  spineFace.position.set(-W / 2 - 0.0072, 0, 0);
  spineFace.rotation.y = -Math.PI / 2;
  root.add(spineFace);

  const block = new THREE.Mesh(new THREE.BoxGeometry(W - 0.014, H - 0.016, D - 0.008), [
    edgeMat, blockMat, blockMat, blockMat, blockMat, blockMat
  ]);
  block.position.set(0.004, 0, -0.001);
  block.castShadow = true;
  root.add(block);

  const band = new THREE.Mesh(
    new THREE.BoxGeometry(0.012, 0.004, D * 0.55),
    new THREE.MeshStandardMaterial({ color: spec.ribbon, roughness: 0.6, metalness: 0.05 })
  );
  band.position.set(-W / 2 + 0.02, H / 2 - 0.012, 0);
  root.add(band);

  const ribbon = new THREE.Mesh(
    new THREE.PlaneGeometry(0.007, 0.055),
    new THREE.MeshStandardMaterial({ color: spec.ribbon, roughness: 0.55, side: THREE.DoubleSide })
  );
  ribbon.position.set(W * 0.12, -H / 2 + 0.004, D / 2 - 0.001);
  root.add(ribbon);

  const coverHinge = new THREE.Group();
  coverHinge.position.set(-W / 2, 0, D / 2 - 0.0022);
  root.add(coverHinge);
  const board = new THREE.Mesh(new THREE.BoxGeometry(W, H, BT), boardMat);
  board.position.set(W / 2, 0, BT / 2);
  board.castShadow = true;
  coverHinge.add(board);
  const coverFace = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 0.985, H * 0.985),
    new THREE.MeshStandardMaterial({ map: textures.cover, roughness: 0.46, metalness: 0.02 })
  );
  coverFace.position.set(W / 2, 0, BT + 0.0004);
  coverFace.name = "cover";
  coverHinge.add(coverFace);
  const endpaper = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 0.96, H * 0.96),
    new THREE.MeshStandardMaterial({ map: textures.end, roughness: 0.9, side: THREE.DoubleSide })
  );
  endpaper.position.set(W / 2, 0, -0.0004);
  endpaper.rotation.y = Math.PI;
  endpaper.name = "cover";
  coverHinge.add(endpaper);

  const pageW = W - 0.016;
  const pageH = H - 0.02;
  const geo = new THREE.PlaneGeometry(pageW, pageH, 28, 1);
  geo.translate(pageW / 2, 0, 0);
  const pages = textures.leaves.map((leaf, i) => {
    const uniform = { value: 0 };
    const material = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: {
        uTurn: uniform,
        uPageWidth: { value: pageW },
        uFront: { value: leaf.front },
        uBack: { value: leaf.back }
      },
      vertexShader: `
        varying vec2 vUv;
        uniform float uTurn;
        uniform float uPageWidth;
        void main() {
          vUv = uv;
          float bend = sin(uTurn * 3.14159265);
          float xn = clamp(position.x / uPageWidth, 0.0, 1.0);
          vec3 p = position;
          p.z += sin(xn * 3.14159265) * bend * 0.026;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform sampler2D uFront;
        uniform sampler2D uBack;
        void main() {
          vec4 col = gl_FrontFacing
            ? texture2D(uFront, vUv)
            : texture2D(uBack, vec2(1.0 - vUv.x, vUv.y));
          float gutter = gl_FrontFacing ? vUv.x : (1.0 - vUv.x);
          col.rgb *= mix(0.8, 1.0, smoothstep(0.0, 0.18, gutter));
          gl_FragColor = col;
        }
      `
    });
    const mesh = new THREE.Mesh(geo, material);
    mesh.name = "page";
    mesh.userData.pageIndex = i;
    const hinge = new THREE.Group();
    hinge.position.set(-W / 2 + 0.008, 0, D / 2 - 0.0004 - i * 0.0009);
    hinge.add(mesh);
    root.add(hinge);
    return { hinge, mesh, uniform };
  });

  const hit = new THREE.Mesh(
    new THREE.BoxGeometry(W + 0.02, H + 0.02, D + BT * 2 + 0.02),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  hit.name = "hit";
  hit.userData.bookIndex = index;
  root.add(hit);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 1.25, 0.09),
    textures.shadow
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -H / 2 + 0.001, 0.03);
  root.add(shadow);

  coverFace.userData.bookIndex = index;
  endpaper.userData.bookIndex = index;
  root.userData = {
    held: false,
    coverOpen: 0,
    hoverCrack: 0,
    turns: [0, 0, 0, 0],
    coverHinge,
    pages,
    hit,
    shadow
  };
  let leavesReady = false;
  // Keep closed books lightweight; create their page textures on first pickup.
  root.userData.ensureLeaves = () => {
    if (leavesReady) return;
    const anisotropy = textures.cover.anisotropy;
    leavesFor(spec, index).forEach((leaf, i) => {
      const uniforms = pages[i].mesh.material.uniforms;
      uniforms.uFront.value = makeTexture(leaf.front, anisotropy, true);
      uniforms.uBack.value = makeTexture(leaf.back, anisotropy, true);
    });
    leavesReady = true;
  };
  scene.add(root);
  return { root, spec, userData: root.userData };
}

function paintEdge() {
  const c = canvasOf(64, 256);
  const g = c.getContext("2d");
  g.fillStyle = "#efe6d4";
  g.fillRect(0, 0, 64, 256);
  g.strokeStyle = "rgba(120,90,60,0.35)";
  for (let y = 0; y < 256; y += 2) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(64, y);
    g.stroke();
  }
  return c;
}

function nearestBookHit(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const x = ((clientX - rect.left) / rect.width) * 2 - 1;
  const y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera({ x, y }, camera);
  const meshes = [];
  books.forEach((book) => {
    if (state.mode === "shelf") meshes.push(book.userData.hit);
    else if (book.userData.held) {
      book.root.traverseVisible((obj) => {
        if (obj.isMesh && (obj.name === "cover" || obj.name === "page")) meshes.push(obj);
      });
    }
  });
  const hits = raycaster.intersectObjects(meshes, false);
  return hits[0] || null;
}

function onPointerDown(event) {
  if (paused || !ready) return;
  if (event.button !== 0) return;
  ensureAudio();
  const hit = nearestBookHit(event.clientX, event.clientY);
  state.pointer = {
    x: event.clientX,
    y: event.clientY,
    moved: false,
    name: hit ? hit.object.name : "empty",
    index: hit ? hit.object.userData.bookIndex : null
  };
  if (state.mode !== "shelf" && state.pointer.name === "empty") {
    syncOrbit();
    state.cameraMode = "orbit";
    state.pointer.orbit = true;
  }
}

function onPointerMove(event) {
  if (paused || !ready) return;
  const hit = nearestBookHit(event.clientX, event.clientY);
  const overCover = hit && hit.object.name === "cover" && (state.mode === "inspect" || state.mode === "reading");
  const data = books[state.active] && books[state.active].userData;
  if (data) data.hoverTarget = overCover && data.coverOpen < 0.08 ? 0.055 : 0;
  canvas.style.cursor = hit && (state.mode === "shelf" || hit.object.name === "cover" || hit.object.name === "page")
    ? "pointer"
    : state.mode === "shelf" ? "default" : "grab";

  if (!state.pointer) return;
  const dx = event.clientX - state.pointer.x;
  const dy = event.clientY - state.pointer.y;
  if (Math.hypot(dx, dy) > 4) state.pointer.moved = true;
  if (state.pointer.orbit && state.cameraMode === "orbit") {
    orbit.yaw -= dx * 0.005;
    orbit.pitch = clamp(orbit.pitch + dy * 0.004, -0.25, 0.5);
    state.pointer.x = event.clientX;
    state.pointer.y = event.clientY;
    return;
  }
  if ((state.mode === "inspect" || state.mode === "reading") && state.pointer.moved && state.pointer.name !== "empty") {
    scrub(-dx / 260);
    state.pointer.x = event.clientX;
  }
}

function onPointerUp() {
  if (paused || !ready) return;
  if (pendingPointerMove) {
    onPointerMove(pendingPointerMove);
    pendingPointerMove = null;
  }
  if (!state.pointer) return;
  const info = state.pointer;
  state.pointer = null;
  if (state.mode === "shelf") {
    if (!info.moved && info.name === "hit") {
      const current = mod(Math.round(state.scrollCurrent), N);
      if (info.index === current) requestOpen();
      else nudgeTo(info.index);
    }
    return;
  }
  if (info.orbit && !info.moved) return;
  if (info.moved && info.name !== "empty") {
    settleDrag();
    return;
  }
  if (!info.moved && info.name === "cover") {
    const data = activeData();
    setCover(data.coverOpen > 0.5 && data.turns.every((t) => t < 0.5) ? 0 : 1);
  } else if (!info.moved && info.name === "page") {
    flip(1);
  }
}

function nudgeTo(index) {
  const current = mod(state.scrollTarget, N);
  let delta = index - current;
  if (delta > N / 2) delta -= N;
  if (delta < -N / 2) delta += N;
  state.scrollTarget += delta;
}

function resetView() {
  if (state.mode === "shelf" || state.mode === "opening" || state.mode === "closing") return;
  const open = activeData().coverOpen > 0.5;
  tweenPose(detailPose(open), 600);
}

function uiSync() {
  const index = state.mode === "shelf" ? mod(Math.round(state.scrollCurrent), N) : state.active;
  const book = CATALOG[index];
  const data = books[index].userData;
  const turned = data.turns.filter((t) => t > 0.5).length;
  const open = data.coverOpen > 0.5;
  const key = `${state.mode}|${index}|${turned}|${open}|${state.muted}`;
  if (key === state.uiKey) return;
  state.uiKey = key;
  document.documentElement.style.setProperty("--accent", book.accent);
  document.documentElement.style.setProperty("--bg", book.bg);
  app.style.background = book.bg;
  $("idx").textContent = `${String(index + 1).padStart(2, "0")} / 07`;
  $("book-title").textContent = book.title;
  $("book-sub").textContent = `${book.author} · ${book.year} · ${book.subtitle}`;
  $("d-kicker").textContent = `${book.vol} · ${book.author}`;
  $("d-title").textContent = book.title;
  $("d-blurb").textContent = book.blurb;
  $("d-binding").textContent = book.binding;
  $("d-format").textContent = book.format;
  $("d-theme").textContent = book.theme;
  $("d-motif").textContent = book.motif;
  $("page-name").textContent = open ? PAGE_NAMES[Math.min(turned, PAGE_NAMES.length - 1)] : "合上";
  $("page-count").textContent = open ? `${String(Math.min(turned + 1, 4)).padStart(2, "0")} / 04` : "单击封面翻开";
  $("btn-toggle").textContent = open ? "合上本书" : "翻开本书";
  $("btn-page-prev").disabled = !open && data.coverOpen < 0.5;
  $("btn-page-next").disabled = open && turned >= 4;
  $("hint").textContent = open
    ? "拖动书页翻页 · 拖回封面可合上 · 空白处旋转"
    : "拖动封面或单击翻开 · 空白处拖动可旋转";
  [...document.querySelectorAll("#dots button")].forEach((button, i) => {
    button.setAttribute("aria-selected", String(i === index));
  });
  document.title = `纸上七卷 — ${book.title}`;
  if (index !== shownIndex && state.mode === "shelf") {
    shownIndex = index;
    say(`第 ${index + 1} 本，${book.title}，${book.author}`);
  }
  if (scene && scene.background) {
    scene.userData.target = new THREE.Color(book.bg);
  }
}

function say(text) {
  $("live").textContent = text;
}

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = state.muted ? 0 : state.volume;
    masterGain.connect(audioCtx.destination);
    const len = Math.floor(audioCtx.sampleRate * 0.45);
    noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const channel = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i += 1) channel[i] = Math.random() * 2 - 1;
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  if (!ambientStarted && !state.muted) startAmbient();
}

function startAmbient() {
  if (!audioCtx || ambientStarted) return;
  ambientStarted = true;
  const oscA = audioCtx.createOscillator();
  const oscB = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  oscA.type = "sine";
  oscB.type = "sine";
  oscA.frequency.value = 98;
  oscB.frequency.value = 146.8;
  gain.gain.value = 0.012;
  oscA.connect(gain);
  oscB.connect(gain);
  gain.connect(masterGain);
  oscA.start();
  oscB.start();
}

function rustle(kind) {
  if (!audioCtx || state.muted || !noiseBuffer) return;
  const src = audioCtx.createBufferSource();
  src.buffer = noiseBuffer;
  const filter = audioCtx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = kind === "page" ? 1900 : kind === "close" ? 420 : 700;
  filter.Q.value = 0.7;
  const gain = audioCtx.createGain();
  const now = audioCtx.currentTime;
  const peak = (kind === "page" ? 0.22 : 0.12) * state.volume;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.001, peak), now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + (kind === "page" ? 0.16 : 0.28));
  src.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  src.start(now);
  src.stop(now + 0.4);
}

function bindUI() {
  $("btn-prev").addEventListener("click", () => {
    if (state.mode === "shelf") state.scrollTarget -= 1;
  }, { signal });
  $("btn-next").addEventListener("click", () => {
    if (state.mode === "shelf") state.scrollTarget += 1;
  }, { signal });
  $("btn-open").addEventListener("click", requestOpen, { signal });
  $("btn-close").addEventListener("click", returnToShelf, { signal });
  $("btn-toggle").addEventListener("click", () => {
    const data = activeData();
    if (data.coverOpen > 0.5) {
      data.turns.forEach((_, i) => tweenNumber(`turn-${i}`, () => data.turns[i], (v) => { data.turns[i] = v; }, 0, 400));
      setCover(0);
    } else setCover(1);
  }, { signal });
  $("btn-reset").addEventListener("click", resetView, { signal });
  $("btn-page-prev").addEventListener("click", () => flip(-1), { signal });
  $("btn-page-next").addEventListener("click", () => flip(1), { signal });
  $("btn-mute").addEventListener("click", () => {
    ensureAudio();
    state.muted = !state.muted;
    if (masterGain) masterGain.gain.value = state.muted ? 0 : state.volume;
    const button = $("btn-mute");
    button.setAttribute("aria-pressed", String(state.muted));
    button.setAttribute("aria-label", state.muted ? "打开声音" : "关闭声音");
    try { localStorage.setItem("shelf-muted", state.muted ? "1" : "0"); } catch (err) { /* ignore */ }
    state.uiKey = "";
  }, { signal });
  $("vol").addEventListener("input", (event) => {
    state.volume = Number(event.target.value);
    if (masterGain && !state.muted) masterGain.gain.value = state.volume;
    try { localStorage.setItem("shelf-volume", String(state.volume)); } catch (err) { /* ignore */ }
  }, { signal });
  $("dots").replaceChildren();
  CATALOG.forEach((book, index) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-label", book.title);
    button.addEventListener("click", () => {
      if (state.mode === "shelf") nudgeTo(index);
    }, { signal });
    li.append(button);
    $("dots").append(li);
  });
  window.addEventListener("keydown", (event) => {
    if (libraryIsOpen()) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      if (state.mode === "shelf") state.scrollTarget += 1;
      else flip(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      if (state.mode === "shelf") state.scrollTarget -= 1;
      else flip(-1);
    } else if (event.key === "Enter") {
      if (state.mode === "shelf") requestOpen();
      else setCover(activeData().coverOpen > 0.5 ? 0 : 1);
    } else if (event.key === "Escape") {
      returnToShelf();
    }
  }, { signal });
  window.addEventListener("wheel", (event) => {
    if (libraryIsOpen()) return;
    if (state.mode === "shelf") {
      event.preventDefault();
      const dy = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      if (Math.abs(dy) >= 50) {
        state.scrollTarget += Math.sign(dy);
        wheelAcc = 0;
      } else {
        wheelAcc += dy;
        if (Math.abs(wheelAcc) > 70) {
          state.scrollTarget += Math.sign(wheelAcc);
          wheelAcc = 0;
        }
      }
      return;
    }
    if (state.cameraMode === "orbit") {
      orbit.dist = clamp(orbit.dist + Math.sign(event.deltaY) * 0.06, 0.55, 1.8);
    }
  }, { passive: false, signal });
  canvas.addEventListener("pointerdown", onPointerDown, { signal });
  window.addEventListener("pointermove", (event) => {
    if (paused || !ready) return;
    pendingPointerMove = event;
    invalidate();
  }, { signal });
  window.addEventListener("pointerup", onPointerUp, { signal });
  window.addEventListener("resize", () => {
    if (!renderer) return;
    renderer.setSize(innerWidth, innerHeight);
    applyView();
  }, { signal });
  canvas.addEventListener("contextmenu", (event) => event.preventDefault(), { signal });
  ["click", "input", "pointerdown", "pointerup"].forEach((type) => {
    root.addEventListener(type, invalidate, { signal });
  });
  ["keydown", "wheel", "resize"].forEach((type) => {
    window.addEventListener(type, invalidate, { signal, passive: true });
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
      rafId = 0;
      root.dataset.shelfLoop = "paused";
    } else invalidate();
  }, { signal });
}

function frame(now) {
  rafId = 0;
  if (!alive || paused || !ready || document.hidden) return;
  if (pendingPointerMove) {
    onPointerMove(pendingPointerMove);
    pendingPointerMove = null;
  }
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  stepAnims(now);
  stepShelf(dt);
  books.forEach((book) => {
    const data = book.userData;
    const target = data.hoverTarget || 0;
    data.hoverCrack += (target - data.hoverCrack) * (1 - Math.exp(-10 * dt));
    if (Math.abs(target - data.hoverCrack) < 0.0001) data.hoverCrack = target;
  });
  if (scene.userData.target) {
    scene.background.lerp(scene.userData.target, 1 - Math.exp(-3 * dt));
    if (backgroundSettled()) scene.background.copy(scene.userData.target);
  }
  layoutBooks();
  applyView();
  if (shelfMark) shelfMark.material.color.set(CATALOG[mod(Math.round(state.scrollCurrent), N)].accent);
  uiSync();
  renderer.render(scene, camera);
  // Stop scheduling frames once every interpolated value has settled.
  const moving = state.anims.length || state.pendingOpen
    || Math.abs(state.scrollTarget - state.scrollCurrent) > 0.00001
    || books.some((book) => book.userData.hoverCrack !== (book.userData.hoverTarget || 0))
    || !backgroundSettled();
  root.dataset.shelfLoop = moving ? "running" : "idle";
  if (moving) invalidate();
}

function backgroundSettled() {
  const target = scene.userData.target;
  return !target || Math.max(
    Math.abs(scene.background.r - target.r),
    Math.abs(scene.background.g - target.g),
    Math.abs(scene.background.b - target.b)
  ) < 0.0001;
}

async function init() {
  if (location.protocol === "file:") {
    $("loader-text").textContent = "请用本地服务器打开";
  }
  try {
    state.muted = localStorage.getItem("shelf-muted") === "1";
    const stored = Number(localStorage.getItem("shelf-volume"));
    if (!Number.isNaN(stored) && stored > 0) state.volume = stored;
  } catch (err) { /* ignore */ }
  $("vol").value = String(state.volume);
  if (state.muted) {
    $("btn-mute").setAttribute("aria-pressed", "true");
    $("btn-mute").setAttribute("aria-label", "打开声音");
  }

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  const pixelRatio = Math.min(devicePixelRatio || 1, innerWidth < 900 ? 1.25 : 1.5);
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(innerWidth, innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#14151c");
  scene.userData.target = new THREE.Color("#161214");
  camera = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 0.05, 20);
  camera.position.copy(shelfCam);
  look.copy(shelfLook);

  pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  environmentTarget = pmrem.fromScene(room, 0.05);
  scene.environment = environmentTarget.texture;
  room.dispose();
  pmrem.dispose();

  scene.add(new THREE.HemisphereLight(0xfff6ea, 0x2a211c, 0.72));
  const key = new THREE.DirectionalLight(0xfff1e2, 2.4);
  key.position.set(1.6, 2.4, 2.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.4;
  key.shadow.camera.far = 8;
  key.shadow.camera.left = -1.5;
  key.shadow.camera.right = 1.5;
  key.shadow.camera.top = 1.5;
  key.shadow.camera.bottom = -1.5;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xd5ddec, 0.55);
  fill.position.set(-2.2, 1.1, 1.4);
  scene.add(fill);

  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const rough = makeTexture(makeRoughness(), anisotropy, false);
  rough.wrapS = rough.wrapT = THREE.RepeatWrapping;
  const wood = makeTexture(makeWood(), anisotropy, true);
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping;
  wood.repeat.set(2.5, 1);
  const shadowMap = makeTexture(makeShadow(), 1, true);
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false });
  const edge = makeTexture(paintEdge(), anisotropy, true);

  const shelf = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 0.07, 0.46),
    new THREE.MeshStandardMaterial({ map: wood, color: "#4a3020", roughness: 0.78, metalness: 0.02 })
  );
  shelf.position.set(0, SHELF_TOP - 0.035, -0.02);
  shelf.receiveShadow = true;
  scene.add(shelf);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshStandardMaterial({ color: "#101116", roughness: 1, metalness: 0 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = SHELF_TOP - 0.09;
  floor.receiveShadow = true;
  scene.add(floor);
  shelfMark = new THREE.Mesh(
    new THREE.BoxGeometry(0.028, 0.004, 0.012),
    new THREE.MeshStandardMaterial({ color: CATALOG[0].accent, roughness: 0.4, metalness: 0.1 })
  );
  shelfMark.position.set(0, SHELF_TOP + 0.003, 0.2);
  scene.add(shelfMark);

  const photos = await Promise.all(CATALOG.map((spec) => loadImage(spec.cover)));
  if (!alive) return;

  const textures = { rough, shadow: shadowMat, edge };
  books = [];
  for (const [index, spec] of CATALOG.entries()) {
    const end = makeTexture(paintEndpaper(spec), anisotropy, true);
    books.push(createBook(spec, index, {
      ...textures,
      cover: makeTexture(paintPhotoCover(photos[index]), anisotropy, true),
      end,
      back: makeTexture(paintBack(spec), anisotropy, true),
      spine: makeTexture(paintSpine(spec), anisotropy, true),
      leaves: Array.from({ length: 4 }, () => ({ front: end, back: end }))
    }));
    await new Promise((resolve) => setTimeout(resolve, 0));
    if (!alive) return;
  }

  if (!alive) return;
  bindUI();
  ready = true;
  app.classList.add("is-ready");
  root.dataset.shelfLoop = paused ? "paused" : "running";
  say("书架已就绪。滚轮、方向键或底部圆点可以换书，打开后可以翻页。");
  invalidate();
}

  function libraryIsOpen() {
    return paused;
  }

  function setLibraryOpen(open) {
    paused = open;
    root.dataset.shelfLoop = open ? "paused" : "running";
    if (!alive) return;
    if (open) {
      state.pointer = null;
      pendingPointerMove = null;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      return;
    }
    invalidate();
  }

  function destroy() {
    alive = false;
    paused = true;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    ac.abort();
    try { audioCtx?.close(); } catch (err) { /* ignore */ }
    if (scene) {
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        const material = obj.material;
        const materials = Array.isArray(material) ? material : material ? [material] : [];
        materials.forEach((item) => {
          item.dispose?.();
        });
      });
    }
    pmrem?.dispose();
    environmentTarget?.dispose();
    ownedTextures.forEach((texture) => texture.dispose());
    ownedTextures.clear();
    if (renderer) {
      renderer.dispose();
      renderer.forceContextLoss();
    }
  }

  init().catch((error) => {
    if (!alive) return;
    console.error(error);
    const loader = $("loader-text");
    if (loader) loader.textContent = "书架没有搭起来";
  });

  return { destroy, setLibraryOpen };
}
