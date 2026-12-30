"use strict";
const KEY = "lamma1",
  frame = document.getElementById("app"),
  list = [];
const test = (name, fn) => list.push([name, fn]);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const eq = (a, b, m = "") => {
  const x = JSON.stringify(a),
    y = JSON.stringify(b);
  if (x !== y) throw Error(`${m} المتوقع ${y} والناتج ${x}`);
};
const ok = (v, m) => {
  if (!v) throw Error(m);
};
const until = async (fn, m, ms = 8000) => {
  const t = Date.now();
  while (!fn()) {
    if (Date.now() - t > ms) throw Error("انتهى الوقت: " + m);
    await wait(25);
  }
};
let errors = [];
const doc = () => frame.contentDocument,
  play = () => doc().getElementById("play");
const state = () => JSON.parse(localStorage.getItem(KEY));
const names = ["A", "B", "C", "D", "E"];
const base = (g = {}, n = 4) => ({
  players: names.slice(0, n).map((n) => ({ n, s: 0 })),
  teams: ["T1", "T2"],
  mute: true,
  used: {},
  best: {},
  g,
});
const open = async (hash = "", saved = base()) => {
  frame.src = "about:blank";
  await wait(30);
  if (saved === null) localStorage.removeItem(KEY);
  else
    localStorage.setItem(
      KEY,
      typeof saved === "string" ? saved : JSON.stringify(saved),
    );
  await new Promise((r) => {
    frame.onload = r;
    frame.src = `../index.html?t=${Math.random()}#${hash}`;
  });
  frame.onload = null;
  frame.contentWindow.addEventListener("error", (e) => errors.push(e.message));
  ok(doc().getElementById("games").children.length === 12, "الصفحة ما اشتغلت");
};
const btn = (a, v) =>
  [...play().querySelectorAll(`[data-a="${a}"]`)].find(
    (b) => !b.disabled && (v === undefined || b.dataset.v === String(v)),
  );
const tap = (a, v) => {
  const b = btn(a, v);
  ok(b, `ما لقيت الزر ${a} ${v ?? ""}`);
  b.click();
};
const key = (k) =>
  frame.contentWindow.dispatchEvent(
    new frame.contentWindow.KeyboardEvent("keydown", {
      key: k,
      cancelable: true,
    }),
  );
const text = () => play().innerText;
const score = (n) => state().players.find((p) => p.n === n).s;
const uniq = (a) => new Set(a).size === a.length;

test("المحتوى: كلمات «برا السالفة» كافية وبدون تكرار", () => {
  for (const [k, v] of Object.entries(WORDS)) {
    const w = v.split(",");
    ok(w.length >= 6 && uniq(w), k);
  }
});
test("المحتوى: لوحة التحدي فيها 6 أسئلة بجواب لكل فئة", () => {
  ok(Object.keys(QUIZ).length >= 6, "أقل من 6 فئات");
  for (const [k, v] of Object.entries(QUIZ)) {
    eq(v.length, 6, k);
    v.forEach((q) => ok(q.length === 2 && q[0] && q[1], k));
  }
});
test("المحتوى: كل كلمة لها 4 كلمات ممنوعة مختلفة", () =>
  TAB.forEach((c) =>
    ok(c.n.length === 4 && uniq(c.n) && !c.n.includes(c.w), c.w),
  ));
test("المحتوى: «لو خيّروك» خيارين مختلفين دايم", () =>
  WYR.forEach((x) =>
    ok(x.length === 2 && x[0] && x[1] && x[0] !== x[1], x.join()),
  ));
test("المحتوى: كلمات «كلمة السر» من 5 حروف", () => {
  ok(uniq(SECRET), "تكرار");
  ok(SECRET.length > 40, "الكلمات قليلة");
  SECRET.forEach((w) => ok(/^[ضصثقفغعهخحجدشسيبلاتنمكطذرزوظة]{5}$/.test(w), w));
});
test("المحتوى: كل سؤال اختبار له 4 خيارات مختلفة وشرح", () => {
  for (const [k, v] of Object.entries(TESTS)) {
    ok(v.length >= 10, k);
    ok(uniq(v.map((q) => q[0] + q[1])), k + " فيه سؤال مكرر");
    v.forEach((q) =>
      ok(q.length === 4 && q[2].length === 4 && uniq(q[2]) && q[3], q[0]),
    );
  }
});
test("المحتوى: مهام الأتمتة خمس خطوات مختلفة", () =>
  FLOW.forEach(([t, s]) => ok(s.length === 5 && uniq(s), t)));

