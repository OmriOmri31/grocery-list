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
  const LS_ORDERS = "omri-grocery-orders-v1";
  const LS_FLAGS = "omri-grocery-flags-v1";
  const MAX_ORDERS = 20;
  const IDB_NAME = "omri-grocery";
  const IDB_STORE = "kv";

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

  function idbOpen() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbSet(key, val) {
    try {
      const db = await idbOpen();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(val, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch (_) {}
  }

  async function idbGet(key) {
    try {
      const db = await idbOpen();
      const val = await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      db.close();
      return val;
    } catch {
      return undefined;
    }
  }

  let state = loadJson(LS_LIST, { items: [], startedAt: null, createdAt: Date.now() });
  if (!state || !Array.isArray(state.items)) state = { items: [], startedAt: null, createdAt: Date.now() };
  let history = loadJson(LS_HIST, {});
  if (!history || typeof history !== "object") history = {};
  let orders = loadJson(LS_ORDERS, []);
  if (!Array.isArray(orders)) orders = [];
  let flags = loadJson(LS_FLAGS, {});
  if (!flags || typeof flags !== "object") flags = {};

  function persist() {
    saveJson(LS_LIST, state);
    idbSet(LS_LIST, state);
  }
  function persistHist() {
    saveJson(LS_HIST, history);
    idbSet(LS_HIST, history);
  }
  function persistOrders() {
    saveJson(LS_ORDERS, orders);
    idbSet(LS_ORDERS, orders);
  }
  function persistFlags() {
    saveJson(LS_FLAGS, flags);
    idbSet(LS_FLAGS, flags);
  }

  function hasLocalData() {
    return !!(
      localStorage.getItem(LS_LIST) ||
      localStorage.getItem(LS_ORDERS) ||
      localStorage.getItem(LS_HIST)
    );
  }

  async function restoreFromIdbIfNeeded() {
    if (hasLocalData()) return;
    const [s, h, o, f] = await Promise.all([
      idbGet(LS_LIST),
      idbGet(LS_HIST),
      idbGet(LS_ORDERS),
      idbGet(LS_FLAGS),
    ]);
    // Import or another tab may have written to localStorage while we waited.
    if (hasLocalData()) return;
    let changed = false;
    if (s && Array.isArray(s.items) && s.items.length) { state = s; changed = true; }
    if (h && typeof h === "object" && Object.keys(h).length) { history = h; changed = true; }
    if (Array.isArray(o) && o.length) { orders = o; changed = true; }
    if (f && typeof f === "object") { flags = f; persistFlags(); }
    if (changed) {
      persist();
      persistHist();
      persistOrders();
      render();
    }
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
      if (!opts.silent) toast("עודכן הכמות של " + existing.name);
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
    if (!opts.skipRemember) remember(item);
    persist();
    render();
    return item;
  }

  function snapshotItems() {
    return state.items.map((it) => ({
      name: it.name,
      emoji: it.emoji,
      cat: it.cat,
      qty: it.qty || 1,
    }));
  }

  function saveCurrentOrder() {
    if (!state.items.length) return null;
    if (state.orderSaved) return orders[0] || null;
    const order = {
      id: uid(),
      completedAt: Date.now(),
      durationMs: Date.now() - (state.startedAt || state.createdAt || Date.now()),
      items: snapshotItems(),
    };
    orders.unshift(order);
    if (orders.length > MAX_ORDERS) orders = orders.slice(0, MAX_ORDERS);
    state.orderSaved = true;
    persist();
    persistOrders();
    return order;
  }

  function applyOrder(order, mode) {
    if (!order || !order.items || !order.items.length) return;
    if (mode === "replace") {
      state = {
        items: order.items.map((it) => ({
          id: uid(),
          name: it.name,
          emoji: it.emoji || guessEmoji(it.name, it.cat || "other"),
          cat: it.cat || guessCategory(it.name),
          qty: it.qty || 1,
          checked: false,
          custom: !productByName(it.name),
        })),
        startedAt: null,
        createdAt: Date.now(),
        orderSaved: false,
      };
      persist();
      render();
    } else {
      for (const it of order.items) {
        addItem(it.name, {
          qty: it.qty || 1,
          emoji: it.emoji,
          cat: it.cat,
          silent: true,
        });
      }
    }
    toast("מילאנו את הרשימה");
  }

  let pendingOrder = null;

  function requestRefill(order) {
    if (!order) return;
    closeSheet("ordersSheet");
    if (!state.items.length) {
      applyOrder(order, "replace");
      return;
    }
    pendingOrder = order;
    openSheet("mergeSheet");
  }

  function suggestions(q) {
    const f = foldHe(q);
    if (!f) {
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
  const finishBtn = $("#finishTrip");
  const doneEl = $("#done");
  const toastEl = $("#toast");
  let activeIdx = -1;
  let currentSuggestions = [];

  function aisleName(id) {
    return (AISLE_MAP[id] || AISLE_MAP.other).name;
  }

  function formatHeDate(ts) {
    const d = new Date(ts);
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startThat = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const diff = Math.round((startToday - startThat) / 86400000);
    if (diff === 0) return "היום";
    if (diff === 1) return "אתמול";
    return d.toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" });
  }

  function orderPreview(order) {
    const items = order.items || [];
    const shown = items.slice(0, 4).map((it) => (it.emoji ? it.emoji + " " : "") + it.name);
    const more = items.length > 4 ? " ועוד" : "";
    const n = items.length;
    const count = n === 1 ? "פריט אחד" : n + " פריטים";
    return count + " · " + shown.join(", ") + more;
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
        <span class="meta"><div class="name">הוסף «${escapeHtml(q)}»</div><div class="sub">${escapeHtml(aisleName(cat))} · פריט שלכם</div></span>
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

  function renderEmptyRefill() {
    const box = $("#emptyRefill");
    if (!orders.length) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    box.hidden = false;
    box.innerHTML = `
      <button type="button" class="btn-primary" id="emptyLast">כמו בפעם הקודמת</button>
      <button type="button" class="btn-secondary" id="emptyOrders">הזמנות קודמות</button>
    `;
    $("#emptyLast").addEventListener("click", () => requestRefill(orders[0]));
    $("#emptyOrders").addEventListener("click", () => openOrders());
  }

  function render() {
    const items = sortedItems();
    const total = items.length;
    const checked = items.filter((i) => i.checked).length;
    countEl.textContent = total ? `${checked} מתוך ${total}` : "הרשימה ריקה";
    barEl.style.width = total ? Math.round((checked / total) * 100) + "%" : "0%";
    clearCheckedBtn.disabled = checked === 0;
    finishBtn.hidden = total === 0;

    if (!total) {
      emptyEl.hidden = false;
      listEl.innerHTML = "";
      doneEl.classList.remove("show");
      renderEmptyRefill();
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

  finishBtn.addEventListener("click", () => {
    showDone();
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
    saveCurrentOrder();
    const total = state.items.length;
    const start = state.startedAt || state.createdAt || Date.now();
    const dur = formatDuration(Date.now() - start);
    $("#doneStats").innerHTML = `${total} פריטים ברשימה<br>זמן קניות: ${escapeHtml(dur)}<br>ההזמנה נשמרה בטלפון`;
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
  });

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function openSheet(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = false;
  }
  function closeSheet(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  document.addEventListener("click", (e) => {
    const closer = e.target.closest("[data-close]");
    if (closer) closeSheet(closer.getAttribute("data-close"));
    if (e.target.classList.contains("overlay")) e.target.hidden = true;
  });

  function renderOrdersList() {
    const box = $("#ordersList");
    $("#refillLast").hidden = orders.length === 0;
    if (!orders.length) {
      box.innerHTML = `<div class="orders-empty">עדיין אין הזמנות שמורות. כשסיימתם לקנות, ההזמנה תופיע כאן.</div>`;
      return;
    }
    box.innerHTML = orders
      .map((o) => {
        return `<div class="order-card" data-oid="${o.id}">
          <button type="button" class="meta" data-use="${o.id}">
            <span class="when">${escapeHtml(formatHeDate(o.completedAt))}</span>
            <span class="preview">${escapeHtml(orderPreview(o))}</span>
          </button>
          <button type="button" class="order-del" data-del="${o.id}" aria-label="מחיקת הזמנה">×</button>
        </div>`;
      })
      .join("");
  }

  function openOrders() {
    closeSheet("menuSheet");
    renderOrdersList();
    openSheet("ordersSheet");
  }

  $("#refillLast").addEventListener("click", () => requestRefill(orders[0]));
  $("#ordersList").addEventListener("click", (e) => {
    const del = e.target.closest("[data-del]");
    if (del) {
      const id = del.getAttribute("data-del");
      orders = orders.filter((o) => o.id !== id);
      persistOrders();
      renderOrdersList();
      render();
      return;
    }
    const use = e.target.closest("[data-use]");
    if (use) {
      const id = use.getAttribute("data-use");
      requestRefill(orders.find((o) => o.id === id));
    }
  });

  $("#mergeReplace").addEventListener("click", () => {
    closeSheet("mergeSheet");
    if (pendingOrder) applyOrder(pendingOrder, "replace");
    pendingOrder = null;
  });
  $("#mergeAdd").addEventListener("click", () => {
    closeSheet("mergeSheet");
    if (pendingOrder) applyOrder(pendingOrder, "merge");
    pendingOrder = null;
  });

  $("#menuBtn").addEventListener("click", () => {
    $("#menuHome").hidden = isStandalone();
    openSheet("menuSheet");
  });
  $("#menuOrders").addEventListener("click", () => openOrders());
  $("#menuHome").addEventListener("click", () => {
    closeSheet("menuSheet");
    showHomePrompt(true);
  });
  $("#menuTransfer").addEventListener("click", () => {
    closeSheet("menuSheet");
    openTransfer();
  });

  // First-run hint
  if (!flags.hintSeen) {
    $("#hint").hidden = false;
  }
  $("#hintOk").addEventListener("click", () => {
    flags.hintSeen = true;
    persistFlags();
    $("#hint").hidden = true;
    maybeShowHomePrompt();
  });

  function isStandalone() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function isIos() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  function homeStepsHtml() {
    if (isIos()) {
      return `<p><strong>באייפון:</strong> לחצו על כפתור השיתוף (הריבוע עם החץ למעלה), ואז על «הוספה למסך הבית».</p>
              <p>אחר כך לחצו «הוסף». בפעם הבאה האפליקציה תיפתח כמו כל אפליקציה אחרת.</p>`;
    }
    return `<p><strong>באנדרואיד:</strong> לחצו על שלוש הנקודות למעלה, ואז על «הוספה למסך הבית» או «התקנת האפליקציה».</p>
            <p>אחר כך לחצו «הוסף» או «התקן». בפעם הבאה האפליקציה תיפתח בלחיצה אחת.</p>`;
  }

  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = $("#homeInstall");
    if (btn) btn.hidden = false;
  });

  function showHomePrompt(force) {
    if (!force && (isStandalone() || flags.homeDismissed)) return;
    $("#homeSteps").innerHTML = homeStepsHtml();
    $("#homeInstall").hidden = !deferredPrompt;
    openSheet("homeSheet");
  }

  function maybeShowHomePrompt() {
    if (isStandalone() || flags.homeDismissed || flags.homePrompted) return;
    flags.homePrompted = true;
    persistFlags();
    showHomePrompt(true);
  }

  $("#homeDismiss").addEventListener("click", () => closeSheet("homeSheet"));
  $("#homeNever").addEventListener("click", () => {
    flags.homeDismissed = true;
    persistFlags();
    closeSheet("homeSheet");
  });
  $("#homeInstall").addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch (_) {}
    deferredPrompt = null;
    closeSheet("homeSheet");
  });

  // Persist storage
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }

  // Transfer link
  function b64urlEncode(bytes) {
    let bin = "";
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }
  function b64urlDecode(str) {
    const pad = str + "===".slice((str.length + 3) % 4);
    const bin = atob(pad.replace(/-/g, "+").replace(/_/g, "/"));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function compactPayload() {
    return {
      v: 1,
      o: orders.map((o) => ({
        id: o.id,
        t: o.completedAt,
        d: o.durationMs || 0,
        i: (o.items || []).map((it) => [it.name, it.emoji || "", it.cat || "other", it.qty || 1]),
      })),
      h: Object.values(history).map((h) => [h.name, h.emoji || "", h.cat || "other", h.count || 1, h.lastAt || 0]),
    };
  }

  function expandPayload(data) {
    const importedOrders = (data.o || []).map((o) => ({
      id: o.id || uid(),
      completedAt: o.t || Date.now(),
      durationMs: o.d || 0,
      items: (o.i || []).map((it) => ({
        name: it[0],
        emoji: it[1],
        cat: it[2],
        qty: it[3] || 1,
      })),
    }));
    const importedHist = {};
    for (const h of data.h || []) {
      const rec = { name: h[0], emoji: h[1], cat: h[2], count: h[3] || 1, lastAt: h[4] || 0 };
      importedHist[foldHe(rec.name)] = rec;
    }
    return { orders: importedOrders, history: importedHist };
  }

  async function encodePayload(obj) {
    const json = JSON.stringify(obj);
    if (typeof CompressionStream === "function") {
      const stream = new Blob([json]).stream().pipeThrough(new CompressionStream("gzip"));
      const buf = await new Response(stream).arrayBuffer();
      return "z1." + b64urlEncode(buf);
    }
    const bytes = new TextEncoder().encode(json);
    return "u1." + b64urlEncode(bytes);
  }

  async function decodePayload(s) {
    const dot = s.indexOf(".");
    if (dot < 0) throw new Error("bad");
    const kind = s.slice(0, dot);
    const body = s.slice(dot + 1);
    const bytes = b64urlDecode(body);
    let text;
    if (kind === "z1" && typeof DecompressionStream === "function") {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      text = await new Response(stream).text();
    } else if (kind === "u1") {
      text = new TextDecoder().decode(bytes);
    } else {
      throw new Error("bad");
    }
    const data = JSON.parse(text);
    if (!data || data.v !== 1) throw new Error("bad");
    return expandPayload(data);
  }

  function transferUrlFromToken(token) {
    const base = location.origin + location.pathname;
    return base + "#i=" + token;
  }

  async function openTransfer() {
    try {
      const token = await encodePayload(compactPayload());
      const url = transferUrlFromToken(token);
      const field = $("#transferUrl");
      field.value = url;
      const wa = $("#transferWa");
      const text = "הנה הרשימות מאפליקציית הקניות:\n" + url;
      wa.href = "https://wa.me/?text=" + encodeURIComponent(text);
      openSheet("transferSheet");
    } catch (err) {
      toast("לא הצלחנו ליצור קישור. נסו שוב.");
    }
  }

  $("#transferShare").addEventListener("click", async () => {
    const url = $("#transferUrl").value;
    if (!url) return;
    const payload = {
      title: "רשימת קניות",
      text: "הנה הרשימות מאפליקציית הקניות",
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast("הקישור הועתק. אפשר לשלוח אותו ב־WhatsApp.");
    } catch {
      $("#transferUrl").select();
      toast("העתיקו את הקישור למעלה.");
    }
  });

  $("#transferCopy").addEventListener("click", async () => {
    const url = $("#transferUrl").value;
    try {
      await navigator.clipboard.writeText(url);
      toast("הקישור הועתק");
    } catch {
      $("#transferUrl").select();
      toast("העתיקו את הקישור למעלה.");
    }
  });

  let pendingImport = null;

  function clearHash() {
    try {
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    } catch (_) {
      try { location.hash = ""; } catch (__) {}
    }
  }

  async function checkIncomingTransfer() {
    const hash = location.hash || "";
    if (!hash.startsWith("#i=")) return;
    const token = hash.slice(3);
    if (!token) return;
    try {
      pendingImport = await decodePayload(token);
      const n = (pendingImport.orders || []).length;
      const lead = n
        ? `מצאנו ${n === 1 ? "הזמנה אחת" : n + " הזמנות"} להעברה לטלפון הזה. לייבא אותן לכאן?`
        : "מצאנו רשימות קניות להעברה לטלפון הזה. לייבא אותן לכאן?";
      $("#importLead").textContent = lead;
      openSheet("importSheet");
    } catch {
      clearHash();
      toast("הקישור לא תקין, או שהנתונים חסרים.");
    }
  }

  function mergeImported(data) {
    const seen = new Set(orders.map((o) => o.id));
    const incoming = (data.orders || []).filter((o) => o.id && !seen.has(o.id));
    orders = [...incoming, ...orders]
      .sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0))
      .slice(0, MAX_ORDERS);
    for (const [k, rec] of Object.entries(data.history || {})) {
      const prev = history[k];
      if (!prev) history[k] = rec;
      else {
        history[k] = {
          ...prev,
          count: Math.max(prev.count || 0, rec.count || 0),
          lastAt: Math.max(prev.lastAt || 0, rec.lastAt || 0),
          name: rec.name || prev.name,
          emoji: rec.emoji || prev.emoji,
          cat: rec.cat || prev.cat,
        };
      }
    }
    persistOrders();
    persistHist();
  }

  $("#importYes").addEventListener("click", () => {
    try {
      if (pendingImport) mergeImported(pendingImport);
      toast("הרשימות יובאו לטלפון הזה");
    } finally {
      pendingImport = null;
      closeSheet("importSheet");
      render();
      clearHash();
    }
  });
  $("#importNo").addEventListener("click", () => {
    pendingImport = null;
    closeSheet("importSheet");
    clearHash();
  });

  render();
  restoreFromIdbIfNeeded().finally(() => { checkIncomingTransfer(); });

  if ("serviceWorker" in navigator) {
    const isLocal = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (isLocal) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }
})();
