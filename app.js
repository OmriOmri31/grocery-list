/* רשימת קניות */
(function () {
  "use strict";

  const AISLES = [
    { id: "produce", name: "פירות וירקות", emoji: "🥬" },
    { id: "bakery", name: "מאפייה", emoji: "🍞" },
    { id: "dairy", name: "מוצרי חלב וביצים", emoji: "🥛" },
    { id: "meat", name: "בשר ודגים", emoji: "🥩" },
    { id: "frozen", name: "קפואים", emoji: "❄️" },
    { id: "pantry", name: "מזווה ויבשים", emoji: "🍝" },
    { id: "spices", name: "תבלינים ורטבים", emoji: "🧂" },
    { id: "snacks", name: "חטיפים ומתוקים", emoji: "🍫" },
    { id: "drinks", name: "משקאות", emoji: "🥤" },
    { id: "baby", name: "תינוקות", emoji: "🍼" },
    { id: "cleaning", name: "ניקיון", emoji: "🧹" },
    { id: "toiletries", name: "טואלטיקה", emoji: "🧴" },
    { id: "other", name: "אחר", emoji: "🛒" },
  ];
  const AISLE_INDEX = Object.fromEntries(AISLES.map((a, i) => [a.id, i]));
  const AISLE_MAP = Object.fromEntries(AISLES.map((a) => [a.id, a]));

  const LS_LIST = "omri-grocery-list-v1";
  const LS_HIST = "omri-grocery-history-v1";

  const GUESS = [
    { cat: "produce", keys: ["עגבנ","מלפפון","פלפל","בצל","שום","תפוח אדמ","בטט","גזר","כרוב","חס","חסה","רוקט","תרד","ברוקול","כרובית","קישוא","חציל","תירס","פטרי","פטריות","סלרי","כריש","צנון","סלק","דלעת","דלור","ארטישוק","במי","קולורבי","שומר","נבט","ג'ינג","גינגר","פטרוזיל","כוסבר","שמיר","בזיליק","נענע","אבוקד","בננ","תפוז","קלמנטינ","מנדרינ","אשכולית","לימון","ליים","ענב","אבטיח","מלון","תות","אוכמני","פטל","דובדב","אפרסק","נקטרינ","שזיף","אגס","קיווי","אננס","מנגו","רימון","תמר","תאנ","משמש","גויאב","פפאי","שסק","פומל","פסיפלור","ליצ","חבוש","אפרסמון","קוקוס","תפוח","ירק","פרי ","פירות","ירקות"] },
    { cat: "bakery", keys: ["לחם","חלה","פית","פיתה","לאפ","בגט","לחמני","קרואסון","עוג","בייגל","קרקר","מצה","מצות","בורקס","מלאווח","ג'חנון","גחנון","בצק","רוגלך","סופגני"] },
    { cat: "dairy", keys: ["חלב","קוטג","לבן","יוגורט","שמנת","גבינ","מוצרל","פטה","בולגר","צפתית","גאוד","פרמזן","לאבנה","חמאה","מרגרינ","ביצ","קצפת","ריקוט","מסקרפונ","שוקו","מעדן","אשל"] },
    { cat: "meat", keys: ["עוף","חזה","שוק","כנפ","הודו","בקר","סינט","אנטריקוט","המבורגר","טחון","כבש","שניצל","נקניק","סלמי","פסטרמ","בייקון","סלמון","טונה","דג","דגים","לברק","דניס","אמנון","סרדין","שרימפ","כבד","שווארמ","קבב","בשר"] },
    { cat: "frozen", keys: ["קפוא","גליד","ארטיק","צ'יפס קפוא","צ’יפס קפוא"] },
    { cat: "snacks", keys: ["במבה","ביסלי","צ'יפס","צ’יפס","פופקורן","שוקולד","וופל","ביסקוויט","מסטיק","סוכרי","חלבה","גרעין","גרעינ","חטיף","פריכי","אפרופו","קליק","כיף כף","טעמי","אוראו"] },
    { cat: "spices", keys: ["מלח","פלפל שחור","פפריק","כמון","כורכום","קינמון","זעתר","אורגנו","דפנה","צ'ילי","צ’ילי","קטשופ","מיונז","חרדל","סויה","חומץ","ברביקיו","פסטו","עמבה","סחוג","חריסה","בהרט","אבקת מרק","קוביות מרק","טבסקו","תבלין","רוטב"] },
    { cat: "pantry", keys: ["אורז","פסטה","ספגטי","פנה","קוסקוס","בורגול","קינואה","פתית","עדש","חומוס","שעועית","טחינה","פלאפל","שמן","קמח","סוכר","דבש","ריבה","ממרח","חמאת בוטנ","שימור","זית","חמוצ","שיבולת","קורנפלקס","גרנול","פירור","אבקת אפי","סודה לשתי","שמרים","נודלס","אטרי","רסק","סילאן","שומשום","שקדים","קשיו","אגוז","פיסטוק","צימוק","חמוציות","פיצוח","קפה","תה","קקאו"] },
    { cat: "drinks", keys: ["מים","סודה","קולה","מוגז","מיץ","לימונד","אייס","ביר","יין","אנרגי","ספרייט"] },
    { cat: "baby", keys: ["חיתול","תינוק","מטרנה","סימילאק","מחית","דייס","בקבוק","מוצץ","החתלה"] },
    { cat: "cleaning", keys: ["סבון כלים","כביסה","אקונומיק","ניקוי","רצפ","נייר סופג","נייר טואלט","אשפה","ספוג","מטלית","מטהר","חלונות","כפפ","ניילון","אלומיניום","נייר אפי","שקיות","סחבה","מברשת"] },
    { cat: "toiletries", keys: ["שמפו","מרכך","סבון","משחת שינ","מברשת שינ","דנטל","דאודורנט","קרם","תחליב","גילוח","צמר גפן","אוזנ","טישו","תחבוש","מי פה","ג'ל רחצה","חיטוי","פלסטר","הגנה","מגני"] },
  ];

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

  function foldHe(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/ך/g, "כ")
      .replace(/ם/g, "מ")
      .replace(/ן/g, "נ")
      .replace(/ף/g, "פ")
      .replace(/ץ/g, "צ")
      .replace(/["״׳'`.,_\-–—]/g, "")
      .replace(/\s+/g, " ");
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  function uid() {
    return "i" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  }

  function guessCategory(name) {
    const f = foldHe(name);
    for (const g of GUESS) {
      if (g.keys.some((k) => f.includes(foldHe(k)))) return g.cat;
    }
    return "other";
  }

  function guessEmoji(name, cat) {
    const f = foldHe(name);
    const found = PRODUCTS.find((p) => foldHe(p.name) === f);
    if (found) return found.emoji;
    return (AISLE_MAP[cat] || AISLE_MAP.other).emoji;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  let state = loadJson(LS_LIST, { items: [], startedAt: null, createdAt: Date.now() });
  if (!state || !Array.isArray(state.items)) state = { items: [], startedAt: null, createdAt: Date.now() };
  let history = loadJson(LS_HIST, {});
  if (!history || typeof history !== "object") history = {};

  function persist() {
    saveJson(LS_LIST, state);
  }
  function persistHist() {
    saveJson(LS_HIST, history);
  }

  function remember(item) {
    const key = foldHe(item.name);
    if (!key) return;
    const prev = history[key] || { name: item.name, emoji: item.emoji, cat: item.cat, count: 0 };
    prev.count += 1;
    prev.lastAt = Date.now();
    prev.name = item.name;
    prev.emoji = item.emoji;
    prev.cat = item.cat;
    history[key] = prev;
    persistHist();
  }

  function productByName(name) {
    const f = foldHe(name);
    return PRODUCTS.find((p) => foldHe(p.name) === f) || null;
  }

  function addItem(name, opts = {}) {
    name = String(name || "").trim();
    if (!name) return;
    const existing = state.items.find((it) => foldHe(it.name) === foldHe(name));
    if (existing) {
      existing.qty = (existing.qty || 1) + (opts.qty || 1);
      persist();
      render();
      toast("עודכן הכמות של " + existing.name);
      return existing;
    }
    const catalog = productByName(name);
    const custom = !catalog;
    const cat = catalog ? catalog.cat : (opts.cat || guessCategory(name));
    const emoji = catalog ? catalog.emoji : (opts.emoji || guessEmoji(name, cat));
    const item = {
      id: uid(),
      name: catalog ? catalog.name : name,
      emoji,
      cat,
      qty: opts.qty || 1,
      checked: false,
      custom,
    };
    state.items.push(item);
    remember(item);
    persist();
    render();
    return item;
  }

  function suggestions(q) {
    const f = foldHe(q);
    if (!f) {
      // show frequent past purchases when focused with empty query
      return Object.values(history)
        .sort((a, b) => b.count - a.count || b.lastAt - a.lastAt)
        .slice(0, 8)
        .map((h) => ({ ...h, fromHistory: true }));
    }
    const histMatches = Object.values(history)
      .filter((h) => foldHe(h.name).includes(f))
      .sort((a, b) => b.count - a.count)
      .map((h) => ({ ...h, fromHistory: true }));

    const prefix = [];
    const mid = [];
    for (const p of PRODUCTS) {
      const n = foldHe(p.name);
      if (n === f || n.startsWith(f)) prefix.push(p);
      else if (n.includes(f)) mid.push(p);
    }
    const seen = new Set();
    const out = [];
    for (const item of [...histMatches, ...prefix, ...mid]) {
      const k = foldHe(item.name);
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(item);
      if (out.length >= 10) break;
    }
    return out;
  }

  // DOM
  const input = $("#search");
  const suggestEl = $("#suggest");
  const listEl = $("#list");
  const emptyEl = $("#empty");
  const countEl = $("#count");
  const barEl = $("#barFill");
  const clearCheckedBtn = $("#clearChecked");
  const doneEl = $("#done");
  const toastEl = $("#toast");
  let activeIdx = -1;
  let currentSuggestions = [];

  function aisleName(id) {
    return (AISLE_MAP[id] || AISLE_MAP.other).name;
  }

  function renderSuggestions() {
    const q = input.value.trim();
    currentSuggestions = suggestions(q);
    activeIdx = -1;
    const exact = currentSuggestions.some((s) => foldHe(s.name) === foldHe(q));
    let html = "";
    if (!q && currentSuggestions.length === 0) {
      suggestEl.classList.remove("open");
      suggestEl.innerHTML = "";
      return;
    }
    if (!q && currentSuggestions.length) {
      html += `<div class="empty-hint">קניות קודמות</div>`;
    }
    currentSuggestions.forEach((s, i) => {
      const sub = aisleName(s.cat);
      const freq = s.fromHistory && s.count ? `<span class="freq">${s.count}×</span>` : "";
      html += `<button type="button" class="opt" data-i="${i}" role="option">
        <span class="emo">${s.emoji}</span>
        <span class="meta"><div class="name">${escapeHtml(s.name)}</div><div class="sub">${escapeHtml(sub)}</div></span>
        ${freq}
      </button>`;
    });
    if (q && !exact) {
      const cat = guessCategory(q);
      html += `<button type="button" class="opt custom-opt" data-custom="1" role="option">
        <span class="emo">➕</span>
        <span class="meta"><div class="name">הוסף «${escapeHtml(q)}»</div><div class="sub">${escapeHtml(aisleName(cat))} · פריט מותאם</div></span>
      </button>`;
    }
    if (!html) {
      suggestEl.classList.remove("open");
      suggestEl.innerHTML = "";
      return;
    }
    suggestEl.innerHTML = html;
    suggestEl.classList.add("open");
  }

  function closeSuggest() {
    suggestEl.classList.remove("open");
    activeIdx = -1;
  }

  function highlight() {
    $$(".opt", suggestEl).forEach((el, i) => el.classList.toggle("active", i === activeIdx));
    const el = $$(".opt", suggestEl)[activeIdx];
    if (el) el.scrollIntoView({ block: "nearest" });
  }

  function pickSuggestion(i, isCustom) {
    const q = input.value.trim();
    if (isCustom) {
      addItem(q);
    } else if (currentSuggestions[i]) {
      addItem(currentSuggestions[i].name, currentSuggestions[i]);
    }
    input.value = "";
    closeSuggest();
    input.focus();
  }

  input.addEventListener("input", renderSuggestions);
  input.addEventListener("focus", renderSuggestions);
  input.addEventListener("keydown", (e) => {
    const opts = $$(".opt", suggestEl);
    if (e.key === "ArrowDown") {
      if (!suggestEl.classList.contains("open")) renderSuggestions();
      e.preventDefault();
      activeIdx = Math.min(opts.length - 1, activeIdx + 1);
      highlight();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIdx = Math.max(0, activeIdx - 1);
      highlight();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIdx >= 0 && opts[activeIdx]) {
        const isCustom = opts[activeIdx].dataset.custom === "1";
        const i = Number(opts[activeIdx].dataset.i || -1);
        pickSuggestion(i, isCustom);
      } else if (input.value.trim()) {
        addItem(input.value.trim());
        input.value = "";
        closeSuggest();
      }
    } else if (e.key === "Escape") {
      closeSuggest();
    }
  });

  suggestEl.addEventListener("mousedown", (e) => {
    const btn = e.target.closest(".opt");
    if (!btn) return;
    e.preventDefault();
    pickSuggestion(Number(btn.dataset.i || -1), btn.dataset.custom === "1");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-block")) closeSuggest();
  });

  $("#addBtn").addEventListener("click", () => {
    const q = input.value.trim();
    if (!q) {
      input.focus();
      renderSuggestions();
      return;
    }
    addItem(q);
    input.value = "";
    closeSuggest();
    input.focus();
  });

  function sortedItems() {
    const copy = state.items.slice();
    copy.sort((a, b) => {
      const ca = AISLE_INDEX[a.cat] ?? 99;
      const cb = AISLE_INDEX[b.cat] ?? 99;
      if (ca !== cb) return ca - cb;
      if (a.checked !== b.checked) return a.checked ? 1 : -1;
      return a.name.localeCompare(b.name, "he");
    });
    return copy;
  }

  function render() {
    const items = sortedItems();
    const total = items.length;
    const checked = items.filter((i) => i.checked).length;
    countEl.textContent = total ? `${checked} מתוך ${total}` : "הרשימה ריקה";
    barEl.style.width = total ? Math.round((checked / total) * 100) + "%" : "0%";
    clearCheckedBtn.disabled = checked === 0;

    if (!total) {
      emptyEl.hidden = false;
      listEl.innerHTML = "";
      doneEl.classList.remove("show");
      return;
    }
    emptyEl.hidden = true;

    const groups = [];
    let current = null;
    for (const it of items) {
      const cat = AISLE_MAP[it.cat] ? it.cat : "other";
      if (!current || current.id !== cat) {
        current = { id: cat, items: [] };
        groups.push(current);
      }
      current.items.push(it);
    }

    listEl.innerHTML = groups
      .map((g) => {
        const meta = AISLE_MAP[g.id];
        const rows = g.items
          .map((it) => {
            return `<div class="item${it.checked ? " checked" : ""}" data-id="${it.id}">
              <button type="button" class="check" data-act="toggle" aria-label="סימון ${escapeHtml(it.name)}">✓</button>
              <button type="button" class="item-main" data-act="toggle">
                <span class="item-emo">${it.emoji}</span>
                <span class="item-name">${escapeHtml(it.name)}</span>
              </button>
              <div class="qty">
                <button type="button" data-act="dec" aria-label="החסר">−</button>
                <span class="n">${it.qty || 1}</span>
                <button type="button" data-act="inc" aria-label="הוסף">+</button>
              </div>
              <button type="button" class="remove" data-act="del" aria-label="הסר">×</button>
            </div>`;
          })
          .join("");
        return `<section class="cat-block" data-cat="${g.id}">
          <div class="cat-head"><span class="ch-emo">${meta.emoji}</span> ${escapeHtml(meta.name)}</div>
          ${rows}
        </section>`;
      })
      .join("");

    if (total > 0 && checked === total) {
      const already = doneEl.classList.contains("show");
      if (!already) showDone();
    } else doneEl.classList.remove("show");
  }

  listEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const row = btn.closest(".item");
    if (!row) return;
    const item = state.items.find((i) => i.id === row.dataset.id);
    if (!item) return;
    const act = btn.dataset.act;
    if (act === "toggle") {
      item.checked = !item.checked;
      if (item.checked && !state.startedAt) state.startedAt = Date.now();
    } else if (act === "inc") {
      item.qty = (item.qty || 1) + 1;
    } else if (act === "dec") {
      item.qty = Math.max(1, (item.qty || 1) - 1);
    } else if (act === "del") {
      state.items = state.items.filter((i) => i.id !== item.id);
    }
    persist();
    render();
  });

  clearCheckedBtn.addEventListener("click", () => {
    state.items = state.items.filter((i) => !i.checked);
    persist();
    render();
  });

  function formatDuration(ms) {
    const s = Math.max(1, Math.round(ms / 1000));
    if (s < 60) return `${s} שניות`;
    const m = Math.floor(s / 60);
    const rem = s % 60;
    if (m < 60) {
      if (rem === 0) return m === 1 ? "דקה אחת" : `${m} דקות`;
      return `${m} דקות ו־${rem} שניות`;
    }
    const h = Math.floor(m / 60);
    const rm = m % 60;
    if (rm === 0) return h === 1 ? "שעה אחת" : `${h} שעות`;
    return `${h} שעות ו־${rm} דקות`;
  }

  function showDone() {
    const total = state.items.length;
    const start = state.startedAt || state.createdAt || Date.now();
    const dur = formatDuration(Date.now() - start);
    $("#doneStats").innerHTML = `${total} פריטים ברשימה<br>זמן קניות: ${escapeHtml(dur)}`;
    doneEl.classList.add("show");
    spawnConfetti();
  }

  function spawnConfetti() {
    const box = $("#confetti");
    box.innerHTML = "";
    const emojis = ["🎉", "🥬", "🍞", "🧀", "🛒", "✨", "🍊", "🥛", "🍪", "🥦"];
    for (let i = 0; i < 22; i++) {
      const s = document.createElement("span");
      s.textContent = emojis[i % emojis.length];
      s.style.right = Math.random() * 100 + "%";
      s.style.animationDuration = 2.2 + Math.random() * 2 + "s";
      s.style.animationDelay = Math.random() * 0.8 + "s";
      s.style.fontSize = 1 + Math.random() * 1.1 + "rem";
      box.appendChild(s);
    }
  }

  $("#newList").addEventListener("click", () => {
    state = { items: [], startedAt: null, createdAt: Date.now() };
    persist();
    doneEl.classList.remove("show");
    render();
    input.focus();
  });

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  render();

  if ("serviceWorker" in navigator) {
    const isLocal = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (isLocal) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }
})();
