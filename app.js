const icons = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  play: "M6 4v16l13-8Z",
  pause: "M8 5v14M16 5v14",
  search: "M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2.4 5.6L22 22",
  close: "M5 5l14 14M19 5 5 19",
  save: "M6 3h12v18l-6-4-6 4Z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M3 5h18M3 12h18M3 19h18",
  layers: "m2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5",
  code: "m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18",
  copy: "M9 8h12v13H9zM5 16H3V3h12v2",
};
const icon = (k) =>
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  icons[k] +
  '"/></svg>';
const $ = (q) => document.querySelector(q),
  all = (q) => [...document.querySelectorAll(q)],
  page = $("#page"),
  drawer = $("#drawer"),
  base = "https://animorio.com";
const en = new URLSearchParams(location.search).get("lang") === "en",
  lang = en ? "en" : "it",
  t = (a, b) => (en ? b : a);
document.documentElement.lang = lang;
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const clean = (v) =>
  String(v)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
const labels = {
  new: t("Le 20 novità", "20 new studies"),
  categories: t("Categorie", "Categories"),
  library: t("Libreria", "Library"),
  a: t("Animazioni", "Animations"),
  c: t("Componenti", "Components"),
  g: t("Giornale", "Journal"),
  d: t("Guide", "Guides"),
  p: t("Pacchetti", "Kits"),
  x: t("Giochi", "Games"),
  q: t("QR animati", "Animated QR"),
  o: t("Oggetti 3D", "3D objects"),
  bot: "Bot Avatar",
  community: "Community",
  saved: t("Salvati", "Saved"),
  m: "Motion Studies",
  connector: t("Connettore AI", "AI connector"),
  requests: t("Chiesto da voi", "Requests"),
  account: "Account",
  pro: "Animorio Pro",
  contact: t("Contatti", "Contact"),
  about: t("Chi siamo", "About"),
  privacy: "Privacy",
  license: t("Licenza", "License"),
  terms: t("Termini di vendita", "Terms of sale"),
  refunds: t("Rimborsi", "Refunds"),
  explore: t("Scopri", "Discover"),
};
const official = {
  library: "animazioni",
  a: "animazioni",
  c: "animazioni/componenti",
  g: "giornale",
  d: "guide",
  p: "pacchetti",
  x: "giochi",
  q: "qr-code",
  o: "oggetti-3d",
  bot: "bot-avatar",
  community: "community",
  connector: "connettore",
  requests: "chiesto-da-voi",
  account: "richieste",
  pro: "pro",
  contact: "contatti",
  about: "chi-siamo",
  privacy: "privacy",
  license: "licenza",
  terms: "termini-di-vendita",
  refunds: "rimborsi",
};
if (en)
  Object.assign(official, {
    a: "animations",
    library: "animations",
    c: "animations/components",
    g: "journal",
    d: "guides",
    p: "kits",
    x: "games",
    q: "qr-codes",
    o: "3d-objects",
    connector: "connector",
    requests: "asked-by-you",
    account: "requests",
    contact: "contact",
    about: "about",
    license: "license",
    terms: "terms-of-sale",
    refunds: "refunds",
  });
const path = (k) => (en ? "/en/" : "/") + official[k] + "/";
const link = (k, name = labels[k], cls = "") =>
  '<a class="' + cls + '" href="#/' + k + '">' + esc(name) + "</a>";
const ext = (u, n) =>
  '<a class="btn" target="_blank" rel="noopener noreferrer" href="' +
  esc(u) +
  '">' +
  esc(n) +
  icon("arrow") +
  "</a>";
const logo =
  '<a class="brand" href="#/"><svg aria-hidden="true" viewBox="0 0 32 32"><path d="M0 16 16 0 32 16 16 32Z"/><path d="M7 16 16 7 25 16 16 25Z" fill="none" stroke="#fff" stroke-width="1.6"/></svg>animorio</a>';
const groups = [
  [
    t("Esplora", "Explore"),
    "library",
    "m",
    "new",
    "p",
    "categories",
    "saved",
    "explore",
  ],
  [t("Risorse", "Resources"), "g", "d", "community", "requests", "connector"],
  [t("Strumenti", "Tools"), "o", "bot", "q", "x"],
  ["Animorio", "about", "contact", "account", "pro"],
  [t("Informazioni", "Information"), "license", "privacy", "terms", "refunds"],
];
const navmap = () =>
  groups
    .map(
      ([title, ...ks]) =>
        "<section><b>" +
        title +
        "</b>" +
        ks.map((k) => link(k)).join("") +
        "</section>",
    )
    .join("");
$("#head").innerHTML =
  '<div class="wrap">' +
  logo +
  "<nav>" +
  ["library", "g", "d", "community"].map((k) => link(k)).join("") +
  '</nav><aside><a id="language"></a>' +
  link("account", t("Accedi", "Sign in"), "btn") +
  '<button id="menu" aria-label="Menu" aria-haspopup="dialog"><svg width="23" height="22" viewBox="0 0 24 24"><path d="M2 9h20M2 15h20" stroke="currentColor" stroke-width="2"/></svg></button></aside></div>';
$("#foot").innerHTML =
  '<div class="wrap">' +
  logo +
  '<div class="navmap">' +
  navmap() +
  "</div></div>";
drawer.innerHTML =
  "<header>" +
  logo +
  '<button aria-label="' +
  t("Chiudi", "Close") +
  '">' +
  icon("close") +
  '</button></header><div class="navmap">' +
  navmap() +
  "</div>";
