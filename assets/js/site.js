/* Worldwide Tycoon — site vitrine. Aucune dépendance, aucun cookie, aucun traceur. */
(() => {
  "use strict";

  // ------------------------------------------------------------ Réglages
  const CONTACT = "skyscraper.gamedev@protonmail.com";
  const RELEASE = new Date("2027-01-12T00:00:00Z");   // le bandeau « bientôt » disparaît à cette date
  // Inscription aux nouveautés : lien d'un formulaire (Google Forms, Buttondown…). Vide = courriel pré-rempli.
  const NEWSLETTER_URL = "";
  const FIRESTORE = "https://firestore.googleapis.com/v1/projects/worldwide-tycoon/databases/(default)/documents:runQuery";
  const TOP = 10;

  const CHANGELOG = [
    { v: "1.14", d: "2026-12", en: "Command center to run every floor at once, stronger stress events, rebalanced late activities.",
      fr: "Centre de commande pour piloter tous les étages, événements de stress plus marquants, activités tardives rééquilibrées." },
    { v: "1.13", d: "2026-11", en: "Cleaner, simplified interface (the detailed view stays available in the settings).",
      fr: "Interface épurée et simplifiée (la vue détaillée reste disponible dans les réglages)." },
    { v: "1.12", d: "2026-11", en: "Gentle reminders when your empire needs you.",
      fr: "Rappels discrets quand ton empire a besoin de toi." },
    { v: "1.10", d: "2026-11", en: "Global leaderboard of finished empires and a brand new tutorial.",
      fr: "Palmarès mondial des empires terminés et tutoriel entièrement refait." },
  ];

  // ------------------------------------------------------------ Textes
  const T = {
    en: {
      "nav.game": "The game", "nav.videos": "Videos", "nav.board": "Leaderboard", "nav.faq": "FAQ", "nav.press": "Press",
      "hero.eyebrow": "Idle business empire",
      "hero.lead": "From a potato stand to space. Build a skyscraper empire one floor at a time, and actually run the company.",
      "store.ios.small": "Download on the", "store.android.small": "Get it on",
      "hero.soon": "Worldwide release on January 12, 2027", "hero.sound": "Sound on or off",
      "facts.biz": "businesses", "facts.act": "activities", "facts.ev": "events", "facts.free.b": "Free", "facts.free": "to play",
      "feat.title": "More than one button", "feat.lead": "Idle progress, real management. Every gain has a cost.",
      "f1.t": "Build a skyscraper empire",
      "f1.p": "Trading, food, video games, fashion, cars, clean-up, energy, tech and space: every business adds a floor to your headquarters, and the street comes alive as your reputation grows.",
      "f2.t": "Hire from common to genius",
      "f2.p": "Employees, managers, businessmen and directors: every candidate has their own stats, rarity and price. Push them with overtime, but watch the stress: burn-outs and strikes are never far.",
      "f3.t": "Borrow, invest, pay your taxes",
      "f3.p": "Taxes fall at every fiscal year-end. The bank lends to grow faster, a vault keeps your investments sealed, and bankruptcy is only one bad year away.",
      "f4.t": "Face your shareholders",
      "f4.p": "Open your capital and the board hands you missions. Succeed and collect dividends, fail and they take over.",
      "f5.t": "Every choice has a price",
      "f5.p": "Crises, opportunities, rumours, tax audits, government contracts: more than 200 events, and you decide. Your empire keeps earning while you are away.",
      "gal.title": "Screenshots", "vid.title": "In motion",
      "vid.c1": "From one floor to a golden skyscraper", "vid.c2": "The taxman always collects", "vid.c3": "The board is watching",
      "lb.title": "Global leaderboard", "lb.lead": "Live from the game: the empires that completed the Worldwide Project.",
      "lb.years": "Fewest fiscal years", "lb.real": "Fastest real time", "lb.open": "Least play time",
      "lb.hired": "Most hires", "lb.rep": "Best reputation", "lb.cash": "Record cash",
      "lb.loading": "Loading the leaderboard…", "lb.empty": "No empire has reached the Worldwide Project yet. Will yours be the first?",
      "lb.error": "The leaderboard is unavailable right now.", "lb.note": "Top 10 · updated live · random company names, no personal data",
      "lb.u.years": "years", "lb.u.hired": "hires",
      "up.title": "Latest updates",
      "nl.title": "Be the first to know", "nl.p": "Release day, big updates, nothing else.", "nl.btn": "Notify me",
      "nl.fine": "Your address is only used for these news. Unsubscribe anytime.",
      "nl.subject": "Worldwide Tycoon news", "nl.body": "Hello, please let me know when Worldwide Tycoon is out and when big updates arrive.",
      "faq.title": "Questions",
      "q1": "Is the game free?", "a1": "Yes. Worldwide Tycoon is free and contains ads. Most of them are optional and give a bonus (cash, offline earnings ×3, new candidates). An “ad tax” sometimes asks for one ad at the end of a fiscal year.",
      "q2": "Do I need an internet connection?", "a2": "No. The game plays offline. A connection is only needed for ads, cloud save and the global leaderboard.",
      "q3": "Is my progress saved?", "a3": "Your game is saved on your phone all the time. On Android you can also keep it in the cloud with Google Play Games and get it back on a new device.",
      "q4": "Which devices are supported?", "a4": "iPhone with iOS 15 or later, and recent Android phones. The game is in English and French.",
      "q5": "How do I appear in the leaderboard?", "a5": "Complete the Worldwide Project, then accept to publish your result. Your empire gets a random name: no account, no personal data.",
      "q6": "I found a bug or have an idea.", "a6": "Write to us, every message is read:",
      "pr.title": "Press kit", "pr.p": "Fact sheet in English and French, app icon, banner, 14 screenshots and the teaser. Free to use to cover the game.",
      "pr.dev": "Developer", "pr.plat": "Platforms", "pr.date": "Release", "pr.dateval": "January 12, 2027", "pr.contact": "Contact",
      "pr.btn": "Download the press kit (12 MB)",
      "ft.privacy": "Privacy policy", "ft.contact": "Contact",
      "ft.credits": "Teaser music: “Butterfly” by <a href=\"https://freemusicarchive.org/music/audiorezout\" rel=\"noopener\">Audiorezout</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" rel=\"noopener\">CC BY-SA 4.0</a>, edited excerpt. Fonts: Cinzel, Fredoka, Nunito (SIL OFL). App Store is a trademark of Apple Inc. Google Play is a trademark of Google LLC.",
      "meta.title": "Worldwide Tycoon — Idle business empire",
    },
    fr: {
      "nav.game": "Le jeu", "nav.videos": "Vidéos", "nav.board": "Palmarès", "nav.faq": "FAQ", "nav.press": "Presse",
      "hero.eyebrow": "Empire de gestion idle",
      "hero.lead": "Du stand de pommes de terre à la conquête spatiale. Bâtis un gratte-ciel étage par étage, et gère vraiment ton entreprise.",
      "store.ios.small": "Télécharger dans l'", "store.android.small": "Disponible sur",
      "hero.soon": "Sortie mondiale le 12 janvier 2027", "hero.sound": "Activer ou couper le son",
      "facts.biz": "business", "facts.act": "activités", "facts.ev": "événements", "facts.free.b": "Gratuit", "facts.free": "pour jouer",
      "feat.title": "Plus qu'un bouton", "feat.lead": "Progression idle, vraie gestion. Chaque gain a un coût.",
      "f1.t": "Bâtis un empire en gratte-ciel",
      "f1.p": "Négoce, restauration, jeu vidéo, mode, automobile, dépollution, énergie, tech et espace : chaque business ajoute un étage à ton siège, et la rue s'anime à mesure que ta réputation grandit.",
      "f2.t": "Recrute, du commun au génie",
      "f2.p": "Employés, managers, businessmen et directeurs : chaque candidat a ses statistiques, sa rareté et son prix. Pousse-les en heures sup, mais surveille le stress : burn-out et grèves ne sont jamais loin.",
      "f3.t": "Emprunte, place, paie tes impôts",
      "f3.p": "L'impôt tombe à chaque clôture d'exercice. La banque prête pour grandir plus vite, le coffre garde tes placements scellés, et la faillite n'est jamais qu'à une mauvaise année.",
      "f4.t": "Affronte tes actionnaires",
      "f4.p": "Ouvre ton capital et le conseil te confie des missions. Réussis et touche des dividendes, échoue et il reprend la main.",
      "f5.t": "Chaque choix a un prix",
      "f5.p": "Crises, opportunités, rumeurs, contrôles fiscaux, contrats d'État : plus de 200 événements, et c'est toi qui tranches. Ton empire continue de gagner pendant ton absence.",
      "gal.title": "Captures", "vid.title": "En mouvement",
      "vid.c1": "D'un étage à un gratte-ciel doré", "vid.c2": "Le fisc passe toujours", "vid.c3": "Le conseil vous observe",
      "lb.title": "Palmarès mondial", "lb.lead": "En direct du jeu : les empires qui ont achevé le Projet Worldwide.",
      "lb.years": "Moins d'exercices", "lb.real": "Temps réel le plus court", "lb.open": "Moins de temps de jeu",
      "lb.hired": "Plus de recrutements", "lb.rep": "Meilleure réputation", "lb.cash": "Trésorerie record",
      "lb.loading": "Chargement du palmarès…", "lb.empty": "Aucun empire n'a encore atteint le Projet Worldwide. Le tien sera-t-il le premier ?",
      "lb.error": "Le palmarès est indisponible pour le moment.", "lb.note": "Top 10 · mis à jour en direct · noms d'entreprise aléatoires, aucune donnée personnelle",
      "lb.u.years": "exercices", "lb.u.hired": "recrutements",
      "up.title": "Dernières mises à jour",
      "nl.title": "Sois le premier informé", "nl.p": "Le jour de la sortie, les grosses mises à jour, rien d'autre.", "nl.btn": "Me prévenir",
      "nl.fine": "Ton adresse ne sert qu'à ces nouvelles. Désinscription à tout moment.",
      "nl.subject": "Nouvelles de Worldwide Tycoon", "nl.body": "Bonjour, prévenez-moi de la sortie de Worldwide Tycoon et des grosses mises à jour.",
      "faq.title": "Questions",
      "q1": "Le jeu est-il gratuit ?", "a1": "Oui. Worldwide Tycoon est gratuit et contient des publicités. La plupart sont facultatives et donnent un bonus (cash, gains hors ligne ×3, nouveaux candidats). Une « taxe publicitaire » demande parfois une pub à la clôture d'un exercice.",
      "q2": "Faut-il une connexion internet ?", "a2": "Non. Le jeu fonctionne hors connexion. Internet ne sert qu'aux pubs, à la sauvegarde en ligne et au palmarès mondial.",
      "q3": "Ma partie est-elle sauvegardée ?", "a3": "Ta partie est sauvegardée en permanence sur ton téléphone. Sur Android, tu peux aussi la garder en ligne avec Google Play Jeux et la retrouver sur un nouvel appareil.",
      "q4": "Sur quels appareils ?", "a4": "iPhone sous iOS 15 ou plus récent, et téléphones Android récents. Le jeu est en français et en anglais.",
      "q5": "Comment apparaître au palmarès ?", "a5": "Achève le Projet Worldwide, puis accepte de publier ton résultat. Ton empire reçoit un nom aléatoire : ni compte, ni donnée personnelle.",
      "q6": "J'ai trouvé un bug ou j'ai une idée.", "a6": "Écris-nous, chaque message est lu :",
      "pr.title": "Dossier de presse", "pr.p": "Fiche en français et en anglais, icône, bannière, 14 captures et la bande-annonce. Libres d'utilisation pour parler du jeu.",
      "pr.dev": "Développeur", "pr.plat": "Plateformes", "pr.date": "Sortie", "pr.dateval": "12 janvier 2027", "pr.contact": "Contact",
      "pr.btn": "Télécharger le dossier (12 Mo)",
      "ft.privacy": "Politique de confidentialité", "ft.contact": "Contact",
      "ft.credits": "Musique de la bande-annonce : « Butterfly » par <a href=\"https://freemusicarchive.org/music/audiorezout\" rel=\"noopener\">Audiorezout</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" rel=\"noopener\">CC BY-SA 4.0</a>, extrait monté. Polices : Cinzel, Fredoka, Nunito (SIL OFL). App Store est une marque d'Apple Inc. Google Play est une marque de Google LLC.",
      "meta.title": "Worldwide Tycoon — Empire de gestion idle",
    },
  };

  // ------------------------------------------------------------ Langue
  const qs = new URLSearchParams(location.search).get("lang");
  let lang = (qs === "fr" || qs === "en") ? qs
    : (localStorage.getItem("wt-lang") || ((navigator.languages || [navigator.language || "en"]).some(l => /^fr/i.test(l)) ? "fr" : "en"));

  function applyLang() {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.title = t["meta.title"];
    document.querySelectorAll("[data-i18n]").forEach(el => { const k = el.dataset.i18n; if (t[k]) el.textContent = t[k]; });
    document.querySelectorAll("[data-i18n-html]").forEach(el => { const k = el.dataset.i18nHtml; if (t[k]) el.innerHTML = t[k]; });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => { const k = el.dataset.i18nAria; if (t[k]) el.setAttribute("aria-label", t[k]); });
    document.querySelectorAll("img[data-shot]").forEach(img => {
      img.src = `assets/img/shots/${lang}/${img.dataset.shot}.webp`;
    });
    document.getElementById("lang").textContent = lang === "fr" ? "EN" : "FR";
    renderChangelog(); renderTabs(); renderBoard(); setNewsletter();
  }
  document.getElementById("lang").addEventListener("click", () => {
    lang = lang === "fr" ? "en" : "fr";
    localStorage.setItem("wt-lang", lang);
    const u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(null, "", u);
    applyLang();
  });

  // ------------------------------------------------------------ Contact, nouvelles, sortie
  document.querySelectorAll("[data-mail]").forEach(a => {
    a.href = "mailto:" + CONTACT;
    if (!a.dataset.i18n) a.textContent = CONTACT;
  });
  function setNewsletter() {
    const b = document.getElementById("nl-btn"), t = T[lang];
    if (NEWSLETTER_URL) { b.href = NEWSLETTER_URL; b.target = "_blank"; }
    else { b.href = `mailto:${CONTACT}?subject=${encodeURIComponent(t["nl.subject"])}&body=${encodeURIComponent(t["nl.body"])}`; b.removeAttribute("target"); }
  }
  if (Date.now() >= RELEASE.getTime()) document.getElementById("soon").remove();

  function renderChangelog() {
    const ul = document.getElementById("changelog");
    const fmt = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-US", { month: "long", year: "numeric" });
    ul.innerHTML = "";
    CHANGELOG.forEach(e => {
      const li = document.createElement("li");
      const d = fmt.format(new Date(e.d + "-15"));
      li.innerHTML = `<span class="v">Version ${e.v}</span><span class="d"></span><p></p>`;
      li.querySelector(".d").textContent = d;
      li.querySelector("p").textContent = e[lang];
      ul.appendChild(li);
    });
  }

  // ------------------------------------------------------------ Palmarès (lecture publique Firestore)
  const BOARDS = [
    { id: "years", field: "years", asc: true },
    { id: "real", field: "real_s", asc: true },
    { id: "open", field: "open_s", asc: true },
    { id: "hired", field: "hired", asc: false },
    { id: "rep", field: "rep", asc: false },
    { id: "cash", field: "cash", asc: false },
  ];
  const NAME_A = ["Atlas", "Nova", "Vertex", "Zenith", "Summit", "Apex", "Orion", "Polar", "Titan", "Crown", "Aurora",
    "Delta", "Echo", "Falcon", "Granite", "Harbor", "Iron", "Jade", "Keystone", "Lumen", "Meridian", "Nimbus", "Onyx",
    "Pinnacle", "Quartz", "Redwood", "Sterling", "Sapphire", "Vanguard", "Willow", "Cobalt", "Ember"];
  const NAME_B = ["Holdings", "Group", "Industries", "Partners", "Capital", "Ventures", "Corp", "Global", "Trust",
    "Enterprises", "Dynamics", "Works"];
  let board = "years";
  const cache = {};

  async function nameFor(id) {   // même nom que dans le jeu (scripts/palmares.gd name_for)
    try {
      const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(id)));
      const a = h[0] | (h[1] << 8), b = h[2] | (h[3] << 8), n = h[4] | (h[5] << 8);
      return `${NAME_A[a % NAME_A.length]} ${NAME_B[b % NAME_B.length]} ${100 + n % 900}`;
    } catch (_) { return "Empire " + id.slice(0, 4).toUpperCase(); }
  }
  function num(v) { return new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US").format(v); }
  function money(v) {
    const u = [[1e15, lang === "fr" ? " Bd" : " Qa"], [1e12, " T"], [1e9, lang === "fr" ? " Md" : " B"], [1e6, " M"]];
    for (const [d, s] of u) if (v >= d) return "$" + (v / d).toLocaleString(lang === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: 1 }) + s;
    return "$" + num(Math.round(v));
  }
  function dur(s) {
    s = Math.round(s);
    const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    if (d > 0) return `${d} ${lang === "fr" ? "j" : "d"} ${h} h`;
    return `${h} h ${String(m).padStart(2, "0")}`;
  }
  function value(f, b) {
    const t = T[lang];
    switch (b) {
      case "years": return `${num(f.years)} ${t["lb.u.years"]}`;
      case "real": return f.real_s != null ? dur(f.real_s) : "—";
      case "open": return f.open_s != null ? dur(f.open_s) : "—";
      case "hired": return f.hired != null ? num(f.hired) : "—";
      case "rep": return num(f.rep);
      case "cash": return money(f.cash);
    }
  }
  function decode(fields) {
    const o = {};
    for (const k in fields) {
      const v = fields[k];
      o[k] = "integerValue" in v ? Number(v.integerValue) : "doubleValue" in v ? Number(v.doubleValue)
        : "booleanValue" in v ? v.booleanValue : v.stringValue;
    }
    return o;
  }

  function renderTabs() {
    const box = document.getElementById("lb-tabs");
    box.innerHTML = "";
    BOARDS.forEach(b => {
      const el = document.createElement("button");
      el.className = "tab"; el.type = "button"; el.setAttribute("role", "tab");
      el.setAttribute("aria-selected", b.id === board ? "true" : "false");
      el.textContent = T[lang]["lb." + b.id];
      el.addEventListener("click", () => { board = b.id; renderTabs(); loadBoard(); });
      box.appendChild(el);
    });
  }
  async function renderBoard() {
    const list = document.getElementById("lb-list"), t = T[lang];
    document.getElementById("lb-note").textContent = t["lb.note"];
    const c = cache[board];
    if (!c) { list.innerHTML = `<li class="loading">${t["lb.loading"]}</li>`; return; }
    if (c.error) { list.innerHTML = `<li class="empty">${t["lb.error"]}</li>`; return; }
    if (!c.rows.length) { list.innerHTML = `<li class="empty">${t["lb.empty"]}</li>`; return; }
    const items = await Promise.all(c.rows.map(async (r, i) => {
      const li = document.createElement("li");
      if (i < 3) li.className = "m" + (i + 1);
      li.style.animationDelay = (i * 60) + "ms";
      li.innerHTML = `<span class="rk"></span><span class="nm"><span></span><small></small></span><span class="val"></span>`;
      li.querySelector(".rk").textContent = i + 1;
      li.querySelector(".nm span").textContent = await nameFor(r.id);
      const date = r.f.date ? new Date(r.f.date).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", { day: "numeric", month: "short", year: "numeric" }) : "";
      li.querySelector(".nm small").textContent = [date, r.f.v ? "v" + r.f.v : ""].filter(Boolean).join(" · ");
      li.querySelector(".val").textContent = value(r.f, board);
      return li;
    }));
    list.innerHTML = ""; items.forEach(li => list.appendChild(li));
  }
  async function loadBoard() {
    if (cache[board]) return renderBoard();
    renderBoard();
    const b = BOARDS.find(x => x.id === board), id = board;
    try {
      const res = await fetch(FIRESTORE, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "palmares" }],
          orderBy: [{ field: { fieldPath: b.field }, direction: b.asc ? "ASCENDING" : "DESCENDING" }], limit: TOP } }),
      });
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      cache[id] = { rows: data.filter(x => x.document).map(x => ({ id: x.document.name.split("/").pop(), f: decode(x.document.fields || {}) })) };
    } catch (e) { cache[id] = { error: true }; }
    if (id === board) renderBoard();
  }

  // ------------------------------------------------------------ Animations
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  const top = document.getElementById("top");
  const onScroll = () => top.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Le palmarès ne se charge qu'à l'approche de sa section (quotas Firestore)
  const lbo = new IntersectionObserver(es => { if (es[0].isIntersecting) { loadBoard(); lbo.disconnect(); } }, { rootMargin: "400px" });
  lbo.observe(document.getElementById("leaderboard"));

  // Clips : chargés et joués seulement quand ils sont visibles
  const vo = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!reduce) v.play().catch(() => {}); }
    else v.pause();
  }), { threshold: .35 });
  document.querySelectorAll(".clip video").forEach(v => vo.observe(v));

  // Bande-annonce : son à la demande
  const teaser = document.getElementById("teaser"), snd = document.getElementById("sound");
  if (reduce) { teaser.removeAttribute("autoplay"); teaser.pause(); }
  snd.addEventListener("click", () => {
    teaser.muted = !teaser.muted;
    if (!teaser.muted) { teaser.currentTime = 0; teaser.play().catch(() => {}); }
    snd.classList.toggle("playing", !teaser.muted);
  });

  // Téléphone qui suit légèrement la souris
  const phone = document.querySelector(".tilt");
  if (!reduce && matchMedia("(hover: hover)").matches) {
    addEventListener("mousemove", e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      phone.style.transform = `perspective(1200px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
    }, { passive: true });
  }

  // Galerie glissable à la souris
  const strip = document.getElementById("strip");
  let down = false, sx = 0, sl = 0, moved = false;
  strip.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = strip.scrollLeft; });
  addEventListener("pointermove", e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; strip.classList.add("dragging"); } strip.scrollLeft = sl - dx; });
  addEventListener("pointerup", () => { down = false; strip.classList.remove("dragging"); });

  // Ciel étoilé doré, très discret
  const cv = document.getElementById("stars"), cx = cv.getContext("2d");
  let stars = [], W = 0, H = 0;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(W * H / 9000);
    stars = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .2,
      p: Math.random() * Math.PI * 2, s: Math.random() * .6 + .2, g: Math.random() < .18 }));
  }
  function draw(t) {
    cx.clearRect(0, 0, W, H);
    const off = scrollY * .05;
    for (const s of stars) {
      const a = .25 + .55 * (0.5 + 0.5 * Math.sin(s.p + t * .001 * s.s));
      cx.fillStyle = s.g ? `rgba(240,205,120,${a})` : `rgba(200,215,255,${a * .8})`;
      cx.beginPath(); cx.arc(s.x, ((s.y - off * s.s) % H + H) % H, s.r, 0, 6.283); cx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  addEventListener("resize", resize); resize(); requestAnimationFrame(draw);

  applyLang();
})();