test("الموقع: الفئات فيها 12 و12 و6 ألعاب، وكلها تفتح", async () => {
  await open("", base({}, 5));
  const d = doc();
  eq(
    ["games", "sg", "tg"].map((i) => d.getElementById(i).children.length),
    [12, 12, 6],
  );
  for (const k of [...d.querySelectorAll("[data-g]")].map((b) => b.dataset.g)) {
    frame.contentWindow.location.hash = k;
    await until(() => !d.getElementById("stage").hidden && state().g[k], k);
    ok(text().trim(), k + " فاضية");
  }
});
test("الموقع: ما يطلع عن عرض الجوال", async () => {
  await open("", base({}, 5));
  const d = doc();
  for (const k of [
    "",
    "quiz",
    "sudoku",
    "mines",
    "four",
    "word",
    "robot",
    "flow",
  ]) {
    frame.contentWindow.location.hash = k || "games";
    await wait(40);
    ok(d.documentElement.scrollWidth <= frame.contentWindow.innerWidth, k);
  }
});
test("اللاعبين: إضافة، ومنع التكرار، وحذف، وتراجع", async () => {
  await open("", base({}, 2));
  const d = doc(),
    add = (n) => {
      d.getElementById("name").value = n;
      d.querySelector("#add button").click();
    };
  add("  Noor  ");
  eq(
    state().players.map((p) => p.n),
    ["A", "B", "Noor"],
  );
  add("Noor");
  eq(state().players.length, 3);
  d.querySelector('[data-p="x"][data-n="Noor"]').click();
  eq(state().players.length, 2);
  d.querySelector("#toast button").click();
  eq(state().players.length, 3);
});
test("النقاط: زيادة ونقص وتصفير", async () => {
  await open();
  const d = doc();
  d.querySelector('[data-p="1"][data-n="A"]').click();
  d.querySelector('[data-p="1"][data-n="A"]').click();
  d.querySelector('[data-p="-1"][data-n="A"]').click();
  eq(score("A"), 1);
  d.getElementById("zero").click();
  eq(score("A"), 0);
});

const TABLETS = [
  [744, 1040],
  [768, 950],
  [820, 1100],
  [1024, 1290],
  [1024, 690],
  [1133, 670],
  [1180, 740],
  [1366, 950],
];
const LIVE = {
  spy: ["deal"],
  quiz: ["open"],
  tab: ["ready", "go"],
  draw: ["ready", "go", "seen"],
  bomb: ["go"],
  wyr: [],
  mafia: ["deal", "role"],
  tod: ["spin"],
  who: [],
  four: ["start", "drop"],
  word: [],
  mem: [],
  snake: ["run"],
  n2048: ["dir"],
  math: ["go"],
  simon: ["go"],
  mines: ["t"],
  sudoku: ["new"],
  brick: [],
  tiles: [],
  xo: ["new"],
  falcon: [],
  robot: ["add"],
  flow: ["add"],
  python: ["pick"],
};
for (const [w, h] of TABLETS)
  test(`الأجهزة اللوحية: ${w}×${h} كل لعبة تكفيها الشاشة`, async () => {
    frame.style.cssText = `width:${w}px;height:${h}px;border:0`;
    const bad = [];
    try {
      for (const [k, acts] of Object.entries(LIVE)) {
        await open(k, base({}, 5));
        for (const a of acts)
          if (k === "n2048")
            ["U", "L", "D", "R"].forEach((d) => btn("dir", d)?.click());
          else tap(a);
        const e = doc().documentElement;
        if (e.scrollWidth > w) bad.push(k + " أعرض بـ " + (e.scrollWidth - w));
        if (e.scrollHeight > h)
          bad.push(k + " أطول بـ " + (e.scrollHeight - h));
      }
    } finally {
      frame.style.cssText = "";
    }
    eq(bad, []);
  });

