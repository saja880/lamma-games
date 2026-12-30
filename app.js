"use strict";
{
  const $ = (i) => document.getElementById(i),
    esc = (s) =>
      String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const rnd = (n) => Math.floor(Math.random() * n),
    mix = (a) => {
      a = [...a];
      for (let i = a.length - 1; i > 0; i--) {
        const j = rnd(i + 1);
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

  const sadu = (x, y, w, a, b) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="34" fill="${a}"/>`;
    for (let i = x; i < x + w - 1; i += 34)
      s += `<path d="M${i} ${y + 17}l17-13 17 13-17 13z" fill="${b}"/><path d="M${i + 10} ${y + 17}l7-5 7 5-7 5z" fill="${a}"/>`;
    return s;
  };
  const man = (
    x,
    o,
  ) => `<g transform="translate(${x} 405)${o.f ? " scale(-1 1)" : ""}">
<ellipse cy="4" rx="112" ry="13" fill="#2b0f16" opacity=".35"/>${o.back || ""}
<path d="M-66-20C-70-110-48-152 0-152S70-110 66-20z" fill="${o.c}"/><path d="M20-149C58-138 69-96 66-20H30C42-70 40-120 20-149z" fill="${o.d}"/>
<path d="M-102-4C-104-40-50-52 0-34 50-52 104-40 102-4 60 8-60 8-102-4z" fill="${o.l || o.c}"/><path d="M0-34C-14-20-30-8-58-3 0 6 60 6 102-4 90-22 50-26 0-34z" fill="${o.d}"/>
<rect x="-13" y="-172" width="26" height="30" rx="10" fill="${o.s2}"/><circle cy="-202" r="42" fill="${o.s}"/>
<circle cx="8" cy="-204" r="4.5" fill="#2b0f16"/><circle cx="29" cy="-204" r="4.5" fill="#2b0f16"/><path d="${o.m || "M6-186Q20-170 32-187z"}" fill="#fff" stroke="#2b0f16" stroke-width="4" stroke-linejoin="round"/>
${o.h}<path d="${o.arm}" fill="none" stroke="${o.d}" stroke-width="27" stroke-linecap="round"/><circle cx="${o.hx}" cy="${o.hy}" r="14" fill="${o.s}"/></g>`;
  const shemagh =
    '<path d="M-50-150C-62-230-34-258 2-257 36-256 47-232 44-214 10-232-22-222-24-180-24-160-30-148-50-150z" fill="#fff"/><path d="M-50-150C-60-200-52-232-34-246-40-210-38-180-24-160-32-149-42-148-50-150z" fill="#f6b7ab"/><path d="M-43-229Q0-262 43-226" fill="none" stroke="#2b0f16" stroke-width="9"/>';
  const hijab =
    '<path d="M-52-134C-62-232-34-256 4-254 42-252 48-218 45-196 36-232-14-238-20-196-22-168 4-160 32-160 26-128-24-118-52-134z" fill="#f7b924"/><path d="M-52-134C-60-200-50-230-32-244-40-190-34-156 32-160 26-128-24-118-52-134z" fill="#dc9612"/>';
  const curls =
    '<g fill="#2b0f16"><circle cx="-34" cy="-224" r="22"/><circle cx="-12" cy="-244" r="23"/><circle cx="16" cy="-244" r="20"/><circle cx="-42" cy="-198" r="17"/><circle cx="34" cy="-232" r="13"/></g>';
  const hair =
    '<path d="M-44-130C-70-230-34-256 2-252 38-250 48-226 42-212 14-216-6-224-18-236-22-190-12-150-22-128z" fill="#4a1c14"/>';
  {
    let l = "";
    for (let i = 0; i < 13; i++) {
      const x = i * 100,
        y = 34 + 22 * Math.sin(i * 1.7);
      l += `<path d="M${x} ${y - 14}v14" stroke="#2b0f16" stroke-width="3"/><circle cx="${x}" cy="${y + 9}" r="24" fill="#f7b924" opacity=".18"/><circle cx="${x}" cy="${y + 9}" r="10" fill="#ffd976"/>`;
    }
    const cush = (x, c, d) =>
      `<rect x="${x}" y="196" width="176" height="180" rx="22" fill="${c}"/><path d="M${x + 130} 196h24a22 22 0 0 1 22 22v136a22 22 0 0 1-22 22h-34z" fill="${d}"/>`;
    $("scene").innerHTML =
      `<path d="M0 26Q300 60 600 24T1200 26" fill="none" stroke="#2b0f16" stroke-width="3"/>${l}
<rect y="150" width="1200" height="230" fill="#9d1822"/>${sadu(0, 150, 1224, "#2b0f16", "#fff")}
${[-60, 130, 320, 510, 700, 890, 1080].map((x, i) => cush(x, i % 2 ? "#0b756f" : "#d9434a", i % 2 ? "#075b56" : "#b92e36")).join("")}
<rect y="372" width="1200" height="88" fill="#2b0f16"/>${sadu(0, 420, 1224, "#c1232c", "#f7b924")}
${man(330, { c: "#fff", d: "#e9cfc8", s: "#c98a5e", s2: "#a86d45", h: shemagh, arm: "M38-118Q74-96 82-62", hx: 86, hy: -56 })}
${man(120, { c: "#f6b7ab", d: "#e2917f", s: "#e0a67c", s2: "#bf8259", h: curls, arm: "M40-112Q80-130 84-176", hx: 85, hy: -186, l: "#2b0f16" })}
${man(1080, { f: 1, c: "#fff", d: "#e9cfc8", s: "#8d5636", s2: "#6f4027", h: curls, arm: "M40-112Q80-100 90-66", hx: 93, hy: -60 })}
${man(860, { f: 1, c: "#13998f", d: "#0b756f", s: "#e0a67c", s2: "#bf8259", h: hijab, arm: "M38-112Q74-120 88-160", hx: 90, hy: -170 })}
<ellipse cx="600" cy="404" rx="152" ry="17" fill="#dc9612"/><ellipse cx="600" cy="399" rx="152" ry="15" fill="#ffd976"/>
<g transform="rotate(-5 590 300)"><rect x="534" y="212" width="104" height="186" rx="17" fill="#2b0f16"/><rect x="542" y="222" width="88" height="166" rx="10" fill="#fff"/><path d="M542 330h88v48a10 10 0 0 1-10 10h-68a10 10 0 0 1-10-10z" fill="#f7b924"/><text x="586" y="318" text-anchor="middle" font-family="Lalezar,Tahoma" font-size="92" fill="#c1232c">؟</text></g>
<g transform="translate(694 398)"><path d="M-30 0C-42-32-16-46-18-72H18C16-46 42-32 30 0z" fill="#f7b924"/><path d="M8-72H18C16-46 42-32 30 0H8C22-34 6-46 8-72z" fill="#dc9612"/><path d="M-20-72Q0-106 20-72z" fill="#ffd976"/><circle cy="-95" r="6" fill="#dc9612"/><path d="M-16-62Q-44-70-50-88-32-90-15-76z" fill="#ffd976"/><path d="M18-64C54-66 50-16 30-16" fill="none" stroke="#dc9612" stroke-width="8"/></g>
<g fill="#fff"><path d="M480 374h34l-6 26h-22z"/><path d="M640 382h26l-5 20h-16z"/></g><path d="M480 374h34l-2 8h-30z" fill="#7a3b1c"/>`;
  }
  const art = {
    spy: '<path d="M20 170V96c0-22 60-22 60 0v74zM98 170V86c0-24 64-24 64 0v84z" fill="#fff"/><circle cx="50" cy="60" r="24" fill="#f6b7ab"/><circle cx="130" cy="48" r="26" fill="#f6b7ab"/><g fill="#2b0f16"><circle cx="50" cy="58" r="3"/><circle cx="64" cy="58" r="3"/><circle cx="134" cy="46" r="3"/><circle cx="148" cy="46" r="3"/></g><path d="M50 70q7 6 14 0M134 60q7-5 14 0" fill="none" stroke="#2b0f16" stroke-width="3"/><path d="M204 170V94c0-26 76-26 76 0v76z" fill="#2b0f16"/><circle cx="242" cy="54" r="27" fill="#e0a67c"/><path d="M200 40h84l-16-8-6-24h-40l-6 24z" fill="#2b0f16"/><path d="M218 50h20v12h-20zM246 50h20v12h-20zM236 53h12" fill="#2b0f16" stroke="#2b0f16" stroke-width="4"/>',
    quiz:
      [0, 1, 2]
        .map((r) =>
          [0, 1, 2, 3]
            .map(
              (c) =>
                `<rect x="${34 + c * 60}" y="${22 + r * 42}" width="52" height="35" rx="7" fill="${c == 2 && r == 1 ? "#2b0f16" : (r + c) & 1 ? "#fff" : "#f7b924"}"/>`,
            )
            .join(""),
        )
        .join("") +
      '<text x="180" y="92" text-anchor="middle" font-family="Lalezar,Tahoma" font-size="32" fill="#f7b924">؟</text>',
    tab: '<rect x="92" y="18" width="104" height="140" rx="14" fill="#dc9612" transform="rotate(-10 144 88)"/><rect x="100" y="18" width="104" height="140" rx="14" fill="#fff"/><path d="M122 46h60" stroke="#2b0f16" stroke-width="13" stroke-linecap="round"/><path d="M124 82h56M130 104h44M124 126h56" stroke="#c1232c" stroke-width="7" stroke-linecap="round"/><path d="M220 116l44 44m0-44l-44 44" stroke="#c1232c" stroke-width="13" stroke-linecap="round"/>',
    act: '<path d="M0 0h70Q60 90 0 130zM300 0h-70Q240 90 300 130z" fill="#c1232c"/><circle cx="150" cy="48" r="25" fill="#fff"/><path d="M124 46q26-42 52 0z" fill="#2b0f16"/><circle cx="142" cy="51" r="3.5"/><circle cx="159" cy="51" r="3.5"/><path d="M122 170l6-86h44l6 86z" fill="#fff"/><path d="M126 96h48M124 116h52M123 136h54M121 156h58" stroke="#2b0f16" stroke-width="8"/><path d="M130 90L92 62 78 28M170 90l42 4 20-32" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>',
    bomb: '<circle cx="146" cy="104" r="56" fill="#4c2430"/><path d="M182 62a56 56 0 0 1-60 93 66 66 0 0 0 60-93z" fill="#180609"/><rect x="164" y="38" width="32" height="24" rx="5" transform="rotate(38 180 50)" fill="#6d3a48"/><path d="M190 42q18-28 42-10" fill="none" stroke="#f6b7ab" stroke-width="7"/><path d="M234 8l6 16 17-6-8 16 16 9-18 4 2 18-14-12-13 12 2-18-17-5 16-8-7-16 16 6z" fill="#f7b924"/><path d="M112 84q8-20 26-24" stroke="#f6b7ab" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="130" cy="106" r="6" fill="#fff"/><circle cx="160" cy="106" r="6" fill="#fff"/><path d="M130 128q15-12 30 0" stroke="#fff" stroke-width="5" fill="none"/>',
    wyr: '<path d="M144 170V20h14v150z" fill="#2b0f16"/><path d="M150 30h92l26 22-26 22h-92z" fill="#c1232c"/><path d="M152 84H60L34 106l26 22h92z" fill="#0b756f"/><path d="M174 52h54M130 106H76" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
    duel: '<rect x="98" y="8" width="104" height="154" rx="16" fill="#2b0f16"/><path d="M107 24h86v60h-86z" fill="#c1232c"/><path d="M107 86h86v60h-86z" fill="#f7b924"/><path d="M160 28l-34 60h22l-8 52 38-66h-24z" fill="#fff"/><path d="M58 170v-60q0-14 14-14t14 14v14l22 10v36zM242 170v-60q0-14-14-14t-14 14v14l-22 10v36z" fill="#e0a67c"/>',
  };
  const pic = (k) =>
    `<svg viewBox="0 0 300 170" aria-hidden="true">${art[k]}</svg>`;

  let st = {
      players: ["سارة", "فهد", "نورة", "خالد"].map((n) => ({ n, s: 0 })),
      demo: true,
      teams: ["الفريق الأول", "الفريق الثاني"],
      mute: false,
      g: {},
      used: {},
      best: {},
    },
    cur = null,
    undo = null,
    dt = 0,
    ac = null;
  const KEY = "lamma1",
    save = () => {
      try {
        localStorage.setItem(KEY, JSON.stringify(st));
      } catch {}
    };
  const beep = (f = 600, d = 0.1, t = "square") => {
    if (st.mute) return;
    try {
      ac ??= new AudioContext();
      ac.resume();
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.type = t;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.13, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + d);
      o.connect(g).connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + d);
    } catch {}
  };
  const deal = (k, arr) => {
    let u = st.used[k] || [];
    if (u.length >= arr.length) u = [];
    const i = mix(arr.map((_, i) => i).filter((i) => !u.includes(i)))[0];
    st.used[k] = [...u, i];
    return arr[i];
  };
  const pts = (n, v) => {
    const p = st.players.find((p) => p.n === n);
    if (p) p.s += v;
  };
  const B = (t, a, v = "", c = "b") =>
    `<button class="${c}" data-a="${a}" data-v="${esc(v)}">${t}</button>`;
  const names = (ns, a, sel) =>
    `<div class="opt">${ns.map((n) => B(esc(n), a, n, "o" + (sel === n ? " on" : ""))).join("")}</div>`;
  const score = (t) =>
    `<div class="teams">${[0, 1].map((i) => `<div>${esc(st.teams[i])}<span class="big">${t[i]}</span></div>`).join("")}</div>`;
  const teamIn = `<div class="teams">`;
  const tIn = () =>
    teamIn +
    [0, 1]
      .map(
        (i) =>
          `<label for="team${i}">الفريق ${i ? "الثاني" : "الأول"}<input id="team${i}" data-team="${i}" maxlength="18" value="${esc(st.teams[i])}"></label>`,
      )
      .join("") +
    "</div>";
  const need = (n) =>
    st.players.length < n
      ? `<h2>نحتاج ${{ 2: "لاعبين اثنين", 3: "ثلاثة لاعبين", 5: "خمسة لاعبين" }[n]} على الأقل</h2>${B("أضف لاعبين", "people")}`
      : "";
  const win = (t) =>
    t[0] === t[1] ? "تعادل!" : `الفوز لـ ${esc(st.teams[t[0] > t[1] ? 0 : 1])}`;

  const cards = (k, deck, how, show) => ({
    init: () => ({
      ph: "setup",
      t: [0, 0],
      turn: 0,
      n: 0,
      rounds: 3,
      secs: 60,
    }),
    view: (g) =>
      ({
        setup: () =>
          `<h2>${how[0]}</h2><p>${how[1]}</p>${tIn()}<p><b>وقت الدور</b></p><div class="row">${[30, 60, 90].map((s) => B(s + " ثانية", "secs", s, "o" + (g.secs === s ? " on" : ""))).join("")}</div><p><b>عدد الأدوار لكل فريق</b></p><div class="row">${[2, 3, 5].map((s) => B(s, "rounds", s, "o" + (g.rounds === s ? " on" : ""))).join("")}</div>${B("ابدأ", "ready")}`,
        ready: () =>
          `${score(g.t)}<p>الدور ${Math.floor(g.n / 2) + 1} من ${g.rounds}</p><h2>دور ${esc(st.teams[g.turn])}</h2><p>واحد منكم ياخذ الجوال ولا يوريه فريقه.</p>${B("جاهز، شغّل الوقت", "go")}`,
        play: () =>
          `<div id="clk" role="timer"></div><div class="card">${show(g.card)}</div><p>هالدور: ${g.got}</p><div class="row">${B("عرفوها", "yes")}${B("تخطّي", "skip", "", "b o")}</div>`,
        sum: () =>
          `<h2>انتهى الوقت</h2><p>${esc(st.teams[g.turn])} جمعوا ${g.got}</p>${score(g.t)}<div class="row">${B("زد نقطة", "fix", 1, "o")}${B("انقص نقطة", "fix", -1, "o")}</div>${B("التالي", "next")}`,
        end: () =>
          `<h2>${win(g.t)}</h2>${score(g.t)}${B("لعبة جديدة", "again")}`,
      })[g.ph](),
    act: {
      secs: (g, v) => (g.secs = +v),
      rounds: (g, v) => (g.rounds = +v),
      ready: (g) => (g.ph = "ready"),
      go: (g) => {
        g.ph = "play";
        g.got = 0;
        g.card = deal(k, deck);
        g.end = Date.now() + g.secs * 1e3;
      },
      yes: (g) => {
        g.got++;
        g.t[g.turn]++;
        g.card = deal(k, deck);
        beep(880);
      },
      skip: (g) => {
        g.card = deal(k, deck);
        beep(300);
      },
      fix: (g, v) => {
        if (g.got + +v >= 0) {
          g.got += +v;
          g.t[g.turn] += +v;
        }
      },
      next: (g) => {
        g.n++;
        g.turn = g.n % 2;
        g.ph = g.n >= g.rounds * 2 ? "end" : "ready";
      },
    },
    out: (g) => {
      g.ph = "sum";
      beep(180, 0.7, "sawtooth");
    },
  });

  const GM = {
    spy: {
      name: "برا السالفة",
      c: "--red",
      t: "#fff",
      d: "كلكم تعرفون الكلمة إلا واحد. اكشفوه قبل لا يعرفها.",
      i: "3 لاعبين وأكثر",
      init: () => ({ ph: "setup", cat: Object.keys(WORDS)[0] }),
      view: (g) =>
        g.ph === "setup"
          ? need(3) ||
            `<h2>مين برا السالفة؟</h2><p>كل واحد يشوف الكلمة لحاله، وواحد بس يطلع له إنه برا السالفة. اسألوا بعض وصوّتوا.</p><div class="opt">${Object.keys(
              WORDS,
            )
              .map((c) => B(c, "cat", c, "o" + (g.cat === c ? " on" : "")))
              .join("")}</div>${B("وزّع الكلمة", "deal")}`
          : {
              pass: () =>
                `<p>أعطوا الجوال لـ</p><h2>${esc(g.p[g.i])}</h2>${B("أنا " + esc(g.p[g.i]) + "، ورّني", "show")}`,
              show: () =>
                `<div class="card">${g.p[g.i] === g.out ? '<span class="big">أنت برا السالفة</span><p>سوّ نفسك عارف، وحاول تعرف الكلمة من كلامهم.</p>' : `<p>السالفة عن ${g.cat}</p><span class="big">${g.w}</span>`}</div>${B("شفتها، خبّها", "hide")}`,
              ask: () =>
                `<h2>سؤال من ${esc(g.ord[g.i % g.p.length])} إلى ${esc(g.ord[(g.i + 1) % g.p.length])}</h2><p>اسأل عن السالفة بدون ما تفضح الكلمة.</p><div class="row">${B("السؤال التالي", "ask")}${B("نصوّت الحين", "vote", "", "b o")}</div>`,
              vote: () =>
                `<p>صوت ${g.i + 1} من ${g.p.length}</p><h2>${esc(g.p[g.i])}، مين تشك فيه؟</h2>${names(
                  g.p.filter((n) => n !== g.p[g.i]),
                  "pick",
                )}`,
              res: () =>
                `<p>اللي برا السالفة هو</p><h2>${esc(g.out)}</h2><p>${g.ok.length ? "كشفوه: " + esc(g.ok.join("، ")) + " (نقطة لكل واحد)" : "محد كشفه!"}</p><p><b>${esc(g.out)}، وش كانت الكلمة؟ لو عرفتها لك نقطتين.</b></p><div class="opt">${g.opts.map((o) => B(o, "guess", o, "o")).join("")}</div>`,
              end: () =>
                `<h2>${g.hit ? "عرفها! نقطتين" : "غلط، راحت عليك"}</h2><div class="card"><p>الكلمة</p><span class="big">${g.w}</span></div>${B("جولة جديدة", "again")}`,
            }[g.ph](),
      act: {
        cat: (g, v) => (g.cat = v),
        deal: (g) => {
          const a = WORDS[g.cat].split(",");
          g.p = st.players.map((p) => p.n);
          g.w = deal("w" + g.cat, a);
          g.out = g.p[rnd(g.p.length)];
          g.ord = mix(g.p);
          g.opts = mix([g.w, ...mix(a.filter((x) => x !== g.w)).slice(0, 5)]);
          g.i = 0;
          g.ok = [];
          g.ph = "pass";
        },
        show: (g) => (g.ph = "show"),
        hide: (g) => {
          g.i++;
          g.ph = "pass";
          if (g.i >= g.p.length) {
            g.i = 0;
            g.ph = "ask";
          }
        },
        ask: (g) => g.i++,
        vote: (g) => {
          g.i = 0;
          g.ph = "vote";
        },
        pick: (g, v) => {
          if (v === g.out) g.ok.push(g.p[g.i]);
          if (++g.i >= g.p.length) {
            g.ok.forEach((n) => pts(n, 1));
            g.ph = "res";
          }
        },
        guess: (g, v) => {
          g.hit = v === g.w;
          if (g.hit) pts(g.out, 2);
          beep(g.hit ? 880 : 180, 0.4);
          g.ph = "end";
        },
      },
    },
    quiz: {
      name: "لوحة التحدي",
      c: "--teal",
      t: "#fff",
      d: "فريقين، ست فئات، وأسئلة من 200 إلى 600.",
      i: "فريقين",
      init: () => ({ ph: "setup", t: [0, 0], turn: 0, done: {} }),
      view: (g) =>
        ({
          setup: () =>
            `<h2>فريقين ولوحة أسئلة</h2><p>كل فريق يختار فئة وقيمة. لو ما عرف الجواب، تروح الفرصة للفريق الثاني.</p>${tIn()}${B("افتح اللوحة", "open")}`,
          board: () =>
            `${score(g.t)}<h2 style="font-size:28px">الدور على ${esc(st.teams[g.turn])}</h2><div class="board">${g.b.map((c, i) => `<div><h3>${c.n}</h3><div class="q">${c.q.map((_, j) => `<button data-a="q" data-v="${i}-${j}" aria-label="${c.n} ${(j + 1) * 200}" ${g.done[i + "-" + j] ? "disabled" : ""}>${(j + 1) * 200}</button>`).join("")}</div></div>`).join("")}</div>${g.last ? B("تراجع عن آخر سؤال", "undo", "", "o") : ""}`,
          q: () => {
            const [i, j] = g.at.split("-"),
              q = g.b[i].q[j];
            return `<p>${g.b[i].n}، ${(+j + 1) * 200} نقطة</p>${g.rev ? "" : '<div id="clk" role="timer"></div>'}<h2>${q[0]}</h2>${g.rev ? `<div class="card"><p>الجواب</p><span class="big" style="font-size:36px">${q[1]}</span></div><p>مين جاوب صح؟</p><div class="opt">${B(esc(st.teams[0]), "give", 0)}${B(esc(st.teams[1]), "give", 1)}</div>${B("ولا أحد", "give", -1, "o")}` : B("ورّنا الجواب", "rev")}`;
          },
          end: () =>
            `<h2>${win(g.t)}</h2>${score(g.t)}${B("لوحة جديدة", "again")}`,
        })[g.ph](),
      act: {
        open: (g) => {
          g.b = mix(Object.keys(QUIZ))
            .slice(0, 6)
            .map((n) => ({
              n,
              q: [0, 1, 2].map((l) =>
                deal("q" + n + l, QUIZ[n].slice(l * 2, l * 2 + 2)),
              ),
            }));
          g.ph = "board";
        },
        q: (g, v) => {
          g.at = v;
          g.rev = false;
          g.ph = "q";
          g.end = Date.now() + 45e3;
        },
        rev: (g) => {
          g.rev = true;
          g.end = 0;
        },
        give: (g, v) => {
          v = +v;
          const p = (+g.at.split("-")[1] + 1) * 200;
          if (v >= 0) {
            g.t[v] += p;
            beep(880, 0.2);
          }
          g.last = { at: g.at, v, p };
          g.done[g.at] = 1;
          g.turn ^= 1;
          g.ph = Object.keys(g.done).length >= 18 ? "end" : "board";
        },
        undo: (g) => {
          const l = g.last;
          if (l.v >= 0) g.t[l.v] -= l.p;
          delete g.done[l.at];
          g.turn ^= 1;
          g.last = null;
        },
      },
      out: (g) => {
        g.rev = true;
        beep(180, 0.6, "sawtooth");
      },
    },
    tab: {
      name: "ولا كلمة",
      c: "--saf",
      t: "var(--ink)",
      d: "اشرح الكلمة لفريقك بدون الكلمات الممنوعة.",
      i: "فريقين",
      ...cards(
        "tab",
        TAB,
        [
          "اشرحها بدون الممنوع",
          "خلّ فريقك يعرف الكلمة قبل الوقت. لو قلت كلمة ممنوعة، اضغط تخطّي.",
        ],
        (c) =>
          `<span class="big">${c.w}</span><p>ممنوع تقول</p><div class="no">${c.n.map((x) => `<span>${x}</span>`).join("")}</div>`,
      ),
    },
    act: {
      name: "بدون كلام",
      c: "--pink",
      t: "var(--ink)",
      d: "مثّلها بيدينك ووجهك، وفريقك يحزر.",
      i: "فريقين",
      ...cards(
        "act",
        ACT,
        ["مثّل ولا تتكلم", "لا كلام ولا أصوات ولا تأشير على أشياء في الغرفة."],
        (c) => `<p>مثّل</p><span class="big">${c}</span>`,
      ),
    },
    bomb: {
      name: "القنبلة",
      c: "--ink",
      t: "#fff",
      d: "جاوب بسرعة ومرّر الجوال قبل لا ينفجر في يدك.",
      i: "لاعبين وأكثر",
      init: () => ({ ph: "setup" }),
      view: (g) =>
        need(2) ||
        {
          setup: () =>
            `<svg viewBox="70 0 200 170" style="width:210px" aria-hidden="true">${art.bomb}</svg><h2>لا تنفجر عندك</h2><p>يطلع لكم طلب. اللي معه الجوال يقول جواب جديد ويمرره. محد يدري متى تنفجر.</p>${B("ولّع الفتيل", "go")}`,
          play: () =>
            `<p>قول</p><h2>${g.w}</h2><svg id="bomb" viewBox="70 0 200 170" aria-hidden="true">${art.bomb}</svg><p>جاوب ومرّر الجوال</p>`,
          boom: () =>
            `<h2>انفجرت!</h2><p>مين كان معه الجوال؟ الباقين ياخذون نقطة.</p>${names(
              st.players.map((p) => p.n),
              "lose",
            )}`,
          end: () =>
            `<h2>انفجرت عند ${esc(g.l)}</h2><p>نقطة لكل واحد غيره.</p>${B("قنبلة جديدة", "go")}`,
        }[g.ph](),
      act: {
        go: (g) => {
          g.w = deal("bomb", BOMB);
          g.ph = "play";
          g.end = Date.now() + 15e3 + rnd(35e3);
          beep(500);
        },
        lose: (g, v) => {
          g.l = v;
          st.players.forEach((p) => p.n !== v && p.s++);
          g.ph = "end";
        },
      },
      out: (g) => {
        g.ph = "boom";
        beep(70, 1.2, "sawtooth");
        beep(45, 1.4);
        navigator.vibrate?.(600);
      },
    },
    wyr: {
      name: "لو خيّروك",
      c: "--pink",
      t: "var(--ink)",
      d: "خيارين، ولازم تختار. وبعدين دافع عن نفسك.",
      i: "أي عدد",
      init: () => ({ q: deal("wyr", WYR), v: [0, 0], show: false }),
      view: (g) => {
        const s = g.v[0] + g.v[1];
        return `<h2>لو خيّروك</h2><p>${g.show ? "هذا رأي اللمّة" : "كل واحد يضغط اختياره. الأصوات: " + s}</p><div class="wyr">${[0, 1].map((i) => `<button data-a="v" data-v="${i}">${g.show ? `<span class="big">${s ? Math.round((g.v[i] / s) * 100) : 0}%</span>` : ""}${g.q[i]}</button>`).join("")}</div><div class="row">${g.show || !s ? "" : B("ورّنا النتيجة", "res")}${B("سؤال ثاني", "again", "", g.show ? "b" : "b o")}</div>`;
      },
      act: {
        v: (g, v) => {
          if (!g.show) {
            g.v[v]++;
            beep(600, 0.06);
          }
        },
        res: (g) => (g.show = true),
      },
    },
    duel: {
      name: "أسرع إصبع",
      c: "--teal",
      t: "#fff",
      d: "واحد ضد واحد. اضغط أول ما يتغير اللون، لا قبله.",
      i: "لاعبين اثنين",
      init: () => ({
        ph: "setup",
        a: st.players[0]?.n,
        b: st.players[1]?.n,
        s: [0, 0],
      }),
      view: (g) => {
        if (g.ph === "setup") {
          const has = (n) => st.players.some((p) => p.n === n);
          if (!has(g.a)) g.a = st.players.find((p) => p.n !== g.b)?.n;
          if (!has(g.b) || g.b === g.a)
            g.b = st.players.find((p) => p.n !== g.a)?.n;
          const sel = (k, l) =>
            `<label for="d${k}">${l}<select id="d${k}" data-sel="${k}">${st.players.map((p) => `<option ${p.n === g[k] ? "selected" : ""}>${esc(p.n)}</option>`).join("")}</select></label>`;
          return (
            need(2) ||
            `<h2>مين أسرع؟</h2><p>حطوا الجوال بينكم، كل واحد من جهة. أول واحد يوصل 3 يفوز بنقطتين.</p><div class="teams">${sel("a", "الجهة البعيدة")}${sel("b", "الجهة القريبة")}</div>${B("ابدأ", "start")}`
          );
        }
        if (g.ph === "end")
          return `<h2>أسرع إصبع: ${esc(g.w)}</h2><p class="big" style="font-size:44px">${g.s[0]} : ${g.s[1]}</p><p>نقطتين لـ ${esc(g.w)}</p>${B("تحدي جديد", "again")}`;
        const half = (i) =>
          `<button data-tap="${i}"><small>${esc(i ? g.b : g.a)}: ${g.s[i]}</small>${g.ph === "go" ? "اضغط!" : g.ph === "wait" ? "انتظر…" : g.r ? (g.r.w === i ? "لك!" : g.r.early ? "استعجلت" : "راحت عليك") : "جاهز؟"}</button>`;
        return `<div class="duel ${g.ph === "go" ? "go" : ""}">${half(0)}<div>${g.ph === "ready" ? B(g.r ? "الجولة التالية" : "ابدأ الجولة", "arm", "", "") : ""}${B("خروج", "leave", "", "")}</div>${half(1)}</div>`;
      },
      act: {
        start: (g) => {
          g.ph = "ready";
          g.s = [0, 0];
          g.r = null;
        },
        arm: (g) => {
          g.ph = "wait";
          clearTimeout(dt);
          dt = setTimeout(
            () => {
              if (cur === "duel" && g.ph === "wait") {
                g.ph = "go";
                beep(990, 0.2);
                draw();
              }
            },
            1500 + rnd(4000),
          );
        },
      },
    },
  };
  const tap = (i) => {
    const g = st.g.duel;
    if (g.ph !== "wait" && g.ph !== "go") return;
    clearTimeout(dt);
    const early = g.ph === "wait",
      w = early ? 1 - i : i;
    g.r = { w, early };
    g.s[w]++;
    g.ph = "ready";
    beep(early ? 160 : 760, 0.2);
    if (g.s[w] >= 3) {
      g.w = w ? g.b : g.a;
      pts(g.w, 2);
      g.ph = "end";
    }
    draw();
  };

  Object.assign(art, {
    word:
      [0, 1, 2]
        .map((r) =>
          [0, 1, 2, 3, 4]
            .map(
              (c) =>
                `<rect x="${38 + c * 46}" y="${20 + r * 46}" width="40" height="40" rx="8" fill="${r == 2 || c == 1 ? "#fff" : (r + c) % 3 ? "#043c38" : "#f7b924"}"/>`,
            )
            .join(""),
        )
        .join("") +
      '<g font-family="Lalezar,Tahoma" font-size="26" text-anchor="middle" fill="#0b756f"><text x="242" y="141">ك</text><text x="196" y="141">ن</text><text x="150" y="141">ا</text><text x="104" y="141">ف</text><text x="58" y="141">ة</text></g>',
    mem: '<g transform="rotate(-9 96 90)"><rect x="50" y="30" width="86" height="112" rx="14" fill="#fff"/><path d="M106 60a30 30 0 1 0 10 46 25 25 0 0 1-10-46z" fill="#f7b924"/></g><g transform="rotate(8 206 90)"><rect x="164" y="30" width="86" height="112" rx="14" fill="#8f1520"/><text x="207" y="108" text-anchor="middle" font-family="Lalezar,Tahoma" font-size="62" fill="#f6b7ab">؟</text></g>',
    snake:
      '<path d="M46 134h92q24 0 24-24t24-24h22q22 0 22-21t-22-21h-30" fill="none" stroke="#0b756f" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 134h78M190 86h14" stroke="#13998f" stroke-width="9" stroke-linecap="round" stroke-dasharray="4 20"/><circle cx="176" cy="38" r="5" fill="#fff"/><path d="M162 46h-22l-8-6m8 6l-8 6" stroke="#c1232c" stroke-width="4" fill="none"/><circle cx="96" cy="50" r="19" fill="#c1232c"/><path d="M96 32q2-14 14-16" stroke="#2b0f16" stroke-width="5" fill="none"/>',
    n2048:
      '<rect x="80" y="14" width="142" height="142" rx="16" fill="#4c2430"/><g font-family="Lalezar,Tahoma" font-size="32" text-anchor="middle"><rect x="90" y="24" width="58" height="58" rx="9" fill="#fff"/><text x="119" y="64" fill="#2b0f16">2</text><rect x="154" y="24" width="58" height="58" rx="9" fill="#f7b924"/><text x="183" y="64" fill="#2b0f16">0</text><rect x="90" y="88" width="58" height="58" rx="9" fill="#c1232c"/><text x="119" y="128" fill="#fff">4</text><rect x="154" y="88" width="58" height="58" rx="9" fill="#0b756f"/><text x="183" y="128" fill="#fff">8</text></g>',
    math: '<g font-family="Lalezar,Tahoma" text-anchor="middle" direction="ltr"><text x="78" y="104" font-size="78" fill="#fff">7</text><text x="150" y="98" font-size="58" fill="#f7b924">×</text><text x="222" y="104" font-size="78" fill="#fff">8</text></g><path d="M50 134h200" stroke="#043c38" stroke-width="16" stroke-linecap="round"/><path d="M50 134h128" stroke="#f7b924" stroke-width="16" stroke-linecap="round"/>',
    simon:
      '<g stroke="#2b0f16" stroke-width="5"><rect x="80" y="16" width="66" height="66" rx="16" fill="#c1232c"/><rect x="154" y="16" width="66" height="66" rx="16" fill="#0b756f"/><rect x="80" y="90" width="66" height="66" rx="16" fill="#f7b924"/><rect x="154" y="90" width="66" height="66" rx="16" fill="#f6b7ab"/></g><path d="M176 104l40 38-19 1-9 17z" fill="#fff" stroke="#2b0f16" stroke-width="5" stroke-linejoin="round"/>',
  });
  const ICON = [
    '<path d="M12 36c-4-10 4-14 3-20h12c-1 6 7 10 3 20zM15 14q6-9 12 0M14 20q-8-2-10-8M29 18c10 0 8 14 1 14" fill="#dc9612" stroke="#2b0f16" stroke-width="2"/>',
    '<path d="M27 5a16 16 0 1 0 8 24A14 14 0 0 1 27 5z" fill="#0b756f"/>',
    '<path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#c1232c"/>',
    '<path d="M20 4l17 31H3z" fill="#0b756f"/><path d="M20 14l8 21H12z" fill="#2b0f16"/>',
    '<path d="M20 35C-6 18 8 2 20 13 32 2 46 18 20 35z" fill="#c1232c"/>',
    '<path d="M8 10h24l-4 24H12z" fill="#fff" stroke="#2b0f16" stroke-width="3"/><path d="M10 13h20l-1 6H11z" fill="#7a3b1c"/>',
    '<ellipse cx="20" cy="22" rx="10" ry="15" fill="#7a3b1c" transform="rotate(25 20 22)"/><path d="M26 8l4-5" stroke="#0b756f" stroke-width="4"/>',
    '<path d="M20 2v6M12 8h16l5 12-6 14H13L7 20z" fill="#dc9612" stroke="#2b0f16" stroke-width="2.5"/><circle cx="20" cy="22" r="5" fill="#fff"/>',
  ].map((x) => `<svg viewBox="0 0 40 40" aria-hidden="true">${x}</svg>`);
  const INM = ["دلة", "هلال", "نجمة", "خيمة", "قلب", "فنجان", "تمرة", "فانوس"];
  const rec = (k, v, low) => {
    if (!v) return false;
    const b = st.best[k];
    if (b == null || (low ? v < b : v > b)) {
      st.best[k] = v;
      return true;
    }
    return false;
  };
  const best = (k, l = "أفضل نتيجة") =>
    st.best[k] == null ? "" : `<p>${l}: <b>${st.best[k]}</b></p>`;
  const DIR = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] },
    ARW = { ArrowUp: "U", ArrowDown: "D", ArrowLeft: "L", ArrowRight: "R" };
  const pad = () =>
    `<div class="pad">${[
      ["U", "فوق", 0],
      ["L", "يسار", -90],
      ["D", "تحت", 180],
      ["R", "يمين", 90],
    ]
      .map(
        ([d, n, a]) =>
          `<button class="b" data-a="dir" data-v="${d}" aria-label="${n}"><svg viewBox="0 0 24 24"><path d="M12 4l9 15H3z" fill="currentColor" transform="rotate(${a} 12 12)"/></svg></button>`,
      )
      .join("")}</div>`;
  const KEYS = "ضصثقفغعهخحجدشسيبلاتنمكطذرزوظة";
  const marks = (w, t) => {
    const m = Array(5).fill(0),
      l = [...t];
    [...w].forEach((c, i) => {
      if (c === t[i]) {
        m[i] = 2;
        l[i] = "";
      }
    });
    [...w].forEach((c, i) => {
      if (!m[i] && l.includes(c)) {
        m[i] = 1;
        l[l.indexOf(c)] = "";
      }
    });
    return m;
  };
  const slide = (b, d) => {
    let gain = 0;
    const o = [...b];
    for (let i = 0; i < 4; i++) {
      const ix = [0, 1, 2, 3].map((j) =>
          d === "L"
            ? i * 4 + j
            : d === "R"
              ? i * 4 + 3 - j
              : d === "U"
                ? j * 4 + i
                : (3 - j) * 4 + i,
        ),
        a = ix.map((k) => b[k]).filter(Boolean);
      for (let j = 0; j < a.length - 1; j++)
        if (a[j] === a[j + 1]) {
          a[j] *= 2;
          gain += a[j];
          a.splice(j + 1, 1);
        }
      ix.forEach((k, j) => (o[k] = a[j] || 0));
    }
    return { o, gain, moved: o.some((x, i) => x !== b[i]) };
  };
  const spawn = (b) => {
    const f = b.flatMap((x, i) => (x ? [] : [i]));
    if (f.length) b[f[rnd(f.length)]] = Math.random() < 0.9 ? 2 : 4;
    return b;
  };
  const T48 = {
    2: "#fff",
    4: "#fbdcd5",
    8: "#f6b7ab",
    16: "#f7b924",
    32: "#f39a2b",
    64: "#ee7a35",
    128: "#c1232c",
    256: "#93121b",
    512: "#0b756f",
    1024: "#085650",
  };
  const N = 15,
    food = (b) => {
      let f;
      do f = [rnd(N), rnd(N)];
      while (b.some((c) => c[0] === f[0] && c[1] === f[1]));
      return f;
    };
  const snDraw = (g) => {
    const e = $("sn");
    if (!e) return;
    const [h] = g.b;
    e.innerHTML =
      `<circle cx="${g.f[0] + 0.5}" cy="${g.f[1] + 0.5}" r=".42" fill="#c1232c"/>` +
      g.b
        .map(
          (c, i) =>
            `<rect x="${c[0] + 0.04}" y="${c[1] + 0.04}" width=".92" height=".92" rx=".3" fill="${i ? (i % 2 ? "#13998f" : "#0b756f") : "#2b0f16"}"/>`,
        )
        .join("") +
      `<circle cx="${h[0] + 0.3}" cy="${h[1] + 0.4}" r=".12" fill="#fff"/><circle cx="${h[0] + 0.7}" cy="${h[1] + 0.4}" r=".12" fill="#fff"/>`;
    const c = $("snS");
    if (c) c.textContent = g.b.length - 3;
  };
  const snTick = () => {
    const g = st.g.snake;
    if (cur !== "snake" || g.ph !== "run") return;
    if (g.q.length) g.d = g.q.shift();
    const v = DIR[g.d],
      h = [g.b[0][0] + v[0], g.b[0][1] + v[1]],
      eat = h[0] === g.f[0] && h[1] === g.f[1],
      body = eat ? g.b : g.b.slice(0, -1);
    if (
      h[0] < 0 ||
      h[1] < 0 ||
      h[0] >= N ||
      h[1] >= N ||
      body.some((c) => c[0] === h[0] && c[1] === h[1])
    ) {
      g.ph = "end";
      g.s = g.b.length - 3;
      g.nb = rec("snake", g.s);
      beep(130, 0.5, "sawtooth");
      return draw();
    }
    g.b = [h, ...body];
    if (eat) {
      g.f = food(g.b);
      beep(760, 0.08);
    }
    snDraw(g);
    dt = setTimeout(snTick, Math.max(80, 190 - g.b.length * 3));
  };
  const simLit = (i, ms = 320) => {
    const b = document.querySelector(`.sim [data-v="${i}"]`);
    if (!b) return;
    b.classList.add("lit");
    beep([330, 440, 550, 660][i], ms / 1e3, "triangle");
    setTimeout(() => b.classList.remove("lit"), ms);
  };
  const simShow = () => {
    const g = st.g.simon;
    g.ph = "show";
    g.i = 0;
    draw();
    let i = 0;
    const gap = Math.max(330, 620 - g.q.length * 22),
      f = () => {
        if (cur !== "simon" || g.ph !== "show") return;
        if (i < g.q.length) {
          simLit(g.q[i++], gap * 0.65);
          dt = setTimeout(f, gap);
        } else {
          g.ph = "in";
          draw();
        }
      };
    clearTimeout(dt);
    dt = setTimeout(f, 600);
  };
  const sumQ = () => {
    const op = rnd(3);
    let a, b, r, t;
    if (op === 2) {
      a = 2 + rnd(9);
      b = 2 + rnd(9);
      r = a * b;
      t = `${a} × ${b}`;
    } else {
      a = 5 + rnd(45);
      b = 2 + rnd(30);
      if (op && b > a) [a, b] = [b, a];
      r = op ? a - b : a + b;
      t = `${a} ${op ? "−" : "+"} ${b}`;
    }
    const o = new Set([r]);
    while (o.size < 4) {
      const x = r + [-10, -3, -2, -1, 1, 2, 3, 10][rnd(8)];
      if (x >= 0) o.add(x);
    }
    return { t, r, o: mix(o) };
  };
  Object.assign(GM, {
    word: {
      solo: 1,
      name: "كلمة السر",
      c: "--teal",
      t: "#fff",
      d: "خمّن الكلمة من خمس حروف في ست محاولات.",
      i: "تفكير",
      init: () => ({ w: deal("word", SECRET), l: [], t: "", ph: "play" }),
      view: (g) => {
        const k = {};
        g.l.forEach((w) =>
          marks(w, g.w).forEach(
            (m, i) => (k[w[i]] = Math.max(k[w[i]] ?? 0, m)),
          ),
        );
        const nm = ["مو موجود", "موجود بمكان ثاني", "بمكانه"];
        const rows = [0, 1, 2, 3, 4, 5]
          .map((r) => {
            const w = g.l[r] ?? (r === g.l.length ? g.t : ""),
              m = g.l[r] && marks(w, g.w);
            return [0, 1, 2, 3, 4]
              .map(
                (i) =>
                  `<span ${m ? `class="k${m[i]}" role="img" aria-label="${w[i]}: ${nm[m[i]]}"` : ""}>${w[i] || ""}</span>`,
              )
              .join("");
          })
          .join("");
        return `${g.ph === "play" ? "" : `<h2>${g.ph === "win" ? "جبتها!" : "الكلمة كانت: " + g.w}</h2>`}<div class="wd">${rows}</div>${g.ph === "play" ? `<p>${g.l.length ? "أبيض: بمكانه. أصفر: موجود بمكان ثاني." : "اكتب كلمة من خمس حروف. الهمزة تنكتب ألف."}</p><div class="kb">${[...KEYS].map((c) => `<button data-a="ch" data-v="${c}" class="${k[c] == null ? "" : "k" + k[c]}">${c}</button>`).join("")}<button class="wide" data-a="del">امسح</button><button class="wide" data-a="ok">جرّب</button></div>` : `<p>فوز ورا بعض: <b>${st.run || 0}</b></p>${best("word", "أطول سلسلة فوز")}${B("كلمة جديدة", "again")}`}`;
      },
      act: {
        ch: (g, v) => {
          if (g.t.length < 5) g.t += v;
        },
        del: (g) => (g.t = g.t.slice(0, -1)),
        ok: (g) => {
          if (g.t.length < 5) return beep(180, 0.15);
          g.l.push(g.t);
          if (g.t === g.w) {
            g.ph = "win";
            st.run = (st.run || 0) + 1;
            rec("word", st.run);
            beep(880, 0.4);
          } else if (g.l.length > 5) {
            g.ph = "lose";
            st.run = 0;
            beep(160, 0.5);
          }
          g.t = "";
        },
      },
      key: (g, e) => {
        if (g.ph !== "play") return;
        const c = e.key.replace(/[أإآ]/, "ا");
        return e.key === "Backspace"
          ? ["del"]
          : e.key === "Enter"
            ? ["ok"]
            : c.length === 1 && KEYS.includes(c)
              ? ["ch", c]
              : null;
      },
    },
    mem: {
      solo: 1,
      name: "الذاكرة",
      c: "--red",
      t: "#fff",
      d: "اقلب البطاقات ولقّ كل زوج بأقل محاولات.",
      i: "ذاكرة",
      init: () => ({
        c: mix([...Array(16).keys()].map((i) => i >> 1)),
        up: [],
        ok: [],
        n: 0,
      }),
      view: (g) =>
        `${g.ok.length === 8 ? `<h2>خلصتها! المحاولات: ${g.n}</h2><p>${g.nb ? "رقم قياسي جديد!" : ""}</p>` : `<h2 style="font-size:28px">المحاولات: ${g.n}</h2>`}<div class="mem">${g.c
          .map((c, i) => {
            const ok = g.ok.includes(c),
              u = ok || g.up.includes(i);
            return `<button data-a="flip" data-v="${i}" class="${ok ? "ok" : u ? "up" : ""}" aria-label="بطاقة ${i + 1}${u ? "، " + INM[c] : ""}">${u ? ICON[c] : "؟"}</button>`;
          })
          .join(
            "",
          )}</div>${best("mem", "أقل محاولات")}${B("من جديد", "again", "", g.ok.length === 8 ? "b" : "b o")}`,
      act: {
        flip: (g, v) => {
          v = +v;
          if (g.up.length === 2) g.up = [];
          if (g.ok.includes(g.c[v]) || g.up.includes(v)) return;
          g.up.push(v);
          beep(520, 0.05);
          if (g.up.length === 2) {
            g.n++;
            if (g.c[g.up[0]] === g.c[v]) {
              g.ok.push(g.c[v]);
              g.up = [];
              beep(880, 0.15);
              if (g.ok.length === 8) g.nb = rec("mem", g.n, true);
            }
          }
        },
      },
    },
    snake: {
      solo: 1,
      name: "الثعبان",
      c: "--saf",
      t: "var(--ink)",
      d: "كل التفاح، ولا تصدم الجدار ولا نفسك.",
      i: "سرعة",
      init: () => {
        const b = [
          [7, 7],
          [6, 7],
          [5, 7],
        ];
        return { ph: "ready", b, d: "R", q: [], f: food(b) };
      },
      open: (g) => {
        if (g.ph === "run") g.ph = "ready";
      },
      after: snDraw,
      view: (g) =>
        `${g.ph === "end" ? `<h2>أكلت ${g.s}</h2><p>${g.nb ? "رقم قياسي جديد!" : ""}</p>` : `<h2 style="font-size:28px">التفاح: <span id="snS">${g.b.length - 3}</span></h2>`}<svg id="sn" class="sw" viewBox="0 0 ${N} ${N}" role="img" aria-label="ساحة الثعبان"></svg>${g.ph === "run" ? pad() : `${best("snake")}${g.ph === "end" ? B("من جديد", "again") : `<p>اسحب على الساحة، أو استخدم الأزرار أو أسهم الكيبورد.</p>${B(g.b.length > 3 ? "كمّل" : "ابدأ", "run")}`}`}`,
      act: {
        run: (g) => {
          g.ph = "run";
          clearTimeout(dt);
          dt = setTimeout(snTick, 400);
        },
        dir: (g, v) => {
          const l = g.q.at(-1) ?? g.d,
            a = DIR[l],
            b = DIR[v];
          if (
            g.ph === "run" &&
            g.q.length < 3 &&
            a[0] * b[0] + a[1] * b[1] === 0
          )
            g.q.push(v);
          return true;
        },
      },
      key: (g, e) =>
        ARW[e.key] && g.ph === "run" ? ["dir", ARW[e.key]] : null,
    },
    n2048: {
      solo: 1,
      name: "2048",
      c: "--ink",
      t: "#fff",
      d: "اجمع الأرقام المتشابهة لين توصل 2048.",
      i: "تفكير",
      init: () => ({ b: spawn(spawn(Array(16).fill(0))), s: 0 }),
      view: (g) =>
        `<h2 style="font-size:28px">${g.over ? "ما بقى حركة. " : g.won ? "وصلت 2048! " : ""}النقاط: ${g.s}</h2><div class="t48 sw" dir="ltr">${g.b.map((x) => `<span style="${x ? `background:${T48[x] || "#f7b924"};color:${x < 128 || x > 1024 ? "#2b0f16" : "#fff"};${x > 999 ? "font-size:clamp(18px,5vw,25px)" : ""}` : ""}">${x || ""}</span>`).join("")}</div>${best("n2048")}${g.over ? "" : pad()}<div class="row">${g.p ? B("تراجع", "undo", "", "b o") : ""}${B("من جديد", "again", "", g.over ? "b" : "b o")}</div>`,
      act: {
        dir: (g, v) => {
          const m = slide(g.b, v);
          if (g.over || !m.moved) return true;
          g.p = { b: g.b, s: g.s };
          g.b = spawn(m.o);
          g.s += m.gain;
          beep(m.gain ? 600 : 300, 0.05);
          rec("n2048", g.s);
          if (g.b.some((x) => x >= 2048)) g.won = 1;
          g.over = !["U", "D", "L", "R"].some((d) => slide(g.b, d).moved);
        },
        undo: (g) => {
          Object.assign(g, g.p);
          g.p = null;
          g.over = false;
          g.won = g.b.some((x) => x >= 2048);
        },
      },
      key: (g, e) => (ARW[e.key] ? ["dir", ARW[e.key]] : null),
    },
    math: {
      solo: 1,
      name: "حساب سريع",
      c: "--teal",
      t: "#fff",
      d: "كم مسألة تحل في دقيقة؟ الغلط ينقصك ثانيتين.",
      i: "سرعة",
      init: () => ({ ph: "setup", s: 0 }),
      view: (g) =>
        ({
          setup: () =>
            `<h2>دقيقة وحدة</h2><p>اختر الجواب الصحيح بأسرع ما تقدر. كل غلطة تنقص من وقتك ثانيتين.</p>${best("math")}${B("ابدأ", "go")}`,
          play: () =>
            `<div id="clk" role="timer"></div><p>الصح: ${g.s}${g.bad ? "، الأخيرة غلط" : ""}</p><h2 dir="ltr" style="font-size:60px">${g.q.t}</h2><div class="opt" dir="ltr">${g.q.o.map((x) => B(x, "ans", x)).join("")}</div>`,
          end: () =>
            `<h2>حليت ${g.s}</h2><p>${g.nb ? "رقم قياسي جديد!" : ""}</p>${best("math")}${B("مرة ثانية", "go")}`,
        })[g.ph](),
      act: {
        go: (g) => {
          g.ph = "play";
          g.s = 0;
          g.bad = false;
          g.q = sumQ();
          g.end = Date.now() + 6e4;
        },
        ans: (g, v) => {
          g.bad = +v !== g.q.r;
          if (g.bad) {
            g.end -= 2e3;
            beep(170, 0.15);
          } else {
            g.s++;
            beep(820, 0.07);
          }
          g.q = sumQ();
        },
      },
      out: (g) => {
        g.ph = "end";
        g.nb = rec("math", g.s);
        beep(180, 0.6, "sawtooth");
      },
    },
    simon: {
      solo: 1,
      name: "تتبّع الألوان",
      c: "--w",
      t: "var(--ink)",
      d: "احفظ ترتيب الألوان وأعده، وكل مرة يزيد لون.",
      i: "ذاكرة",
      init: () => ({ ph: "setup", q: [], i: 0 }),
      open: (g) => {
        if (/show|in|wait/.test(g.ph)) g.ph = "held";
      },
      view: (g) =>
        `<h2 style="font-size:32px">${{ setup: "احفظ الترتيب", held: "نكمل؟", show: "ركّز…", in: "دورك", end: "وصلت " + Math.max(0, g.q.length - 1) }[g.ph]}</h2><p>${g.ph === "end" ? (g.nb ? "رقم قياسي جديد!" : "اختلف الترتيب.") : g.q.length ? "الطول: " + g.q.length : "شوف الألوان اللي تضوي، وبعدها اضغطها بنفس الترتيب."}</p><div class="sim">${["أحمر", "أخضر مزرق", "أصفر", "وردي"].map((n, i) => `<button data-a="p" data-v="${i}" aria-label="${n}" style="background:var(${["--red", "--teal", "--saf", "--pink"][i]})" ${g.ph === "in" ? "" : "disabled"}></button>`).join("")}</div>${best("simon")}${g.ph === "show" || g.ph === "in" ? "" : B(g.ph === "held" ? "أعد العرض" : g.ph === "end" ? "من جديد" : "ابدأ", g.ph === "held" ? "re" : "go")}`,
      act: {
        go: (g) => {
          g.q = [rnd(4)];
          simShow();
          return true;
        },
        re: () => {
          simShow();
          return true;
        },
        p: (g, v) => {
          if (g.ph !== "in") return true;
          v = +v;
          if (v !== g.q[g.i]) {
            g.ph = "end";
            g.nb = rec("simon", g.q.length - 1);
            beep(120, 0.6, "sawtooth");
            return;
          }
          simLit(v, 200);
          if (++g.i >= g.q.length) {
            g.ph = "wait";
            g.q.push(rnd(4));
            clearTimeout(dt);
            dt = setTimeout(() => cur === "simon" && simShow(), 650);
          }
          return true;
        },
      },
    },
  });
  const nb = (i) => {
    const x = i % 9,
      y = (i / 9) | 0,
      r = [];
    for (let a = -1; a < 2; a++)
      for (let b = -1; b < 2; b++)
        if ((a || b) && x + a >= 0 && x + a < 9 && y + b >= 0 && y + b < 9)
          r.push((y + b) * 9 + x + a);
    return r;
  };
  const near = (z) =>
    [z % 4 ? z - 1 : -1, z % 4 < 3 ? z + 1 : -1, z - 4, z + 4].filter(
      (i) => i >= 0 && i < 16,
    );
  const peers = (() => {
    const c = [...Array(81).keys()].map((i) =>
      [...Array(81).keys()].filter(
        (k) =>
          k !== i &&
          (k % 9 === i % 9 ||
            ((k / 9) | 0) === ((i / 9) | 0) ||
            ((((k % 9) / 3) | 0) === (((i % 9) / 3) | 0) &&
              ((k / 27) | 0) === ((i / 27) | 0))),
      ),
    );
    return (i) => c[i];
  })();
  const sols = (v, lim) => {
    let bi = -1,
      bc = null;
    for (let i = 0; i < 81; i++)
      if (!v[i]) {
        const u = new Set(peers(i).map((k) => v[k])),
          c = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !u.has(n));
        if (!c.length) return 0;
        if (!bc || c.length < bc.length) {
          bi = i;
          bc = c;
        }
      }
    if (bi < 0) return 1;
    let n = 0;
    for (const c of bc) {
      v[bi] = c;
      n += sols(v, lim - n);
      v[bi] = 0;
      if (n >= lim) break;
    }
    return n;
  };
  const sudo = (blank) => {
    const l = () =>
        mix([0, 1, 2]).flatMap((b) => mix([0, 1, 2]).map((i) => b * 3 + i)),
      R = l(),
      C = l(),
      D = mix([1, 2, 3, 4, 5, 6, 7, 8, 9]),
      s = R.flatMap((r) => C.map((c) => D[(r * 3 + ((r / 3) | 0) + c) % 9])),
      p = [...s];
    let n = 0;
    for (const i of mix([...s.keys()])) {
      if (n >= blank) break;
      p[i] = 0;
      if (sols([...p], 2) === 1) n++;
      else p[i] = s[i];
    }
    return { s, p };
  };
  const sudoWin = (g) => {
    if (g.v.every((x, i) => x === g.s[i])) {
      g.ph = "win";
      g.sel = null;
      st.best.sudoku = (st.best.sudoku || 0) + 1;
      beep(880, 0.5);
    }
  };
  const xl = (b) =>
    [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ].find((l) => b[l[0]] && l.every((i) => b[i] === b[l[0]]));
  const xoEnd = (g) => {
    const l = xl(g.b);
    if (!l && g.b.includes("")) return false;
    g.w = l ? g.b[l[0]] : "d";
    g.t["xdo".indexOf(g.w)]++;
    if (g.w === "x") st.best.xo = (st.best.xo || 0) + 1;
    g.ph = "end";
    beep({ x: 880, d: 400, o: 170 }[g.w], 0.4);
    return true;
  };
  const mm = (b, me) => {
    const l = xl(b);
    if (l) return { s: b[l[0]] === "o" ? 10 : -10 };
    const f = b.flatMap((c, i) => (c ? [] : [i]));
    if (!f.length) return { s: 0 };
    let r = null;
    for (const i of mix(f)) {
      b[i] = me;
      const s = mm(b, me === "o" ? "x" : "o").s * 0.9;
      b[i] = "";
      if (!r || (me === "o" ? s > r.s : s < r.s)) r = { s, i };
    }
    return r;
  };
  const xoAI = (g) => {
    const f = g.b.flatMap((c, i) => (c ? [] : [i]));
    if (f.length)
      g.b[
        !g.hard && Math.random() < 0.4 ? f[rnd(f.length)] : mm([...g.b], "o").i
      ] = "o";
  };
  let raf = 0;
  const loop = (k, step, paint) => {
    let last = performance.now();
    const f = (t) => {
      const g = st.g[k];
      if (cur !== k || g.ph !== "run") return;
      let d = Math.max(0, Math.min(0.05, (t - last) / 1e3));
      last = t;
      while (d > 1e-6 && g.ph === "run") {
        const s = Math.min(d, 1 / 120);
        step(g, s);
        d -= s;
      }
      if (g.ph === "run") {
        paint(g);
        raf = requestAnimationFrame(f);
      } else draw();
    };
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(f);
  };
  const ctx = () => {
    const c = $("cv")?.getContext("2d");
    c?.setTransform(2, 0, 0, 2, 0, 0);
    return c;
  };
  const bkLv = (g) => {
      g.bk = Array.from({ length: 35 }, (_, i) => i);
      return bkBall(g);
    },
    bkBall = (g) => {
      const a = ((rnd(60) - 30) * Math.PI) / 180,
        v = 220 + g.lv * 25;
      g.x = g.px;
      g.y = 330;
      g.vx = Math.sin(a) * v;
      g.vy = -Math.cos(a) * v;
      return g;
    };
  const bkHud = (g) => `النقاط ${g.s}، المحاولات ${g.li}، المرحلة ${g.lv}`;
  const bkStep = (g, d) => {
    g.x += g.vx * d;
    g.y += g.vy * d;
    if (g.x < 6) {
      g.x = 6;
      g.vx = Math.abs(g.vx);
    }
    if (g.x > 294) {
      g.x = 294;
      g.vx = -Math.abs(g.vx);
    }
    if (g.y < 6) {
      g.y = 6;
      g.vy = Math.abs(g.vy);
    }
    if (g.vy > 0 && g.y > 344 && g.y < 360 && Math.abs(g.x - g.px) < 40) {
      const v = Math.hypot(g.vx, g.vy),
        a = ((g.x - g.px) / 40) * 1.05;
      g.vx = Math.sin(a) * v;
      g.vy = -Math.cos(a) * v;
      g.y = 344;
      beep(330, 0.04);
    }
    if (g.y > 392) {
      beep(140, 0.3);
      if (--g.li <= 0) {
        g.ph = "end";
        g.nb = rec("brick", g.s);
      } else {
        bkBall(g);
        g.ph = "ready";
      }
      return;
    }
    const w = 300 / 7,
      h = g.bk.findIndex((b) => {
        const x = (b % 7) * w,
          y = 36 + ((b / 7) | 0) * 21;
        return g.x > x - 6 && g.x < x + w + 6 && g.y > y - 6 && g.y < y + 25;
      });
    if (h >= 0) {
      const b = g.bk[h],
        cx = ((b % 7) + 0.5) * w,
        cy = 46 + ((b / 7) | 0) * 21,
        ox = w / 2 + 6 - Math.abs(g.x - cx),
        oy = 15 - Math.abs(g.y - cy);
      if (ox < oy) g.vx = Math.abs(g.vx) * Math.sign(g.x - cx || 1);
      else g.vy = Math.abs(g.vy) * Math.sign(g.y - cy || 1);
      g.bk.splice(h, 1);
      g.s += 10;
      beep(620, 0.04);
      if (!g.bk.length) {
        g.lv++;
        bkLv(g);
        g.ph = "ready";
      }
    }
  };
  const bkPaint = (g) => {
    const c = ctx();
    if (!c) return;
    c.fillStyle = "#043c38";
    c.fillRect(0, 0, 300, 380);
    const w = 300 / 7;
    for (const b of g.bk) {
      c.fillStyle = ["#c1232c", "#f7b924", "#f6b7ab", "#fff", "#13998f"][
        (b / 7) | 0
      ];
      c.fillRect((b % 7) * w + 1.5, 36 + ((b / 7) | 0) * 21, w - 3, 18);
    }
    c.fillStyle = "#fff";
    c.beginPath();
    c.roundRect(g.px - 34, 350, 68, 10, 5);
    c.fill();
    c.fillStyle = "#f7b924";
    c.beginPath();
    c.arc(g.x, g.y, 6, 0, 7);
    c.fill();
  };
  const flStep = (g, d) => {
    g.v += 900 * d;
    g.y += g.v * d;
    const sp = 105 + Math.min(60, g.s * 2);
    if (!g.ps.length || g.ps.at(-1).x < 130)
      g.ps.push({ x: 310, h: 60 + rnd(150) });
    for (const p of g.ps) {
      p.x -= sp * d;
      if (!p.k && p.x < 34) {
        p.k = 1;
        g.s++;
        beep(780, 0.06);
      }
    }
    g.ps = g.ps.filter((p) => p.x > -50);
    const gap = Math.max(108, 135 - g.s);
    if (
      g.y > 360 ||
      g.y < -30 ||
      g.ps.some(
        (p) =>
          p.x < 90 && p.x + 46 > 68 && (g.y - 10 < p.h || g.y + 10 > p.h + gap),
      )
    ) {
      g.ph = "end";
      g.nb = rec("falcon", g.s);
      beep(120, 0.5, "sawtooth");
    }
  };
  const flPaint = (g) => {
    const c = ctx();
    if (!c) return;
    const s = c.createLinearGradient(0, 0, 0, 380);
    s.addColorStop(0, "#f39a2b");
    s.addColorStop(1, "#fbdcd5");
    c.fillStyle = s;
    c.fillRect(0, 0, 300, 380);
    c.fillStyle = "#fff3cf";
    c.beginPath();
    c.arc(225, 80, 30, 0, 7);
    c.fill();
    c.fillStyle = "#e2917f";
    c.beginPath();
    c.moveTo(0, 380);
    c.quadraticCurveTo(80, 290, 170, 340);
    c.quadraticCurveTo(240, 300, 300, 345);
    c.lineTo(300, 380);
    c.fill();
    const gap = Math.max(108, 135 - g.s);
    for (const p of g.ps) {
      c.fillStyle = "#8f1520";
      c.fillRect(p.x, 0, 46, p.h);
      c.fillRect(p.x, p.h + gap, 46, 380);
      c.fillStyle = "#6b0d16";
      c.fillRect(p.x + 34, 0, 12, p.h);
      c.fillRect(p.x + 34, p.h + gap, 12, 380);
      c.fillStyle = "#2b0f16";
      c.fillRect(p.x - 4, p.h - 12, 54, 12);
      c.fillRect(p.x - 4, p.h + gap, 54, 12);
      c.fillStyle = "#f7b924";
      for (let y = p.h + gap + 28; y < 370; y += 34)
        c.fillRect(p.x + 12, y, 9, 14);
      for (let y = p.h - 42; y > 0; y -= 34) c.fillRect(p.x + 12, y, 9, 14);
    }
    c.save();
    c.translate(80, g.y);
    c.rotate(Math.max(-0.4, Math.min(0.7, g.v / 600)));
    c.fillStyle = "#fff";
    c.beginPath();
    c.ellipse(0, 0, 17, 10, 0, 0, 7);
    c.fill();
    c.beginPath();
    c.arc(13, -5, 8, 0, 7);
    c.fill();
    c.fillStyle = "#7a3b1c";
    c.beginPath();
    c.moveTo(6, -2);
    c.lineTo(-14, g.v < 0 ? 18 : -20);
    c.lineTo(-11, 0);
    c.fill();
    c.beginPath();
    c.moveTo(-14, -3);
    c.lineTo(-29, -6);
    c.lineTo(-27, 6);
    c.fill();
    c.fillStyle = "#f7b924";
    c.beginPath();
    c.moveTo(20, -7);
    c.lineTo(29, -2);
    c.lineTo(19, 0);
    c.fill();
    c.fillStyle = "#2b0f16";
    c.beginPath();
    c.arc(15, -6, 2, 0, 7);
    c.fill();
    c.restore();
  };
  const two = (g, x, y) => {
    const has = (n) => st.players.some((p) => p.n === n);
    if (!has(g.a)) g.a = st.players.find((p) => p.n !== g.b)?.n;
    if (!has(g.b) || g.b === g.a) g.b = st.players.find((p) => p.n !== g.a)?.n;
    return `<div class="teams">${[
      ["a", x],
      ["b", y],
    ]
      .map(
        ([k, l]) =>
          `<label for="s${k}">${l}<select id="s${k}" data-sel="${k}">${st.players.map((p) => `<option ${p.n === g[k] ? "selected" : ""}>${esc(p.n)}</option>`).join("")}</select></label>`,
      )
      .join("")}</div>`;
  };
  const four = (b) => {
    for (let i = 0; i < 42; i++)
      if (b[i])
        for (const [dx, dy] of [
          [1, 0],
          [0, 1],
          [1, 1],
          [-1, 1],
        ]) {
          const l = [0, 1, 2, 3].map((k) => [
            (i % 7) + dx * k,
            ((i / 7) | 0) + dy * k,
          ]);
          if (
            l.every(
              ([x, y]) => x >= 0 && x < 7 && y < 6 && b[y * 7 + x] === b[i],
            )
          )
            return l.map(([x, y]) => y * 7 + x);
        }
    return null;
  };
  const RN = { m: "المافيا", d: "الدكتور", c: "المحقق", t: "مواطن" },
    RD = {
      m: "كل ليلة تختار واحد يطلع من اللعبة. لا تنكشف!",
      d: "كل ليلة تحمي واحد، ويجوز تحمي نفسك.",
      c: "كل ليلة تكشف واحد: مافيا ولا لا.",
      t: "ما عندك قدرة. راقب وناقش واكشف المافيا بالنهار.",
    };
  const mfWin = (g) => {
    const m = g.al.filter((n) => g.r[n] === "m").length;
    if (m && m < g.al.length - m) return false;
    g.win = m ? "m" : "t";
    g.p.forEach((n) => {
      if ((g.r[n] === "m") === (g.win === "m")) pts(n, m ? 2 : 1);
    });
    g.ph = "end";
    return true;
  };
  const pic0 = cards(
    "draw",
    PIC,
    [
      "ارسمها وخلّهم يحزرون",
      "شوف الكلمة لحالك، خبّها، وبعدها ارسم قدام فريقك. لا كلام ولا حروف ولا أرقام.",
    ],
    () => "",
  );
  Object.assign(art, {
    mafia:
      '<circle cx="236" cy="42" r="26" fill="#f7b924"/><circle cx="226" cy="36" r="24" fill="#c1232c"/><path d="M84 170q4-62 66-62t66 62z" fill="#2b0f16"/><path d="M134 108l16 38 16-38z" fill="#fff"/><path d="M146 116h8l5 32-9 12-9-12z" fill="#f7b924"/><circle cx="150" cy="80" r="33" fill="#e0a67c"/><path d="M92 60q58 20 116 0-8-10-24-10l-8-36q-26 12-52 0l-8 36q-16 0-24 10z" fill="#2b0f16"/><path d="M118 47q32 10 64 0v-9q-32 10-64 0z" fill="#fff"/><path d="M134 80h10M158 80h10M140 97q12 6 20-3" stroke="#2b0f16" stroke-width="5" stroke-linecap="round" fill="none"/>',
    tod: '<path d="M122 170V80q0-14 12-22V24h32v34q12 8 12 22v90z" transform="rotate(62 150 95)" fill="#0b756f"/><path d="M134 24h32v14h-32z" transform="rotate(62 150 95)" fill="#2b0f16"/><path d="M126 96h48v44h-48z" transform="rotate(62 150 95)" fill="#fff"/><path d="M66 60A92 80 0 0 1 150 14M234 124a92 80 0 0 1-84 42" fill="none" stroke="#c1232c" stroke-width="8" stroke-linecap="round"/><path d="M146 2l18 12-18 12zM154 154l-18 12 18 12z" fill="#c1232c"/>',
    draw: '<rect x="62" y="20" width="150" height="124" rx="10" fill="#fff"/><circle cx="184" cy="48" r="13" fill="#f7b924"/><path d="M82 124V84l32-26 32 26v40zM104 124v-24h20v24" fill="none" stroke="#c1232c" stroke-width="7" stroke-linejoin="round"/><path d="M252 34l18 18-72 76-26 10 8-28z" fill="#f7b924"/><path d="M180 110l18 18-26 10z" fill="#f6b7ab"/><path d="M252 34l18 18-12 13-18-18z" fill="#c1232c"/>',
    who: '<g fill="#f6b7ab"><circle cx="70" cy="66" r="24"/><circle cx="230" cy="66" r="24"/></g><circle cx="150" cy="54" r="29" fill="#e0a67c"/><path d="M34 170v-40q0-32 36-32t36 32v40z" fill="#0b756f"/><path d="M194 170v-40q0-32 36-32t36 32v40z" fill="#c1232c"/><path d="M106 170v-44q0-34 44-34t44 34v44z" fill="#fff"/><path d="M120 24l14 12 16-20 16 20 14-12-5 24h-50z" fill="#f7b924"/><path d="M138 62q12 14 24 0" stroke="#2b0f16" stroke-width="5" fill="none"/><circle cx="140" cy="54" r="4" fill="#2b0f16"/><circle cx="160" cy="54" r="4" fill="#2b0f16"/>',
    four:
      '<rect x="66" y="16" width="168" height="140" rx="16" fill="#0b756f"/>' +
      [0, 1, 2]
        .map((r) =>
          [0, 1, 2, 3]
            .map(
              (c) =>
                `<circle cx="${90 + c * 40}" cy="${42 + r * 44}" r="16" fill="${c + r === 3 || (r == 2 && c == 0) ? "#c1232c" : r === 2 || c > 2 ? "#f7b924" : "#043c38"}"/>`,
            )
            .join(""),
        )
        .join(""),
    mines:
      [0, 1, 2]
        .map((r) =>
          [0, 1, 2, 3]
            .map(
              (c) =>
                `<rect x="${68 + c * 42}" y="${20 + r * 44}" width="38" height="40" rx="7" fill="${(r + c) % 3 ? "#fff" : "#f6b7ab"}"/>`,
            )
            .join(""),
        )
        .join("") +
      '<g font-family="Lalezar,Tahoma" font-size="28" text-anchor="middle"><text x="129" y="50" fill="#0b756f">1</text><text x="87" y="94" fill="#c1232c">2</text></g><circle cx="171" cy="84" r="13" fill="#2b0f16"/><path d="M171 66v36M153 84h36" stroke="#2b0f16" stroke-width="5"/><path d="M208 30v24" stroke="#2b0f16" stroke-width="4"/><path d="M208 28l18 8-18 8z" fill="#c1232c"/>',
    sudoku:
      '<rect x="82" y="14" width="138" height="142" rx="12" fill="#fff"/><path d="M128 14v142M174 14v142M82 61h138M82 109h138" stroke="#2b0f16" stroke-width="4"/><rect x="130" y="63" width="42" height="44" fill="#f7b924"/><g font-family="Lalezar,Tahoma" font-size="34" text-anchor="middle" fill="#2b0f16"><text x="105" y="50">5</text><text x="197" y="50">3</text><text x="151" y="97">9</text><text x="105" y="144">7</text><text x="197" y="144" fill="#c1232c">1</text></g>',
    brick:
      ["#c1232c", "#f7b924", "#f6b7ab"]
        .map((f, r) =>
          [0, 1, 2, 3, 4]
            .map((c) =>
              r == 2 && c == 2
                ? ""
                : `<rect x="${42 + c * 44}" y="${18 + r * 24}" width="40" height="20" rx="5" fill="${f}"/>`,
            )
            .join(""),
        )
        .join("") +
      '<circle cx="152" cy="104" r="10" fill="#fff"/><path d="M166 118l20 20" stroke="#fff" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/><rect x="160" y="142" width="76" height="14" rx="7" fill="#fff"/>',
    tiles:
      '<rect x="80" y="14" width="142" height="142" rx="14" fill="#2b0f16"/><g font-family="Lalezar,Tahoma" font-size="28" text-anchor="middle">' +
      [1, 2, 3, 4, 5, 6, 7, 8]
        .map(
          (n, i) =>
            `<rect x="${88 + (i % 3) * 43}" y="${22 + ((i / 3) | 0) * 43}" width="40" height="40" rx="7" fill="${n % 2 ? "#fff" : "#f6b7ab"}"/><text x="${108 + (i % 3) * 43}" y="${51 + ((i / 3) | 0) * 43}" fill="#2b0f16">${n}</text>`,
        )
        .join("") +
      "</g>",
    xo: '<path d="M124 20v130M176 20v130M84 60h132M84 110h132" stroke="#2b0f16" stroke-width="7" stroke-linecap="round"/><path d="M90 28l22 22m0-22L90 50M139 74l22 22m0-22l-22 22" stroke="#c1232c" stroke-width="9" stroke-linecap="round"/><g fill="none" stroke="#0b756f" stroke-width="8"><circle cx="199" cy="39" r="12"/><circle cx="101" cy="134" r="12"/></g>',
    falcon:
      '<circle cx="240" cy="40" r="20" fill="#f7b924"/><path d="M34 170V110h44v60zM214 170v-50h44v50z" fill="#8f1520"/><path d="M28 98h56v14H28zM208 108h56v14h-56z" fill="#f6b7ab"/><path d="M92 92q30-30 72-18 26-22 38 2l16 6-18 6q-14 28-52 26-34 0-56-22z" fill="#fff"/><path d="M128 84Q104 40 72 26q58-4 88 50z" fill="#f6b7ab"/><path d="M198 80l22 2-20 7z" fill="#f7b924"/><circle cx="190" cy="75" r="4" fill="#2b0f16"/>',
  });
  Object.assign(GM, {
    mafia: {
      name: "المافيا",
      c: "--red",
      t: "#fff",
      d: "أدوار سرية وليل ونهار. اكشفوا المافيا قبل لا تسيطر.",
      i: "5 لاعبين وأكثر",
      init: () => ({ ph: "setup" }),
      view: (g) =>
        g.ph === "setup"
          ? need(5) ||
            `<h2>مين المافيا بينكم؟</h2><p>كل واحد يشوف دوره لحاله. بالليل يدور الجوال على الكل، وبالنهار تتناقشون وتطلّعون واحد. الجوال هو الراوي.</p>${B("وزّع الأدوار", "deal")}`
          : {
              pass: () =>
                `<p>أعطوا الجوال لـ</p><h2>${esc(g.p[g.i])}</h2>${B("ورّني دوري", "role")}`,
              role: () => {
                const r = g.r[g.p[g.i]],
                  f = g.p.filter((n) => g.r[n] === "m" && n !== g.p[g.i]);
                return `<div class="card"><p>دورك</p><span class="big">${RN[r]}</span><p>${RD[r]}</p>${r === "m" && f.length ? `<p>معك: ${esc(f.join("، "))}</p>` : ""}</div>${B("حفظته، خبّه", "hide")}`;
              },
              npass: () =>
                `<p>الليلة ${g.n}. الكل يسكت، والجوال يدور.</p><h2>${esc(g.al[g.i])}</h2>${B("أنا جاهز", "wake")}`,
              nact: () => {
                const me = g.al[g.i],
                  r = g.r[me];
                return `<h2>${{ m: "مين تطلّع الليلة؟", d: "مين تحمي الليلة؟", c: "مين تكشف؟", t: "مين تشك فيه؟" }[r]}</h2><p>${r === "t" ? "اختيارك ما يأثر، بس عشان محد يعرف دورك." : r === "m" && g.kill ? `شريكك اختار ${esc(g.kill)}. اختيارك هو اللي يمشي.` : "محد يشوف الشاشة غيرك."}</p>${names(
                  g.al.filter(
                    (n) =>
                      r === "d" || (n !== me && !(r === "m" && g.r[n] === "m")),
                  ),
                  "pick",
                )}`;
              },
              ndone: () =>
                `<div class="card"><span class="big" style="font-size:34px">${g.msg}</span></div>${B("خبّ الشاشة ومرّر", "nnext")}`,
              day: () =>
                `<p>طلع الصبح</p><h2>${g.dead ? `${esc(g.dead)} برا اللعبة` : "ليلة هادية، محد طلع"}</h2><p>تناقشوا، وبعدها اتفقوا على واحد تطلّعونه.</p>${names(g.al, "out")}${B("ما اتفقنا", "out", "", "b o")}`,
              voted: () =>
                `<h2>${g.dead ? `طلّعتوا ${esc(g.dead)}` : "محد طلع"}</h2>${g.dead ? `<div class="card"><p>كان دوره</p><span class="big">${RN[g.r[g.dead]]}</span></div>` : ""}${B("الليلة الجاية", "night")}`,
              end: () =>
                `<h2>${g.win === "m" ? "المافيا سيطرت!" : "فازوا المواطنين!"}</h2>${g.dead ? `<p>آخر من طلع: ${esc(g.dead)}</p>` : ""}<div class="card">${g.p.map((n) => `<p><b>${esc(n)}</b>: ${RN[g.r[n]]}</p>`).join("")}</div><p>${g.win === "m" ? "نقطتين لكل واحد من المافيا." : "نقطة لكل واحد من الفريق."}</p>${B("لعبة جديدة", "again")}`,
            }[g.ph](),
      act: {
        deal: (g) => {
          g.p = st.players.map((p) => p.n);
          const rs = mix(
            [
              ...(g.p.length > 6 ? ["m", "m"] : ["m"]),
              "d",
              "c",
              ...Array(g.p.length).fill("t"),
            ].slice(0, g.p.length),
          );
          g.r = Object.fromEntries(g.p.map((n, i) => [n, rs[i]]));
          g.al = [...g.p];
          g.i = 0;
          g.n = 0;
          g.ph = "pass";
        },
        role: (g) => (g.ph = "role"),
        hide: (g) => {
          g.ph = "pass";
          if (++g.i >= g.p.length) GM.mafia.act.night(g);
        },
        night: (g) => {
          g.n++;
          g.i = 0;
          g.kill = g.safe = g.dead = null;
          g.ph = "npass";
        },
        wake: (g) => (g.ph = "nact"),
        pick: (g, v) => {
          const r = g.r[g.al[g.i]];
          g.msg = "تم";
          if (r === "m") g.kill = v;
          if (r === "d") g.safe = v;
          if (r === "c")
            g.msg =
              esc(v) + (g.r[v] === "m" ? " من المافيا!" : " مو من المافيا");
          g.ph = "ndone";
        },
        nnext: (g) => {
          g.ph = "npass";
          if (++g.i < g.al.length) return;
          g.dead = g.kill && g.kill !== g.safe ? g.kill : null;
          g.al = g.al.filter((n) => n !== g.dead);
          beep(g.dead ? 150 : 600, 0.5);
          if (!mfWin(g)) g.ph = "day";
        },
        out: (g, v) => {
          g.dead = v || null;
          g.al = g.al.filter((n) => n !== v);
          if (!mfWin(g)) g.ph = "voted";
        },
      },
    },
    tod: {
      name: "صراحة ولا تحدي",
      c: "--saf",
      t: "var(--ink)",
      d: "القنينة تختار، وأنت تختار: تجاوب ولا تنفّذ؟",
      i: "لاعبين وأكثر",
      init: () => ({ ph: "setup" }),
      view: (g) =>
        need(2) ||
        {
          setup: () =>
            `<svg viewBox="50 0 200 180" style="width:210px" aria-hidden="true">${art.tod}</svg><h2>صراحة ولا تحدي؟</h2><p>اللي يطلع عليه الدور يختار. لو سواها ياخذ نقطة.</p>${B("لفّ القنينة", "spin")}`,
          pick: () =>
            `<p>الدور على</p><h2>${esc(g.n)}</h2><div class="opt">${B("صراحة", "k", "t")}${B("تحدي", "k", "d")}</div>`,
          do: () =>
            `<p>${esc(g.n)}، ${g.k === "t" ? "بصراحة" : "التحدي"}:</p><div class="card"><h2 style="font-size:28px">${g.q}</h2></div>${B(g.k === "t" ? "تمت الإجابة (+1)" : "تم التحدي (+1)", "ok")}<div class="row">${B("غيّر السؤال", "k", g.k, "b o")}${B("رفض", "spin", "", "b o")}</div>`,
        }[g.ph](),
      act: {
        spin: (g) => {
          const o = st.players.map((p) => p.n).filter((n) => n !== g.n);
          g.n = o[rnd(o.length)];
          g.ph = "pick";
          beep(500, 0.1);
        },
        k: (g, v) => {
          g.k = v;
          g.q = deal("tod" + v, v === "t" ? TRUTH : DARE);
          g.ph = "do";
        },
        ok: (g) => {
          pts(g.n, 1);
          beep(880, 0.2);
          GM.tod.act.spin(g);
        },
      },
    },
    draw: {
      name: "ارسم وخمّن",
      c: "--teal",
      t: "#fff",
      d: "ارسم على الشاشة وفريقك يحزر قبل الوقت.",
      i: "فريقين",
      ...pic0,
      view: (g) =>
        g.ph !== "play"
          ? pic0.view(g)
          : g.seen
            ? `<div class="row"><div id="clk" role="timer"></div><p>هالدور: ${g.got}</p></div><canvas id="pen" class="sw cvs" width="720" height="720" aria-label="لوحة الرسم"></canvas><div class="row">${["#2b0f16", "#c1232c", "#0b756f", "#f7b924", "#fff"].map((c, i) => `<button class="ink" data-pen="${c}" style="background:${c}" aria-label="${["أسود", "أحمر", "أخضر", "أصفر", "ممحاة"][i]}"></button>`).join("")}${B("امسح الكل", "clear", "", "o")}</div><div class="row">${B("عرفوها", "yes")}${B("تخطّي", "skip", "", "b o")}</div>`
            : `<div id="clk" role="timer"></div><div class="card"><p>ارسم</p><span class="big">${g.card}</span></div>${B("خبّها وابدأ ارسم", "seen")}`,
      act: {
        ...pic0.act,
        seen: (g) => (g.seen = true),
        clear: () => {},
        go: (g) => {
          g.seen = false;
          pic0.act.go(g);
        },
        yes: (g) => {
          g.seen = false;
          pic0.act.yes(g);
        },
        skip: (g) => {
          g.seen = false;
          pic0.act.skip(g);
        },
      },
    },
    who: {
      name: "مين فينا؟",
      c: "--ink",
      t: "#fff",
      d: "صفة تطلع، والكل يصوّت على اللي تنطبق عليه.",
      i: "3 لاعبين وأكثر",
      init: () => ({ q: deal("who", WHO), v: {}, show: false }),
      view: (g) => {
        const t = Object.values(g.v).reduce((a, b) => a + b, 0),
          mx = Math.max(...Object.values(g.v), 0),
          ps = st.players.map((p) => p.n);
        return (
          need(3) ||
          (g.show
            ? `<p>مين فينا ${g.q}؟</p><h2>${esc(ps.filter((n) => g.v[n] === mx).join(" و"))}</h2><div class="res">${ps
                .filter((n) => g.v[n])
                .sort((a, b) => g.v[b] - g.v[a])
                .map(
                  (n) =>
                    `<div><b>${esc(n)}</b><i><u style="width:${(g.v[n] / mx) * 100}%"></u></i><b>${g.v[n]}</b></div>`,
                )
                .join("")}</div>${B("سؤال ثاني", "again")}`
            : `<p>مين فينا ممكن</p><h2>${g.q}؟</h2><p>كل واحد يضغط اسم. الأصوات: ${t}</p>${names(ps, "v")}<div class="row">${t ? B("ورّنا النتيجة", "res") : ""}${B("سؤال ثاني", "again", "", "b o")}</div>`)
        );
      },
      act: {
        v: (g, v) => {
          g.v[v] = (g.v[v] || 0) + 1;
          beep(600, 0.06);
        },
        res: (g) => (g.show = true),
      },
    },
    four: {
      name: "أربعة بصف",
      c: "--pink",
      t: "var(--ink)",
      d: "نزّل أقراصك، وأول من يصف أربعة يفوز.",
      i: "لاعبين اثنين",
      init: () => ({ ph: "setup", a: st.players[0]?.n, b: st.players[1]?.n }),
      view: (g) =>
        g.ph === "setup"
          ? need(2) ||
            `<h2>أربعة بصف</h2><p>أفقي أو عمودي أو مايل. الفوز بنقطة.</p>${two(g, "الأحمر", "الأصفر")}${B("ابدأ", "start")}`
          : `<h2 style="font-size:30px">${g.ph === "end" ? (g.w ? `الفوز لـ ${esc(g.t === 1 ? g.a : g.b)}` : "تعادل!") : `<span class="dot d${g.t}"></span> دور ${esc(g.t === 1 ? g.a : g.b)}`}</h2><div class="c4" dir="ltr">${[
              0, 1, 2, 3, 4, 5, 6,
            ]
              .map(
                (x) =>
                  `<button data-a="drop" data-v="${x}" aria-label="العمود ${x + 1}" ${g.ph === "end" || g.bd[x] ? "disabled" : ""}>${[
                    0, 1, 2, 3, 4, 5,
                  ]
                    .map((y) => {
                      const i = y * 7 + x;
                      return `<span class="d${g.bd[i]} ${g.w?.includes(i) ? "w" : ""}"></span>`;
                    })
                    .join("")}</button>`,
              )
              .join(
                "",
              )}</div>${g.ph === "end" ? B("جولة ثانية", "start") : g.h.length ? B("تراجع", "undo", "", "b o") : ""}`,
      act: {
        start: (g) => {
          g.bd = Array(42).fill(0);
          g.h = [];
          g.w = null;
          g.f = g.f === 1 ? 2 : 1;
          g.t = g.f;
          g.ph = "play";
        },
        drop: (g, v) => {
          let y = 5;
          while (y >= 0 && g.bd[y * 7 + +v]) y--;
          if (y < 0) return;
          const i = y * 7 + +v;
          g.bd[i] = g.t;
          g.h.push(i);
          beep(400, 0.07);
          g.w = four(g.bd);
          if (g.w) {
            pts(g.t === 1 ? g.a : g.b, 1);
            beep(880, 0.4);
            g.ph = "end";
          } else if (g.h.length === 42) g.ph = "end";
          else g.t = 3 - g.t;
        },
        undo: (g) => {
          g.bd[g.h.pop()] = 0;
          g.t = 3 - g.t;
        },
      },
    },

    mines: {
      solo: 1,
      name: "الألغام",
      c: "--red",
      t: "#fff",
      d: "افتح المربعات الآمنة، والأرقام تدلك على الألغام.",
      i: "منطق",
      init: () => ({ ph: "play", m: null, o: [], f: [], fl: false }),
      view: (g) =>
        `<h2 style="font-size:28px">${g.ph === "win" ? "نظّفت الساحة!" : g.ph === "lose" ? "انفجر اللغم!" : "الباقي من الألغام: " + (10 - g.f.length)}</h2><div class="mn" dir="ltr">${Array.from(
          { length: 81 },
          (_, i) => {
            const o = g.o.includes(i),
              f = g.f.includes(i),
              b = g.ph !== "play" && g.m?.includes(i),
              n = o && g.m ? nb(i).filter((k) => g.m.includes(k)).length : 0;
            return `<button data-a="t" data-v="${i}" class="${b ? "bm" : o ? "op n" + n : ""}" aria-label="صف ${((i / 9) | 0) + 1} عمود ${(i % 9) + 1}${f ? "، علم" : o ? "، " + n : ""}">${b ? '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="6"/><path d="M10 1v18M1 10h18" stroke="currentColor" stroke-width="2.5"/></svg>' : f ? '<svg viewBox="0 0 20 20"><path d="M6 2v16" stroke="#2b0f16" stroke-width="2.5"/><path d="M6 2l11 5-11 5z" fill="#c1232c"/></svg>' : n || ""}</button>`;
          },
        ).join(
          "",
        )}</div>${best("mines", "مرات الفوز")}<div class="row">${g.ph === "play" ? `<button class="b ${g.fl ? "" : "o"}" data-a="fl" data-v="" aria-pressed="${g.fl}">حط علم: ${g.fl ? "شغال" : "طافي"}</button>` : ""}${B("من جديد", "again", "", g.ph === "play" ? "b o" : "b")}</div>`,
      act: {
        fl: (g) => (g.fl = !g.fl),
        flag: (g, i) => {
          if (g.ph === "play" && !g.o.includes(i))
            g.f = g.f.includes(i) ? g.f.filter((x) => x !== i) : [...g.f, i];
        },
        t: (g, v) => {
          v = +v;
          if (g.ph !== "play" || g.o.includes(v)) return true;
          if (g.fl) return void GM.mines.act.flag(g, v);
          if (g.f.includes(v)) return true;
          if (!g.m) {
            const no = [v, ...nb(v)];
            g.m = mix(
              [...Array(81).keys()].filter((i) => !no.includes(i)),
            ).slice(0, 10);
          }
          if (g.m.includes(v)) {
            g.ph = "lose";
            return void beep(70, 1, "sawtooth");
          }
          const q = [v];
          while (q.length) {
            const i = q.pop();
            if (g.o.includes(i)) continue;
            g.o.push(i);
            g.f = g.f.filter((x) => x !== i);
            if (!nb(i).some((k) => g.m.includes(k))) q.push(...nb(i));
          }
          beep(500, 0.05);
          if (g.o.length === 71) {
            g.ph = "win";
            st.best.mines = (st.best.mines || 0) + 1;
            beep(880, 0.4);
          }
        },
      },
    },
    sudoku: {
      solo: 1,
      name: "سودوكو",
      c: "--ink",
      t: "#fff",
      d: "عبّ الشبكة بأرقام 1 إلى 9 بدون تكرار.",
      i: "منطق",
      init: () => ({ ph: "setup" }),
      view: (g) =>
        g.ph === "setup"
          ? `<h2>سودوكو</h2><p>كل صف وعمود ومربع صغير فيه الأرقام من 1 إلى 9 مرة وحدة.</p><div class="row">${B("سهل", "new", 36)}${B("وسط", "new", 45)}${B("صعب", "new", 52)}</div>${best("sudoku", "شبكات خلصتها")}`
          : `${g.ph === "win" ? "<h2>كمّلتها!</h2>" : ""}<div class="sd" dir="ltr">${g.v
              .map((x, i) => {
                const s = g.sel,
                  pe =
                    s != null &&
                    (i % 9 === s % 9 || ((i / 9) | 0) === ((s / 9) | 0)),
                  bad = x && peers(i).some((k) => g.v[k] === x);
                return `<button data-a="sel" data-v="${i}" class="${g.p[i] ? "gv " : ""}${i === s ? "se " : x && g.v[s] === x ? "sm " : pe ? "pe " : ""}${bad ? "bad" : ""}" aria-label="صف ${((i / 9) | 0) + 1} عمود ${(i % 9) + 1}: ${x || "فاضي"}">${x || (g.nt[i]?.length ? `<small>${g.nt[i].join("")}</small>` : "")}</button>`;
              })
              .join(
                "",
              )}</div>${g.ph === "win" ? B("شبكة جديدة", "again") : `<div class="np" dir="ltr">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-a="num" data-v="${n}" ${g.v.filter((x) => x === n).length > 8 ? "disabled" : ""}>${n}</button>`).join("")}</div><div class="row">${B("امسح", "num", 0, "o")}<button class="o ${g.pen ? "on" : ""}" data-a="pen" data-v="" aria-pressed="${!!g.pen}">ملاحظات</button>${B("تلميح", "hint", "", "o")}${B("جديدة", "again", "", "o")}</div>`}`,
      act: {
        new: (g, v) => {
          Object.assign(g, sudo(+v), { ph: "play", nt: {}, pen: false });
          g.v = [...g.p];
          g.sel = g.p.indexOf(0);
        },
        sel: (g, v) => (g.sel = +v),
        pen: (g) => (g.pen = !g.pen),
        num: (g, v) => {
          v = +v;
          const i = g.sel;
          if (g.ph !== "play" || i == null || g.p[i]) return true;
          if (g.pen && v) {
            if (!g.v[i]) {
              const n = g.nt[i] || [];
              g.nt[i] = n.includes(v)
                ? n.filter((x) => x !== v)
                : [...n, v].sort();
            }
            return;
          }
          g.v[i] = g.v[i] === v ? 0 : v;
          if (v)
            peers(i).forEach((k) => {
              if (g.nt[k]) g.nt[k] = g.nt[k].filter((x) => x !== v);
            });
          else g.nt[i] = [];
          beep(450, 0.05);
          sudoWin(g);
        },
        hint: (g) => {
          let i = g.sel;
          if (i == null || g.v[i] === g.s[i])
            i = mix([...g.v.keys()].filter((k) => g.v[k] !== g.s[k]))[0];
          g.sel = i;
          g.v[i] = g.s[i];
          sudoWin(g);
        },
      },
      key: (g, e) => {
        if (g.ph !== "play") return;
        if (/^[1-9]$/.test(e.key)) return ["num", e.key];
        if (e.key === "Backspace" || e.key === "Delete") return ["num", 0];
        const a = DIR[ARW[e.key]];
        if (a) {
          const s = g.sel ?? 0;
          return [
            "sel",
            (((s % 9) + a[0] + 9) % 9) + ((((s / 9) | 0) + a[1] + 9) % 9) * 9,
          ];
        }
      },
    },
    brick: {
      solo: 1,
      name: "كسر الطوب",
      c: "--teal",
      t: "#fff",
      d: "حرّك المضرب وكسّر الطوب، ولا تطيح الكرة.",
      i: "أكشن",
      init: () => bkLv({ ph: "ready", s: 0, lv: 1, li: 3, px: 150 }),
      open: (g) => {
        if (g.ph === "run") g.ph = "ready";
      },
      after: bkPaint,
      view: (g) =>
        `<h2 style="font-size:26px">${g.ph === "end" ? `انتهت! ${g.s} نقطة` : `<span id="hud">${bkHud(g)}</span>`}</h2><canvas id="cv" class="sw cvs" width="600" height="760" aria-label="ساحة كسر الطوب"></canvas>${g.ph === "run" ? "" : `${g.nb && g.ph === "end" ? "<p>رقم قياسي جديد!</p>" : ""}${best("brick")}${g.ph === "end" ? B("من جديد", "again") : `<p>حرّك إصبعك على الساحة، أو أسهم الكيبورد.</p>${B(g.s || g.li < 3 ? "كمّل" : "ابدأ", "run")}`}`}`,
      act: {
        run: (g) => {
          g.ph = "run";
          loop("brick", bkStep, (g) => {
            bkPaint(g);
            const h = $("hud");
            if (h) h.textContent = bkHud(g);
          });
        },
        mv: (g, v) => {
          g.px = Math.max(34, Math.min(266, g.px + +v));
          return true;
        },
      },
      key: (g, e) =>
        g.ph === "run" && /ArrowLeft|ArrowRight/.test(e.key)
          ? ["mv", e.key === "ArrowLeft" ? -24 : 24]
          : null,
    },
    tiles: {
      solo: 1,
      name: "رتّب الأرقام",
      c: "--saf",
      t: "var(--ink)",
      d: "حرّك المربعات لين تترتب من 1 إلى 15.",
      i: "لغز",
      init: () => {
        const b = [...Array(15).keys()].map((i) => i + 1).concat(0);
        let z = 15,
          l = -1;
        for (let n = 0; n < 240; n++) {
          const o = near(z).filter((i) => i !== l),
            k = o[rnd(o.length)];
          b[z] = b[k];
          b[k] = 0;
          l = z;
          z = k;
        }
        return { b, n: 0 };
      },
      view: (g) =>
        `<h2 style="font-size:28px">${g.ok ? "ترتبت! " : ""}الحركات: ${g.n}</h2><div class="t15" dir="ltr">${g.b.map((x, i) => (x ? `<button data-a="mv" data-v="${i}" class="${x === i + 1 ? "in" : ""}">${x}</button>` : "<span></span>")).join("")}</div>${g.ok && g.nb ? "<p>رقم قياسي جديد!</p>" : ""}${best("tiles", "أقل حركات")}${B("من جديد", "again", "", g.ok ? "b" : "b o")}`,
      act: {
        mv: (g, v) => {
          v = +v;
          const z = g.b.indexOf(0);
          if (g.ok || !near(z).includes(v)) return true;
          g.b[z] = g.b[v];
          g.b[v] = 0;
          g.n++;
          beep(420, 0.05);
          if (g.b.every((x, i) => x === (i + 1) % 16)) {
            g.ok = true;
            g.nb = rec("tiles", g.n, true);
            beep(880, 0.4);
          }
        },
      },
      key: (g, e) => {
        const a = DIR[ARW[e.key]];
        if (!a) return;
        const z = g.b.indexOf(0),
          x = (z % 4) - a[0],
          y = ((z / 4) | 0) - a[1];
        return ["mv", x < 0 || y < 0 || x > 3 || y > 3 ? -1 : y * 4 + x];
      },
    },
    xo: {
      solo: 1,
      name: "إكس أو",
      c: "--w",
      t: "var(--ink)",
      d: "أنت ضد الجهاز. تقدر تغلبه في المستوى العادي؟",
      i: "ضد الجهاز",
      init: () => ({ ph: "setup", t: [0, 0, 0] }),
      view: (g) =>
        g.ph === "setup"
          ? `<h2>أنت ضد الجهاز</h2><p>في المستوى الصعب الجهاز ما يغلط، فالتعادل معه إنجاز.</p><div class="row">${B("عادي", "new", 0)}${B("صعب", "new", 1)}</div>${best("xo", "مرات فوزك")}`
          : `<h2 style="font-size:30px">${g.ph === "play" ? "دورك، أنت X" : { x: "فزت!", o: "فاز الجهاز", d: "تعادل" }[g.w]}</h2><div class="xo" dir="ltr">${g.b.map((c, i) => `<button data-a="p" data-v="${i}" aria-label="خانة ${i + 1}${c ? ": " + c : ""}" class="${xl(g.b)?.includes(i) ? "w" : ""}">${c ? `<svg viewBox="0 0 40 40">${c === "x" ? '<path d="M9 9l22 22M31 9L9 31" stroke="#c1232c" stroke-width="7" stroke-linecap="round"/>' : '<circle cx="20" cy="20" r="12" fill="none" stroke="#0b756f" stroke-width="7"/>'}</svg>` : ""}</button>`).join("")}</div><p>أنت ${g.t[0]}، تعادل ${g.t[1]}، الجهاز ${g.t[2]}</p><div class="row">${g.ph === "end" ? B("جولة ثانية", "new", g.hard) : ""}${B("غيّر المستوى", "lv", "", "b o")}</div>`,
      act: {
        lv: (g) => (g.ph = "setup"),
        new: (g, v) => {
          g.hard = +v;
          g.b = Array(9).fill("");
          g.ph = "play";
          g.w = null;
          g.f = !g.f;
          if (!g.f) xoAI(g);
        },
        p: (g, v) => {
          if (g.ph !== "play" || g.b[v]) return true;
          g.b[v] = "x";
          beep(600, 0.06);
          if (!xoEnd(g)) {
            xoAI(g);
            xoEnd(g);
          }
        },
      },
    },
    falcon: {
      solo: 1,
      name: "الصقر الطاير",
      c: "--red",
      t: "#fff",
      d: "المس الشاشة عشان يرفرف، وعدّ بين الأبراج.",
      i: "أكشن",
      init: () => ({ ph: "ready", y: 170, v: 0, s: 0, ps: [] }),
      open: (g) => {
        if (g.ph === "run") g.ph = "ready";
      },
      after: flPaint,
      view: (g) =>
        `<h2 style="font-size:28px">${g.ph === "end" ? `عدّيت ${g.s}` : `الأبراج: <span id="hud">${g.s}</span>`}</h2><canvas id="cv" class="sw cvs" width="600" height="760" aria-label="سماء الصقر"></canvas>${g.ph === "run" ? "" : `${g.ph === "end" && g.nb ? "<p>رقم قياسي جديد!</p>" : ""}${best("falcon")}${g.ph === "end" ? B("من جديد", "again") : `<p>المس الساحة أو اضغط المسافة عشان يرفرف.</p>${B(g.s ? "كمّل" : "ابدأ", "run")}`}`}`,
      act: {
        run: (g) => {
          g.ph = "run";
          g.v = -270;
          loop("falcon", flStep, (g) => {
            flPaint(g);
            const h = $("hud");
            if (h) h.textContent = g.s;
          });
        },
        flap: (g) => {
          g.v = -270;
          beep(520, 0.04);
          return true;
        },
      },
      key: (g, e) =>
        g.ph === "run" && (e.key === " " || e.key === "ArrowUp")
          ? ["flap"]
          : null,
    },
  });
  const quiz = (k, o) => ({
    solo: 1,
    test: 1,
    i: "اختبار، 10 أسئلة",
    ...o,
    init: () => ({
      ph: "q",
      n: 0,
      s: 0,
      no: [],
      qs: mix([...TESTS[k].keys()])
        .slice(0, 10)
        .map((i) => ({ i, o: mix([0, 1, 2, 3]) })),
      a: null,
    }),
    view: (g) => {
      if (g.ph === "end")
        return `<h2>${g.s} من 10</h2><p>${g.s > 9 ? "علامة كاملة!" : g.s > 6 ? "ممتاز، باقي لك شوي على الكاملة." : g.s > 3 ? "بداية طيبة. راجع الأجوبة وأعد المحاولة." : "خذها فرصة تتعلم. راجع الأجوبة تحت."}</p>${best(k)}${B("أعد الاختبار", "again")}${
          g.no.length
            ? `<div class="rev"><h3>راجع أخطاءك</h3>${g.no
                .map((i) => {
                  const q = TESTS[k][i];
                  return `<div><b>${esc(q[0])}</b>${q[1] ? `<pre dir="ltr">${esc(q[1])}</pre>` : ""}<p>الصحيح: <bdi>${esc(q[2][0])}</bdi></p><p>${esc(q[3])}</p></div>`;
                })
                .join("")}</div>`
            : ""
        }`;
      const c = g.qs[g.n],
        q = TESTS[k][c.i],
        d = g.a != null;
      return `<div class="pg" role="img" aria-label="السؤال ${g.n + 1} من 10"><i style="width:${(g.n + (d ? 1 : 0)) * 10}%"></i></div><p>السؤال ${g.n + 1} من 10، الصح: ${g.s}</p><h2 class="tq">${esc(q[0])}</h2>${q[1] ? `<pre dir="${/[\u0600-\u06ff]/.test(q[1]) ? "rtl" : "ltr"}">${esc(q[1])}</pre>` : ""}<div class="ans">${c.o.map((x) => `<button data-a="pick" data-v="${x}" dir="auto" ${d ? "disabled" : ""} class="${d ? (x === 0 ? "yes" : x === g.a ? "nah" : "dim") : ""}">${esc(q[2][x])}${d && x === 0 ? " ✓" : d && x === g.a ? " ✗" : ""}</button>`).join("")}</div>${d ? `<p class="why"><b>${g.a === 0 ? "صح!" : "مو صح."}</b> ${esc(q[3])}</p>${B(g.n > 8 ? "شوف النتيجة" : "التالي", "next")}` : ""}`;
    },
    act: {
      pick: (g, v) => {
        if (g.a != null) return true;
        g.a = +v;
        if (g.a === 0) {
          g.s++;
          beep(880, 0.15);
        } else {
          g.no.push(g.qs[g.n].i);
          beep(170, 0.25);
        }
      },
      next: (g) => {
        if (g.a == null) return true;
        g.a = null;
        if (++g.n > 9) {
          g.ph = "end";
          rec(k, g.s);
        }
      },
    },
    key: (g, e) =>
      g.ph === "q" && g.a == null && /^[1-4]$/.test(e.key)
        ? ["pick", g.qs[g.n].o[e.key - 1]]
        : null,
  });
  Object.assign(art, {
    basics:
      '<g stroke="#fff" stroke-width="6" fill="none"><path d="M150 50v18M150 112v14M196 90h34v22M104 90H70v22"/></g><rect x="106" y="16" width="88" height="36" rx="18" fill="#f7b924"/><path d="M150 64l48 26-48 26-48-26z" fill="#fff"/><text x="150" y="102" text-anchor="middle" font-family="Lalezar,Tahoma" font-size="32" fill="#c1232c">؟</text><rect x="38" y="112" width="64" height="38" rx="8" fill="#f6b7ab"/><rect x="198" y="112" width="64" height="38" rx="8" fill="#f6b7ab"/><rect x="118" y="124" width="64" height="28" rx="8" fill="#8f1520"/>',
    python:
      '<rect x="52" y="22" width="196" height="130" rx="14" fill="#2b0f16"/><path d="M52 50V36a14 14 0 0 1 14-14h168a14 14 0 0 1 14 14v14z" fill="#4c2430"/><circle cx="70" cy="36" r="5" fill="#c1232c"/><circle cx="87" cy="36" r="5" fill="#f7b924"/><circle cx="104" cy="36" r="5" fill="#fff"/><g stroke-width="8" stroke-linecap="round"><path d="M72 70h26" stroke="#f6b7ab"/><path d="M112 70h58" stroke="#fff"/><path d="M92 92h40" stroke="#f7b924"/><path d="M146 92h50" stroke="#45cdbf"/><path d="M92 114h72" stroke="#fff"/><path d="M72 135h12" stroke="#f7b924"/></g>',
    web: '<rect x="48" y="20" width="204" height="134" rx="14" fill="#fff"/><path d="M48 48V34a14 14 0 0 1 14-14h176a14 14 0 0 1 14 14v14z" fill="#f6b7ab"/><rect x="92" y="28" width="142" height="12" rx="6" fill="#fff"/><path d="M112 74L82 100l30 26M188 74l30 26-30 26" fill="none" stroke="#c1232c" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M162 66l-24 68" stroke="#0b756f" stroke-width="11" stroke-linecap="round"/>',
    auto: '<path d="M84 122h132" stroke="#2b0f16" stroke-width="7" stroke-dasharray="2 13" stroke-linecap="round"/><rect x="104" y="42" width="92" height="76" rx="18" fill="#0b756f"/><path d="M174 42h4a18 18 0 0 1 18 18v40a18 18 0 0 1-18 18h-16z" fill="#075b56"/><rect x="116" y="56" width="68" height="34" rx="12" fill="#fff"/><circle cx="136" cy="73" r="7" fill="#2b0f16"/><circle cx="164" cy="73" r="7" fill="#2b0f16"/><path d="M136 103h28" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M150 42V24" stroke="#2b0f16" stroke-width="6"/><circle cx="150" cy="18" r="9" fill="#c1232c"/><rect x="28" y="100" width="54" height="44" rx="10" fill="#f7b924"/><path d="M59 106l-14 18h11l-4 14 15-19H56z" fill="#2b0f16"/><rect x="218" y="100" width="54" height="44" rx="10" fill="#c1232c"/><path d="M232 122l10 10 17-19" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
  });
  const cell = (l, x, y) =>
    x < 0 || y < 0 || x > 4 || y > 4 ? "#" : ROBO[l].m.split("|")[y][x];
  const roSet = (g) => {
    const i = ROBO[g.lv].m.replaceAll("|", "").indexOf("S");
    g.x = i % 5;
    g.y = (i / 5) | 0;
    g.d = 1;
    g.ph = "edit";
    g.at = -1;
    return g;
  };
  const CMD = {
    F: ["قدّام", "M12 3l8 10h-5v8H9v-8H4z"],
    L: ["لف يسار", "M10 3v5h4a7 7 0 0 1 7 7v6h-5v-6a2 2 0 0 0-2-2h-4v5l-8-7z"],
    R: ["لف يمين", "M14 3v5h-4a7 7 0 0 0-7 7v6h5v-6a2 2 0 0 1 2-2h4v5l8-7z"],
  };
  const cic = (c) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${CMD[c][1]}" fill="currentColor"/></svg>`;
  const roTick = () => {
    const g = st.g.robot;
    if (cur !== "robot" || g.ph !== "run") return;
    const all = g.p.length * g.rep;
    if (++g.at >= all) {
      g.ph = "miss";
      beep(200, 0.3);
      return draw();
    }
    const c = g.p[g.at % g.p.length];
    if (c === "F") {
      const v = [
          [0, -1],
          [1, 0],
          [0, 1],
          [-1, 0],
        ][g.d],
        x = g.x + v[0],
        y = g.y + v[1];
      if (cell(g.lv, x, y) === "#") {
        g.ph = "hit";
        beep(110, 0.4, "sawtooth");
        return draw();
      }
      g.x = x;
      g.y = y;
    } else g.d = (g.d + (c === "R" ? 1 : 3)) % 4;
    beep(440, 0.05);
    if (cell(g.lv, g.x, g.y) === "G") {
      g.ph = "win";
      rec("robot", g.lv + 1);
      beep(880, 0.4);
      return draw();
    }
    draw();
    dt = setTimeout(roTick, 380);
  };
  const flNew = (g) => {
    g.o = mix([0, 1, 2, 3, 4]);
    g.p = [];
    g.ph = "build";
    g.miss = false;
    return g;
  };
  Object.assign(art, {
    robot:
      '<g fill="#fff">' +
      [0, 1, 2, 3]
        .map(
          (c) =>
            `<rect x="${52 + c * 50}" y="104" width="46" height="46" rx="8"/>`,
        )
        .join("") +
      '</g><path d="M225 110l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#c1232c"/><path d="M152 76l24 0m-9-9l10 9-10 9" fill="none" stroke="#c1232c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="50" y="42" width="86" height="66" rx="18" fill="#0b756f"/><path d="M116 42h2a18 18 0 0 1 18 18v30a18 18 0 0 1-18 18h-14z" fill="#075b56"/><rect x="62" y="54" width="62" height="30" rx="11" fill="#fff"/><circle cx="84" cy="69" r="6" fill="#2b0f16"/><circle cx="108" cy="69" r="6" fill="#2b0f16"/><path d="M93 42V24" stroke="#2b0f16" stroke-width="6"/><circle cx="93" cy="19" r="8" fill="#f7b924"/><circle cx="70" cy="114" r="11" fill="#2b0f16"/><circle cx="116" cy="114" r="11" fill="#2b0f16"/>',
    flow: '<path d="M150 40v90" stroke="#2b0f16" stroke-width="7" stroke-dasharray="2 12" stroke-linecap="round"/><rect x="82" y="12" width="136" height="36" rx="11" fill="#f7b924"/><rect x="82" y="66" width="136" height="36" rx="11" fill="#0b756f"/><rect x="82" y="120" width="136" height="36" rx="11" fill="#c1232c"/><path d="M203 17l-11 14h9l-3 12 12-15h-9z" fill="#2b0f16"/><g stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M100 84h64M100 138h46"/><path d="M188 138l7 7 11-13" fill="none" stroke-linejoin="round"/></g><path d="M100 30h52" stroke="#2b0f16" stroke-width="7" stroke-linecap="round"/><circle cx="198" cy="84" r="8" fill="none" stroke="#fff" stroke-width="6"/>',
  });
  Object.assign(GM, {
    robot: {
      solo: 1,
      test: 1,
      name: "برمج الروبوت",
      c: "--pink",
      t: "var(--ink)",
      d: "رتّب الأوامر وشغّل برنامجك لين يوصل للنجمة.",
      i: "لعبة برمجة، 6 مراحل",
      init: () => roSet({ lv: 0, p: [], rep: 1 }),
      open: (g) => {
        if (g.ph === "run") roSet(g);
      },
      view: (g) => {
        const l = ROBO[g.lv],
          e = g.ph !== "run" && g.ph !== "win",
          last = g.lv === ROBO.length - 1;
        return `<h2 style="font-size:28px">${{ win: last ? "خلصت كل المراحل!" : "وصل!", hit: "صدم! عدّل البرنامج", miss: "ما وصل، عدّل البرنامج" }[g.ph] || `المرحلة ${g.lv + 1} من ${ROBO.length}`}</h2><p>${l.t}</p>
 <div class="rb" dir="ltr" role="img" aria-label="الروبوت في الصف ${g.y + 1} والعمود ${g.x + 1}">${l.m
   .replaceAll("|", "")
   .split("")
   .map(
     (c, i) =>
       `<span class="${c === "#" ? "wl" : ""}">${i === g.y * 5 + g.x ? `<svg viewBox="0 0 40 40" style="transform:rotate(${g.d * 90}deg)"><rect x="6" y="10" width="28" height="25" rx="8" fill="#0b756f"/><path d="M20 1l8 9H12z" fill="#c1232c"/><circle cx="14" cy="19" r="3.5" fill="#fff"/><circle cx="26" cy="19" r="3.5" fill="#fff"/></svg>` : c === "G" ? ICON[2] : ""}</span>`,
   )
   .join("")}</div>
 <p><b>برنامجك</b> (${g.p.length} من ${l.max})${g.rep > 1 ? `، يتكرر ${g.rep} مرات` : ""}</p><div class="pr" dir="ltr">${g.p.map((c, i) => `<button data-a="rm" data-v="${i}" ${e ? "" : "disabled"} class="${(g.ph === "run" && g.at % g.p.length === i) || (g.ph === "hit" && g.at % g.p.length === i) ? "nw" : ""}" aria-label="احذف الأمر ${i + 1}: ${CMD[c][0]}">${cic(c)}</button>`).join("") || '<small dir="rtl">اضغط الأوامر تحت عشان تضيفها</small>'}</div>
 ${e ? `<div class="row">${["L", "F", "R"].map((c) => `<button class="o cm" data-a="add" data-v="${c}" ${g.p.length >= l.max ? "disabled" : ""}>${cic(c)}${CMD[c][0]}</button>`).join("")}</div>${l.loop ? `<div class="row" role="group" aria-label="عدد مرات التكرار"><b style="align-self:center">كرر:</b>${[1, 2, 3, 4].map((n) => B("×" + n, "rep", n, "o" + (g.rep === n ? " on" : ""))).join("")}</div>` : ""}<div class="row">${B("شغّل البرنامج", "go")}${g.p.length ? B("امسح", "clr", "", "b o") : ""}</div>` : g.ph === "win" ? (last ? B("من البداية", "again") : B("المرحلة التالية", "nx")) : B("وقّف", "stop", "", "b o")}`;
      },
      act: {
        add: (g, v) => {
          if (g.p.length >= ROBO[g.lv].max) return true;
          roSet(g);
          g.p.push(v);
          beep(500, 0.05);
        },
        rm: (g, v) => {
          roSet(g);
          g.p.splice(+v, 1);
        },
        clr: (g) => {
          g.p = [];
          roSet(g);
        },
        rep: (g, v) => {
          roSet(g);
          g.rep = +v;
        },
        go: (g) => {
          if (!g.p.length) return true;
          roSet(g);
          g.ph = "run";
          clearTimeout(dt);
          dt = setTimeout(roTick, 350);
        },
        stop: (g) => {
          clearTimeout(dt);
          roSet(g);
        },
        nx: (g) => {
          g.lv++;
          g.p = [];
          g.rep = 1;
          roSet(g);
        },
      },
    },
    flow: {
      solo: 1,
      test: 1,
      name: "ركّب الأتمتة",
      c: "--w",
      t: "var(--ink)",
      d: "رتّب خطوات سير العمل، وانتبه من الخطوة الدخيلة.",
      i: "لعبة أتمتة، 5 مهام",
      init: () => flNew({ qs: mix([...FLOW.keys()]).slice(0, 5), n: 0, s: 0 }),
      view: (g) => {
        if (g.ph === "end")
          return `<h2>${g.s} من 5 من أول محاولة</h2><p>${g.s === 5 ? "كل الأنظمة شغالة!" : "أعدها وحاول تضبطها من أول مرة."}</p>${best("flow")}${B("من جديد", "again")}`;
        const [t, s] = FLOW[g.qs[g.n]],
          ok = g.ph === "ok",
          w = g.ph === "bad";
        return `<p>المهمة ${g.n + 1} من 5، المضبوط: ${g.s}</p><h2 class="tq">${t}</h2><p>${ok ? "اشتغلت! " + (g.miss ? "" : "من أول محاولة.") : w ? "فيه خطأ. الخطوات الحمراء مو في مكانها، اضغطها عشان تشيلها." : "اختر أربع خطوات بالترتيب. وحدة من الخمس ما لها داعي."}</p>
  <div class="fl">${[0, 1, 2, 3]
    .map((i) => {
      const x = g.p[i];
      return x == null
        ? `<span>${i ? "الخطوة " + (i + 1) : "وش يبدأ العملية؟"}</span>`
        : `<button data-a="rm" data-v="${i}" ${ok ? "disabled" : ""} class="${ok || (w && x === i) ? "yes" : w ? "nah" : ""}" aria-label="شيل: ${s[x]}">${s[x]}</button>`;
    })
    .join("")}</div>
  ${
    ok
      ? B(g.n > 3 ? "شوف النتيجة" : "المهمة التالية", "nx")
      : `<div class="ans">${g.o
          .filter((x) => !g.p.includes(x))
          .map((x) => B(s[x], "add", x, ""))
          .join(
            "",
          )}</div><div class="row">${g.p.length === 4 ? B("شغّل الأتمتة", "go") : ""}${g.miss ? B("ورّني الحل", "sol", "", "b o") : ""}</div>`
  }`;
      },
      act: {
        add: (g, v) => {
          if (g.p.length > 3) return true;
          g.p.push(+v);
          g.ph = "build";
          beep(500, 0.05);
        },
        rm: (g, v) => {
          g.p.splice(+v, 1);
          g.ph = "build";
        },
        go: (g) => {
          if (g.p.length < 4) return true;
          if (g.p.every((x, i) => x === i)) {
            g.ph = "ok";
            if (!g.miss) g.s++;
            beep(880, 0.3);
          } else {
            g.ph = "bad";
            g.miss = true;
            beep(160, 0.4);
          }
        },
        sol: (g) => {
          g.p = [0, 1, 2, 3];
          g.ph = "ok";
        },
        nx: (g) => {
          if (++g.n > 4) {
            g.ph = "end";
            rec("flow", g.s);
          } else flNew(g);
        },
      },
    },
  });
  Object.assign(GM, {
    basics: quiz("basics", {
      name: "أساسيات البرمجة",
      c: "--red",
      t: "#fff",
      d: "متغيرات وحلقات ودوال. ما يحتاج خبرة سابقة.",
    }),
    python: quiz("python", {
      name: "بايثون",
      c: "--saf",
      t: "var(--ink)",
      d: "اقرأ الكود وتوقّع وش يطبع.",
    }),
    web: quiz("web", {
      name: "تطوير الويب",
      c: "--ink",
      t: "#fff",
      d: "HTML و CSS و JavaScript من الصفحة للسيرفر.",
    }),
    auto: quiz("auto", {
      name: "الأتمتة",
      c: "--w",
      t: "var(--ink)",
      d: "سير العمل، API و Webhook وجدولة المهام.",
    }),
  });
  const run = (a, v) => {
    const m = GM[cur],
      g = st.g[cur];
    if (m.act[a](g, v) !== true || !m.solo) draw();
  };

  const clock = () => {
    const g = cur && st.g[cur],
      c = $("clk");
    if (c && g?.end)
      c.textContent = Math.max(0, Math.ceil((g.end - Date.now()) / 1e3));
  };
  const draw = () => {
    const m = GM[cur];
    if (!m) return;
    const p = $("play");
    const f =
      m.solo &&
      p.contains(document.activeElement) &&
      document.activeElement.dataset;
    p.innerHTML = m.view(st.g[cur]);
    m.after?.(st.g[cur]);
    clock();
    const h =
      (f?.a &&
        [...p.querySelectorAll("[data-a]")].find(
          (b) => b.dataset.a === f.a && b.dataset.v === f.v && !b.disabled,
        )) ||
      p.querySelector("h2");
    if (h) {
      if (h.tagName === "H2") h.tabIndex = -1;
      h.focus({ preventScroll: true });
    }
    save();
  };
  const list = () => {
    const ps = [...st.players].sort((a, b) => b.s - a.s);
    $("hint").textContent = st.demo
      ? "هذي أسماء مثال. احذفها واكتب أسماء لمّتكم."
      : "النقاط تنضاف لحالها بعد كل جولة، وتقدرون تعدلونها.";
    $("list").innerHTML =
      ps
        .map((p) => {
          const n = esc(p.n);
          return `<li><b>${n}</b><button data-p="-1" data-n="${n}" aria-label="انقص نقطة من ${n}">−</button><span class="big">${p.s}</span><button data-p="1" data-n="${n}" aria-label="زد نقطة لـ ${n}">+</button><button data-p="x" data-n="${n}" aria-label="احذف ${n}">×</button></li>`;
        })
        .join("") || "<li><b>ما فيه لاعبين. أضف أول اسم.</b></li>";
    save();
  };
  const pause = () => {
    const g = cur && st.g[cur];
    if (g?.end) {
      g.left = Math.max(1e3, g.end - Date.now());
      g.end = 0;
    }
    clearTimeout(dt);
  };
  const route = () => {
    const k = location.hash.slice(1),
      on = Object.hasOwn(GM, k);
    if (on && k === cur) return;
    pause();
    cur = on ? k : null;
    $("home").hidden = on;
    $("stage").hidden = !on;
    if (on) {
      const m = GM[k],
        open = () => {
          const g = (st.g[k] ??= m.init());
          if (g.left) {
            g.end = Date.now() + g.left;
            g.left = 0;
          }
          m.open?.(g);
          if (k === "duel" && /wait|go/.test(g.ph)) g.ph = "ready";
        };
      $("stage").style.cssText = `--c:var(${m.c});--t:${m.t}`;
      $("gname").textContent = m.name;
      scrollTo(0, 0);
      try {
        open();
        draw();
      } catch {
        st.g[k] = m.init();
        draw();
      }
    } else {
      list();
      if (k) $(k)?.scrollIntoView();
    }
  };
  const toast = (t, prev) => {
    undo = prev;
    $("toast").firstElementChild.textContent = t;
    $("toast").hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => ($("toast").hidden = true), 6000);
  };
  const sndT = () =>
    ($("snd").textContent = st.mute ? "شغّل الصوت" : "اكتم الصوت");
  const go = (k) => (location.hash = k);

  const tiles = (o) =>
    Object.entries(GM)
      .filter(([, m]) => (m.test ? "t" : m.solo ? "s" : "g") === o)
      .map(
        ([k, m]) =>
          `<button class="gm" data-g="${k}" style="--c:var(${m.c});--t:${m.t}">${pic(k)}<h3>${m.name}</h3><span>${m.d}</span><small>${m.i}</small></button>`,
      )
      .join("");
  $("sg").innerHTML = tiles("s");
  $("tg").innerHTML = tiles("t");
  $("games").innerHTML = tiles("g");
  const luck = () => go(mix(Object.keys(GM).filter((k) => !GM[k].solo))[0]);
  $("tg").onclick =
    $("sg").onclick =
    $("games").onclick =
      (e) => {
        const b = e.target.closest("[data-g]");
        if (b) go(b.dataset.g);
      };
  $("rnd").onclick = luck;
  $("goP").onclick = () => {
    $("people").scrollIntoView();
    $("name").focus({ preventScroll: true });
  };
  $("exit").onclick = () =>
    go(GM[cur]?.test ? "tests" : GM[cur]?.solo ? "solo" : "games");
  $("snd").onclick = () => {
    st.mute = !st.mute;
    sndT();
    save();
  };
  $("add").onsubmit = (e) => {
    e.preventDefault();
    const n = $("name")
      .value.replace(/[<>"&`]/g, "")
      .trim()
      .replace(/\s+/g, " ");
    if (!n) return;
    if (!nameOk(n) || st.players.length > 29)
      return toast("ما نقدر نضيف هذا الاسم", null);
    if (st.players.some((p) => p.n === n))
      return toast("الاسم موجود، جرّب اسم ثاني", null);
    st.players.push({ n, s: 0 });
    st.demo = false;
    $("name").value = "";
    list();
  };
  $("zero").onclick = () => {
    const o = JSON.stringify(st.players);
    st.players.forEach((p) => (p.s = 0));
    list();
    toast("تصفّرت النقاط", o);
  };
  $("list").onclick = (e) => {
    const b = e.target.closest("[data-p]");
    if (!b) return;
    const n = b.dataset.n,
      v = b.dataset.p;
    if (v === "x") {
      const o = JSON.stringify(st.players);
      st.players = st.players.filter((p) => p.n !== n);
      list();
      toast("انحذف " + n, o);
    } else {
      pts(n, +v);
      list();
      [...$("list").querySelectorAll("[data-p]")]
        .find((x) => x.dataset.n === n && x.dataset.p === v)
        ?.focus();
    }
  };
  $("toast").lastElementChild.onclick = () => {
    if (undo) st.players = JSON.parse(undo);
    undo = null;
    $("toast").hidden = true;
    list();
  };
  $("play").onclick = (e) => {
    const b = e.target.closest("[data-a]");
    if (!b) return;
    const { a, v } = b.dataset,
      m = GM[cur];
    if (a === "people") return go("people");
    if (a === "leave") return go("games");
    if (a === "again") {
      clearTimeout(dt);
      st.g[cur] = m.init();
      draw();
    } else run(a, v);
  };
  $("play").onpointerdown = (e) => {
    const b = e.target.closest("[data-tap]");
    if (b) tap(+b.dataset.tap);
  };
  $("play").oninput = (e) => {
    const d = e.target.dataset;
    if (d.team) {
      st.teams[d.team] =
        e.target.value.replace(/[<>"&`]/g, "").trim() ||
        ["الفريق الأول", "الفريق الثاني"][d.team];
      save();
    }
  };
  $("play").onchange = (e) => {
    const k = e.target.dataset.sel;
    if (!k) return;
    const g = st.g[cur],
      o = k === "a" ? "b" : "a",
      old = g[k];
    g[k] = e.target.value;
    if (g[o] === g[k]) g[o] = old;
    draw();
  };
  let sec = 0;
  setInterval(() => {
    const g = cur && st.g[cur];
    if (!g?.end) return;
    clock();
    const l = g.end - Date.now(),
      s = Math.ceil(l / 1e3);
    if (l <= 0) {
      g.end = 0;
      GM[cur].out(g);
      draw();
    } else if (s !== sec) {
      sec = s;
      if (cur === "bomb") beep(420, 0.05);
      else if (s <= 5) beep(700, 0.06);
    }
  }, 150);
  addEventListener("hashchange", route);
  let pen = null,
    ink = "#2b0f16";
  const at = (e) => {
    const c = $("pen"),
      b = c.getBoundingClientRect();
    return [
      ((e.clientX - b.left) / b.width) * 720,
      ((e.clientY - b.top) / b.height) * 720,
    ];
  };
  const line = (a, b) => {
    const c = $("pen")?.getContext("2d");
    if (!c) return;
    c.strokeStyle = ink;
    c.lineWidth = ink === "#fff" ? 60 : 12;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(...a);
    c.lineTo(...b);
    c.stroke();
  };
  const bat = (e) => {
    const c = cur === "brick" && $("cv");
    if (c) {
      const b = c.getBoundingClientRect();
      st.g.brick.px = Math.max(
        34,
        Math.min(266, ((e.clientX - b.left) / b.width) * 300),
      );
    }
  };
  $("play").addEventListener("pointerdown", (e) => {
    const k = e.target.dataset?.pen;
    if (k) ink = k;
    if (e.target.id === "pen") {
      pen = at(e);
      line(pen, pen);
    }
    if (e.target.id === "cv") {
      bat(e);
      if (cur === "falcon" && st.g.falcon.ph !== "end")
        run(st.g.falcon.ph === "run" ? "flap" : "run");
    }
  });
  $("play").addEventListener("contextmenu", (e) => {
    const b = cur === "mines" && e.target.closest("[data-a=t]");
    if (b) {
      e.preventDefault();
      run("flag", +b.dataset.v);
    }
  });
  addEventListener("pointermove", (e) => {
    if (pen && $("pen")) {
      const n = at(e);
      line(pen, n);
      pen = n;
    }
    bat(e);
  });
  for (const x of ["pointerup", "pointercancel"])
    addEventListener(x, () => (pen = null));
  addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = cur && GM[cur].key?.(st.g[cur], e);
    if (k) {
      e.preventDefault();
      run(...k);
    }
  });
  let sw = null;
  $("play").addEventListener("pointerdown", (e) => {
    sw = e.target.closest(".sw") ? [e.clientX, e.clientY] : null;
  });
  addEventListener("pointermove", (e) => {
    if (!sw || !GM[cur]?.act.dir) return;
    const x = e.clientX - sw[0],
      y = e.clientY - sw[1];
    if (Math.max(Math.abs(x), Math.abs(y)) < 24) return;
    sw = cur === "snake" ? [e.clientX, e.clientY] : null;
    run(
      "dir",
      Math.abs(x) > Math.abs(y) ? (x > 0 ? "R" : "L") : y > 0 ? "D" : "U",
    );
  });
  for (const x of ["pointerup", "pointercancel"])
    addEventListener(x, () => (sw = null));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && cur === "snake" && st.g.snake.ph === "run") {
      clearTimeout(dt);
      st.g.snake.ph = "ready";
      draw();
    }
  });

  const BAD = /[<>"&`]/,
    num = (x) => (Number.isFinite(x) ? x : 0);
  const safe = (v, d = 0) =>
    d < 8 &&
    (v === null ||
      typeof v === "boolean" ||
      Number.isFinite(v) ||
      (typeof v === "string"
        ? v.length < 400 && !BAD.test(v)
        : typeof v === "object" &&
          Object.entries(v).every(
            ([k, x]) => !BAD.test(k) && k !== "__proto__" && safe(x, d + 1),
          )));
  const pick = (o, ok) =>
    Object.fromEntries(
      Object.entries(o && typeof o === "object" ? o : {}).filter(([k, v]) =>
        ok(k, v),
      ),
    );
  const nameOk = (n) =>
    typeof n === "string" &&
    n.length > 0 &&
    n.length < 17 &&
    !BAD.test(n) &&
    !(n in {});
  const clean = (s) => {
    const seen = new Set();
    return {
      players: Array.isArray(s.players)
        ? s.players
            .filter((p) => nameOk(p?.n) && !seen.has(p.n) && seen.add(p.n))
            .slice(0, 30)
            .map((p) => ({ n: p.n, s: num(p.s) }))
        : st.players,
      demo: s.demo === true,
      mute: s.mute === true,
      run: num(s.run),
      teams: st.teams.map((t, i) => {
        const x = s.teams?.[i];
        return typeof x === "string" && x.length < 19 && !BAD.test(x) ? x : t;
      }),
      best: pick(s.best, (k, v) => Object.hasOwn(GM, k) && Number.isFinite(v)),
      used: pick(
        s.used,
        (k, v) => safe(k) && Array.isArray(v) && v.every(Number.isInteger),
      ),
      g: pick(
        s.g,
        (k, v) => Object.hasOwn(GM, k) && v && typeof v === "object" && safe(v),
      ),
    };
  };
  const start = (d) => {
    let s = d?.st;
    if (!s)
      try {
        s = JSON.parse(localStorage.getItem(KEY));
      } catch {}
    if (s && typeof s === "object") st = clean(s);
    if (d?.name) $("name").value = d.name;
    sndT();
    list();
    route();
  };
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ st, name: $("name").value }));
  hot?.ready ? hot.ready(start) : start(hot?.data);
}
