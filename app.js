/* ===========================================================================
   PowerConfig — mobile.

   A second front end over the same configuration as the desktop build. It is
   GENERATED-adjacent: schema.js comes from the desktop's ConfigSchema.cpp, so
   the sections, controls and prices cannot drift apart from it. What is written
   by hand here is only what a phone needs and a desktop does not -- one
   scrolling column, touch targets, and formatting driven by the fields rather
   than by a keyboard.

   Deliberately NOT here: the logging, the timed task, the surveys. This is the
   ordering experience, for showing what it would look like on a phone. Mixing
   phone and desktop sessions into one dataset would confound every metric, so
   the instrument is not duplicated until that is decided.
   =========================================================================== */

(function () {
  "use strict";

  const MONEY = window.MONEY;

  // The two controls whose options are TOPPINGS, and therefore the only ones the
  // three-included rule applies to. Same pair as the desktop's
  // toppingControlKeys().
  const TOPPING_CONTROLS = ["meats", "veg"];

  // How many columns a choice group gets. The desktop lays these out side by
  // side and a phone can too -- stacked, each of these was costing a screen.
  const LAYOUT = {
    ovenType:       "grid2",   // conveyor / stone, then wood-fired / gas
    boxStyle:       "row3",    // standard / insulated / eco
    presentation:   "row3",
    deliveryWindow: "row4",    // ASAP / 30 / 60 / 90
    friesSize:      "row3",
    drizzle:        "row3",
    sauceSpread:    "row3",    // whole pie / left / right
    herbs:          "row3",    // nine short names, three to a row
    cutStyle:       "row3",    // six cuts, two rows of three
    cheesePrimary:  "grid2",
  };

  // Which controls are drawn as a wheel. A wheel can only land on the values
  // its band words describe, so "snapping" is not a behaviour bolted on -- it is
  // the shape of the control. That matters because most of these scales are NOT
  // continuous: sauce heat is Not spicy / Mild / Medium / Hot / Very hot /
  // Extreme, and there is nothing between Hot and Very hot. A slider let a
  // participant land on 63, a value with no meaning and no band word.
  //
  // Every slider and dial in the schema carries bands, so every one of them is
  // a wheel.
  function hasBands(control) {
    return (control.kind === "slider" || control.kind === "dial")
           && (control.bands || []).length > 0;
  }

  // Controls that share a row. The three spice levels were three full-width
  // sliders, one per line, for three small numbers -- the same waste the desktop
  // had before its own row layout.
  const INLINE = {
    saltLevel: "spice", pepperLevel: "spice", chiliLevel: "spice",
    // SAME row name: they are two short wheels and belong on one line. Giving
    // them different names put them on two lines, which is what was reported.
    doughThickness: "doughqty", quantity: "doughqty",
  };

  // Groups where the price goes UNDER the name rather than beside it. The names
  // are long enough that the price was pushing them onto a second line, and a
  // two-line title in a two-column grid is what made the panel look ragged.
  const STACKED = { meats: true, veg: true, oils: true, drizzle: true };

  // Controls drawn as a WHEEL: one value visible, turned by dragging it up or
  // down. The positions are the control's own band words, so the wheel cannot
  // offer a value the words do not describe -- six positions, six meanings.
  // The spice levels also share a row, which is separate from being a wheel.

  // The combo's parts are not drawn until the combo is switched on. They used to
  // be on the page but greyed, which meant scrolling past three dead controls to
  // reach the next section -- on a phone, that is half a screen of nothing.
  const COMBO_PARTS = ["friesSize", "comboDrink", "comboDip"];

  // The card fields are collapsed away unless paying by card. Same reasoning as
  // the combo: on a phone, four dead inputs are half a screen of nothing to
  // scroll past. Credit card is the default, so it opens expanded.
  const CARD_PARTS = ["cardType", "cardName", "cardNumber", "cardExpiry", "cardCvc"];
  const COMBO_SECTION = "combo";

  // -------------------------------------------------------------------------
  //  state
  // -------------------------------------------------------------------------
  const state = {
    sel: {},        // controlKey -> optionKey            (radio, combo)
    multi: {},      // controlKey -> { optionKey: count }  (checks, multiQty)
    val: {},        // controlKey -> int                   (slider, dial, spin)
    text: {},       // controlKey -> string                (line)
    order: [],      // toppings in the order they were CHOSEN
  };

  const isToppingControl = k => TOPPING_CONTROLS.indexOf(k) >= 0;
  const isComboPart = k => (window.SCHEMA.find(s => s.key === COMBO_SECTION) || {})
        .controls.some(c => c.key === k) && k !== "comboEnabled";

  const comboOn = () => (state.multi["comboEnabled"] || {}).on ? true : false;

  // The HALAL switch. Without this the checkbox was decorative: on the desktop
  // it removes pork from the list and renames the meats that have a halal
  // version, and a mobile build that only draws the tick would be claiming a
  // rule it does not enforce.
  const halalOn = () => (state.multi["halalMode"] || {}).halal ? true : false;

  // -------------------------------------------------------------------------
  //  money -- mirrors the desktop's OrderModel
  // -------------------------------------------------------------------------
  const round2 = v => Math.round(v * 100) / 100;

  function money(v) { return "$" + v.toFixed(2); }

  function optionPrice(controlKey, optionKey) {
    for (const s of window.SCHEMA) {
      for (const c of s.controls) {
        if (c.key !== controlKey) continue;
        const o = c.options.find(o => o.key === optionKey);
        if (o) return o.price;
      }
    }
    return 0;
  }

  function controlOf(key) {
    for (const s of window.SCHEMA)
      for (const c of s.controls)
        if (c.key === key) return c;
    return null;
  }

  // Which band the value is in. A band carries both the WORDS ("Double · 2x
  // the base") and, where the control charges, the money -- so showing only the
  // number, as the first mobile build did, hid what the number meant.
  function bandOf(key) {
    const c = controlOf(key);
    if (!c || !c.bands || !c.bands.length) return null;
    const v = state.val[key];
    if (v === undefined || v === null) return null;
    let found = null;
    for (const b of c.bands) if (v >= b.from) found = b;
    return found;
  }

  function bandPrice(key) {
    if (!controlEnabled(key)) return 0;
    const b = bandOf(key);
    return b ? b.price : 0;
  }

  function selectionPrice(key) {
    if (!controlEnabled(key)) return 0;
    const o = state.sel[key];
    return o ? optionPrice(key, o) : 0;
  }

  function multiPrice(key) {
    if (!controlEnabled(key)) return 0;
    const m = state.multi[key] || {};
    let sum = 0;
    for (const k in m) if (m[k] > 0) sum += optionPrice(key, k) * m[k];
    return sum;
  }

  // WHICH THREE TOPPINGS ARE FREE: the first three CHOSEN, in the order they
  // were chosen -- not the cheapest. The base price buys three toppings; a rule
  // that discounted the three cheapest would give two participants who chose the
  // same toppings different totals depending on which they clicked last.
  function toppingLines() {
    const out = [];
    let taken = 0;
    for (const t of state.order) {
      if (!(state.multi[t.control] || {})[t.option]) continue;   // no longer chosen
      const price = optionPrice(t.control, t.option);
      out.push({
        control: t.control,
        option: t.option,
        label: labelOf(t.control, t.option),
        price: price,
        included: taken < MONEY.freeToppings,
      });
      taken++;
    }
    return out;
  }

  function toppingCount() {
    let n = 0;
    for (const k of TOPPING_CONTROLS) for (const o in (state.multi[k] || {}))
      if (state.multi[k][o] > 0) n++;
    return n;
  }

  function labelOf(controlKey, optionKey) {
    const c = controlOf(controlKey);
    if (!c) return optionKey;
    const o = c.options.find(o => o.key === optionKey);
    return o ? o.label : optionKey;
  }

  function perPizza() {
    let v = selectionPrice("size");
    v += selectionPrice("crust") + selectionPrice("crustEdge");
    v += selectionPrice("cheesePrimary") + bandPrice("cheeseAmount");
    v += selectionPrice("sauceBase")    + bandPrice("sauceSpread");
    v += multiPrice("cheeseBlend");
    v += selectionPrice("oilType") + bandPrice("oilAmount");
    v += selectionPrice("drizzle");

    // toppings, with the first three chosen taken off
    let tops = multiPrice("meats") + multiPrice("veg");
    let credit = 0;
    for (const l of toppingLines()) if (l.included) credit += l.price;
    v += tops - credit;

    // herbs and spices are free by rule; this keeps that visible in code rather
    // than only in the price
    v += 0;
    return round2(v);
  }

  // The combo's drinks and dips price per UNIT, because they are multiQty. The
  // desktop charges all but the cheapest one, so the same is done here.
  const CHARGED_KINDS = ["comboDrink", "comboDip"];
  function comboPickers() {
    let total = 0;
    for (const key of CHARGED_KINDS) {
      const line = multiLine(key);
      total += line.charge;
    }
    return total;
  }

  // Returns every chosen option with its unit price, and the charge after the
  // single cheapest one is given away -- the same rule the desktop uses for the
  // included drink and dip.
  function multiLine(key) {
    const c = controlOf(key);
    const m = state.multi[key] || {};
    const items = [];
    for (const k in m) {
      if (m[k] <= 0) continue;
      const o = c.options.find(o => o.key === k);
      if (o) items.push({ label: o.label, price: o.price, qty: m[k] });
    }
    if (!items.length) return { items: items, charge: 0 };
    // one of each distinct option is given away (the cheapest), extras charged
    const cheapest = items.reduce((a, b) => (b.price < a.price ? b : a), items[0]);
    let charge = 0;
    for (const it of items) {
      let q = it.qty;
      if (it === cheapest) q -= 1;
      charge += q * it.price;
    }
    return { items: items, charge: round2(charge) };
  }

  function subtotal() {
    const qty = state.val["quantity"] || 1;
    let s = perPizza() * qty;
    if (comboOn()) {
      s += selectionPrice("friesSize");
      s += comboPickers();
    }
    s += bandPrice("oven");   // nothing; kept so the shape matches the desktop
    return round2(s);
  }

  function delivery() {
    if (!state.sel["size"]) return 0;
    return subtotal() >= MONEY.freeDeliveryThreshold ? 0 : MONEY.deliveryFee;
  }

  function discount() {
    return (state.multi["rewards"] || {}).redeem ? MONEY.loyaltyDiscount : 0;
  }

  function tax() {
    return round2(Math.max(0, subtotal() - discount()) * MONEY.taxRate);
  }

  function tip() {
    const pct = state.val["tipPercent"];
    return round2(Math.max(0, subtotal() - discount()) * ((pct || 0) / 100));
  }

  function total() {
    return round2(Math.max(0, subtotal() - discount()) + delivery() + tax() + tip());
  }

  // -------------------------------------------------------------------------
  //  what is disabled, and what is required now
  // -------------------------------------------------------------------------
  function controlEnabled(key) {
    if (isComboPart(key)) return comboOn();

    // Choosing "none" for a base makes its modifiers inert -- and its extras
    // section too. Refusing something has to refuse all of it, or the interface
    // argues with the participant: "no cheese" still offered "add more cheese".
    if (key === "sauceAmount" || key === "sauceSpread" || key === "sauceHeat")
      return state.sel["sauceBase"] !== "none";
    if (key === "cheeseAmount" || key === "cheeseBlend")
      return state.sel["cheesePrimary"] !== "none";
    if (key === "oilAmount")
      return state.sel["oilType"] !== "none";
    return true;
  }

  const REQUIRED = ["size", "crust", "custStreet", "custCity", "custPostal", "paymentMethod"];

  function requiredNow(key) {
    if (REQUIRED.indexOf(key) >= 0) return true;
    if (state.sel["paymentMethod"] === "card" &&
        ["cardName", "cardNumber", "cardExpiry", "cardCvc"].indexOf(key) >= 0) return true;
    return false;
  }

  // -------------------------------------------------------------------------
  //  validation -- the same rules the desktop enforces, with the same wording
  // -------------------------------------------------------------------------
  function postalError() {
    const p = (state.text["custPostal"] || "").trim();
    if (!p) return "";
    return /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(p)
      ? "" : "Enter a postal code in the format A1A 1A1.";
  }

  function emailError() {
    const e = (state.text["custEmail"] || "").trim();
    if (!e) return "";
    return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(e)
      ? "" : "That does not look like an email address. Expected name@example.com.";
  }

  function digitsOf(s) { return (s || "").replace(/[^0-9]/g, ""); }

  function cardNumberError() {
    if (state.sel["paymentMethod"] !== "card") return "";
    const raw = state.text["cardNumber"] || "";
    if (!raw.trim()) return "";
    const d = digitsOf(raw);
    if (d.length >= 13 && d.length <= 19) return "";
    return "Card number: " + d.length + " digits so far, and it needs 13 to 19.";
  }

  function cardExpiryError() {
    if (state.sel["paymentMethod"] !== "card") return "";
    const raw = state.text["cardExpiry"] || "";
    if (!raw.trim()) return "";
    const d = digitsOf(raw);
    if (d.length < 4) return "Expiry: four digits as MM/YY, for example 09/28.";
    const mm = parseInt(d.slice(0, 2), 10);
    if (mm < 1 || mm > 12)
      return 'Expiry month must be 01 to 12. "' + d.slice(0, 2) + '" is not a month.';
    const yy = 2000 + parseInt(d.slice(2), 10);
    const now = new Date();
    if (yy < now.getFullYear() ||
        (yy === now.getFullYear() && mm < now.getMonth() + 1))
      return "That expiry has already passed (" + raw.trim() + "). A card has to expire in the future.";
    return "";
  }

  function cardCvcError() {
    if (state.sel["paymentMethod"] !== "card") return "";
    const raw = state.text["cardCvc"] || "";
    if (!raw.trim()) return "";
    const amex = state.sel["cardType"] === "amex";
    const want = amex ? 4 : 3;
    const d = digitsOf(raw);
    if (d.length === want) return "";
    return "Security code: " + want + " digits" +
      (amex ? ", because this is American Express" : "") + ".";
  }

  function missingRequired() {
    const missing = [];
    for (const s of window.SCHEMA) for (const c of s.controls) {
      if (!requiredNow(c.key)) continue;
      let filled;
      if (c.kind === "line") filled = !!(state.text[c.key] || "").trim();
      else if (c.kind === "slider" || c.kind === "dial" || c.kind === "spin")
        filled = state.val[c.key] !== undefined;
      else filled = !!state.sel[c.key];
      if (!filled) missing.push(c.label);
    }
    return missing;
  }

  function firstFormatProblem() {
    return postalError() || emailError() || cardNumberError() ||
           cardExpiryError() || cardCvcError();
  }

  function isComplete() {
    return missingRequired().length === 0 && !firstFormatProblem();
  }

  // -------------------------------------------------------------------------
  //  input formatting -- driven by the field, not the keyboard
  // -------------------------------------------------------------------------
  // On the desktop this had to move from keypress handlers to textChanged,
  // because a value set any other way sat in the field unformatted. Here the
  // same lesson is applied from the start: format() runs on every change, and
  // is idempotent, so the field can never hold something unformatted.
  const FORMATTERS = {
    custPostal(v) {
      let d = v.toUpperCase().replace(/[^A-Za-z0-9]/g, "").slice(0, 6);
      return d.length > 3 ? d.slice(0, 3) + " " + d.slice(3) : d;
    },
    cardNumber(v) {
      const d = digitsOf(v).slice(0, 19);
      return d.replace(/(.{4})/g, "$1 ").trim();
    },
    cardExpiry(v) {
      const d = digitsOf(v).slice(0, 4);
      return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
    },
    cardCvc(v) {
      const amex = state.sel["cardType"] === "amex";
      return digitsOf(v).slice(0, amex ? 4 : 3);
    },
  };

  // Which character each position of a field will take. A wrong character is
  // refused as it is typed, with a line saying what was expected -- rather than
  // accepted and complained about afterwards.
  const PATTERNS = {
    custPostal: i => (i % 2 === 0 ? "L" : "D"),
    cardNumber: () => "D",
    cardExpiry: () => "D",
    cardCvc:    () => "D",
  };

  function charAllowed(key, index, ch) {
    const p = PATTERNS[key];
    if (!p) return true;
    const want = p(index);
    if (want === "L") return /[A-Za-z]/.test(ch);
    if (want === "D") return /[0-9]/.test(ch);
    return true;
  }

  function charWord(want) { return want === "L" ? "a letter" : "a digit"; }

  // -------------------------------------------------------------------------
  //  the address lookup -- two free OpenStreetMap sources, local list first
  // -------------------------------------------------------------------------
  const LOCAL_ADDRESSES = [
    ["12 Maple Avenue", "Toronto", "M5V 2T6"],
    ["34 Bloor Street West", "Toronto", "M5S 1W7"],
    ["88 Queen Street East", "Toronto", "M5C 1S6"],
    ["5 King Street West", "Toronto", "M5H 1J9"],
    ["210 Yonge Street", "Toronto", "M5B 1M4"],
    ["47 Bayview Avenue", "Toronto", "M4G 2Z2"],
    ["16 Spadina Avenue", "Toronto", "M5T 2C2"],
    ["301 Lakeshore Boulevard", "Toronto", "M8V 1C1"],
    ["9 Dundas Street West", "Toronto", "M5G 2C2"],
    ["120 College Street", "Toronto", "M5G 1L7"],
    ["23 Parliament Street", "Toronto", "M5A 2Y1"],
    ["64 Bathurst Street", "Toronto", "M5V 2P9"],
    ["7 Front Street West", "Toronto", "M5J 2E3"],
    ["178 Eglinton Avenue East", "Toronto", "M4P 1A7"],
    ["55 Sherbourne Street", "Toronto", "M5A 2P6"],
    ["402 Danforth Avenue", "Toronto", "M4K 1P1"],
  ];

  let suggestTimer = null;
  // True for the moment between pressing a suggestion and the click landing on
  // it. The input's blur fires on mousedown, which is BEFORE the click -- and the
  // blur rebuilt the page, destroying the <li> that was about to be clicked. The
  // street was set from what had been typed and the city and postcode were never
  // filled, because the handler that fills them no longer existed.
  let pickingAddress = false;
  let suggestSeq = 0;

  function localSuggestions() {
    return LOCAL_ADDRESSES.map(a => ({ line1: a[0], city: a[1], postal: a[2] }));
  }

  function renderSuggestions(list) {
    const ul = document.getElementById("suggest");
    ul.innerHTML = "";
    list.slice(0, 8).forEach(a => {
      const li = document.createElement("li");
      li.textContent = a.line1 + ", " + a.city + "  " + a.postal;
      // Keep the focus where it is: preventDefault on mousedown stops the blur,
      // and the flag covers a browser that blurs anyway (and touch, where the
      // order differs). Belt and braces, because losing this silently means the
      // participant has to key the city and the postcode by hand.
      li.addEventListener("mousedown", ev => { ev.preventDefault(); pickingAddress = true; });
      li.addEventListener("pointerdown", () => { pickingAddress = true; });
      li.addEventListener("click", () => {
        pickingAddress = false;
        state.text["custStreet"] = a.line1;
        state.text["custCity"] = a.city;
        state.text["custPostal"] = a.postal;
        ul.innerHTML = "";
        pickingAddress = false;
        render();
      });
      ul.appendChild(li);
    });
  }

  async function lookupAddress(q) {
    // Both free sources at once. Photon is fast and forgiving; Nominatim has
    // more Canadian street detail and takes addressdetails, which is what makes
    // filling the street, the city AND the postcode possible in one tap.
    const mine = ++suggestSeq;
    const out = [];
    const jobs = [];

    jobs.push(fetch("https://photon.komoot.io/api/?q=" + encodeURIComponent(q) +
                    "&limit=6&lang=en")
      .then(r => r.json())
      .then(j => (j.features || []).map(f => {
        const p = f.properties || {};
        const street = p.street || p.name || "";
        if (!street || !p.city) return null;
        return { line1: (p.housenumber ? p.housenumber + " " : "") + street,
                 city: p.city, postal: p.postcode || "" };
      }))
      .catch(() => []));

    jobs.push(fetch("https://nominatim.openstreetmap.org/search?format=jsonv2" +
                    "&addressdetails=1&countrycodes=ca&limit=6&q=" + encodeURIComponent(q),
                    { headers: { "Accept": "application/json" } })
      .then(r => r.json())
      .then(j => (j || []).map(o => {
        const a = o.address || {};
        const street = a.road || "";
        if (!street || !(a.city || a.town)) return null;
        return { line1: (a.house_number ? a.house_number + " " : "") + street,
                 city: a.city || a.town, postal: a.postcode || "" };
      }))
      .catch(() => []));

    const results = await Promise.all(jobs);
    for (const r of results) for (const a of r) if (a) out.push(a);

    if (mine !== suggestSeq) return;                 // a newer query won
    if (!out.length) return;

    // Looked-up streets lead, the local list stays as the floor under them.
    const seen = {};
    const merged = [];
    for (const a of out.concat(localSuggestions())) {
      const k = a.line1 + a.city;
      if (seen[k]) continue;
      seen[k] = 1;
      merged.push(a);
    }
    renderSuggestions(merged);
  }

  // -------------------------------------------------------------------------
  //  rendering
  // -------------------------------------------------------------------------
  function checkSvg() {
    return '<svg viewBox="0 0 14 14" aria-hidden="true">' +
           '<path d="M3 7.4 L5.9 10.3 L11 3.4" fill="none" stroke="#fff" ' +
           'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function choiceRow(control, opt, isRadio) {
    const lab = el("label", "choice");
    const inp = el("input");
    inp.type = isRadio ? "radio" : "checkbox";
    inp.name = control.key;
    inp.value = opt.key;

    const on = isRadio ? state.sel[control.key] === opt.key
                       : (state.multi[control.key] || {})[opt.key] > 0;
    inp.checked = !!on;
    if (!controlEnabled(control.key)) { inp.disabled = true; lab.classList.add("off"); }

    // A meats option the halal switch removes: disabled, and not selectable.
    const halalBlocked = control.key === "meats" && halalOn() && opt.nonHalal;
    const shownLabel = (control.key === "meats" && halalOn() && opt.halalLabel)
      ? opt.halalLabel : opt.label;
    if (halalBlocked) {
      inp.disabled = true;
      inp.checked = false;
      lab.classList.add("off");
    }

    const box = el("span", "box " + (isRadio ? "radio" : "tick"));
    box.innerHTML = checkSvg();
    if (STACKED[control.key]) lab.classList.add("stacked");
    const text = el("span", "text", shownLabel);
    if (control.key === "comboEnabled") lab.classList.add("wide");
    // The size options are the pizza's own starting price; everything else is
    // something added to it. Only the size drops the plus.
    const basePrice = control.key === "size";
    const price = el("span", "price",
                     opt.price > 0 ? (basePrice ? "" : "+") + money(opt.price) : "");

    lab.appendChild(inp); lab.appendChild(box);
    lab.appendChild(text); lab.appendChild(price);

    // the price shows while the pointer is over it on the desktop; on a phone
    // there is no hover, so it is simply always there
    inp.addEventListener("change", () => {
      if (isRadio) {
        state.sel[control.key] = opt.key;
        enforceRules();
      } else {
        const m = state.multi[control.key] || (state.multi[control.key] = {});
        if (inp.checked) { m[opt.key] = 1; noteTopping(control.key, opt.key, true); }
        else { delete m[opt.key]; noteTopping(control.key, opt.key, false); }
      }
      render();
    });
    return lab;
  }

  function multiQtyRow(control, opt) {
    const lab = el("label", "choice");
    const inp = el("input");
    inp.type = "checkbox";
    const m = state.multi[control.key] || {};
    inp.checked = (m[opt.key] || 0) > 0;
    if (!controlEnabled(control.key)) { inp.disabled = true; lab.classList.add("off"); }

    const box = el("span", "box tick");
    box.innerHTML = checkSvg();
    lab.appendChild(inp); lab.appendChild(box);
    lab.appendChild(el("span", "text", opt.label));
    lab.appendChild(el("span", "price", opt.price > 0 ? money(opt.price) : ""));

    const qty = el("span", "qty");
    const minus = el("button", null, "\u2212");
    const count = el("span", null, String(m[opt.key] || 0));
    const plus = el("button", null, "+");
    qty.appendChild(minus); qty.appendChild(count); qty.appendChild(plus);
    lab.appendChild(qty);

    const set = n => {
      const mm = state.multi[control.key] || (state.multi[control.key] = {});
      if (n <= 0) delete mm[opt.key]; else mm[opt.key] = n;
      render();
    };
    inp.addEventListener("change", () => set(inp.checked ? Math.max(1, m[opt.key] || 0) : 0));
    minus.addEventListener("click", ev => { ev.preventDefault(); set((m[opt.key] || 1) - 1); });
    plus.addEventListener("click", ev => { ev.preventDefault(); set((m[opt.key] || 0) + 1); });
    return lab;
  }

  function noteTopping(control, option, on) {
    if (!isToppingControl(control)) return;
    const at = state.order.findIndex(t => t.control === control && t.option === option);
    if (on) { if (at < 0) state.order.push({ control: control, option: option }); }
    else if (at >= 0) state.order.splice(at, 1);
  }

  function enforceRules() {
    // No sauce: its modifiers go inert. The VALUE is kept, so switching back
    // restores what was there -- and an inert control contributes nothing to the
    // price, so it cannot quietly charge for something already refused.
    if (state.sel["cheesePrimary"] === "none") {
      state.val["cheeseAmount"] = 0;
      delete state.multi["cheeseBlend"];
    }
  }

  function buildControl(control) {
    const wrap = el("div", "control");
    const label = el("label", "label");
    label.textContent = control.label;
    if (requiredNow(control.key)) {
      const star = el("span", "req", " *");
      label.appendChild(star);
    }
    wrap.appendChild(label);

    // Turning HALAL on must also drop anything already chosen that it removes,
    // or a pork topping stays in the basket and in the price.
    if (control.key === "meats" && halalOn()) {
      for (const o of control.options)
        if (o.nonHalal && (state.multi["meats"] || {})[o.key]) {
          delete state.multi["meats"][o.key];
          noteTopping("meats", o.key, false);
        }
    }

    const off = !controlEnabled(control.key);
    if (off) wrap.style.opacity = "0.55";

    switch (control.kind) {
      case "radio": {
        const cls = LAYOUT[control.key] || (control.options.length > 4 ? "grid2" : "");
        const box = el("div", "choices" + (cls ? " " + cls : ""));
        control.options.forEach(o => box.appendChild(choiceRow(control, o, true)));
        wrap.appendChild(box);
        break;
      }
      case "checks": {
        const cls = LAYOUT[control.key] || "grid2";
        const box = el("div", "choices " + cls);
        control.options.forEach(o => box.appendChild(choiceRow(control, o, false)));
        wrap.appendChild(box);
        break;
      }
      case "multiQty": {
        const box = el("div", "choices");
        control.options.forEach(o => box.appendChild(multiQtyRow(control, o)));
        wrap.appendChild(box);
        break;
      }
      case "combo": {
        const sel = el("select");
        control.options.forEach(o => {
          const op = el("option", null, o.label);
          op.value = o.key;
          sel.appendChild(op);
        });
        sel.value = state.sel[control.key] || (control.options[0] || {}).key || "";
        sel.disabled = off;
        sel.addEventListener("change", () => { state.sel[control.key] = sel.value; enforceRules(); render(); });
        wrap.appendChild(sel);
        break;
      }
      case "dial": {
        wrap.appendChild(hasBands(control) ? buildWheel(control, off)
                                           : buildDial(control, off));
        break;
      }
      case "slider": {
        if (hasBands(control)) {
          wrap.appendChild(buildWheel(control, off));
          break;
        }
        const row = el("div", "slidrow");
        const rng = el("input");
        rng.type = "range";
        rng.min = control.min !== undefined ? control.min : 0;
        rng.max = control.max !== undefined ? control.max : 100;
        rng.value = state.val[control.key] !== undefined
          ? state.val[control.key]
          : (control.def !== undefined ? control.def : 0);
        rng.disabled = off;
        const out = el("output");
        out.textContent = rng.value + (control.unit ? " " + control.unit : "");
        const bandWord = el("div", "bandword");

        function paintBand() {
          const b = bandOf(control.key);
          if (!b) { bandWord.textContent = ""; return; }
          bandWord.innerHTML = "";
          bandWord.appendChild(document.createTextNode(b.label));
          if (b.price > 0) {
            const add = el("span", "add", "  +" + money(b.price));
            bandWord.appendChild(add);
          }
        }

        // A tip is a percentage of something, and a percentage on its own does
        // not say what it costs. The money it works out to sits under the track.
        const converted = el("div", "converted");
        function paintConverted() {
          if (control.key !== "tipPercent") { converted.textContent = ""; return; }
          const base = Math.max(0, subtotal() - discount());
          converted.innerHTML = "";
          const pct = state.val["tipPercent"] || 0;
          converted.appendChild(document.createTextNode(
            pct + "% of " + money(base) + " = "));
          converted.appendChild(el("b", null, money(tip())));
        }

        rng.addEventListener("input", () => {
          state.val[control.key] = parseInt(rng.value, 10);
          out.textContent = rng.value + (control.unit ? " " + control.unit : "");
          paintBand();
          paintConverted();
          updateMoneyOnly();
        });
        rng.addEventListener("change", render);
        row.appendChild(rng); row.appendChild(out);
        wrap.appendChild(row);
        wrap.appendChild(bandWord);
        wrap.appendChild(converted);
        paintBand();
        paintConverted();
        break;
      }
      case "spin": {
        if (hasBands(control) || control.key === "quantity") {
          wrap.appendChild(buildWheel(control, off));
          break;
        }
        const row = el("div", "slidrow");
        const sp = el("input");
        sp.type = "range";
        sp.min = control.min !== undefined ? control.min : 0;
        sp.max = control.max !== undefined ? control.max : 100;
        sp.value = state.val[control.key] !== undefined
          ? state.val[control.key]
          : (control.def !== undefined ? control.def : 0);
        sp.disabled = off;
        const out = el("output", null, String(sp.value));
        sp.addEventListener("input", () => {
          state.val[control.key] = parseInt(sp.value, 10);
          out.textContent = sp.value;
          updateMoneyOnly();
        });
        sp.addEventListener("change", render);
        row.appendChild(sp); row.appendChild(out);
        wrap.appendChild(row);
        break;
      }
      case "line": {
        const inp = el("input");
        inp.type = control.key === "custEmail" ? "email" : "text";
        inp.value = state.text[control.key] || "";
        inp.disabled = off;
        inp.autocomplete = control.key === "custStreet" ? "street-address" : "off";
        inp.placeholder = placeholderFor(control.key);

        // Refuse the wrong character as it is typed, and say what was expected.
        inp.addEventListener("beforeinput", ev => {
          if (ev.inputType !== "insertText" || !ev.data) return;
          const idx = inp.selectionStart;
          for (const ch of ev.data) {
            if (!charAllowed(control.key, idx + 0, ch)) {
              ev.preventDefault();
              flashHint(inp, "Expected " + charWord(PATTERNS[control.key](idx)) + " here.");
              return;
            }
          }
        });

        inp.addEventListener("input", () => {
          const f = FORMATTERS[control.key];
          if (!f) {
            state.text[control.key] = inp.value;
            if (control.key === "custStreet") onStreetTyped(inp.value);
            updateMoneyOnly();
            return;
          }

          // The caret has to be placed by COUNTING DIGITS, not by copying the old
          // offset. Typing "01" then "2" produced "01/2" and left the caret
          // before the 2; the next digit went in front of it and "0129" came out
          // "01/92". Counting digits keeps the caret after the digits that were
          // actually typed, wherever the separators ended up.
          const caretBefore = inp.selectionStart;
          const digitsBefore = (inp.value.slice(0, caretBefore).match(/[0-9]/g) || []).length;
          const shaped = f(inp.value);

          if (shaped !== inp.value) {
            let newAt = 0, seen = 0;
            while (newAt < shaped.length && seen < digitsBefore) {
              if (/[0-9]/.test(shaped.charAt(newAt))) seen++;
              newAt++;
            }
            inp.value = shaped;
            inp.setSelectionRange(newAt, newAt);
          }
          state.text[control.key] = inp.value;
          if (control.key === "custStreet") onStreetTyped(inp.value);
          updateMoneyOnly();
        });
        inp.addEventListener("blur", () => {
          state.text[control.key] = inp.value;
          // Picking a suggestion fires blur first. Rebuilding here destroyed the
          // suggestion list mid-click, so the pick never completed.
          if (pickingAddress) return;
          render();
        });

        wrap.appendChild(inp);

        const hint = el("div", "hint");
        hint.style.display = "none";
        wrap.appendChild(hint);
        inp._hint = hint;

        if (control.key === "custStreet") {
          const ul = el("ul");
          ul.id = "suggest";
          wrap.appendChild(ul);
        }
        break;
      }
      default: break;
    }
    return wrap;
  }

  // ---- the rotary dial ---------------------------------------------------
  // The desktop's dials turn with the mouse wheel. There is no wheel on a
  // phone, so this is the same control as a dial you drag around: the round
  // shape and the "turn it up" gesture are the point, and a slider loses them.
  const DIAL_START = -135;
  const DIAL_SWEEP = 270;

  function dialPoint(pct, r) {
    const ang = (DIAL_START + (pct / 100) * DIAL_SWEEP) * Math.PI / 180;
    return { x: 60 + r * Math.sin(ang), y: 60 - r * Math.cos(ang) };
  }

  function dialArc(fromPct, toPct, r) {
    if (toPct <= fromPct) return "";
    const a = dialPoint(fromPct, r), b = dialPoint(toPct, r);
    const large = ((toPct - fromPct) / 100) * DIAL_SWEEP > 180 ? 1 : 0;
    return "M " + a.x + " " + a.y + " A " + r + " " + r + " 0 " + large + " 1 " + b.x + " " + b.y;
  }

  function buildDial(control, off) {
    const value = () => (state.val[control.key] !== undefined
      ? state.val[control.key]
      : (control.def !== undefined ? control.def : 0));

    const wrap = el("div", "dialwrap");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 120 120");
    svg.setAttribute("class", "dial" + (off ? " off" : ""));

    // The Qt dial, redrawn. QDial is a light grey KNURLED KNOB: a milled disc
    // with fine radial notches all the way round the rim and a single small dark
    // dot sitting on that rim to show the value. There is no coloured progress
    // arc and no fill -- the position of the dot is the whole reading.
    //
    // The first mobile build drew an orange progress ring, which is a different
    // control wearing the same name: it said "how full", where the desktop's dial
    // says "where it is set". Same angle mapping as Qt (a 270-degree sweep with
    // the middle value at the top), so the dot is in the same place as the Qt
    // dial's would be for the same value.
    const NS = "http://www.w3.org/2000/svg";
    const body = document.createElementNS(NS, "circle");
    body.setAttribute("class", "body");
    body.setAttribute("cx", 60); body.setAttribute("cy", 60); body.setAttribute("r", 40);
    svg.appendChild(body);

    const knurl = document.createElementNS(NS, "g");
    knurl.setAttribute("class", "knurl");
    for (let i = 0; i < 72; ++i) {
      const ang = (i / 72) * Math.PI * 2;
      const ln = document.createElementNS(NS, "line");
      ln.setAttribute("x1", 60 + 33 * Math.sin(ang));
      ln.setAttribute("y1", 60 - 33 * Math.cos(ang));
      ln.setAttribute("x2", 60 + 39 * Math.sin(ang));
      ln.setAttribute("y2", 60 - 39 * Math.cos(ang));
      knurl.appendChild(ln);
    }
    svg.appendChild(knurl);

    const dot = document.createElementNS(NS, "circle");
    dot.setAttribute("class", "dot");
    dot.setAttribute("r", 4.5);
    svg.appendChild(dot);

    const info = el("div", "dialinfo");
    const num = el("div", "num");
    const word = el("div", "word");
    info.appendChild(num); info.appendChild(word);

    function paint() {
      const v = value();
      const min = control.min !== undefined ? control.min : 0;
      const max = control.max !== undefined ? control.max : 100;
      const pct = Math.max(0, Math.min(100, ((v - min) / (max - min)) * 100));
      // the dot rides the rim, just inside the knurling, as Qt's indicator does
      const p = dialPoint(pct, 28);
      dot.setAttribute("cx", p.x);
      dot.setAttribute("cy", p.y);
      // ten positions, not a hundred: ten can be turned to accurately with a
      // thumb. The stored value stays 0-100 so the band thresholds are unchanged.
      wrap.querySelector(".num").textContent = String(Math.round(value() / 10));
      const b = bandOf(control.key);
      const w = wrap.querySelector(".word");
      w.innerHTML = "";
      if (b) {
        w.appendChild(document.createTextNode(b.label));
        if (b.price > 0) w.appendChild(el("span", "add", "  +" + money(b.price)));
      }
    }

    if (!off) {
      let dragging = false;
      const apply = ev => {
        const r = svg.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        let ang = Math.atan2(ev.clientX - cx, cy - ev.clientY) * 180 / Math.PI;
        // past the ends, snap to the end rather than wrapping round the bottom
        if (ang > DIAL_START + DIAL_SWEEP) ang = DIAL_START + DIAL_SWEEP;
        if (ang < DIAL_START) ang = DIAL_START;
        const pct = (ang - DIAL_START) / DIAL_SWEEP;
        const min = control.min !== undefined ? control.min : 0;
        const max = control.max !== undefined ? control.max : 100;
        state.val[control.key] = Math.round(min + pct * (max - min));
        paint();
        updateMoneyOnly();
      };
      svg.addEventListener("pointerdown", ev => {
        dragging = true;
        svg.setPointerCapture(ev.pointerId);
        apply(ev);
      });
      svg.addEventListener("pointermove", ev => { if (dragging) apply(ev); });
      // Letting go must NOT rebuild the sections. render() replaces every
      // section's DOM, which throws away the scroll position and closes anything
      // open -- during a drag that is a page that fights back. Nothing else
      // depends on a dial's value, so a repaint and a new total is the whole
      // job.
      svg.addEventListener("pointerup", ev => {
        dragging = false;
        try { svg.releasePointerCapture(ev.pointerId); } catch (e) {}
        paint();
        updateMoneyOnly();
        buildReceipt();
      });
      svg.addEventListener("pointercancel", () => {
        dragging = false;
        paint();
        updateMoneyOnly();
      });
    }

    wrap.appendChild(svg);
    wrap.appendChild(info);
    setTimeout(paint, 0);
    return wrap;
  }

  // ---- the wheel ---------------------------------------------------------
  // A padlock-style picker: one value on screen, drag up or down to turn it. For
  // a short scale it beats a slider, because a slider asks you to hit a place on
  // a line and a wheel asks you to turn to a value -- and it takes a third of
  // the width, so three of them sit on one line.
  function buildWheel(control, off) {
    const bands = control.bands || [];
    // The band boundaries ARE the positions: 0, 20, 40, 60, 80, 95 for the spices.
    // Positions: the band words where there are bands, and otherwise every
    // whole number in the control's range -- which is what the quantity counter
    // needs, since 1..10 has no bands and no in-between either.
    const steps = bands.length
      ? bands.map(b => ({ v: b.from, word: b.label, price: b.price }))
      : (function () {
          const lo = control.min !== undefined ? control.min : 0;
          const hi = control.max !== undefined ? control.max : 10;
          const out = [];
          for (let v = lo; v <= hi; ++v) out.push({ v: v, word: "", price: 0 });
          return out;
        })();

    const at = () => {
      const v = state.val[control.key] !== undefined ? state.val[control.key]
                                                     : (control.def !== undefined ? control.def : 0);
      let best = 0;
      for (let i = 0; i < steps.length; ++i) if (v >= steps[i].v) best = i;
      return best;
    };

    const box = el("div", "wheelcol");
    box.appendChild(el("div", "wname", control.label));

    const wheel = el("div", "wheel" + (off ? " off" : ""));
    const up = el("div", "near up", "\u25b2");
    const down = el("div", "near down", "\u25bc");
    const val = el("div", "val", String(at()));
    wheel.appendChild(up); wheel.appendChild(val); wheel.appendChild(down);
    box.appendChild(wheel);

    const mean = el("div", "wmean");
    box.appendChild(mean);

    function paint() {
      const i = at();
      wheel.querySelector(".val").textContent = control.key === "quantity"
        ? String(state.val["quantity"] !== undefined ? state.val["quantity"] : 1)
        : control.key === "tipPercent"
        ? String(state.val["tipPercent"] !== undefined ? state.val["tipPercent"]
                                                       : (control.def || 0)) + "%"
        : String(i);
      const s = steps[i];
      mean.innerHTML = "";
      if (control.key === "quantity") {
        mean.appendChild(document.createTextNode("pizzas"));
      } else if (control.key === "tipPercent") {
        // A tip is a percentage OF something, and a percentage alone does not
        // say what it costs. The money is the useful half, so it is what shows.
        mean.appendChild(el("b", null, money(tip())));
      } else {
        mean.appendChild(document.createTextNode(s.word || ""));
        if (s.price > 0) mean.appendChild(el("span", "add", "  +" + money(s.price)));
      }
      // the neighbours, faint, so it reads as a wheel with more above and below
      wheel.querySelector(".near.up").textContent = i < steps.length - 1
        ? String(i + 1) : "\u25b2";
      wheel.querySelector(".near.down").textContent = i > 0 ? String(i - 1) : "\u25bc";
    }

    function setIndex(i) {
      const clamped = Math.max(0, Math.min(steps.length - 1, i));
      state.val[control.key] = steps[clamped].v;
      paint();
      updateMoneyOnly();
    }

    if (!off) {
      let acc = 0, dragging = false;
      wheel.addEventListener("pointerdown", ev => {
        dragging = true; acc = 0;
        wheel.setPointerCapture(ev.pointerId);
      });
      wheel.addEventListener("pointermove", ev => {
        if (!dragging) return;
        acc += ev.movementY || 0;
        // a notch every 18px of travel, so a small wobble does not change it
        while (acc <= -18) { acc += 18; setIndex(at() + 1); }
        while (acc >= 18)  { acc -= 18; setIndex(at() - 1); }
      });
      wheel.addEventListener("pointerup", ev => {
        dragging = false;
        try { wheel.releasePointerCapture(ev.pointerId); } catch (e) {}
        buildReceipt();
      });
      // a tap on the upper or lower third moves one step, for anyone who would
      // rather tap than drag
      wheel.addEventListener("click", ev => {
        const r = wheel.getBoundingClientRect();
        const y = ev.clientY - r.top;
        if (y < r.height / 3) setIndex(at() + 1);
        else if (y > (2 * r.height) / 3) setIndex(at() - 1);
        buildReceipt();
      });
    }

    paint();
    return box;
  }

  function placeholderFor(key) {
    switch (key) {
      case "custPostal":  return "A1A 1A1";
      case "custEmail":   return "name@example.com";
      case "cardNumber":  return "1234 5678 9012 3456";
      case "cardExpiry":  return "MM/YY";
      case "cardCvc":     return "123";
      case "custStreet":  return "Start typing your street";
      default:            return "";
    }
  }

  function flashHint(inp, msg) {
    if (!inp._hint) return;
    inp._hint.textContent = msg;
    inp._hint.className = "hint err";
    inp._hint.style.display = "";
    clearTimeout(inp._hint._t);
    inp._hint._t = setTimeout(() => {
      inp._hint.style.display = "none";
      inp._hint.className = "hint";
    }, 2200);
  }

  function onStreetTyped(v) {
    const q = (v || "").trim();
    const ul = document.getElementById("suggest");
    if (q.length < 3) { if (ul) ul.innerHTML = ""; return; }
    renderSuggestions(localSuggestions());     // instant, works with no network
    clearTimeout(suggestTimer);
    suggestTimer = setTimeout(() => lookupAddress(q), 400);
  }

  // Errors as messages ON the field, never as a block that pushes the layout.
  function showErrors() {
    for (const s of window.SCHEMA) for (const c of s.controls) {
      const wrap = document.getElementById("ctl-" + c.key);
      if (!wrap) continue;
      const inp = wrap.querySelector("input, select");
      const hint = inp && inp._hint;
      const err = c.key === "custPostal" ? postalError()
                : c.key === "custEmail" ? emailError()
                : c.key === "cardNumber" ? cardNumberError()
                : c.key === "cardExpiry" ? cardExpiryError()
                : c.key === "cardCvc" ? cardCvcError() : "";
      if (inp) inp.classList.toggle("bad", !!err);
      if (hint) {
        if (err) { hint.textContent = err; hint.className = "hint err"; hint.style.display = ""; }
        else if (hint.className === "hint err") { hint.style.display = "none"; hint.className = "hint"; }
      }
    }
  }

  // -------------------------------------------------------------------------
  //  the receipt
  // -------------------------------------------------------------------------
  let lastTotal = null;
  let lastWide = null;
  // Collapsed to start. A full receipt pinned to the bottom of a phone covers
  // most of the screen, and the point of this page is that the sections are
  // visible; the total and the button are the two things always worth showing.
  let receiptOpen = false;

  function buildReceipt() {
    const r = document.getElementById("receipt");
    r.innerHTML = "";

    const qty = state.val["quantity"] || 1;
    const lines = toppingLines();

    const row = (k, v, cls) => {
      const d = el("div", "row" + (cls ? " " + cls : ""));
      d.appendChild(el("span", "k", k));
      d.appendChild(el("span", "v", v));
      r.appendChild(d);
      return d;
    };

    if (receiptOpen) {
      // A way back down, at the TOP where the eye arrives first. The only
      // collapse control used to be the handle at the very bottom, below every
      // money row -- so on a phone it meant scrolling to the end of the receipt
      // to close it.
      r.appendChild(grabber());

      row("Size", state.sel["size"] ? labelOf("size", state.sel["size"]) : "(choose a size)");
      row("Crust", state.sel["crust"] ? labelOf("crust", state.sel["crust"]) : "(choose a crust)");

      // ONLY the toppings scroll. Every other part of the receipt is the same
      // height whatever is ordered.
      const picks = el("div");
      picks.id = "toppicks";
      if (lines.length) {
        lines.forEach((l, i) => {
          const d = el("div", "row");
          d.appendChild(el("span", "k", (i + 1) + ". " + l.label));
          d.appendChild(el("span", "v" + (l.included ? " inc" : ""),
                           l.included ? "included" : "+" + money(l.price)));
          picks.appendChild(d);
        });
      } else {
        const d = el("div", "row");
        d.appendChild(el("span", "k", "No toppings yet \u2014 the first " +
                                      MONEY.freeToppings + " are included"));
        picks.appendChild(d);
      }
      r.appendChild(picks);

      row("Options", String(countPicked()));
      row("Quantity", String(qty));
      r.appendChild(el("hr"));
      row("Per pizza", money(perPizza()));
      row("Subtotal \u00d7 " + qty, money(subtotal()));
      row("Delivery \u2014 free over " + money(MONEY.freeDeliveryThreshold),
          state.sel["size"] ? (delivery() === 0 ? "waived" : money(delivery())) : "n/a");
      const gap = MONEY.freeDeliveryThreshold - subtotal();
      if (state.sel["size"] && gap > 0) {
        const g = el("div", "row");
        g.appendChild(el("span", "k", "\u00a0\u00a0" + money(gap) +
                                   " more to remove the delivery fee"));
        g.appendChild(el("span", "v", ""));
        r.appendChild(g);
      }
      if (discount() > 0) row("Loyalty redemption", "\u2212" + money(discount()));
      row("HST 13%", money(tax()));
      row("Driver tip (" + (state.val["tipPercent"] || 0) + "%)", money(tip()));
      r.appendChild(el("hr"));
      // totalRow() RETURNS the row; it does not add it. Without this append the
      // open receipt had no TOTAL line and no price at all -- the row was built
      // and thrown away.
      const big = totalRow();
      r.appendChild(big);

      // The total moves visibly when it changes -- but only the number does.
      // Nothing here resizes, so nothing below it shifts.
      if (lastTotal !== null && Math.abs(lastTotal - total()) > 0.004) {
        big.classList.add("bump");
        setTimeout(() => big.classList.remove("bump"), 700);
      }
      lastTotal = total();
    } else {
      r.appendChild(totalRow());
    }

    // button state
    const btn = document.getElementById("place");
    const missing = missingRequired();
    const problem = firstFormatProblem();
    btn.disabled = !isComplete();
    btn.textContent = btn.disabled ? "PLACE ORDER (" + missing.length + " missing)"
                                   : "PLACE ORDER";

    const b = document.getElementById("blocking");
    if (!btn.disabled) {
      b.textContent = "\u2713 every required field is set";
      b.className = "ok";
    } else if (missing.length) {
      b.textContent = "(" + missing.join(" \u00b7 ") + ")";
      b.className = "err";
    } else {
      // Every field IS filled and the order still cannot go through: the FORMAT
      // is wrong. Saying "every required field is set" here was true and
      // useless, and it is exactly what had the button greyed out with nothing
      // on screen explaining why.
      b.textContent = problem;
      b.className = "err";
    }
  }

  // TOTAL, the handle, and the number -- in that order, on one line. The handle
  // used to be pinned to the right edge, which read as a settings link rather
  // than as "the total opens here".
  function buildTotalRow() {
    const d = el("div", "totalrow" + (lastTotal !== null &&
                     Math.abs(lastTotal - total()) > 0.004 ? " bump" : ""));
    d.appendChild(el("span", "tl", "TOTAL"));

    const btn = el("button", "handle" + (receiptOpen ? " open" : ""));
    btn.type = "button";
    btn.id = "toggle";
    btn.appendChild(document.createTextNode(receiptOpen ? "hide" : "receipt"));
    const arrow = el("span", "arrow", "\u25b2");
    btn.appendChild(arrow);
    btn.addEventListener("click", () => {
      receiptOpen = !receiptOpen;
      render();
      if (receiptOpen) {
        const b = document.getElementById("bar");
        if (b) window.scrollBy({ top: 0, behavior: "smooth" });
      }
    });
    d.appendChild(btn);

    d.appendChild(el("span", "tv", money(total())));

    if (lastTotal !== null && Math.abs(lastTotal - total()) > 0.004) {
      setTimeout(() => d.classList.remove("bump"), 700);
    }
    lastTotal = total();
    return d;
  }

  function totalRow() { return buildTotalRow(); }

  // The grabber: tap to close, or drag it down. A drag is what a hand tries
  // first on something that came up from the bottom, so it is what this does.
  function grabber() {
    const g = el("div", "grabber");
    const bar = el("span", "bar");
    const lbl = el("span", "lbl", "hide receipt");
    g.appendChild(bar);
    g.appendChild(lbl);

    let startY = null;
    g.addEventListener("pointerdown", ev => {
      startY = ev.clientY;
      try { g.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    g.addEventListener("pointermove", ev => {
      if (startY === null) return;
      // 40px of travel is a deliberate pull, not a wobble
      if (ev.clientY - startY > 40) {
        startY = null;
        receiptOpen = false;
        render();
      }
    });
    g.addEventListener("pointerup", ev => { startY = null; });
    g.addEventListener("click", () => { receiptOpen = false; render(); });
    return g;
  }

  function countPicked() {
    let n = 0;
    for (const k in state.sel) if (state.sel[k]) n++;
    for (const k in state.multi)
      for (const o in state.multi[k]) if (state.multi[k][o] > 0) n++;
    return n;
  }

  function updateMoneyOnly() {
    const r = document.getElementById("receipt");
    if (!r) return;
    const v = r.querySelector(".totalrow .tv");
    if (v) v.textContent = money(total());
    lastTotal = total();
  }

  // -------------------------------------------------------------------------
  //  render
  // -------------------------------------------------------------------------
  // Where the layout changes from a phone column to the desktop's grid. Above
  // it the app is the desktop application: four columns, the receipt in a rail,
  // already open.
  // The submission build is the PHONE app: it renders in the centred phone
  // column at every window width. The desktop-width grid is off by default and
  // reachable only for testing, via index.html?wide=1. Every use of WIDE below
  // (isWide(), wideQuery) goes through this one constant.
  const WIDE = new URLSearchParams(location.search).has('wide')
    ? "(min-width: 1120px)"
    : "(min-width: 99999px)";
  const isWide = () => window.matchMedia(WIDE).matches;

  function buildSection(s) {
    const sec = el("section");
    sec.appendChild(el("h2", null, s.title));
    for (let i = 0; i < s.controls.length; ) {
      if (COMBO_PARTS.indexOf(s.controls[i].key) >= 0 && !comboOn()) { i++; continue; }
      if (CARD_PARTS.indexOf(s.controls[i].key) >= 0 &&
          state.sel["paymentMethod"] !== "card") { i++; continue; }

      const row = INLINE[s.controls[i].key];
      if (!row) {
        const w = buildControl(s.controls[i]);
        w.id = "ctl-" + s.controls[i].key;
        sec.appendChild(w);
        i++;
        continue;
      }
      // Only CONSECUTIVE controls with the same row name are grouped, and every
      // other control keeps its own line.
      const holder = el("div", "control");
      const grid = el("div", "inlinegrid");
      while (i < s.controls.length && INLINE[s.controls[i].key] === row) {
        const w = buildControl(s.controls[i]);
        w.id = "ctl-" + s.controls[i].key;
        w.classList.add("inlinecell");
        grid.appendChild(w);
        i++;
      }
      holder.appendChild(grid);
      sec.appendChild(holder);
    }
    return sec;
  }

  function render() {
    checkShape();
    // Keep the scroll position across a rebuild. render() replaces every
    // section's DOM, which resets the page to the top -- so ticking "Make it a
    // combo" sent the participant to the top of the order, and they had to
    // scroll back down to see what they had just switched on.
    const keepY = window.scrollY;
    const wide = isWide();
    const app = document.getElementById("sections");
    app.innerHTML = "";
    const railHost = document.getElementById("railSections");
    if (railHost) railHost.innerHTML = "";

    if (wide) {
      // Four INDEPENDENT columns, each stacking its own panels -- which is what
      // the desktop application does, and why its panels never stretch. A
      // row-based grid made every panel in a row the height of the tallest, which
      // left slack inside the short ones.
      app.className = "grid4";
      const cols = [0, 1, 2, 3].map(() => {
        const d = el("div", "gcol");
        app.appendChild(d);
        return d;
      });
      window.SCHEMA.forEach(s => {
        if (s.column === -1) {
          // Payment and Loyalty belong in the rail, as they do on the desktop
          if (railHost) railHost.appendChild(buildSection(s));
          return;
        }
        (cols[s.column] || cols[3]).appendChild(buildSection(s));
      });
    } else {
      app.className = "";
      window.SCHEMA.forEach(s => app.appendChild(buildSection(s)));
    }
    showErrors();
    buildReceipt();
    if (keepY > 0) window.scrollTo(0, keepY);
  }

  // Re-render when the layout changes SHAPE, not on every pixel of a drag.
  //
  // This listens to the media query rather than to window.resize. A resize
  // listener only fires for a real window resize, so a width change that came
  // from anything else left the old structure in place -- and going from full
  // screen down to a phone kept the four-column DOM while the stylesheet hid the
  // rail, which took Payment and Loyalty off the screen entirely. The media query
  // fires whenever the condition actually flips, whatever caused it.
  const wideQuery = window.matchMedia(WIDE);

  function applyShape(wide) {
    if (wide === lastWide) return;
    lastWide = wide;
    // The receipt is forced open above the threshold: the rail has room for it,
    // so there is nothing to collapse it for.
    if (wide) receiptOpen = true;
    render();
  }

  function onResize() { applyShape(isWide()); }

  // A safety net. If the document disagrees with what the width says it should
  // be, put it right -- a wrong structure here means missing controls, which is
  // worse than a wasted re-render.
  function onShapeChange(e) { applyShape(e.matches); }

  function checkShape() {
    if (isWide() !== lastWide) applyShape(isWide());
  }

  // -------------------------------------------------------------------------
  //  drag-to-scroll
  // -------------------------------------------------------------------------
  // The page is a phone page, and the one gesture a phone does not have is the
  // mouse wheel. This makes the DOCUMENT itself draggable with any pointer:
  // press, move past a small threshold, and the page follows the pointer; let
  // go while moving and it flings on.
  //
  // Why the document and not a fixed-height scroll container: the page already
  // scrolls the document -- html is the scrollingElement, #bar is
  // position:fixed and the header position:sticky, all of which depend on that,
  // and render() preserves the scroll position with window.scrollTo. A scroll
  // container would mean rebuilding all of that, so the smaller change is kept:
  // the pinned TOTAL / PLACE ORDER bar keeps working exactly as it does now.
  //
  // It is scoped so it can never fight a control: a press that starts on a
  // wheel, a dial, a radio/checkbox label, a text field, a button, a link, the
  // quantity stepper or the pinned receipt is left entirely alone, so a drag on
  // a wheel turns the wheel and a tap still selects.
  function enableDragScroll() {
    const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)");

    // A press that starts on any of these must NOT become a page drag: a wheel
    // or dial turns, a label toggles its input, a field takes focus, a button
    // or link fires. closest() covers a press on any descendant of one.
    const NO_DRAG = [
      "input", "button", "select", "textarea", "label", "a",
      "[role=slider]", "[role=spinbutton]", "[role=switch]",
      "[role=checkbox]", "[role=radio]", "[role=tab]", "[role=option]",
      ".wheel", ".dial", ".grabber", ".qty", "#bar", "#done", "#toppicks",
      "#suggest"
    ].join(",");

    const THRESHOLD = 8;      // px of travel before a press becomes a drag
    const FRICTION  = 0.95;   // velocity kept per 60fps frame, for the fling
    const MIN_FLING = 0.05;   // px/ms below which the fling has settled

    let id = null, active = false, dragged = false;
    let startY = 0, startScroll = 0;
    let lastY = 0, lastT = 0, vel = 0, raf = 0;

    const scroller = () => document.scrollingElement || document.documentElement;

    function stopFling() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }

    // Momentum: keep moving at the release velocity, decaying per frame. The
    // pointer moved up, the page scrolls down, so the sign is inverted. Skipped
    // when the user asked for reduced motion -- the drag still works, it just
    // stops dead on release.
    function fling(v) {
      let last = performance.now();
      const step = now => {
        const dt = Math.min(48, now - last);
        last = now;
        if (Math.abs(v) < MIN_FLING) { raf = 0; return; }
        scroller().scrollTop -= v * dt;
        v *= Math.pow(FRICTION, dt / (1000 / 60));
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }

    // A real drag still ends with a click at the release point. Swallow exactly
    // one, so a flick that finishes over a radio does not choose it -- a plain
    // tap (below threshold) never gets here and keeps its click.
    function swallowClick() {
      const kill = ev => {
        ev.preventDefault();
        ev.stopPropagation();
        document.removeEventListener("click", kill, true);
      };
      document.addEventListener("click", kill, true);
      setTimeout(() => document.removeEventListener("click", kill, true), 350);
    }

    function onDown(ev) {
      stopFling();                                     // a new press ends a fling
      if (!ev.isPrimary) return;
      if (ev.button !== undefined && ev.button !== 0) return;   // primary only
      if (ev.target && ev.target.closest && ev.target.closest(NO_DRAG)) return;
      id = ev.pointerId;
      active = true; dragged = false;
      startY = lastY = ev.clientY;
      startScroll = scroller().scrollTop;
      lastT = ev.timeStamp || performance.now();
      vel = 0;
      // Stop the press from starting a text selection, so a mouse drag moves
      // the page instead of painting it. Excluded controls never reach here, so
      // their focus and caret are untouched.
      ev.preventDefault();
    }

    function onMove(ev) {
      if (!active || ev.pointerId !== id) return;
      const dy = ev.clientY - startY;
      if (!dragged) {
        if (Math.abs(dy) < THRESHOLD) return;          // a wobble, not a drag
        dragged = true;
        document.documentElement.classList.add("dragging");
      }
      scroller().scrollTop = startScroll - dy;
      const t = ev.timeStamp || performance.now();
      const dt = t - lastT;
      if (dt > 0) vel = (ev.clientY - lastY) / dt;     // px per ms, down = +
      lastY = ev.clientY; lastT = t;
    }

    function onUp(ev) {
      if (!active || ev.pointerId !== id) return;
      const wasDragged = dragged, v = vel;
      active = false; dragged = false; id = null;
      document.documentElement.classList.remove("dragging");
      if (!wasDragged) return;                         // a tap is left alone
      swallowClick();
      if (!REDUCE.matches && Math.abs(v) > MIN_FLING) fling(v);
    }

    function onCancel(ev) {
      if (ev.pointerId !== id) return;
      active = false; dragged = false; id = null;
      document.documentElement.classList.remove("dragging");
    }

    // A touch that the browser decides to pan (touch-action: pan-y) is taken
    // over by the OS and arrives here as pointercancel, which stands this down.
    document.addEventListener("pointerdown", onDown, { passive: false });
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointercancel", onCancel);
  }

  // -------------------------------------------------------------------------
  //  start
  // -------------------------------------------------------------------------
  function seedDefaults() {
    state.sel = {}; state.multi = {}; state.val = {}; state.text = {}; state.order = [];
    window.SCHEMA.forEach(s => s.controls.forEach(c => {
      if (c.kind === "radio" || c.kind === "combo") {
        if (c.options.length) state.sel[c.key] = c.options[0].key;
      } else if (c.kind === "slider" || c.kind === "dial" || c.kind === "spin") {
        state.val[c.key] = c.def !== undefined ? c.def : 0;
      }
    }));
    state.val["quantity"] = state.val["quantity"] || 1;
    lastTotal = null;
  }

  function start() {
    lastWide = isWide();
    if (lastWide) receiptOpen = true;
    window.addEventListener("resize", onResize);
    if (wideQuery.addEventListener) wideQuery.addEventListener("change", onShapeChange);
    else if (wideQuery.addListener) wideQuery.addListener(onShapeChange);
    // Defaults: the first option of every single-choice control, and the middle
    // of every analogue control -- the same starting point the desktop's
    // seedDefaults gives.
    seedDefaults();

    document.getElementById("reset").addEventListener("click", () => {
      seedDefaults();
      document.getElementById("receipt").dataset.open = "0";
      receiptOpen = false;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
      document.getElementById("place").addEventListener("click", () => {
      if (!isComplete()) return;
      document.getElementById("done").classList.add("on");
    });
    document.getElementById("doneClose").addEventListener("click", () => {
      document.getElementById("done").classList.remove("on");
    });

    // Swipe the page, the way a handset does -- the wheel is the one gesture a
    // phone does not have.
    enableDragScroll();

    render();
  }

  document.addEventListener("DOMContentLoaded", start);
})();