drawer.onclick = (e) => {
  if (e.target.closest("button,a") || e.target === drawer) drawer.close();
};
$("#menu").onclick = () => drawer.showModal();
let timer;
function toast(s) {
  $("#notice").textContent = s;
  clearTimeout(timer);
  timer = setTimeout(() => ($("#notice").textContent = ""), 2500);
}
async function copy(s) {
  try {
    await navigator.clipboard.writeText(s);
    toast(t("Copiato", "Copied"));
  } catch {
    let el = document.createElement("textarea");
    el.value = s;
    document.body.append(el);
    el.select();
    if (document.execCommand("copy")) toast(t("Copiato", "Copied"));
    el.remove();
  }
}
let saves = new Set();
try {
  saves = new Set(
    JSON.parse(localStorage.getItem("animorio-studio-stars") || "[]"),
  );
} catch {}
const mark = (x) =>
  '<button class="mark" data-save="' +
  esc(x.key) +
  '" aria-label="' +
  esc(t("Salva ", "Save ") + x.n) +
  '" aria-pressed="' +
  saves.has(x.key) +
  '">' +
  icon("save") +
  "</button>";
let data = [],
  index = new Map(),
  seq = 0,
  current = "",
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
function heroInit() {
  $("#hero").innerHTML =
    `<section class="st-hero"><canvas aria-hidden="true"></canvas><div class="st-title"><span>${icon("layers")}${t("Collezione", "Collection")} / 45 ${t("animazioni", "animations")}</span><h1>Motion Studies</h1><p>${t("Forma, ritmo e tipografia in 45 esperimenti interattivi. Provali e copia il codice.", "Shape, rhythm and type in 45 interactive experiments. Try them and copy the code.")}</p><a class="st-action" href="#/m">${t("Esplora la raccolta", "Explore collection")}${icon("arrow")}</a></div><button class="st-pause"></button></section>`;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const hero = $("canvas"),
    ctx = hero.getContext("2d");
  let clock = 0,
    prev = 0,
    inside = false,
    handle = 0,
    aim = 0,
    tilt = 0;
  function paint() {
    const w = hero.width,
      h = hero.height;
    if (!w || !h) return;
    ctx.setTransform(w / 840, 0, 0, h / 480, 0, 0);
    ctx.clearRect(0, 0, 840, 480);
    const { sin, cos } = Math;
    for (let i = 0; i < 176; i++) {
      const u = i / 175,
        a = 6.9 * u + clock * 0.45 + tilt,
        b = 3.8 * u - 0.8 + 0.42 * sin(clock * 0.5) + tilt;
      ctx.save();
      ctx.translate(50 + u * 825, 246 + 121 * cos(a));
      ctx.rotate(b);
      const rx = 47 + 28 * sin(a + 0.45),
        ry = 204 + 54 * sin(a + 1.3);
      const metal = ctx.createLinearGradient(-rx, -ry * 0.74, rx, ry * 0.87);
      const s = 0.11 * sin(a);
      [
        [0, "#08090c"],
        [0.12, "#696b70"],
        [0.22, "#f8faff"],
        [0.39 + s, "#53575f"],
        [0.53 + s, "#111215"],
        [0.64 + s, "#34363e"],
        [0.81, "#eff3ff"],
        [0.9, "#767983"],
        [1, "#0e0e10"],
      ].forEach(([p, f]) => metal.addColorStop(p, f));
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = metal;
      ctx.fill();
      ctx.strokeStyle = "#050608";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, rx - 2, ry - 2, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,.55)";
      ctx.lineWidth = 0.85;
      ctx.stroke();
      ctx.restore();
    }
  }
  function frame(now) {
    handle = 0;
    if (!inside || paused || document.hidden) return;
    if (now - prev >= 32) {
      clock += Math.min(0.06, (now - prev) / 1000);
      prev = now;
      tilt += (aim - tilt) * 0.08;
      paint();
    }
    handle = requestAnimationFrame(frame);
  }
  function resume() {
    if (!handle) handle = requestAnimationFrame(frame);
  }
  new ResizeObserver(() => {
    hero.width = Math.round(hero.clientWidth * Math.min(devicePixelRatio, 1.7));
    hero.height = Math.round(
      hero.clientHeight * Math.min(devicePixelRatio, 1.7),
    );
    paint();
  }).observe(hero);
  new IntersectionObserver(([e]) => {
    inside = e.isIntersecting;
    resume();
  }).observe(hero);
  document.addEventListener("visibilitychange", resume);
  hero.onpointermove = (e) =>
    (aim = (e.offsetX / hero.clientWidth - 0.5) * 0.8);
  hero.onpointerleave = () => (aim = 0);
  function pauseUI() {
    const b = $(".st-pause");
    b.innerHTML = icon(paused ? "play" : "pause");
    b.setAttribute(
      "aria-label",
      paused ? t("Riproduci", "Play") : t("Pausa", "Pause"),
    );
    all(".st-thumb iframe").forEach((f) =>
      f.contentWindow?.setPaused?.(paused),
    );
    resume();
  }
  $(".st-pause").onclick = () => {
    paused = !paused;
    pauseUI();
  };
  reduced.onchange = () => {
    paused = reduced.matches;
    pauseUI();
  };
  pauseUI();
}
const searchBox = () =>
  `<label class="find">${icon("search")}<input type="search" aria-label="${t("Cerca", "Search")}" placeholder="${t("Cerca in Animorio…", "Search Animorio…")}"><kbd>/</kbd></label>`;