const fits = async (w, h, cases) => {
  frame.style.cssText = `width:${w}px;height:${h}px;border:0`;
  const bad = [];
  try {
    for (const [k, g, name] of cases) {
      await open(k, base({ [k]: g }));
      const e = doc().documentElement;
      if (e.scrollWidth > w || e.scrollHeight > h)
        bad.push(`${name}: ${e.scrollWidth - w}, ${e.scrollHeight - h}`);
    }
  } finally {
    frame.style.cssText = "";
  }
  eq(bad, []);
};
for (const [w, h] of [
  [768, 950],
  [1133, 670],
]) {
  test(`الأجهزة اللوحية: ${w}×${h} كل مهام الأتمتة`, () =>
    fits(
      w,
      h,
      FLOW.flatMap(([t], i) =>
        [[], [1, 0, 2, 4]].map((p) => [
          "flow",
          {
            qs: [i, 0, 0, 0, 0],
            n: 0,
            s: 0,
            o: [0, 1, 2, 3, 4],
            p,
            ph: p.length ? "bad" : "build",
            miss: true,
          },
          t,
        ]),
      ),
    ));
  for (const k of Object.keys(TESTS))
    test(`الأجهزة اللوحية: ${w}×${h} كل أسئلة ${k}`, () =>
      fits(
        w,
        h,
        TESTS[k].map((q, i) => [
          k,
          {
            ph: "q",
            n: 0,
            s: 0,
            no: [],
            qs: Array(10).fill({ i, o: [0, 1, 2, 3] }),
            a: 1,
          },
          q[0],
        ]),
      ));
}

const HACK = '<img src=x onerror="parent.pwned=1">';
test("الأمان: CSP يمنع أي سكربت محقون", async () => {
  await open();
  const d = doc();
  window.pwned = 0;
  const s = d.createElement("script");
  s.textContent = "parent.pwned=1";
  d.body.append(s);
  const i = d.createElement("div");
  i.innerHTML = HACK;
  d.body.append(i);
  await wait(200);
  eq(window.pwned, 0);
});
test("الأمان: CSP يمنع الاتصال بأي موقع", async () => {
  await open();
  let blocked = false;
  try {
    await frame.contentWindow.fetch("../index.html");
  } catch {
    blocked = true;
  }
  ok(blocked, "الاتصال مسموح");
});
test("الأمان: اسم لاعب فيه كود يتنظف", async () => {
  await open();
  window.pwned = 0;
  const d = doc();
  d.getElementById("name").maxLength = 99;
  d.getElementById("name").value = '<b onclick=1>"Z"';
  d.querySelector("#add button").click();
  ok(
    !/[<>"&`]/.test(
      state()
        .players.map((p) => p.n)
        .join(""),
    ),
    "دخلت رموز خطيرة",
  );
  eq(d.querySelectorAll("#list b b, #list [onclick]").length, 0);
});
test("الأمان: بيانات محفوظة ملغومة ما تنعرض", async () => {
  window.pwned = 0;
  const s = base({
    tab: {
      ph: "play",
      t: [0, 0],
      turn: 0,
      n: 0,
      rounds: 3,
      secs: 60,
      got: HACK,
      card: { w: HACK, n: [HACK] },
    },
    n2048: { b: Array(16).fill(HACK), s: HACK },
  });
  s.players.push({ n: HACK, s: 1 }, { n: "Ok", s: HACK });
  s.teams = [HACK, HACK];
  s.best = { n2048: HACK, evil: 1 };
  await open("", s);
  const d = doc();
  for (const k of ["tab", "n2048"]) {
    frame.contentWindow.location.hash = k;
    await wait(60);
    eq(d.querySelectorAll("#play img").length, 0, k);
  }
  eq(d.querySelectorAll("#list img").length, 0);
  eq(
    state().players.map((p) => p.n),
    ["A", "B", "C", "D", "Ok"],
  );
  eq(score("Ok"), 0);
  eq(state().best, {});
  await wait(100);
  eq(window.pwned, 0);
});
test("الأمان: حفظ تالف ما يوقف الموقع", async () => {
  for (const s of ["{oops", "null", "[]", '"x"', '{"players":5,"g":7}'])
    await open("", s);
  await open("mafia", base({ mafia: { ph: "nope" } }, 5));
  ok(btn("deal"), "اللعبة التالفة ما رجعت من جديد");
});
test("الأمان: ما فيه طلبات لمواقع غير الخطوط", async () => {
  await open();
  await wait(300);
  const bad = frame.contentWindow.performance
    .getEntriesByType("resource")
    .map((e) => new URL(e.name))
    .filter(
      (u) =>
        u.origin !== location.origin &&
        !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname),
    );
  eq(bad.map(String), []);
});

