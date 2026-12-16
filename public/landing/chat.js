/* Qulix Concierge: a guided assistant that gives and collects information.
 *
 * GIVES: answers come only from this page's own content (SITE and COLLECTIONS in app.js), so it never
 * invents services, prices, clients or results. When it doesn't know, it says so and offers a person.
 * TAKES: a short intake (interest, name, email, company, details). Nothing is sent anywhere until the visitor
 * presses "Send to the team". With no backend, that opens a pre-filled email; set LEAD.endpoint to POST the
 * same JSON to a server instead (e.g. the Next.js contact route).
 */
(function () {
  "use strict";
  var LEAD = { to: (SITE.contact.find(function (c) { return /email/i.test(c.label); }) || {}).value || "", endpoint: "/api/contact" };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var html = document.documentElement;

  /* ───────── knowledge, built from the page's own content ───────── */
  var col = function (id) { return COLLECTIONS.find(function (c) { return c.id === id; }) || { cards: [] }; };
  var SERVICES = col("services"), TECH = col("technology"), INDUSTRIES = col("industries"), PRODUCTS = col("products");
  var SERVICE_KEYS = { audit: "audit", workflow: "workflow", automat: "workflow", product: "product", enterprise: "enterprise", moderni: "enterprise", legacy: "enterprise", emerging: "emerging", "edge ai": "emerging", strategy: "strategy", roadmap: "strategy", voice: "voice", "call": "voice", phone: "voice", governance: "governance", complian: "governance", "ai act": "governance", policy: "governance", risk: "governance" };
  function serviceBy(key) { return SERVICES.cards.find(function (c) { return c.title.toLowerCase().indexOf(key) > -1; }); }
  var norm = function (s) { return " " + s.toLowerCase().replace(/[^a-z0-9& ]+/g, " ").replace(/\s+/g, " ").trim() + " "; };
  var has = function (t, words) { return words.some(function (w) { return t.indexOf(w) > -1; }); };

  /* ───────── DOM ───────── */
  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  var root = el("div", "qc");
  root.innerHTML =
    '<button type="button" class="qc-launch" id="qcLaunch" aria-label="Open Qulix Concierge chat" aria-expanded="false" aria-controls="qcPanel"><svg aria-hidden="true" focusable="false"><use href="#qx"/></svg><span class="qc-dot"></span></button>' +
    '<div class="qc-tip" id="qcTip" role="status"><b>Ask me anything.</b><br>About our services, or how AI could fit your business.<button type="button" aria-label="Dismiss">×</button></div>' +
    '<section class="qc-panel" id="qcPanel" role="dialog" aria-label="Qulix Concierge" aria-modal="false">' +
      '<header class="qc-head"><div class="qc-avatar"><svg aria-hidden="true" focusable="false"><use href="#qx"/></svg></div>' +
      '<div><div class="qc-title">Qulix Concierge</div><div class="qc-sub">Online · Guided assistant</div></div>' +
      '<div class="qc-head-btns"><button type="button" class="qc-icon" id="qcReset" aria-label="Start over" title="Start over"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 10a6 6 0 1 0 2-4.5M4 3v4h4" stroke-linecap="square"/></svg></button>' +
      '<button type="button" class="qc-icon" id="qcClose" aria-label="Close chat"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4l12 12M16 4L4 16" stroke-linecap="square"/></svg></button></div></header>' +
      '<div class="qc-log" id="qcLog" role="log" aria-live="polite" aria-relevant="additions"></div>' +
      '<div class="qc-chips" id="qcChips"></div>' +
      '<form class="qc-form" id="qcForm" autocomplete="off"><input class="qc-input" id="qcInput" type="text" maxlength="500" placeholder="Type your question…" aria-label="Your message"><button class="qc-send" type="submit" aria-label="Send"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 10h13M11 4l6 6-6 6" stroke-linecap="square"/></svg></button></form>' +
      '<p class="qc-foot">Guided assistant. A person follows up on anything you send to the team.</p>' +
    "</section>";
  document.body.appendChild(root);
  var $q = function (s) { return root.querySelector(s); };
  var launch = $q("#qcLaunch"), tip = $q("#qcTip"), panel = $q("#qcPanel"), log = $q("#qcLog"), chips = $q("#qcChips"), form = $q("#qcForm"), input = $q("#qcInput");

  var state = { open: false, greeted: false, flow: null, lead: {}, busy: Promise.resolve(), seq: 0 };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); };
  var toEnd = function () { log.scrollTop = log.scrollHeight; };

  /* ───────── rendering ───────── */
  function rich(target, text) {
    text.split(/(\*\*[^*]+\*\*)/).forEach(function (p) {
      if (!p) return;
      if (p.slice(0, 2) === "**") target.appendChild(el("b", null, p.slice(2, -2))); else target.appendChild(document.createTextNode(p));
    });
  }
  function addUser(text) { log.appendChild(el("div", "qc-msg me", text)); toEnd(); }
  async function streamBot(text) {
    var typing = el("div", "qc-typing"); typing.innerHTML = "<i></i><i></i><i></i>"; typing.setAttribute("aria-hidden", "true");
    log.appendChild(typing); toEnd();
    await wait(380 + Math.min(text.length * 7, 700));
    typing.remove();
    var m = el("div", "qc-msg bot"); log.appendChild(m);
    if (reduce) { rich(m, text); toEnd(); return; }
    var words = text.split(/(\s+)/), shown = "";
    for (var i = 0; i < words.length; i++) {
      shown += words[i]; m.textContent = ""; rich(m, shown);
      if (words[i].trim()) { toEnd(); await wait(20); }
    }
    toEnd();
  }
  function btn(label, fn, primary) { var b = el("button", "qc-btn" + (primary ? " primary" : ""), label); b.type = "button"; b.addEventListener("click", fn); return b; }
  function setChips(list) {
    chips.textContent = "";
    list.forEach(function (c, i) {
      var b = el("button", "qc-chip", c.label); b.type = "button"; b.style.setProperty("--i", i);
      b.addEventListener("click", function () { ask(c.q || c.label); });
      chips.appendChild(b);
    });
  }
  function sayCard(c) {
    var card = el("div", "qc-card");
    if (c.kicker) card.appendChild(el("div", "k", c.kicker));
    card.appendChild(el("h4", null, c.title));
    if (c.text) card.appendChild(el("p", null, c.text));
    if (c.items && c.items.length) { var ul = el("ul"); c.items.forEach(function (t) { ul.appendChild(el("li", null, t)); }); card.appendChild(ul); }
    if (c.buttons && c.buttons.length) { var row = el("div", "row"); c.buttons.forEach(function (b) { row.appendChild(b); }); card.appendChild(row); }
    log.appendChild(card); toEnd();
  }
  function saySteps() {
    var box = el("div", "qc-steps");
    SITE.lifecycle.forEach(function (s, i) {
      var d = el("div"); d.style.setProperty("--i", i);
      var n = el("span", "n"); n.style.setProperty("--i", i);
      var t = el("div"); t.appendChild(el("b", null, s.title)); t.appendChild(el("small", null, s.body));
      d.append(n, t); box.appendChild(d);
    });
    log.appendChild(box); toEnd();
  }
  /* queue: messages always appear in order, even if the visitor types fast */
  function say(parts, nextChips) {
    var id = ++state.seq;
    state.busy = state.busy.then(async function () {
      chips.textContent = "";
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (typeof p === "string") await streamBot(p);
        else if (p.card) { await wait(260); sayCard(p.card); }
        else if (p.steps) { await wait(260); saySteps(); }
        else if (p.fn) { p.fn(); }
      }
      if (id === state.seq && nextChips) setChips(nextChips);
    });
    return state.busy;
  }

  /* ───────── content answers ───────── */
  var HOME = [{ label: "What do you offer?", q: "services" }, { label: "How do you work?", q: "approach" }, { label: "Who do you help?", q: "industries" }, { label: "Start an AI audit", q: "start" }];
  function openDetails(colObj, c) {
    return btn("Full details", function () {
      closeChat();
      if (typeof openPanel === "function" && c.copy) setTimeout(function () { openPanel(colObj, c, launch); }, 350);
    });
  }
  function talk(label, interest) { return btn(label || "Talk to the team", function () { startLead(interest); }, true); }
  function serviceCard(c) {
    return { card: { kicker: c.kicker, title: c.title, text: c.line, items: ((c.lists && c.lists[0] && c.lists[0].items) || []).slice(0, 3), buttons: [openDetails(SERVICES, c), talk("Ask about this", c.title)] } };
  }
  function overview() {
    say(["We offer **" + SERVICES.cards.length + " connected capabilities** across the full AI lifecycle. Tap one to learn more, or tell me what you're trying to achieve."],
      SERVICES.cards.map(function (c) { return { label: c.title, q: c.title }; }).concat([{ label: "Start an AI audit", q: "start" }]));
  }
  function answer(raw) {
    var t = norm(raw);
    if (has(t, [" hi ", " hello ", " hey ", " good morning ", " good afternoon ", " good evening "]) && t.split(" ").length < 6) return say(["Hello, great to meet you. I can explain what Qulixlabs does, show how we work, or take a few details so the team can reach out. Where would you like to start?"], HOME);
    if (has(t, [" thanks ", " thank you ", " thx "])) return say(["You're welcome. Anything else I can help with?"], HOME);
    if (has(t, [" bye ", " goodbye ", " see you "])) return say(["Thanks for stopping by. I'll be here if you need anything."], []);
    if (has(t, ["start", "get started", "book", "consult", "talk to", "speak to", "someone", "quote", "proposal", "hire you", "work with", "assessment", "free audit", "reach out", "call me", "meeting", "demo"])) return startLead();
    if (has(t, ["price", "pricing", "cost", "budget", "how much", " fee ", " fees "])) return say(["We don't publish fixed prices because every engagement depends on scope. The usual starting point is an **AI audit**: it maps where AI will pay off, and gives you a clear scope and cost for what comes next. I can pass your details to the team for a tailored estimate."], [{ label: "Start an AI audit", q: "start" }, { label: "What do you offer?", q: "services" }]);
    if (has(t, ["contact", "email", "e mail", "reach", "location", "where are you", "address", "based", "office"])) {
      var m = SITE.contact; var mail = m.find(function (c) { return /email/i.test(c.label); }), loc = m.find(function (c) { return /location/i.test(c.label); });
      return say(["Here's how to reach the team.", { card: { kicker: "Contact", title: mail ? mail.value : "Email us", text: loc ? loc.value : "", buttons: [mail && mail.href ? btn("Email us", function () { location.href = mail.href; }, true) : null, btn("Leave my details", function () { startLead(); })].filter(Boolean) } }], [{ label: "What do you offer?", q: "services" }, { label: "How do you work?", q: "approach" }]);
    }
    if (has(t, ["approach", "process", "how do you work", "how it works", "lifecycle", "steps", "method", "timeline", "phases", "stages"])) return say(["Every engagement follows six phases, so decisions rest on evidence and each phase delivers something you can use.", { steps: 1 }, "Most teams begin with **Discover and Audit**, which is the AI audit."], [{ label: "Start an AI audit", q: "start" }, { label: "What do you offer?", q: "services" }]);
    if (has(t, ["industr", "sector", "who do you", "who do you help", "clients", "customers", "audience", "startup", "enterprise client", "healthcare", "finance", "retail", "who is it for", "who are you for"])) {
      var ind = INDUSTRIES.cards;
      return say(["We work with " + SITE.audiences.slice(0, 5).join(", ").toLowerCase() + " and more. By sector, the areas we focus on include:"],
        ind.slice(0, 6).map(function (c) { return { label: c.title, q: "industry " + c.title }; }).concat([{ label: "Start an AI audit", q: "start" }]));
    }
    var indHit = INDUSTRIES.cards.find(function (c) { return t.indexOf(" " + c.title.toLowerCase().split(/[ &]+/)[0] + " ") > -1; });
    if (indHit && has(t, ["industry", "sector", " " + indHit.title.toLowerCase().split(/[ &]+/)[0] + " "])) return say([{ card: { kicker: "Sector", title: indHit.title, text: indHit.body, items: indHit.ex || [], buttons: [talk("Discuss my use case", indHit.title)] } }], HOME);
    if (has(t, ["technolog", "stack", "tools", "tech", "llm", "model", "vendor", "cloud", "framework"])) return say(["We choose technology to fit the problem, without tying you to any one vendor. Areas we work in:"], TECH.cards.map(function (c) { return { label: c.title, q: "tech " + c.title }; }).slice(0, 8).concat([{ label: "Start an AI audit", q: "start" }]));
    var techHit = TECH.cards.find(function (c) { return t.indexOf(" " + c.title.toLowerCase() + " ") > -1; });
    if (techHit) return say([{ card: { kicker: techHit.kicker || "Technology", title: techHit.title, text: techHit.line || techHit.body, buttons: [talk("Ask about this", techHit.title)] } }], HOME);
    if (has(t, ["exploring", "roadmap of products", "upcoming", "coming soon", "your products", "what are you building"])) return say(["We're exploring a few focus areas. To be clear, these are **focus areas, not launched products**:"], PRODUCTS.cards.map(function (c) { return { label: c.title, q: c.title }; }).slice(0, 7));
    if (has(t, ["what do you offer", "services", "offer", "capabilit", "what do you do", "what can you do", "what you do", "solutions", "help with", "help me"])) return overview();
    var key = Object.keys(SERVICE_KEYS).find(function (k) { return t.indexOf(k) > -1; });
    var svc = key ? serviceBy(SERVICE_KEYS[key]) : SERVICES.cards.find(function (c) { return t.indexOf(" " + c.title.toLowerCase() + " ") > -1; });
    if (svc) return say(["Here's an overview of **" + svc.title + "**."].concat([serviceCard(svc)]), [{ label: "How do you work?", q: "approach" }, { label: "Start an AI audit", q: "start" }, { label: "Other services", q: "services" }]);
    var pr = PRODUCTS.cards.find(function (c) { return t.indexOf(" " + c.title.toLowerCase() + " ") > -1; });
    if (pr) return say([{ card: { kicker: "Exploring", title: pr.title, text: pr.line || pr.body, buttons: [talk("Tell me when it's ready", pr.title)] } }, "This is a focus area we're exploring, not a launched product."], HOME);
    if (has(t, ["about", "mission", "who are you", "company", "vision", "values", "principle"])) return say([SITE.about.lead, "What guides us: " + SITE.about.pillars.map(function (p) { return "**" + p.title + "**"; }).join(", ") + "."], [{ label: "What do you offer?", q: "services" }, { label: "How do you work?", q: "approach" }]);
    /* last resort: loose keyword match across everything on the page */
    var words = t.trim().split(" ").filter(function (w) { return w.length > 3 && ["with", "that", "this", "have", "your", "about", "what", "does", "from", "into", "will", "would", "could", "need", "want", "like"].indexOf(w) < 0; });
    var best = null, score = 0;
    [SERVICES, TECH, INDUSTRIES].forEach(function (cl) { cl.cards.forEach(function (c) {
      var hay = norm([c.title, c.kicker, c.line, c.body, (c.copy || []).join(" ")].join(" "));
      var s = words.reduce(function (a, w) { return a + (hay.indexOf(w) > -1 ? 1 : 0); }, 0);
      if (s > score) { score = s; best = { c: c, cl: cl }; }
    }); });
    if (best && score >= 1) {
      var c = best.c, isSvc = best.cl === SERVICES;
      return say(["This looks closest to what you're asking about:", isSvc ? serviceCard(c) : { card: { kicker: c.kicker || "From our site", title: c.title, text: c.line || c.body, buttons: [talk("Ask the team", c.title)] } }, "If that's not quite it, I can pass your question to the team."], [{ label: "Ask the team", q: "start" }, { label: "What do you offer?", q: "services" }]);
    }
    return say(["I don't have a confident answer to that from what's on this site, and I'd rather not guess. I can pass your question to the team, who will reply by email, or you can browse what we do."], [{ label: "Ask the team", q: "start" }, { label: "What do you offer?", q: "services" }, { label: "How do you work?", q: "approach" }]);
  }

  /* ───────── taking information ───────── */
  var emailOk = function (s) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s); };
  function startLead(interest) {
    closePanelIfOpen();
    open(); addUserIfNeeded();
    state.flow = "interest"; state.lead = {};
    if (interest) { state.lead.interest = interest; state.flow = "name"; return say(["Happy to help with **" + interest + "**. I'll take a few quick details so the right person can follow up. First, what's your name?"], [{ label: "Cancel", q: "cancel" }]); }
    return say(["Happy to connect you with the team. It takes about a minute, and nothing is sent until you confirm. What are you most interested in?"],
      SERVICES.cards.map(function (c) { return { label: c.title, q: c.title }; }).concat([{ label: "Not sure yet", q: "Not sure yet" }, { label: "Cancel", q: "cancel" }]));
  }
  function addUserIfNeeded() { /* the user's own action is already visible; nothing to echo */ }
  function leadStep(text) {
    var L = state.lead, t = text.trim();
    if (/^(cancel|stop|never ?mind|exit)$/i.test(t)) { state.flow = null; state.lead = {}; return say(["No problem, I've cleared that. Is there anything else you'd like to know?"], HOME); }
    if (state.flow === "interest") { L.interest = t; state.flow = "name"; return say(["Great choice. What's your name?"], [{ label: "Cancel", q: "cancel" }]); }
    if (state.flow === "name") { L.name = t.slice(0, 80); state.flow = "email"; return say(["Nice to meet you, **" + L.name.split(" ")[0] + "**. What's the best email to reach you on?"], [{ label: "Cancel", q: "cancel" }]); }
    if (state.flow === "email") {
      if (!emailOk(t)) return say(["That doesn't look like a valid email address. Could you check it? (for example name@company.com)"], [{ label: "Cancel", q: "cancel" }]);
      L.email = t; state.flow = "orgSize"; return say(["Thanks. What best describes your organization?"], ORG.map(function (o) { return { label: o[1], q: o[1] }; }).concat([{ label: "Cancel", q: "cancel" }]));
    }
    if (state.flow === "orgSize") {
      var hit = ORG.filter(function (o) { return o[1].toLowerCase() === t.toLowerCase(); })[0];
      if (!hit) return say(["Please pick one of the options so the team knows how to help."], ORG.map(function (o) { return { label: o[1], q: o[1] }; }).concat([{ label: "Cancel", q: "cancel" }]));
      L.orgSize = hit[0]; state.flow = "company"; return say(["Which company or organization are you with? You can skip this."], [{ label: "Skip", q: "skip" }, { label: "Cancel", q: "cancel" }]);
    }
    if (state.flow === "company") { L.company = /^skip$/i.test(t) ? "" : t.slice(0, 100); state.flow = "details"; return say(["Last one: tell me a little about what you'd like to achieve, or any question for the team. You can skip this too."], [{ label: "Skip", q: "skip" }, { label: "Cancel", q: "cancel" }]); }
    if (state.flow === "details") { L.details = /^skip$/i.test(t) ? "" : t.slice(0, 500); state.flow = "confirm"; return confirmLead(); }
  }
  var ORG = [["startup", "Startup"], ["small", "Small business (1–50)"], ["mid", "Mid-sized (51–1,000)"], ["enterprise", "Enterprise (1,000+)"], ["public-nonprofit", "Public sector / nonprofit"]];
  function leadBody(L) {
    var msg = (L.details ? L.details + "\n\n" : "") + "Interested in: " + L.interest + ". Sent via the website assistant.";
    return { name: L.name, email: L.email, company: L.company || "", role: "", orgSize: L.orgSize, interest: "general", message: msg, website: "" };
  }
  function summaryText(L) {
    return "Name: " + L.name + "\nEmail: " + L.email + (L.company ? "\nCompany: " + L.company : "") + "\nInterested in: " + L.interest + (L.details ? "\nDetails: " + L.details : "") + "\nSent from: " + location.hostname + " (Qulix Concierge)";
  }
  function confirmLead() {
    var L = state.lead;
    return say(["Here's what I'll pass to the team. Please check it:", {
      card: { kicker: "Your request", title: L.name, text: L.email + (L.company ? " · " + L.company : ""), items: ["Interested in: " + L.interest].concat(L.details ? [L.details] : []), buttons: [btn("Send to the team", function () { sendLead(); }, true), btn("Start over", function () { startLead(); })] } }], []);
  }
  async function sendLead() {
    var L = state.lead; if (!L.email) return;
    state.flow = null;
    try { sessionStorage.setItem("qulix-chat-lead", JSON.stringify(L)); } catch (e) {}
    var subject = "AI enquiry from " + L.name + " (" + L.interest + ")";
    if (LEAD.endpoint) {
      try { var r = await fetch(LEAD.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(leadBody(L)) }); if (r.ok) { return say(["Sent. The team will reply to **" + L.email + "**, usually within one business day.", "Meanwhile, is there anything else I can show you?"], HOME); } } catch (e) {}
    }
    var href = "mailto:" + LEAD.to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(summaryText(L));
    say(["Almost done. I've prepared your message to the team. Press the button to open it in your email app and send it.",
      { card: { kicker: "Ready to send", title: "Email to " + LEAD.to, buttons: [btn("Open email", function () { location.href = href; }, true), btn("Copy summary", function (ev) { copy(summaryText(L)).then(function () { ev.target.textContent = "Copied"; }); })] } },
      "Once you send it, the team will reply to **" + L.email + "**."], HOME);
    location.href = href;
  }
  function copy(text) { return (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(text) : Promise.reject()).catch(function () { var ta = el("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); }); }

  /* ───────── conversation control ───────── */
  function ask(text) {
    text = String(text || "").trim(); if (!text) return;
    var display = text === "start" ? "Start an AI audit" : text === "services" ? "What do you offer?" : text === "approach" ? "How do you work?" : text === "industries" ? "Who do you help?" : text;
    addUser(display); input.value = "";
    if (state.flow) return leadStep(text);
    if (text === "start") return startLead();
    if (text === "cancel") return say(["Okay. What else can I help with?"], HOME);
    answer(text);
  }
  function greet() {
    state.greeted = true;
    say(["Hello, I'm the **Qulix Concierge**.", "I can explain what we do, show how we work with clients, or take a few details so the team can follow up. Everything I tell you comes from this site, and I won't guess."], HOME);
  }
  function reset() { log.textContent = ""; chips.textContent = ""; state.flow = null; state.lead = {}; state.seq++; state.busy = Promise.resolve(); greet(); input.focus(); }
  function open() { if (state.open) return; state.open = true; root.classList.add("open"); launch.setAttribute("aria-expanded", "true"); tip.classList.remove("show"); if (!state.greeted) greet(); setTimeout(function () { input.focus({ preventScroll: true }); }, 450); }
  function closeChat() { if (!state.open) return; state.open = false; root.classList.remove("open"); launch.setAttribute("aria-expanded", "false"); launch.focus({ preventScroll: true }); }
  function closePanelIfOpen() { var p = document.getElementById("panel"); if (p && p.open) p.close(); }

  launch.addEventListener("click", open);
  $q("#qcClose").addEventListener("click", closeChat);
  $q("#qcReset").addEventListener("click", reset);
  tip.querySelector("button").addEventListener("click", function () { tip.classList.remove("show"); try { sessionStorage.setItem("qulix-chat-tip", "1"); } catch (e) {} });
  form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });
  root.addEventListener("keydown", function (e) { if (e.key === "Escape" && state.open) { e.stopPropagation(); closeChat(); } });

  /* the little invitation: only once the opening is over, once per session, and never if they've opened the chat */
  var tipSeen = false; try { tipSeen = !!sessionStorage.getItem("qulix-chat-tip"); } catch (e) {}
  if (!tipSeen) {
    var poll = setInterval(function () {
      if (html.classList.contains("intro-on")) return;
      clearInterval(poll);
      setTimeout(function () { if (!state.open) tip.classList.add("show"); }, 6000);
      setTimeout(function () { tip.classList.remove("show"); }, 22000);
    }, 400);
  }
  window.QulixChat = { open: open, close: closeChat, ask: function (t) { open(); ask(t); } };
})();