function card(x) {
  const meta =
    x.k === "m"
      ? "Canvas / " + x.s
      : x.k === "g"
        ? x.s
        : x.k === "d"
          ? labels.d
          : x.s;
  return `<article class="tile kind-${x.k}"><a href="#/${x.route}"><span class="st-thumb">${x.source ? '<iframe title="' + esc(x.n) + '" scrolling="no" loading="lazy" inert tabindex="-1" srcdoc="' + esc(x.source) + '"></iframe>' : '<img loading="lazy" alt="" src="' + esc(base + x.i) + '">'}${x.access === "vita" ? "<em>Pro</em>" : ""}</span><strong>${esc(x.n)}</strong><small>${esc(meta)}</small></a>${mark(x)}</article>`;
}
function cards(a) {
  return '<div class="tiles">' + a.map(card).join("") + "</div>";
}
function activate() {
  all(".st-thumb iframe").forEach((f) => {
    f.onload = () => f.contentWindow?.setPaused?.(paused);
    f.contentWindow?.setPaused?.(paused);
  });
  all(".tile img").forEach(
    (img) =>
      (img.onerror = () => {
        img.hidden = true;
        img.parentElement.append(
          img.closest(".tile").querySelector("strong").textContent,
        );
      }),
  );
}
function title(n, sub = "", parent = "") {
  return (
    (parent ? link(parent, "←  " + labels[parent], "back") : "") +
    '<div class="title"><h1>' +
    esc(n) +
    "</h1>" +
    (sub ? "<p>" + esc(sub) + "</p>" : "") +
    "</div>"
  );
}
const types = [
  "new",
  "categories",
  "library",
  "a",
  "c",
  "m",
  "g",
  "d",
  "o",
  "q",
  "p",
  "x",
  "saved",
];
const opt = (v, n) => '<option value="' + esc(v) + '">' + esc(n) + "</option>";
let previous = new Map();
function gallery(k) {
  const home = !k,
    library = ["library", "a", "c"].includes(k);
  let state = previous.get(k) || {
    q: "",
    cat: home ? "new" : k,
    sort: "",
    type: "",
    tech: "",
    pay: "",
    level: "",
    size: home ? 9 : ["new", "m"].includes(k) ? 45 : 18,
    list: false,
  };
  previous.set(k, state);
  const tabs = home
    ? ["new", "m", "a", "c", "saved"]
    : library
      ? ["library", "a", "c", "m", "saved"]
      : [];
  const choices = (field) =>
    [
      ...new Set(
        data
          .filter((x) => x.tech)
          .flatMap((x) => (x[field] || "").split(" "))
          .filter(Boolean),
      ),
    ]
      .sort()
      .map((v) => opt(v, v.toUpperCase()))
      .join("");
  const area = `<div class="tools">${[
    ["type", t("Tipo", "Type"), choices("type")],
    ["tech", t("Tecnica", "Technology"), choices("tech")],
    [
      "level",
      t("Difficoltà", "Difficulty"),
      ["facile", "media", "impegnativa"]
        .map((v, i) => opt(v, t(v, ["Easy", "Medium", "Advanced"][i])))
        .join(""),
    ],
    [
      "pay",
      t("Accesso", "Access"),
      opt("gratis", t("Gratis", "Free")) + opt("vita", "Pro"),
    ],
    ["sort", t("Ordina", "Sort"), opt("az", "A–Z") + opt("za", "Z–A")],
  ]
    .map(
      ([v, n, opts]) =>
        '<select aria-label="' +
        n +
        '" data-field="' +
        v +
        '">' +
        opt("", n) +
        opts +
        "</select>",
    )
    .join("")}<button id="reset">Reset</button></div>`;
  page.innerHTML = `<section class="${home ? "home" : ""}"><div class="row heading"><h1>${home ? labels.library : labels[k]}</h1>${searchBox()}</div>
 <div class="row viewbar"><div class="tabs">${tabs.map((c) => '<button data-tab="' + c + '">' + (home && c === "new" ? t("Novità", "New") : c === "library" ? t("Tutto", "All") : labels[c]) + "</button>").join("")}${!tabs.length ? link("explore", t("Tutte le sezioni", "All sections"), "back") : ""}</div>
 <div class="layout"><button aria-label="${t("Griglia", "Grid")}">${icon("grid")}</button><button aria-label="${t("Elenco", "List")}">${icon("list")}</button></div></div>
 ${library ? area : ""}<div id="count"></div><div id="results"></div><div class="row end"><button class="btn" id="more">${t("Mostra altri", "Load more")}</button>${home ? link("library", t("Libreria completa", "Full library") + " →") : ""}</div></section>`;
  if (k === "new")
    $(".viewbar .tabs").innerHTML = link("m", "← Motion Studies", "back");
  const field = $(".find input");
  field.value = state.q;
  function draw() {
    const q = clean(state.q.trim()),
      cat = state.cat;
    let a = data.filter(
      (x) =>
        ((home && q) ||
          (cat === "library" && ["a", "c", "m"].includes(x.k)) ||
          (cat === "saved" && saves.has(x.key)) ||
          (cat === "new" && x.fresh) ||
          cat === x.k) &&
        (!q ||
          clean(
            [x.n, x.s, x.tech, x.type, x.level, labels[x.k]].join(" "),
          ).includes(q)) &&
        (!state.tech || x.tech?.split(" ").includes(state.tech)) &&
        (!state.type || x.type?.split(" ").includes(state.type)) &&
        (!state.pay || x.access === state.pay) &&
        (!state.level || state.level === x.level),
    );
    if (home && !q && cat === "new") a.splice(0, 4, a[2], a[1], a[3], a[0]);
    if (state.sort)
      a.sort(
        (x, y) => x.n.localeCompare(y.n, lang) * (state.sort === "az" ? 1 : -1),
      );
    for (const b of all("[data-tab]"))
      b.setAttribute("aria-pressed", b.dataset.tab === cat && !(home && q));
    all(".layout button").forEach((b, i) =>
      b.setAttribute("aria-pressed", !!i === state.list),
    );
    $("#count").textContent =
      home && !q && a.length
        ? ""
        : a.length
          ? a.length + t(" risultati", " results")
          : cat === "saved"
            ? t(
                "Usa il segnalibro per salvare un elemento su questo dispositivo.",
                "Use the bookmark to save items on this device.",
              )
            : t(
                "Nessun risultato. Cambia la ricerca o i filtri.",
                "No results. Try another search or filter.",
              );
    $("#results").innerHTML = cards(a.slice(0, state.size));
    $("#results").classList.toggle("list", state.list);
    $("#more").hidden = a.length <= state.size;
    activate();
  }
  field.oninput = () => {
    state.q = field.value;
    state.size = home ? 9 : 18;
    draw();
  };
  for (const b of all("[data-tab]"))
    b.onclick = () => {
      state.cat = b.dataset.tab;
      state.q = field.value = "";
      state.size = home ? 9 : 18;
      draw();
    };
  for (const s of all("[data-field]")) {
    s.value = state[s.dataset.field];
    s.onchange = () => {
      state[s.dataset.field] = s.value;
      state.size = 18;
      draw();
    };
  }
  if ($("#reset"))
    $("#reset").onclick = () => {
      previous.delete(k);
      gallery(k);
    };
  all(".layout button").forEach(
    (b, i) =>
      (b.onclick = () => {
        state.list = !!i;
        draw();
      }),
  );
  $("#more").onclick = () => {
    state.size += 18;
    draw();
  };
  draw();
}
const cache = new Map();
async function doc(url) {
  if (!cache.has(url)) {
    const response = await fetch(base + url, {
      credentials: "omit",
      signal: AbortSignal.timeout(22000),
    });
    if (!response.ok) throw Error("HTTP " + response.status);
    const text = await response.text();
    if (cache.size >= 12) cache.delete(cache.keys().next().value);
    cache.set(url, text);
  }
  return new DOMParser().parseFromString(cache.get(url), "text/html");
}
const txt = (e) => e?.textContent?.trim() || "";
const para = (d) => txt(d.querySelector("main .grande"));
const related = (x) => {
  let a = data.filter((v) => v.k === x.k && x !== v);
  a.sort(
    (u, v) =>
      Number(v.s.includes(x.s.split(",")[0])) -
      Number(u.s.includes(x.s.split(",")[0])),
  );
  return (
    '<section class="rel"><h2>' +
    t("Altri contenuti", "More to explore") +
    "</h2>" +
    cards(a.slice(0, 3)) +
    "</section>"
  );
};
function head(x) {
  return (
    link(x.k, "←  " + labels[x.k], "back") +
    '<div class="row detail"><h1>' +
    esc(x.n) +
    "</h1>" +
    mark(x) +
    '</div><p class="meta">' +
    esc(
      [
        x.s,
        x.tech?.toUpperCase(),
        x.access === "vita"
          ? "Pro"
          : x.access === "gratis"
            ? t("Gratis", "Free")
            : "",
      ]
        .filter(Boolean)
        .join("   /   "),
    ) +
    "</p>"
  );
}
function stage(x, url, controls) {
  return `<div class="stage kind-${x.k}"><div class="screen"><iframe id="live" title="${esc(x.n)}" ${url ? 'src="' + esc(url) + '"' : 'sandbox="allow-scripts"'} allow="fullscreen; autoplay" allowfullscreen></iframe></div>
 <div class="deck">${controls ? '<button id="play">' + icon("pause") + '</button><button id="restart">↻ ' + t("Riavvia", "Restart") + '</button><select id="speed" aria-label="' + t("Velocità", "Speed") + '">' + [0.25, 0.5, 1, 1.5, 2].map((n) => opt(n, n + "×")).join("") + "</select>" : ""}
 <select id="width" aria-label="Viewport">${opt("100%", "Desktop") + opt("768px", "Tablet") + opt("390px", "Mobile")}</select><button id="expand">${t("Espandi", "Expand")} ⛶</button></div></div>`;
}
function setupStage() {
  const live = $("#live"),
    box = $(".stage");
  $("#width").onchange = (e) => (live.style.width = e.target.value);
  $("#expand").onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await box.requestFullscreen();
    } catch {
      box.classList.toggle("expanded");
    }
  };
  if (!$("#play")) return;
  let stopped = paused;
  const send = (moviola, v) =>
    live.contentWindow?.postMessage(
      { moviola, v },
      live.hasAttribute("sandbox") ? "*" : base,
    );
  function update() {
    send("pausa", stopped);
    $("#play").innerHTML = icon(stopped ? "play" : "pause");
    $("#play").setAttribute(
      "aria-label",
      stopped ? t("Riproduci", "Play") : t("Pausa", "Pause"),
    );
  }
  $("#play").onclick = () => {
    stopped = !stopped;
    update();
  };
  $("#speed").value = "1";
  $("#speed").onchange = (e) => send("velocita", Number(e.target.value));
  $("#restart").onclick = () => {
    if (live.hasAttribute("srcdoc")) live.srcdoc = live.srcdoc;
    else live.src = live.src;
  };
  live.onload = () => {
    if (live.isConnected) {
      update();
      send("velocita", Number($("#speed").value));
    }
  };
  update();
}
function editor(x, files) {
  let name = "index.html";
  const target = $("#codebox");
  target.innerHTML = `<div class="row"><h2>Playground</h2><button id="undo">${t("Ripristina", "Reset")}</button></div><div class="tabs">${Object.keys(
    files,
  )
    .map((n) => '<button data-file="' + esc(n) + '">' + esc(n) + "</button>")
    .join(
      "",
    )}</div><textarea spellcheck="false" aria-label="Editor"></textarea><div class="row"><button id="run" class="btn">${t("Esegui", "Run")} ▷</button><button id="copy">${t("Copia codice", "Copy code")}</button><button id="download">${t("Scarica HTML", "Download HTML")}</button></div>`;
  const ta = target.querySelector("textarea"),
    orig = { ...files };
  function select(next) {
    name = next;
    ta.value = files[name];
    for (const b of all("[data-file]"))
      b.setAttribute("aria-pressed", b.dataset.file === name);
  }
  select(name);
  ta.oninput = () => (files[name] = ta.value);
  all("[data-file]").forEach((b) => (b.onclick = () => select(b.dataset.file)));
  const combine = () =>
    files["index.html"]
      .replace(
        /<link[^>]*href=["'](?:\.\/)?style\.css["'][^>]*>/i,
        () => "<style>" + files["style.css"] + "</style>",
      )
      .replace(
        /<script[^>]*src=["'](?:\.\/)?script\.js["'][^>]*><\/script>/i,
        () => "<script>" + files["script.js"] + "</script>",
      );
  function run() {
    const f = $("#live");
    f.setAttribute("sandbox", "allow-scripts");
    const controller =
      x.k === "m"
        ? '<script>let rate=1;addEventListener("message",e=>{if(e.source!==parent)return;let m=e.data;if(m.moviola==="pausa")window.setPaused?.(m.v);if(m.moviola==="velocita")rate=m.v})</script>'
        : '<base href="' +
          base +
          "/demo/" +
          x.id +
          '/"><script src="' +
          base +
          '/banco.js"></script>';
    f.srcdoc = combine()
      .replace(/<script/i, () => controller + "<script")
      .replace("t+=dt*(1+kick)", "t+=dt*rate*(1+kick)");
  }
  $("#run").onclick = () => {
    run();
    $(".stage").scrollIntoView({ block: "center" });
  };
  $("#undo").onclick = () => {
    files = { ...orig };
    select(name);
    run();
  };
  $("#copy").onclick = () => copy(ta.value);
  $("#download").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([combine()], { type: "text/html" }));
    a.download = x.id + ".html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  };
  if (x.k === "m") run();
}
async function effect(x, token) {
  page.innerHTML =
    head(x) +
    stage(x, x.source ? "" : base + "/demo/" + x.id + "/index.html", true) +
    '<div id="summary"></div><section id="codebox" class="panel"></section>' +
    related(x);
  setupStage();
  activate();
  if (x.source) {
    editor(x, { "index.html": x.source });
    const set = data.filter((y) => y.k === "m"),
      i = set.indexOf(x);
    const prev = set[(i + set.length - 1) % set.length],
      next = set[(i + 1) % set.length];
    $("#summary").innerHTML =
      '<div class="row">' +
      link(prev.route, "← " + prev.n, "btn") +
      "<small>" +
      (i + 1) +
      " / " +
      set.length +
      "</small>" +
      link(next.route, next.n + " →", "btn") +
      "</div>";
    return;
  }
  const cb = $("#codebox");
  cb.innerHTML =
    x.access === "vita"
      ? "<h2>Animorio Pro</h2><p>" +
        t(
          "Il codice e il download richiedono un abbonamento.",
          "Code and downloads require a subscription.",
        ) +
        "</p>" +
        link("pro", labels.pro, "btn") +
        " " +
        ext(base + x.u, t("Accedi su Animorio", "Sign in on Animorio"))
      : t("Caricamento codice…", "Loading code…");
  const d = await doc(x.u);
  if (seq !== token) return;
  $("#summary").textContent =
    txt(d.querySelector(".sala__riassunto")) || para(d);
  const src = d.querySelector(".sala iframe")?.getAttribute("src");
  if (src?.startsWith("/demo/") && $("#live").src !== base + src)
    $("#live").src = base + src;
  const zip = d.querySelector('a[href^="/scarica/"]')?.getAttribute("href");
  if (zip)
    $("#summary").insertAdjacentHTML(
      "beforeend",
      "<div>" + ext(base + zip, t("Scarica ZIP", "Download ZIP")) + "</div>",
    );
  if (x.access !== "gratis") return;
  const lab = await doc(x.u + "playground/");
  if (seq !== token) return;
  const config = JSON.parse(txt(lab.querySelector("#lab-dati")) || "{}");
  if (!config.pro?.pezzo && config.file?.["index.html"]) {
    const files = Object.fromEntries(
      Object.entries(config.file).filter(([k]) =>
        ["index.html", "style.css", "script.js"].includes(k),
      ),
    );
    editor(x, files);
  } else cb.innerHTML = ext(base + x.u + "playground/", "Playground");
}
const sets = {};
async function dataset(key) {
  if (!sets[key]) {
    const res = await fetch(key + "-" + lang + ".bin");
    if (!res.ok) throw Error(res.status);
    sets[key] = await new Response(
      res.body.pipeThrough(new DecompressionStream("gzip")),
    ).json();
  }
  return sets[key];
}
function ref(u, n) {
  const x = data.find((o) => o.u === u);
  if (x) return link(x.route, n);
  const key = Object.keys(official).find((k) => path(k) === u);
  if (key) return link(key, n);
  if (!/^(https:\/\/|mailto:|\/(?!\/))/.test(u)) return "";
  return (
    '<a target="_blank" rel="noopener noreferrer" href="' +
    esc(u.startsWith("/") ? base + u : u) +
    '">' +
    esc(n) +
    " ↗</a>"
  );
}
const snippet = (s) =>
  '<div class="snippet"><button data-copy>' +
  icon("copy") +
  " " +
  t("Copia", "Copy") +
  "</button><pre>" +
  esc(s) +
  "</pre></div>";
async function article(x, token) {
  const d = (await dataset("read"))[x.u];
  if (seq !== token) return;
  let toc = [];
  const body = d.blocks
    .map(([tag, v, links]) => {
      if (tag === "demo") {
        const y = data.find((a) => a.u === v);
        return y ? '<div class="example">' + card(y) + "</div>" : "";
      }
      if (tag === "pre") return snippet(v);
      if (tag === "h2") {
        toc.push(v);
        return '<h2 id="part' + toc.length + '">' + esc(v) + "</h2>";
      }
      const name = ["h3", "h4", "blockquote", "li"].includes(tag) ? tag : "p";
      let text = esc(v);
      for (const [u, n] of links || []) {
        const z = ref(u, n);
        if (z && text.includes(esc(n))) text = text.replace(esc(n), () => z);
      }
      return "<" + name + ">" + text + "</" + name + ">";
    })
    .join("");
  page.innerHTML = `<article class="reader">${link(x.k, "←  " + labels[x.k], "back")}<div class="intro"><section><div class="row"><small>${esc(d.credit)}</small>${mark(x)}</div><h1>${esc(x.n)}</h1><p>${esc(d.text)}</p>${d.source ? ext(d.source, t("Visita il sito", "Visit site")) : ""}</section><img src="${esc(base + x.i)}" alt=""></div>
 <div class="reading"><aside><b>${t("In questa pagina", "On this page")}</b>${toc.map((z, i) => '<button data-scroll="part' + (i + 1) + '">' + esc(z) + "</button>").join("")}</aside><section class="prose">${body}</section></div></article>${related(x)}`;
  activate();
}
async function instrument(x, token) {
  const d = (await dataset("tools"))[x.u];
  if (seq !== token) return;
  page.innerHTML =
    head(x) +
    stage(x, base + d.src, false) +
    '<div class="reading"><aside>' +
    d.links.map(([u, n]) => ext(base + u, n)).join("") +
    '</aside><section class="prose"><p>' +
    esc(d.text) +
    "</p>" +
    d.info.map((v) => "<p>" + esc(v) + "</p>").join("") +
    (d.code ? snippet(d.code) : "") +
    "</section></div>" +
    related(x);
  setupStage();
  activate();
}
function bot() {
  const options = data.filter((x) => x.k === "o" && x.i.includes("/agente-"));
  page.innerHTML =
    title(
      "Bot Avatar",
      t(
        "Scegli un personaggio, prova i suoi movimenti e scarica il modello 3D.",
        "Pick a character, try its motions and download the 3D model.",
      ),
    ) +
    '<div class="bots"><div class="botoptions">' +
    options
      .map(
        (x, i) =>
          '<button data-bot="' +
          i +
          '"><img src="' +
          base +
          x.i +
          '" alt="">' +
          esc(x.n) +
          "</button>",
      )
      .join("") +
    '</div><div><div id="botstage"></div><div class="tools"><select aria-label="Pose" id="pose">' +
    opt("fluttua", t("A riposo", "Idle")) +
    opt("lavora", t("Al lavoro", "Working")) +
    opt("dorme", t("Dorme", "Sleeping")) +
    '</select><span id="botlinks"></span></div></div></div>';
  let active = 0;
  function paint() {
    const x = options[active],
      id = x.i.split("/")[2],
      url =
        base +
        "/3d/agenti/visore/index.html?palco&quale=" +
        id.slice(7) +
        "&stato=" +
        $("#pose").value;
    $("#botstage").innerHTML = stage(x, url, false);
    setupStage();
    $("#botlinks").innerHTML =
      link(x.route, t("Dettagli", "Details"), "btn") +
      ext(
        base + "/3d/" + id + "/" + id + ".glb",
        t("Scarica GLB", "Download GLB"),
      );
    all("[data-bot]").forEach((b, i) =>
      b.setAttribute("aria-pressed", active === i),
    );
  }
  all("[data-bot]").forEach(
    (b, i) =>
      (b.onclick = () => {
        active = i;
        paint();
      }),
  );
  $("#pose").onchange = paint;
  paint();
}
async function kit(x, token) {
  page.innerHTML =
    head(x) +
    '<div id="kit" class="wait">' +
    t("Caricamento pacchetto…", "Loading kit…") +
    "</div>";
  const d = await doc(x.u);
  if (seq !== token) return;
  const sections = [...d.querySelectorAll(".pacchetto-parte")]
    .map((e) => ({
      n: txt(e.querySelector("h2")),
      s: txt(e.querySelector(".casa-blocco__frase")),
      items: [...e.querySelectorAll(".carta__link")]
        .map((z) => data.find((x) => x.u === z.getAttribute("href")))
        .filter(Boolean),
    }))
    .filter((a) => a.items.length);
  const zip = d.querySelector('a[href^="/scarica/"]')?.getAttribute("href");
  page.innerHTML =
    head(x) +
    '<div class="kitbox"><div><p>' +
    esc(para(d)) +
    "</p>" +
    (zip ? ext(base + zip, t("Scarica pacchetto", "Download kit")) : "") +
    '</div><img src="' +
    esc(base + x.i) +
    '" alt=""></div><div class="kitparts">' +
    sections
      .map(
        (s, i) =>
          "<details><summary>" +
          esc(s.n) +
          " <small>" +
          s.items.length +
          "</small></summary><p>" +
          esc(s.s) +
          "</p><div></div></details>",
      )
      .join("") +
    "</div>";
  all(".kitparts details").forEach(
    (el, i) =>
      (el.ontoggle = () => {
        let grid = el.querySelector("div");
        if (el.open && !grid.children.length) {
          grid.innerHTML = cards(sections[i].items);
          activate();
        }
      }),
  );
  if (sections.length) $(".kitparts details").open = true;
  else page.insertAdjacentHTML("beforeend", ext(base + x.u, labels.p));
}
function explore() {
  const ks = ["m", "a", "c", "categories", "g", "d", "p", "o", "q", "x"];
  page.innerHTML =
    title(
      labels.explore,
      t(
        "Le raccolte, le letture e gli strumenti di Animorio.",
        "Collections, reading and tools from Animorio.",
      ),
    ) +
    '<div class="tiles paths">' +
    ks
      .map((k) => {
        const a = data.filter((x) => x.k === k);
        return (
          '<a href="#/' +
          k +
          '"><img loading="lazy" src="' +
          base +
          (k === "m" ? data.find((x) => x.k === "g").i : a[0].i) +
          '" alt=""><b>' +
          labels[k] +
          " <small>" +
          a.length +
          "</small></b></a>"
        );
      })
      .join("") +
    "</div>";
}
function account() {
  page.innerHTML =
    title("Account") +
    '<div class="boxes"><section><h2>' +
    t("Su questo dispositivo", "On this device") +
    "</h2><p>" +
    saves.size +
    " " +
    t("elementi salvati in questo browser.", "items saved in this browser.") +
    "</p>" +
    link("saved", labels.saved, "btn") +
    "</section><section><h2>Animorio</h2><p>" +
    t(
      "Accedi su animorio.com per gestire il piano, le richieste e il profilo. I preferiti di questa anteprima restano locali.",
      "Sign in on animorio.com to manage your plan, requests and profile. Preview bookmarks stay local.",
    ) +
    "</p>" +
    ext(
      base + path("account"),
      t("Accedi su Animorio", "Sign in on Animorio"),
    ) +
    "</section></div>";
}
async function info(k, token) {
  const d = await doc(path(k));
  if (seq !== token) return;
  const main = d.querySelector("main");
  let blocks = [
    ...main.querySelectorAll(".scheda-tec__riga,.domanda,.piano-pro__carta"),
  ];
  if (!blocks.length)
    blocks = [...main.querySelectorAll("section:not(.prossima)")];
  page.innerHTML =
    title(txt(main.querySelector("h1")) || labels[k], para(d)) +
    '<div class="info ' +
    k +
    '">' +
    blocks
      .map((b) => {
        const h =
          txt(b.querySelector("h2,h3,summary")) ||
          (b.classList.contains("piano-pro__carta") ? "Pro" : "");
        const body = [...b.querySelectorAll("p,li,pre,.riga-copia code")]
          .filter(
            (el) =>
              !el.parentElement.closest("li,pre") && !el.closest("button"),
          )
          .map((el) => {
            if (["PRE", "CODE"].includes(el.tagName))
              return snippet(el.textContent);
            let s = esc(txt(el));
            for (const a of el.querySelectorAll("a[href]")) {
              let refHTML = ref(a.getAttribute("href"), txt(a));
              if (refHTML && txt(a)) s = s.replace(esc(txt(a)), () => refHTML);
            }
            return "<p>" + s + "</p>";
          })
          .join("");
        return (
          "<section><h2>" +
          esc(h) +
          '</h2><div class="prose">' +
          body +
          "</div></section>"
        );
      })
      .join("") +
    "</div>";
  if (k === "pro")
    $(".info").insertAdjacentHTML(
      "beforebegin",
      '<div class="offer">' +
        esc(txt(main.querySelector(".prezzo-pro"))) +
        " " +
        ext(
          base + path("pro"),
          t("Piani e acquisto su Animorio", "Plans and checkout on Animorio"),
        ) +
        "</div>",
    );
}
async function social(k, token) {
  const req = k === "requests";
  page.innerHTML =
    title(
      labels[k],
      req
        ? t("Le idee proposte dai visitatori.", "Ideas submitted by visitors.")
        : t(
            "Animazioni e componenti pubblicati dalla community.",
            "Animations and components published by the community.",
          ),
    ) +
    '<div class="row">' +
    searchBox() +
    ext(
      base + (req ? path("library") + "#chiedi" : path("community")),
      req
        ? t("Invia una richiesta", "Submit a request")
        : t("Pubblica su Animorio", "Publish on Animorio"),
    ) +
    '</div><div id="feed" class="feed"></div>';
  const feed = $("#feed");
  feed.textContent = t("Caricamento…", "Loading…");
  try {
    // Public client configuration used by the live website. No session or private credentials.
    const config = (
      await import("https://animorio.com/_astro/conto.DvEX6cfn.js")
    ).t;
    const res = await fetch(
      config.url +
        "/rest/v1/" +
        (req
          ? "rpc/richieste_pubbliche"
          : "community_pezzi?select=id,titolo,descrizione,approvato,cuori,html,css,js&stato=eq.pubblicato&order=approvato.desc&limit=100"),
      {
        headers: { apikey: config.chiave, "Content-Type": "application/json" },
        method: req ? "POST" : "GET",
        body: req ? "{}" : undefined,
        credentials: "omit",
        signal: AbortSignal.timeout(14000),
      },
    );
    if (!res.ok) throw Error();
    const posts = await res.json();
    if (seq !== token) return;
    function show() {
      const q = clean($(".find input").value);
      const rows = posts.filter((p) =>
        clean(p.titolo + " " + p.descrizione).includes(q),
      );
      feed.innerHTML =
        rows
          .map((p, i) => {
            const match = p.pezzo && data.find((x) => x.id === p.pezzo);
            return (
              "<article><div><small>" +
              esc(
                req ? p.stato : new Date(p.approvato).toLocaleDateString(lang),
              ) +
              "</small><h2>" +
              esc(p.titolo || p.descrizione) +
              "</h2><p>" +
              esc(p.titolo ? p.descrizione : "") +
              "</p></div>" +
              (match
                ? link(match.route, match.n + " →", "btn")
                : req
                  ? ""
                  : '<button class="btn" data-post="' +
                    i +
                    '">' +
                    t("Anteprima", "Preview") +
                    "</button>") +
              "</article>"
            );
          })
          .join("") ||
        "<p>" +
          t("Nessun contenuto da mostrare.", "Nothing to display.") +
          "</p>";
      all("[data-post]").forEach(
        (b) =>
          (b.onclick = () => {
            const p = rows[Number(b.dataset.post)],
              f = document.createElement("iframe");
            f.sandbox = "allow-scripts";
            f.title = p.titolo;
            f.srcdoc =
              "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline'\"><style>" +
              p.css +
              "</style>" +
              p.html +
              "<script>" +
              p.js +
              "</script>";
            b.closest("article").append(f);
            b.remove();
          }),
      );
    }
    $(".find input").oninput = show;
    show();
  } catch {
    feed.textContent = t("Il servizio non risponde.", "Service unavailable.");
    feed.append(document.createElement("br"));
    feed.insertAdjacentHTML("beforeend", ext(base + path(k), labels[k]));
  }
}
async function route() {
  const token = ++seq;
  current = location.hash.slice(2).split("?")[0];
  let x = index.get(current),
    k = x?.k || current;
  $("#hero").hidden = !!current;
  $("#language").textContent = en ? "IT" : "EN";
  $("#language").href =
    "?lang=" + t("en", "it") + "#/" + (k === "p" && x ? "p" : current);
  document.title = (x?.n || labels[k] || "Motion Studies") + " | Animorio";
  all("#head nav a").forEach((a) =>
    a.classList.toggle(
      "on",
      a.hash === "#/" + (["a", "c", "m"].includes(k) ? "library" : k),
    ),
  );
  window.scrollTo(0, 0);
  page.innerHTML =
    '<div class="wait">' + t("Caricamento…", "Loading…") + "</div>";
  try {
    if (x) {
      if (k === "categories") {
        const v = new URL(x.u, base).searchParams;
        const fam = v.get("famiglia") || v.get("family");
        const val =
          fam || v.get("tipo") || v.get("type") || Array.from(v.values())[0];
        const aa = data.filter((z) =>
          fam ? z.fam === val : z.k === "a" && z.type?.split(" ").includes(val),
        );
        page.innerHTML = head(x) + cards(aa);
        activate();
      } else if ("acm".includes(k)) await effect(x, token);
      else if ("gd".includes(k)) await article(x, token);
      else if (k === "p") await kit(x, token);
      else await instrument(x, token);
    } else if (!k || types.includes(k)) gallery(k);
    else if (k === "explore") explore();
    else if (k === "account") account();
    else if (k === "bot") bot();
    else if (["requests", "community"].includes(k)) await social(k, token);
    else if (official[k]) await info(k, token);
    else explore();
  } catch (err) {
    if (token !== seq) return;
    console.warn("Content unavailable", err.message);
    const target = $("#codebox") || page;
    if (target === page)
      page.innerHTML = title(x?.n || labels[k] || "Animorio");
    target.insertAdjacentHTML(
      "beforeend",
      '<section class="panel"><p>' +
        t("Il contenuto non si è caricato.", "Content could not be loaded.") +
        '</p><button class="btn" id="retry">' +
        t("Riprova", "Try again") +
        "</button> " +
        ext(
          base + (x?.u || path(k)),
          t("Apri su Animorio", "Open on Animorio"),
        ) +
        "</section>",
    );
    $("#retry").onclick = route;
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button,a");
  if (!b) return;
  if (b.hasAttribute("data-save")) {
    const id = b.dataset.save;
    if (saves.has(id)) saves.delete(id);
    else saves.add(id);
    try {
      localStorage.setItem("animorio-studio-stars", JSON.stringify([...saves]));
    } catch {
      toast(t("Salvato nella sessione", "Saved for this session"));
    }
    b.setAttribute("aria-pressed", saves.has(id));
    if (current === "saved" || previous.get(current)?.cat === "saved")
      gallery(current);
  }
  if (b.dataset.scroll)
    document.getElementById(b.dataset.scroll)?.scrollIntoView();
  if (b.hasAttribute("data-copy")) copy(b.nextElementSibling.textContent);
  if (b.getAttribute("href") === "#/" + current) window.scrollTo(0, 0);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $(".expanded")?.classList.remove("expanded");
  if (
    current.startsWith("m/") &&
    !drawer.open &&
    !e.target.closest("input,textarea,select,button") &&
    ["ArrowLeft", "ArrowRight"].includes(e.key)
  )
    $("#summary .row")
      ?.querySelectorAll("a")
      [e.key === "ArrowLeft" ? 0 : 1]?.click();
  if (
    e.key === "/" &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.target.closest("input,textarea,select") &&
    !drawer.open
  ) {
    e.preventDefault();
    if (!$(".find input")) location.hash = "/library";
    setTimeout(() => $(".find input")?.focus(), 80);
  }
});
async function init() {
  const [rows, studies] = await Promise.all(
    [lang + ".json", "studi.json"].map((f) => fetch(f).then((r) => r.json())),
  );
  data = rows.map(([k, n, s, u, i, tech, level, access, type, fam]) => {
    if (k === "p" && u.includes("?")) k = "categories";
    const entry = "ac".includes(k),
      id = entry ? i : i.split("/").pop().split(".")[0];
    const url = entry ? path("a") + u + "/" : u;
    return {
      k,
      n,
      s,
      u: url,
      id,
      tech,
      level,
      access,
      fam,
      type: [type, fam].filter(Boolean).join(" "),
      i: entry ? "/anteprime/m/" + id + ".jpg" : i,
      key: base + url,
      route:
        k +
        "/" +
        (entry
          ? id
          : k === "categories"
            ? u.split("?")[1].replace("=", "-")
            : u.split("/").at(-2)),
    };
  });
  for (const x of studies) {
    x.fresh = studies.indexOf(x) >= 25;
    x.route = "m/" + x.n.toLowerCase().replaceAll(" ", "-");
    x.id = x.n.toLowerCase().replaceAll(" ", "-");
    x.key = x.n;
    x.access = "gratis";
    x.tech = "canvas";
    x.type = "canvas";
    if (en)
      x.s = {
        Forma: "Shape",
        Tipografia: "Typography",
        Paesaggio: "Landscape",
        Particelle: "Particles",
      }[x.s];
    data.push(x);
  }
  index = new Map(data.map((x) => [x.route, x]));
  const setLang = () => {
    const x = index.get(current);
    if (x && !["a", "c", "m"].includes(x.k))
      $("#language").href = "?lang=" + t("en", "it") + "#/" + x.k;
  };
  heroInit();
  window.addEventListener("hashchange", () => {
    route();
    setLang();
  });
  route();
  setLang();
}
init().catch((e) => {
  page.textContent = e.message;
  console.error(e);
});