test("برا السالفة: واحد بس برا، والنقاط صح", async () => {
  await open("spy");
  tap("deal");
  const g = state().g.spy;
  let out = 0;
  for (let i = 0; i < 4; i++) {
    tap("show");
    if (text().includes("أنت برا السالفة")) out++;
    else ok(text().includes(g.w), "الكلمة ما طلعت");
    tap("hide");
  }
  eq(out, 1);
  tap("vote");
  for (const n of g.p)
    tap("pick", n === g.out ? g.p.find((x) => x !== n) : g.out);
  tap("guess", g.w);
  names.slice(0, 4).forEach((n) => eq(score(n), n === g.out ? 2 : 1, n));
});
test("لوحة التحدي: النقاط والتراجع والنهاية", async () => {
  await open("quiz");
  tap("open");
  tap("q", "0-2");
  tap("rev");
  tap("give", 1);
  eq(state().g.quiz.t, [0, 600]);
  tap("undo");
  eq(state().g.quiz.t, [0, 0]);
  for (let i = 0; i < 18; i++) {
    tap("q");
    tap("rev");
    tap("give", 0);
  }
  eq(state().g.quiz.t, [7200, 0]);
  eq(state().g.quiz.ph, "end");
});
for (const k of ["tab", "act", "draw"])
  test(`${k}: العد وانتهاء الوقت وتبديل الفريق`, async () => {
    await open(k);
    tap("ready");
    tap("go");
    if (k === "draw") tap("seen");
    tap("yes");
    if (k === "draw") tap("seen");
    tap("skip");
    const s = state();
    eq(s.g[k].t, [1, 0]);
    s.g[k].end = Date.now() - 1;
    await open(k, s);
    await until(() => btn("next"), "انتهاء الوقت");
    tap("next");
    eq(state().g[k].turn, 1);
  });
