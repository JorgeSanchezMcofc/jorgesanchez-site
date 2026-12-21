/* Stainless Steel Specialists: page behaviour.
   Needs plates.js (SSS_PLATES), catalog.js (SSS_CATALOG) and rates.js (SSSRates) loaded first. */
(function () {
  "use strict";

  const CATALOG = window.SSS_CATALOG || [];
  const PLATES = window.SSS_PLATES || {};
  const Rates = window.SSSRates;
  const ITEMS = {};
  CATALOG.forEach((c) => c.items.forEach((it) => { ITEMS[it.id] = it; }));
  const STAMP_IDS = ["frac-500", "light-tower", "gen-25", "air-185"];
  const STORE_KEY = "sss-quote-v1";

  const TEXT = {
    en: {
      "ribbon": "Preview. Phone and email are pending.",
      "nav.rates": "Equipment", "nav.how": "How it works", "nav.faq": "Questions", "nav.quote": "Request a quote",
      "hero.h1": "Rent the whole location on one ticket.",
      "hero.sub": "Steel and stainless tanks, power, light, mats and iron for oilfield crews in Texas, Oklahoma, Arkansas and Mexico. Starting rates are posted for everything we can price up front.",
      "hero.cta1": "Build a quote", "hero.cta2": "See rates",
      "hero.alt": "Stainless steel frac tanks lined up on a well pad at dusk",
      "stamp.per": "a day",
      "rates.h2": "Equipment and starting rates",
      "rates.p": "Rates are in US dollars per unit. A week is 7 days and a 4-week period is 28 days. Delivery, fuel, cleaning and tax are quoted for your location.",
      "chips.label": "Equipment categories",
      "col.item": "Equipment", "day": "Day", "week": "Week", "m4": "4 weeks", "hourly": "Hourly", "dayFt": "Day, per ft",
      "quoted": "Quoted per job",
      "add": "Add", "addAria": "Add {name} to your quote", "less": "One less: {name}", "more": "One more: {name}",
      "qtyFt": "{n} ft",
      "bar.one": "1 item in your quote", "bar.many": "{n} items in your quote",
      "bar.est": "About {amt} for {d} days", "bar.est1": "About {amt} for 1 day", "bar.noest": "Priced with your quote", "bar.review": "Review quote",
      "how.h2": "How renting works",
      "how.1t": "Build your list", "how.1p": "Add equipment from the catalog and set how many days you need it.",
      "how.2t": "Send the request", "how.2p": "Tell us the lease or location, the start date and who to call.",
      "how.3t": "Get a firm quote", "how.3p": "We confirm availability and price delivery, fuel and cleaning for that location.",
      "how.4t": "Delivery and pickup", "how.4p": "Equipment arrives ready to work. When the job is done, call it off rent and we pick it up.",
      "terms.h2": "What the rates cover",
      "terms.1t": "Rental periods", "terms.1p": "A day is one calendar day on rent, a week is 7 days and a 4-week period is 28 days. A longer rental drops to the lower rate on its own. Items listed with only a 4-week rate bill by the full period.",
      "terms.2t": "Machine hours", "terms.2p": "Rates for equipment with an hour meter assume one shift: 8 hours a day, 40 a week or 160 per 4 weeks. Around-the-clock use is quoted as extra shifts.",
      "terms.3t": "Not included", "terms.3p": "Delivery and pickup, fuel, tank washout, damage waiver and sales tax.",
      "terms.4t": "Operators", "terms.4p": "Trucks listed with an operator bill by the hour. All other equipment rents without an operator.",
      "terms.5t": "Photos", "terms.5p": "Photos show typical equipment. The unit you receive may look different.",
      "terms.6t": "Starting rates", "terms.6p": "Rates are current as of December 2026. Your quote confirms the final price.",
      "faq.h2": "Questions",
      "faq.1q": "Why do some items have no rate?", "faq.1a": "Pressure control, downhole tools and production packages depend on pressure rating, run time and well conditions. We price those per job.",
      "faq.2q": "Can one request cover a whole location?", "faq.2a": "Yes. Add everything to one list, from tanks and light towers to mats and trucks, and you get a single quote.",
      "faq.3q": "How is a partial week or month billed?", "faq.3a": "You pay the lowest total. Five days never cost more than the week rate, and three weeks never cost more than the 4-week rate.",
      "faq.4q": "What does the estimate leave out?", "faq.4a": "Delivery and pickup, fuel, tank washout, damage waiver and tax. They depend on where the equipment is going, so they come with the quote.",
      "quote.h2": "Request a quote",
      "quote.lead": "Send one list for the whole location. The estimate updates as you add equipment and change the rental length.",
      "quote.list": "Your list",
      "quote.empty": "Your list is empty. Add equipment from the catalog, or describe what you need in the notes.",
      "quote.days": "Rental length in days", "quote.p7": "1 week", "quote.p14": "2 weeks", "quote.p28": "4 weeks",
      "quote.est": "Estimated rental",
      "quote.estNote": "For {d} days, before delivery, fuel, cleaning and tax.", "quote.estNote1": "For 1 day, before delivery, fuel, cleaning and tax.",
      "quote.sep1": "1 item is priced separately.", "quote.sepN": "{n} items are priced separately.",
      "line.hourly": "{amt} per hour, billed separately", "line.quoted": "Quoted per job", "line.each": "{amt} for {d} days", "line.each1": "{amt} for 1 day",
      "f.name": "Name", "f.company": "Company", "f.phone": "Phone", "f.email": "Email",
      "f.site": "Lease or location", "f.sitePh": "County or municipality, lease name or GPS pin",
      "f.start": "Start date", "f.notes": "Notes", "f.notesPh": "Access, hours, anything we should know",
      "f.review": "Review request",
      "err.name": "Add a name.", "err.contact": "Add a phone number or an email so we can reply.",
      "done.h3": "Request ready",
      "done.p": "Send it to info@stainlessrentals.com from your email app, or call (913) 210-1685.", "done.send": "Send by email", "done.call": "Call",
      "done.label": "Request text", "done.copy": "Copy request", "done.copied": "Copied", "done.copyFail": "Select the text above and copy it.", "done.edit": "Keep editing",
      "sum.title": "Quote request for Stainless Steel Specialists",
      "sum.equipment": "Equipment", "sum.none": "No equipment selected. See notes.",
      "sum.length": "Rental length", "sum.days": "{d} days", "sum.day1": "1 day",
      "sum.est": "Estimated rental", "sum.estTail": "before delivery, fuel, cleaning and tax",
      "foot.tag": "Oilfield equipment rentals", "foot.phone": "Phone", "foot.email": "Email", "foot.area": "Service area", "foot.areaValue": "Texas, Oklahoma, Arkansas and Mexico", "foot.pending": "Pending",
      "foot.note": "Starting rates as of December 2026, before delivery, fuel, cleaning and tax. Photos show typical equipment."
    },
    es: {
      "ribbon": "Vista previa. Faltan teléfono y correo.",
      "nav.rates": "Equipo", "nav.how": "Cómo funciona", "nav.faq": "Preguntas", "nav.quote": "Pedir cotización",
      "hero.h1": "Renta toda la locación en un solo ticket.",
      "hero.sub": "Tanques de acero y de acero inoxidable, energía, iluminación, rig mats y tubería de alta presión para cuadrillas petroleras en Texas, Oklahoma, Arkansas y México. Publicamos tarifas base de todo lo que se puede cotizar por adelantado.",
      "hero.cta1": "Armar cotización", "hero.cta2": "Ver tarifas",
      "hero.alt": "Frac tanks de acero inoxidable alineados en una locación al anochecer",
      "stamp.per": "al día",
      "rates.h2": "Equipo y tarifas base",
      "rates.p": "Tarifas en dólares por unidad. Una semana son 7 días y un periodo de 4 semanas son 28 días. Entrega, combustible, limpieza e impuestos se cotizan según tu locación.",
      "chips.label": "Categorías de equipo",
      "col.item": "Equipo", "day": "Día", "week": "Semana", "m4": "4 semanas", "hourly": "Por hora", "dayFt": "Día, por ft",
      "quoted": "Se cotiza por trabajo",
      "add": "Agregar", "addAria": "Agregar {name} a tu cotización", "less": "Uno menos: {name}", "more": "Uno más: {name}",
      "qtyFt": "{n} ft",
      "bar.one": "1 equipo en tu cotización", "bar.many": "{n} equipos en tu cotización",
      "bar.est": "Aprox. {amt} por {d} días", "bar.est1": "Aprox. {amt} por 1 día", "bar.noest": "Precio con tu cotización", "bar.review": "Ver cotización",
      "how.h2": "Cómo funciona la renta",
      "how.1t": "Arma tu lista", "how.1p": "Agrega equipo del catálogo e indica cuántos días lo necesitas.",
      "how.2t": "Manda la solicitud", "how.2p": "Dinos el lease o la locación, la fecha de inicio y a quién llamar.",
      "how.3t": "Recibe una cotización en firme", "how.3p": "Confirmamos disponibilidad y cotizamos entrega, combustible y limpieza para esa locación.",
      "how.4t": "Entrega y recolección", "how.4p": "El equipo llega listo para trabajar. Cuando termines, avisa y pasamos por él.",
      "terms.h2": "Qué incluyen las tarifas",
      "terms.1t": "Periodos de renta", "terms.1p": "Un día es un día natural en renta, una semana son 7 días y un periodo de 4 semanas son 28 días. Las rentas largas pasan solas a la tarifa más baja. Los equipos que solo tienen tarifa de 4 semanas se cobran por periodo completo.",
      "terms.2t": "Horas de máquina", "terms.2p": "Las tarifas de equipo con horómetro consideran un turno: 8 horas al día, 40 a la semana o 160 por 4 semanas. El uso continuo se cotiza como turnos adicionales.",
      "terms.3t": "No incluido", "terms.3p": "Entrega y recolección, combustible, lavado de tanques, cobertura por daños e impuestos.",
      "terms.4t": "Operadores", "terms.4p": "Los camiones que incluyen operador se cobran por hora. El resto del equipo se renta sin operador.",
      "terms.5t": "Fotos", "terms.5p": "Las fotos muestran equipo representativo. La unidad que recibas puede verse distinta.",
      "terms.6t": "Tarifas base", "terms.6p": "Tarifas vigentes a diciembre de 2026. La cotización confirma el precio final.",
      "faq.h2": "Preguntas",
      "faq.1q": "¿Por qué algunos equipos no tienen tarifa?", "faq.1a": "El control de presión, las herramientas de fondo y los paquetes de producción dependen de la presión, el tiempo de operación y las condiciones del pozo. Esos se cotizan por trabajo.",
      "faq.2q": "¿Puedo pedir todo lo de una locación en una sola solicitud?", "faq.2a": "Sí. Agrega todo a una lista, desde tanques y torres de iluminación hasta rig mats y camiones, y recibes una sola cotización.",
      "faq.3q": "¿Cómo se cobra una semana o un mes incompleto?", "faq.3a": "Pagas el total más bajo. Cinco días nunca cuestan más que la tarifa semanal y tres semanas nunca cuestan más que la de 4 semanas.",
      "faq.4q": "¿Qué no incluye el estimado?", "faq.4a": "Entrega y recolección, combustible, lavado de tanques, cobertura por daños e impuestos. Dependen de a dónde va el equipo, así que llegan con la cotización.",
      "quote.h2": "Pide tu cotización",
      "quote.lead": "Manda una sola lista para toda la locación. El estimado se actualiza conforme agregas equipo y cambias los días de renta.",
      "quote.list": "Tu lista",
      "quote.empty": "Tu lista está vacía. Agrega equipo del catálogo o describe lo que necesitas en las notas.",
      "quote.days": "Días de renta", "quote.p7": "1 semana", "quote.p14": "2 semanas", "quote.p28": "4 semanas",
      "quote.est": "Renta estimada",
      "quote.estNote": "Por {d} días, sin entrega, combustible, limpieza ni impuestos.", "quote.estNote1": "Por 1 día, sin entrega, combustible, limpieza ni impuestos.",
      "quote.sep1": "1 equipo se cotiza aparte.", "quote.sepN": "{n} equipos se cotizan aparte.",
      "line.hourly": "{amt} por hora, se cobra aparte", "line.quoted": "Se cotiza por trabajo", "line.each": "{amt} por {d} días", "line.each1": "{amt} por 1 día",
      "f.name": "Nombre", "f.company": "Empresa", "f.phone": "Teléfono", "f.email": "Correo",
      "f.site": "Lease o locación", "f.sitePh": "Condado o municipio, nombre del lease o ubicación GPS",
      "f.start": "Fecha de inicio", "f.notes": "Notas", "f.notesPh": "Acceso, horarios, lo que debamos saber",
      "f.review": "Revisar solicitud",
      "err.name": "Escribe un nombre.", "err.contact": "Agrega un teléfono o un correo para poder responderte.",
      "done.h3": "Solicitud lista",
      "done.p": "Envíala a info@stainlessrentals.com desde tu correo, o llama al (913) 210-1685.", "done.send": "Enviar por correo", "done.call": "Llamar",
      "done.label": "Texto de la solicitud", "done.copy": "Copiar solicitud", "done.copied": "Copiada", "done.copyFail": "Selecciona el texto de arriba y cópialo.", "done.edit": "Seguir editando",
      "sum.title": "Solicitud de cotización para Stainless Steel Specialists",
      "sum.equipment": "Equipo", "sum.none": "Sin equipo seleccionado. Ver notas.",
      "sum.length": "Días de renta", "sum.days": "{d} días", "sum.day1": "1 día",
      "sum.est": "Renta estimada", "sum.estTail": "sin entrega, combustible, limpieza ni impuestos",
      "foot.tag": "Renta de equipo petrolero", "foot.phone": "Teléfono", "foot.email": "Correo", "foot.area": "Zona de servicio", "foot.areaValue": "Texas, Oklahoma, Arkansas y México", "foot.pending": "Pendiente",
      "foot.note": "Tarifas base a diciembre de 2026, sin entrega, combustible, limpieza ni impuestos. Las fotos muestran equipo representativo."
    }
  };

  const FORM_FIELDS = ["name", "company", "phone", "email", "site", "start", "notes"];
  let state = { lang: null, cart: {}, days: 28, form: {}, reviewed: false };
  let quoteInView = false;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const t = (key, vars) => {
    let s = (TEXT[state.lang] && TEXT[state.lang][key]) || TEXT.en[key] || key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  };
  const money = (n) => {
    const whole = Math.abs(n - Math.round(n)) < 0.005;
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 });
  };
  const clampDays = (d) => { d = Math.round(Number(d)); return Number.isFinite(d) ? Math.min(730, Math.max(1, d)) : 28; };
  const cleanCart = (raw) => {
    const out = {};
    if (raw && typeof raw === "object") Object.keys(raw).forEach((id) => {
      const q = Math.round(Number(raw[id]));
      if (ITEMS[id] && Number.isFinite(q) && q > 0) out[id] = Math.min(q, 100000);
    });
    return out;
  };

  /* ---------- storage: the list, rental length and language stay in this browser ---------- */
  function loadLocal() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved && typeof saved === "object") {
        if (saved.lang === "en" || saved.lang === "es") state.lang = saved.lang;
        state.cart = cleanCart(saved.cart);
        if (saved.days != null) state.days = clampDays(saved.days);
      }
    } catch (e) { /* storage unavailable: carry on without it */ }
  }
  function saveLocal() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ lang: state.lang, cart: state.cart, days: state.days })); } catch (e) { /* ignore */ }
  }

  /* ---------- catalog ---------- */
  function rateCells(it) {
    if (it.h != null) {
      return '<div class="cells"><div class="cell wide"><span class="l">' + esc(t("hourly")) + '</span><span class="v">' + money(it.h) + "</span></div></div>";
    }
    if (!Rates.hasPeriodRate(it)) return '<p class="quoted">' + esc(t("quoted")) + "</p>";
    if (it.unit === "ft") {
      return '<div class="cells"><div class="cell wide"><span class="l">' + esc(t("dayFt")) + '</span><span class="v">' + money(it.d) + "</span></div></div>";
    }
    let html = '<div class="cells">';
    if (it.d != null) html += '<div class="cell d"><span class="l">' + esc(t("day")) + '</span><span class="v">' + money(it.d) + "</span></div>";
    if (it.w != null) html += '<div class="cell w"><span class="l">' + esc(t("week")) + '</span><span class="v">' + money(it.w) + "</span></div>";
    if (it.m != null) html += '<div class="cell m"><span class="l">' + esc(t("m4")) + '</span><span class="v">' + money(it.m) + "</span></div>";
    return html + "</div>";
  }

  function actHTML(it) {
    const qty = state.cart[it.id] || 0, name = it.name[state.lang];
    if (!qty) {
      return '<button type="button" class="add" data-act="add" data-id="' + it.id + '" aria-label="' + esc(t("addAria", { name: name })) + '">' + esc(t("add")) + "</button>";
    }
    const shown = it.unit === "ft" ? t("qtyFt", { n: qty.toLocaleString("en-US") }) : String(qty);
    return '<span class="step"><button type="button" data-act="dec" data-id="' + it.id + '" aria-label="' + esc(t("less", { name: name })) + '">&minus;</button>' +
      "<output>" + esc(shown) + "</output>" +
      '<button type="button" data-act="inc" data-id="' + it.id + '" aria-label="' + esc(t("more", { name: name })) + '">+</button></span>';
  }

  function rowHTML(it) {
    const lang = state.lang;
    return '<li class="row" data-row="' + it.id + '"><div class="main"><h3>' + esc(it.name[lang]) + "</h3>" +
      (it.spec ? '<p class="spec">' + esc(it.spec[lang]) + "</p>" : "") + "</div>" +
      rateCells(it) + '<div class="act">' + actHTML(it) + "</div></li>";
  }

  function renderCatalog() {
    const lang = state.lang;
    $("#chips").innerHTML = CATALOG.map((c) => '<a class="chip" href="#' + c.id + '" data-chip="' + c.id + '">' + esc(c.name[lang]) + "</a>").join("");
    $("#catalog").innerHTML = CATALOG.map((c) => {
      const priced = c.items.some((it) => it.h != null || Rates.hasPeriodRate(it));
      return '<section class="cat" id="' + c.id + '" aria-labelledby="h-' + c.id + '">' +
        '<figure class="plate" data-plate="' + c.id + '" role="img" aria-label="' + esc(c.alt[lang]) + '"><canvas></canvas></figure>' +
        '<div class="cat-body"><h2 id="h-' + c.id + '">' + esc(c.name[lang]) + '</h2><p class="blurb">' + esc(c.blurb[lang]) + "</p>" +
        (priced ? '<div class="cols" aria-hidden="true"><span>' + esc(t("col.item")) + "</span><span>" + esc(t("day")) + "</span><span>" + esc(t("week")) + "</span><span>" + esc(t("m4")) + "</span><span></span></div>" : "") +
        '<ul class="rates">' + c.items.map(rowHTML).join("") + "</ul></div></section>";
    }).join("");
  }

  function syncRow(id) {
    const row = $('[data-row="' + id + '"]');
    if (row && ITEMS[id]) $(".act", row).innerHTML = actHTML(ITEMS[id]);
  }

  /* ---------- hero rate stamp ---------- */
  function renderStamp() {
    $("#stamp").innerHTML = STAMP_IDS.filter((id) => ITEMS[id] && ITEMS[id].d != null).map((id) => {
      const it = ITEMS[id];
      return "<div><dt>" + esc(it.name[state.lang]) + "</dt><dd>" + money(it.d) + "<small>" + esc(t("stamp.per")) + "</small></dd></div>";
    }).join("");
  }

  /* ---------- quote list, estimate and bottom bar ---------- */
  function currentEstimate() {
    return Rates.estimate(state.cart, (id) => ITEMS[id], state.days);
  }

  function renderQuote() {
    const est = currentEstimate(), d = state.days;
    const ids = Object.keys(state.cart);
    $("#quote-empty").hidden = ids.length > 0;
    $("#quote-lines").innerHTML = est.lines.map((ln) => {
      const it = ITEMS[ln.id];
      let detail;
      if (ln.cost != null) detail = t(d === 1 ? "line.each1" : "line.each", { amt: money(ln.cost), d: d });
      else detail = it.h != null ? t("line.hourly", { amt: money(it.h) }) : t("line.quoted");
      return '<li class="line"><span class="line-name">' + esc(it.name[state.lang]) + '</span><span class="line-cost">' + esc(detail) + "</span>" + actHTML(it) + "</li>";
    }).join("");
    $("#est-value").textContent = money(est.total);
    let note = t(d === 1 ? "quote.estNote1" : "quote.estNote", { d: d });
    if (est.separate === 1) note += " " + t("quote.sep1");
    else if (est.separate > 1) note += " " + t("quote.sepN", { n: est.separate });
    $("#est-note").textContent = note;
    $("#est").hidden = ids.length === 0;
    const daysInput = $("#f-days");
    if (document.activeElement !== daysInput) daysInput.value = d;
    $$(".preset").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.days) === d)));
    if (state.reviewed) showSummary(false);
  }

  function renderBar() {
    const n = Object.keys(state.cart).length, est = currentEstimate(), bar = $("#bar");
    const on = n > 0 && !quoteInView;
    bar.classList.toggle("on", on);
    document.body.classList.toggle("has-bar", on);
    if (!n) return;
    $("#bar-n").textContent = n === 1 ? t("bar.one") : t("bar.many", { n: n });
    $("#bar-e").textContent = est.total > 0 ? t(state.days === 1 ? "bar.est1" : "bar.est", { amt: money(est.total), d: state.days }) : t("bar.noest");
  }

  function setQty(id, qty) {
    if (!ITEMS[id]) return;
    if (qty > 0) state.cart[id] = Math.min(qty, 100000); else delete state.cart[id];
    saveLocal();
    syncRow(id);
    renderQuote();
    renderBar();
  }

  function onAct(btn) {
    const id = btn.dataset.id, act = btn.dataset.act, it = ITEMS[id];
    if (!it) return;
    const step = it.unit === "ft" ? 50 : 1, first = it.unit === "ft" ? 100 : 1, now = state.cart[id] || 0;
    const scope = btn.closest("#quote-lines") ? "#quote-lines" : "#catalog";
    if (act === "add") setQty(id, first);
    else if (act === "inc") setQty(id, now + step);
    else if (act === "dec") setQty(id, now - step);
    const pick = (a) => $(scope + ' [data-id="' + id + '"][data-act="' + a + '"]');
    const next = pick(act === "add" ? "inc" : act) || pick("inc") || pick("add");
    if (next) next.focus({ preventScroll: true });
  }

  /* ---------- request form ---------- */
  function fillForm() {
    FORM_FIELDS.forEach((k) => { const el = $("#f-" + k); if (el && state.form[k] != null) el.value = state.form[k]; });
    $("#f-days").value = state.days;
  }

  function summaryText() {
    const f = state.form, est = currentEstimate(), d = state.days, out = [t("sum.title"), ""];
    const add = (label, v) => { if (v && String(v).trim()) out.push(label + ": " + String(v).trim()); };
    add(t("f.name"), f.name); add(t("f.company"), f.company); add(t("f.phone"), f.phone); add(t("f.email"), f.email);
    add(t("f.site"), f.site); add(t("f.start"), f.start);
    out.push(t("sum.length") + ": " + (d === 1 ? t("sum.day1") : t("sum.days", { d: d })), "", t("sum.equipment"));
    if (!est.lines.length) out.push(t("sum.none"));
    est.lines.forEach((ln) => {
      const it = ITEMS[ln.id];
      const qty = it.unit === "ft" ? t("qtyFt", { n: ln.qty.toLocaleString("en-US") }) : String(ln.qty);
      const tail = ln.cost != null ? money(ln.cost) : (it.h != null ? t("line.hourly", { amt: money(it.h) }) : t("line.quoted"));
      out.push(qty + " x " + it.name[state.lang] + ": " + tail);
    });
    if (est.total > 0) out.push(t("sum.est") + ": " + money(est.total) + " (" + t("sum.estTail") + ")");
    if (f.notes && f.notes.trim()) out.push("", t("f.notes") + ": " + f.notes.trim());
    return out.join("\n");
  }

  function showSummary(moveFocus) {
    const txt = summaryText();
    $("#done-text").value = txt;
    $("#done-send").href = "mailto:info@stainlessrentals.com?subject=" + encodeURIComponent("Quote request" + (state.form.company ? " - " + state.form.company : "")) + "&body=" + encodeURIComponent(txt);
    $("#req").hidden = true;
    $("#done").hidden = false;
    $("#done-hint").textContent = "";
    $("#done-copy").textContent = t("done.copy");
    if (moveFocus) { const h = $("#done-h"); h.focus({ preventScroll: true }); $("#done").scrollIntoView({ block: "nearest" }); }
  }

  function review(ev) {
    ev.preventDefault();
    FORM_FIELDS.forEach((k) => { const el = $("#f-" + k); if (el) state.form[k] = el.value; });
    const f = state.form, errs = [];
    if (!(f.name && f.name.trim())) errs.push(t("err.name"));
    if (!((f.phone && f.phone.trim()) || (f.email && f.email.trim()))) errs.push(t("err.contact"));
    $("#req-err").textContent = errs.join(" ");
    if (errs.length) { $(f.name && f.name.trim() ? "#f-phone" : "#f-name").focus(); return; }
    state.reviewed = true;
    showSummary(true);
  }

  function keepEditing() {
    state.reviewed = false;
    $("#done").hidden = true;
    $("#req").hidden = false;
    $("#f-name").focus({ preventScroll: true });
  }

  function copyRequest() {
    const box = $("#done-text"), btn = $("#done-copy"), hint = $("#done-hint");
    const fail = () => { box.focus(); box.select(); hint.textContent = t("done.copyFail"); };
    try {
      navigator.clipboard.writeText(box.value).then(() => { btn.textContent = t("done.copied"); hint.textContent = ""; }, fail);
    } catch (e) { fail(); }
  }

  /* ---------- language ---------- */
  function applyStatic() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach((el) => { el.setAttribute("placeholder", t(el.dataset.i18nPh)); });
    $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
  }

  function setLang(lang) {
    state.lang = lang === "es" ? "es" : "en";
    saveLocal();
    applyStatic();
    renderStamp();
    renderCatalog();
    renderQuote();
    renderBar();
    mountPlates();
    watchSections();
  }

  /* ---------- picture-perf plates: each photo is drawn as holes in a blued steel sheet ---------- */
  const perf = { imgs: {}, sampler: null, ro: null, raf: 0, queue: new Set() };

  function drawPlate(fig) {
    const rec = perf.imgs[fig.dataset.plate], cv = $("canvas", fig);
    if (!rec || !rec.ready || !cv) return;
    const w = fig.clientWidth, h = fig.clientHeight;
    if (w < 8 || h < 8) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const sig = w + "x" + h + "@" + dpr;
    if (cv.dataset.sig === sig) return;
    const pitch = Math.min(6.5, Math.max(3.4, w / 170)), rowH = pitch * 0.8660254;
    const cols = Math.ceil(w / pitch) + 2, rows = Math.ceil(h / rowH) + 2;

    /* sample the photo at one pixel per hole, cropped to cover the figure */
    const s = perf.sampler || (perf.sampler = document.createElement("canvas"));
    s.width = cols; s.height = rows;
    const sctx = s.getContext("2d", { willReadFrequently: true });
    const iw = rec.img.naturalWidth, ih = rec.img.naturalHeight;
    const fx = parseFloat(fig.dataset.fx || "0.5"), fy = parseFloat(fig.dataset.fy || "0.5");
    let sx = 0, sy = 0, sw = iw, sh = ih;
    if (iw / ih > w / h) { sw = ih * (w / h); sx = (iw - sw) * fx; } else { sh = iw / (w / h); sy = (ih - sh) * fy; }
    sctx.imageSmoothingEnabled = true;
    sctx.imageSmoothingQuality = "high";
    sctx.drawImage(rec.img, sx, sy, sw, sh, 0, 0, cols, rows);
    let px;
    try { px = sctx.getImageData(0, 0, cols, rows).data; }
    catch (e) { fig.style.backgroundImage = 'url("' + rec.img.src + '")'; fig.classList.add("plate-plain"); return; }

    /* stretch the tones so every plate uses the full range of hole sizes */
    const hist = new Uint32Array(256), count = cols * rows;
    for (let i = 0; i < px.length; i += 4) hist[(px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) | 0]++;
    let lo = 0, hi = 255, acc = 0;
    for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc >= count * 0.015) { lo = v; break; } }
    acc = 0;
    for (let v = 255; v >= 0; v--) { acc += hist[v]; if (acc >= count * 0.015) { hi = v; break; } }
    const span = Math.max(hi - lo, 16);

    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "rgb(22,34,47)";
    ctx.fillRect(0, 0, w, h);
    const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
    for (let r = 0; r < rows; r++) {
      const y = r * rowH, off = r & 1 ? pitch / 2 : 0;
      for (let c = 0; c < cols; c++) {
        const i = (r * cols + c) * 4;
        let R = clamp01((px[i] - lo) / span), G = clamp01((px[i + 1] - lo) / span), B = clamp01((px[i + 2] - lo) / span);
        const L = R * 0.299 + G * 0.587 + B * 0.114;
        const rad = pitch * (0.15 + 0.41 * Math.pow(L, 0.72));
        R = Math.max(0.18, clamp01((L + (R - L) * 1.35) * 1.15));
        G = Math.max(0.216, clamp01((L + (G - L) * 1.35) * 1.15));
        B = Math.max(0.27, clamp01((L + (B - L) * 1.35) * 1.15));
        ctx.fillStyle = "rgb(" + ((R * 255) | 0) + "," + ((G * 255) | 0) + "," + ((B * 255) | 0) + ")";
        ctx.beginPath();
        ctx.arc(c * pitch + off, y, rad, 0, 6.2832);
        ctx.fill();
      }
    }
    cv.dataset.sig = sig;
  }

  function mountPlates() {
    if (!perf.ro && "ResizeObserver" in window) {
      perf.ro = new ResizeObserver((entries) => {
        entries.forEach((en) => perf.queue.add(en.target));
        if (!perf.raf) perf.raf = requestAnimationFrame(() => { perf.raf = 0; perf.queue.forEach(drawPlate); perf.queue.clear(); });
      });
    }
    if (perf.ro) perf.ro.disconnect();
    $$(".plate[data-plate]").forEach((fig) => {
      const key = fig.dataset.plate;
      if (!PLATES[key]) return;
      if (!perf.imgs[key]) {
        const rec = (perf.imgs[key] = { img: new Image(), ready: false });
        rec.img.onload = () => { rec.ready = true; $$('.plate[data-plate="' + key + '"]').forEach(drawPlate); };
        rec.img.src = PLATES[key];
      }
      if (perf.ro) perf.ro.observe(fig); else drawPlate(fig);
    });
  }

  /* ---------- section watching: active chip, and hiding the bar next to the quote ---------- */
  let chipWatch = null, quoteWatch = null;
  function watchSections() {
    if (!("IntersectionObserver" in window)) return;
    if (chipWatch) chipWatch.disconnect();
    chipWatch = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const scroller = $("#chips");
        $$(".chip", scroller).forEach((ch) => {
          const on = ch.dataset.chip === en.target.id;
          if (on) { ch.setAttribute("aria-current", "true"); scroller.scrollTo({ left: Math.max(0, ch.offsetLeft - 16), behavior: "smooth" }); }
          else ch.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$(".cat").forEach((sec) => chipWatch.observe(sec));
    if (!quoteWatch) {
      quoteWatch = new IntersectionObserver((entries) => {
        entries.forEach((en) => { quoteInView = en.isIntersecting; });
        renderBar();
      }, { rootMargin: "0px 0px -15% 0px" });
      quoteWatch.observe($("#quote"));
    }
  }

  /* ---------- wiring ---------- */
  function bind() {
    document.addEventListener("click", (ev) => {
      const act = ev.target.closest("[data-act]");
      if (act) { onAct(act); return; }
      const lang = ev.target.closest("[data-lang]");
      if (lang) { setLang(lang.dataset.lang); return; }
      const preset = ev.target.closest(".preset");
      if (preset) { state.days = clampDays(preset.dataset.days); saveLocal(); $("#f-days").value = state.days; renderQuote(); renderBar(); }
    });
    FORM_FIELDS.forEach((k) => {
      const el = $("#f-" + k);
      if (el) el.addEventListener("input", () => { state.form[k] = el.value; });
    });
    const days = $("#f-days");
    days.addEventListener("input", () => { if (days.value !== "") { state.days = clampDays(days.value); saveLocal(); renderQuote(); renderBar(); } });
    days.addEventListener("blur", () => { days.value = state.days; });
    $("#req").addEventListener("submit", review);
    $("#done-edit").addEventListener("click", keepEditing);
    $("#done-copy").addEventListener("click", copyRequest);
  }

  function start(data) {
    loadLocal();
    if (data && typeof data === "object") {
      if (data.lang === "en" || data.lang === "es") state.lang = data.lang;
      if (data.cart) state.cart = cleanCart(data.cart);
      if (data.days != null) state.days = clampDays(data.days);
      if (data.form && typeof data.form === "object") FORM_FIELDS.forEach((k) => { if (typeof data.form[k] === "string") state.form[k] = data.form[k]; });
      state.reviewed = data.reviewed === true;
    }
    if (state.lang !== "en" && state.lang !== "es") state.lang = /^es\b/i.test(navigator.language || "") ? "es" : "en";
    bind();
    fillForm();
    setLang(state.lang);
  }

  /* the platform reloads open pages when a new version is published: hand it the state so nothing typed is lost */
  const hot = window.claude && window.claude.hot;
  if (hot && typeof hot.snapshot === "function") hot.snapshot(() => state);
  if (hot && typeof hot.ready === "function") hot.ready(start); else start((hot && hot.data) || {});
})();