test("القنبلة: تنفجر والباقين ياخذون نقطة", async () => {
  await open("bomb");
  tap("go");
  const s = state(),
    left = s.g.bomb.end - Date.now();
  ok(left > 13000 && left < 51000, "وقت الفتيل غلط");
  s.g.bomb.end = Date.now() - 1;
  await open("bomb", s);
  await until(() => btn("lose"), "الانفجار");
  tap("lose", "B");
  eq(names.slice(0, 4).map(score), [1, 0, 1, 1]);
});
test("لو خيّروك: النسب صحيحة", async () => {
  await open("wyr");
  tap("v", 0);
  tap("v", 1);
  tap("v", 1);
  tap("v", 1);
  tap("res");
  ok(text().includes("25%") && text().includes("75%"), text());
});
test("أسرع إصبع: الاستعجال يعطي النقطة للخصم", async () => {
  await open("duel");
  tap("start");
  const W = frame.contentWindow;
  for (let i = 0; i < 3; i++) {
    tap("arm");
    play()
      .querySelector('[data-tap="0"]')
      .dispatchEvent(new W.PointerEvent("pointerdown", { bubbles: true }));
  }
  eq(state().g.duel.s, [0, 3]);
  eq(score("B"), 2);
});
test("المافيا: الدكتور يحمي، والمواطنين يفوزون", async () => {
  await open("mafia", base({}, 5));
  tap("deal");
  for (let i = 0; i < 5; i++) {
    tap("role");
    tap("hide");
  }
  const r = state().g.mafia.r,
    by = (x) => names.find((n) => r[n] === x),
    v = by("t");
  eq(Object.values(r).sort(), ["c", "d", "m", "t", "t"]);
  for (const n of names) {
    tap("wake");
    tap(
      "pick",
      r[n] === "m" || r[n] === "d"
        ? v
        : r[n] === "c"
          ? by("m")
          : names.find((x) => x !== n),
    );
    if (r[n] === "c") ok(text().includes("من المافيا!"), "المحقق");
    tap("nnext");
  }
  eq(state().g.mafia.dead, null);
  tap("out", by("m"));
  eq(state().g.mafia.win, "t");
  names.forEach((n) => eq(score(n), r[n] === "m" ? 0 : 1, n));
});
test("المافيا: تفوز لما تتساوى الأعداد", async () => {
  await open(
    "mafia",
    base(
      {
        mafia: {
          ph: "day",
          p: names,
          al: ["A", "B", "C"],
          r: { A: "m", B: "t", C: "t", D: "d", E: "c" },
          n: 2,
          i: 0,
        },
      },
      5,
    ),
  );
  tap("out", "B");
  eq(state().g.mafia.win, "m");
  eq(score("A"), 2);
});
test("صراحة ولا تحدي: نقطة وتبديل الدور", async () => {
  await open("tod");
  tap("spin");
  const n = state().g.tod.n;
  tap("k", "d");
  tap("ok");
  eq(score(n), 1);
  ok(state().g.tod.n !== n, "نفس اللاعب");
});
test("مين فينا؟: الأكثر أصوات يفوز", async () => {
  await open("who");
  tap("v", "A");
  tap("v", "C");
  tap("v", "C");
  tap("res");
  eq(play().querySelector("h2").textContent, "C");
});
const drops = async (s) => {
  await open("four");
  tap("start");
  for (const x of s) tap("drop", x);
  return state().g.four;
};
test("أربعة بصف: أفقي وعمودي ومايل", async () => {
  for (const s of ["0011223", "0101010", "01122323363", "65544343303"])
    eq((await drops(s)).ph, "end", s);
  eq((await drops("001122")).ph, "play");
  tap("undo");
  eq(state().g.four.h.length, 5);
});

test("كلمة السر: الحروف المكررة تنحسب صح", async () => {
  await open("word", base({ word: { w: "مدرسة", l: [], t: "", ph: "play" } }));
  for (const c of "سسسسة") tap("ch", c);
  tap("ok");
  eq(
    [...play().querySelectorAll(".wd span")]
      .slice(0, 5)
      .map((e) => e.className),
    ["k0", "k0", "k0", "k2", "k2"],
  );
  for (const c of "مدرسة") key(c);
  key("Enter");
  eq(state().g.word.ph, "win");
});
test("الذاكرة: كل الأزواج وأقل محاولات", async () => {
  await open("mem");
  const c = state().g.mem.c;
  for (let k = 0; k < 8; k++) c.forEach((x, i) => x === k && tap("flip", i));
  eq(state().best.mem, 8);
});
test("2048: الدمج مرة وحدة والتراجع", async () => {
  const b = [2, 2, 2, 2, 4, 4, 8, 0, ...Array(8).fill(0)];
  await open("n2048", base({ n2048: { b, s: 0 } }));
  key("ArrowLeft");
  let g = state().g.n2048;
  eq([g.b[0], g.b[1], g.b[4], g.b[5], g.s], [4, 4, 8, 8, 16]);
  tap("undo");
  g = state().g.n2048;
  eq(g.b, b);
  eq(g.s, 0);
});
test("الثعبان: الصدمة بالجدار تنهي اللعبة", async () => {
  await open("snake");
  tap("run");
  await until(() => btn("again"), "الصدمة");
  eq(state().g.snake.ph, "end");
});
test("حساب سريع: الأجوبة صحيحة والغلط ينقص ثانيتين", async () => {
  await open("math");
  tap("go");
  for (let i = 0; i < 40; i++) {
    const { t, r, o } = state().g.math.q,
      [a, op, b] = t.split(" ");
    eq({ "+": +a + +b, "−": a - b, "×": a * b }[op], r, t);
    ok(new Set(o).size === 4 && o.includes(r) && r >= 0, t);
    tap("ans", r);
  }
  eq(state().g.math.s, 40);
  const { end, q } = state().g.math;
  tap(
    "ans",
    q.o.find((x) => x !== q.r),
  );
  eq(end - state().g.math.end, 2000);
});
test("تتبّع الألوان: التسلسل يطول والغلط ينهي", async () => {
  await open("simon");
  tap("go");
  await until(() => btn("p"), "الدور");
  let q = state().g.simon.q;
  eq(q.length, 1);
  tap("p", q[0]);
  await until(() => state().g.simon.q.length === 2 && btn("p"), "الدور الثاني");
  q = state().g.simon.q;
  tap("p", (q[0] + 1) % 4);
  eq(state().g.simon.ph, "end");
});
test("الألغام: أول ضغطة آمنة دايم، والفوز ينحسب", async () => {
  for (let r = 0; r < 12; r++) {
    await open("mines");
    tap("t", r * 7);
    const g = state().g.mines;
    eq(g.ph, "play");
    eq(new Set(g.m).size, 10);
  }
  const m = state().g.mines.m;
  for (let i = 0; i < 81; i++) {
    const g = state().g.mines;
    if (g.ph === "play" && !m.includes(i) && !g.o.includes(i)) tap("t", i);
  }
  eq(state().g.mines.ph, "win");
});
test("سودوكو: الشبكات سليمة والتلميح يحلها", async () => {
  for (const n of [36, 45, 52]) {
    await open("sudoku");
    tap("new", n);
    const { s, p } = state().g.sudoku;
    for (let i = 0; i < 9; i++) {
      const row = s.filter((_, k) => ((k / 9) | 0) === i),
        col = s.filter((_, k) => k % 9 === i),
        box = s.filter(
          (_, k) => ((k / 27) | 0) * 3 + (((k % 9) / 3) | 0) === i,
        );
      [row, col, box].forEach((a) => eq(new Set(a).size, 9));
    }
    ok(
      p.every((x, i) => !x || x === s[i]),
      "لغز ما يطابق الحل",
    );
  }
  while (state().g.sudoku.ph === "play") tap("hint");
  eq(state().best.sudoku, 1);
});
test("رتّب الأرقام: قابلة للحل وتنتهي", async () => {
  for (let r = 0; r < 10; r++) {
    await open("tiles");
    const b = state().g.tiles.b;
    let inv = 0;
    b.forEach((x, i) =>
      b.slice(i + 1).forEach((y) => {
        if (x && y && x > y) inv++;
      }),
    );
    eq((inv + ((b.indexOf(0) / 4) | 0)) % 2, 1, "ما لها حل");
  }
  await open(
    "tiles",
    base({
      tiles: {
        b: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 0, 15],
        n: 0,
      },
    }),
  );
  tap("mv", 15);
  ok(state().g.tiles.ok, "ما انتهت");
});
test("إكس أو: الصعب ما ينهزم في 40 جولة", async () => {
  await open("xo");
  tap("new", 1);
  for (let r = 0; r < 40; r++) {
    while (state().g.xo.ph === "play") {
      const f = state().g.xo.b.flatMap((c, i) => (c ? [] : [i]));
      tap("p", f[Math.floor(Math.random() * f.length)]);
    }
    if (r < 39) tap("new");
  }
  const t = state().g.xo.t;
  eq(t[0], 0);
  eq(t[0] + t[1] + t[2], 40);
});
test("كسر الطوب والصقر: يشتغلون وينتهون", async () => {
  await open("falcon");
  tap("run");
  await until(() => btn("again"), "سقوط الصقر");
  await open("brick");
  tap("run");
  await until(() => /النقاط [1-9]/.test(text()), "كسر أول طوبة");
});

const solve = (l) => {
  const g = l.m.split("|"),
    at = (x, y) => g[y]?.[x] ?? "#",
    i = g.join("").indexOf("S");
  const run = (p, k) => {
    let x = i % 5,
      y = (i / 5) | 0,
      d = 1;
    for (const c of p.repeat(k)) {
      if (c === "F") {
        x += [0, 1, 0, -1][d];
        y += [-1, 0, 1, 0][d];
        if (at(x, y) === "#") return false;
        if (at(x, y) === "G") return true;
      } else d = (d + (c === "R" ? 1 : 3)) % 4;
    }
    return false;
  };
  let layer = [""];
  for (let n = 0; n < l.max; n++) {
    layer = layer.flatMap((p) => [..."FLR"].map((c) => p + c));
    for (const p of layer)
      for (let k = 1; k <= (l.loop ? 4 : 1); k++) if (run(p, k)) return [p, k];
  }
  return null;
};
test("برمج الروبوت: كل مرحلة لها حل، والحل يشتغل", async () => {
  await open("robot");
  for (let i = 0; i < ROBO.length; i++) {
    const s = solve(ROBO[i]);
    ok(s, "المرحلة " + (i + 1) + " ما لها حل");
    for (const c of s[0]) tap("add", c);
    if (s[1] > 1) tap("rep", s[1]);
    tap("go");
    await until(
      () => state().g.robot.ph === "win",
      "المرحلة " + (i + 1),
      15000,
    );
    if (i < ROBO.length - 1) tap("nx");
  }
  eq(state().best.robot, ROBO.length);
});
test("برمج الروبوت: الصدمة بالجدار تنكشف", async () => {
  await open("robot");
  tap("add", "L");
  for (let i = 0; i < 3; i++) tap("add", "F");
  tap("go");
  await until(() => state().g.robot.ph === "hit", "الصدمة");
});
test("ركّب الأتمتة: الترتيب الصح والغلط", async () => {
  await open("flow");
  [1, 0, 2, 3].forEach((x) => tap("add", x));
  tap("go");
  eq(state().g.flow.ph, "bad");
  tap("sol");
  tap("nx");
  for (let i = 0; i < 4; i++) {
    [0, 1, 2, 3].forEach((x) => tap("add", x));
    tap("go");
    tap("nx");
  }
  eq(state().best.flow, 4);
});
for (const k of Object.keys(TESTS))
  test(`اختبار ${k}: العلامة والمراجعة`, async () => {
    await open(k);
    for (let i = 0; i < 10; i++) {
      tap("pick", i < 8 ? 0 : 1);
      ok(
        play().querySelector(".yes") && play().querySelector(".why"),
        "ما طلع الشرح",
      );
      tap("next");
    }
    eq(state().best[k], 8);
    eq(play().querySelectorAll(".rev>div").length, 2);
  });

(async () => {
  const old = localStorage.getItem(KEY),
    out = document.getElementById("out"),
    res = [];
  const q = new URLSearchParams(location.search),
    of = +q.get("of") || 1,
    part = +q.get("part") || 0;
  for (const [name, fn] of list
    .filter(([n]) => n.includes(q.get("only") || ""))
    .filter((_, i) => i % of === part)) {
    errors = [];
    let err = "";
    try {
      await fn();
      if (errors.length) err = "خطأ في الصفحة: " + errors.join(" | ");
    } catch (e) {
      err = e.message;
    }
    res.push({ name, err });
    const li = document.createElement("li");
    li.className = err ? "bad" : "ok";
    li.textContent = (err ? "✗ " : "✓ ") + name + (err ? ": " + err : "");
    out.append(li);
  }
  frame.src = "about:blank";
  if (old === null) localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, old);
  const bad = res.filter((r) => r.err).length;
  document.getElementById("sum").textContent =
    `نجح ${res.length - bad} من ${res.length}`;
  if (q.has("ci"))
    fetch("/__report", { method: "POST", body: JSON.stringify(res) });
})();
