/**
 * Qulix Concierge: the rules behind the website assistant. Pure functions, no React, so they are unit-tested.
 *
 * It is a guided assistant, not a language model. It answers only from the site's own content (the `Knowledge`
 * it is given) and says so when it doesn't know. It never states prices, clients, results or certifications.
 */

export type Knowledge = {
  name: string;
  mission: string;
  contactEmail?: string;
  location?: string;
  capabilities: { slug: string; shortTitle: string; title: string; benefit: string; outcomes: string[] }[];
  lifecycle: { title: string; body: string }[];
  audiences: { title: string; body: string }[];
  sectors: { title: string; body: string; examples: string[] }[];
  technology: { title: string; body: string }[];
  principles: { title: string; body: string }[];
  focusAreas: { title: string; body: string }[];
  orgSizes: { value: string; label: string }[];
};

export type Action =
  | { kind: "link"; label: string; href: string; primary?: boolean }
  | { kind: "lead"; label: string; interest?: string; primary?: boolean }
  | { kind: "ask"; label: string; q: string };

export type Part =
  | { type: "text"; text: string }
  | { type: "card"; kicker?: string; title: string; text?: string; items?: string[]; actions?: Action[] }
  | { type: "steps"; steps: { title: string; body: string }[] };

export type Chip = { label: string; q: string };
export type Reply = { parts: Part[]; chips: Chip[]; startLead?: { interest?: string } };

export const norm = (s: string) => " " + s.toLowerCase().replace(/[^a-z0-9& ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
const has = (t: string, words: string[]) => words.some((w) => t.includes(w));
const text = (t: string): Part => ({ type: "text", text: t });

export const HOME_CHIPS: Chip[] = [
  { label: "What do you offer?", q: "services" },
  { label: "How do you work?", q: "approach" },
  { label: "Who do you help?", q: "industries" },
  { label: "Start an AI audit", q: "start" },
];

const SERVICE_KEYS: [string, string][] = [
  ["audit", "ai-auditing"], ["readiness", "ai-auditing"],
  ["workflow", "ai-workflow-automation"], ["automat", "ai-workflow-automation"],
  ["product", "ai-product-development"], ["mvp", "ai-product-development"],
  ["enterprise", "enterprise-ai"], ["moderni", "enterprise-ai"], ["legacy", "enterprise-ai"],
  ["emerging", "emerging-technologies"], ["edge ai", "emerging-technologies"],
  ["strategy", "ai-strategy"], ["roadmap", "ai-strategy"],
];

function serviceCard(k: Knowledge, slug: string): Part | null {
  const c = k.capabilities.find((x) => x.slug === slug);
  if (!c) return null;
  return {
    type: "card", kicker: "Capability", title: c.title, text: c.benefit, items: c.outcomes.slice(0, 3),
    actions: [
      { kind: "link", label: "Full details", href: `/services/${c.slug}` },
      { kind: "lead", label: "Ask about this", interest: c.slug, primary: true },
    ],
  };
}

export function answer(raw: string, k: Knowledge): Reply {
  const t = norm(raw);
  const words = t.trim().split(" ").filter(Boolean);
  const serviceChips: Chip[] = k.capabilities.map((c) => ({ label: c.shortTitle, q: c.shortTitle }));

  if (has(t, [" hi ", " hello ", " hey ", " good morning ", " good afternoon ", " good evening "]) && words.length < 6)
    return { parts: [text("Hello, great to meet you. I can explain what Qulixlabs does, show how we work, or take a few details so the team can reach out. Where would you like to start?")], chips: HOME_CHIPS };
  if (has(t, [" thanks ", " thank you ", " thx "])) return { parts: [text("You're welcome. Anything else I can help with?")], chips: HOME_CHIPS };
  if (has(t, [" bye ", " goodbye "])) return { parts: [text("Thanks for stopping by. I'll be here if you need anything.")], chips: [] };

  if (has(t, ["start", "get started", "book", "consult", "talk to", "speak to", "someone", "quote", "proposal", "hire you", "work with", "assessment", "free audit", "reach out", "call me", "meeting", "demo"]))
    return { parts: [], chips: [], startLead: {} };

  if (has(t, ["price", "pricing", "cost", "budget", "how much", " fee ", " fees "]))
    return {
      parts: [text("We don't publish fixed prices, because every engagement depends on scope. The usual starting point is an **AI audit**: it maps where AI will pay off and gives you a clear scope for what comes next. I can pass your details to the team for a tailored conversation.")],
      chips: [{ label: "Start an AI audit", q: "start" }, { label: "What do you offer?", q: "services" }],
    };

  if (has(t, ["contact", "email", " e mail ", "reach", "location", "where are you", "address", "based", "office"]))
    return {
      parts: [
        text("Here's how to reach the team."),
        { type: "card", kicker: "Contact", title: k.contactEmail ?? "Use the contact form", text: k.location, actions: [
          ...(k.contactEmail ? [{ kind: "link", label: "Email us", href: `mailto:${k.contactEmail}`, primary: true } as Action] : []),
          { kind: "lead", label: "Leave my details" },
        ] },
      ],
      chips: [{ label: "What do you offer?", q: "services" }, { label: "How do you work?", q: "approach" }],
    };

  if (has(t, ["approach", "process", "how do you work", "how it works", "lifecycle", "steps", "method", "timeline", "phases", "stages"]))
    return {
      parts: [text("Every engagement follows six phases, so decisions rest on evidence and each phase delivers something you can use."), { type: "steps", steps: k.lifecycle }, text("Most teams begin with **Discover and Audit**, which is the AI audit.")],
      chips: [{ label: "Start an AI audit", q: "start" }, { label: "What do you offer?", q: "services" }],
    };

  const sector = k.sectors.find((s) => t.includes(" " + s.title.toLowerCase().split(/[ &]+/)[0] + " "));
  if (sector && has(t, ["industry", "sector", "work in", "help with", "serve"]))
    return { parts: [{ type: "card", kicker: "Sector", title: sector.title, text: sector.body, items: sector.examples, actions: [{ kind: "lead", label: "Discuss my use case", primary: true }] }], chips: HOME_CHIPS };
  if (has(t, ["industr", "sector", "who do you", "clients", "customers", "audience", "who is it for", "who are you for", "startup"]))
    return {
      parts: [text(`We work with ${k.audiences.slice(0, 5).map((a) => a.title.toLowerCase()).join(", ")} and more. By sector, here are the areas we focus on:`)],
      chips: k.sectors.slice(0, 6).map((s) => ({ label: s.title, q: `${s.title} industry` })).concat([{ label: "Start an AI audit", q: "start" }]),
    };

  if (has(t, ["technolog", " stack ", " tools ", " tech ", " llm ", " model ", " models ", "vendor", "cloud", "framework"])) {
    const tech = k.technology.find((x) => t.includes(" " + x.title.toLowerCase().split(/[ &]+/)[0] + " "));
    if (tech && !has(t, ["technolog", "stack"])) return { parts: [{ type: "card", kicker: "Technology", title: tech.title, text: tech.body, actions: [{ kind: "lead", label: "Ask about this", primary: true }] }], chips: HOME_CHIPS };
    return {
      parts: [text("We choose technology to fit the problem, without tying you to any one vendor. The areas we work in:")],
      chips: k.technology.slice(0, 8).map((x) => ({ label: x.title, q: `${x.title} tech` })),
    };
  }

  if (has(t, ["exploring", "upcoming", "coming soon", "your products", "what are you building", "focus area"]))
    return { parts: [text("We're exploring a few product focus areas. To be clear, these are **focus areas, not launched products**:"), ...k.focusAreas.slice(0, 7).map<Part>((f) => ({ type: "card", kicker: "Exploring", title: f.title, text: f.body }))], chips: [{ label: "Tell me when ready", q: "start" }, ...HOME_CHIPS.slice(0, 2)] };

  if (has(t, ["what do you offer", "services", "offer", "capabilit", "what do you do", "what can you do", "what you do", "solutions", "help with", "help me"]))
    return { parts: [text(`We offer **${k.capabilities.length} connected capabilities** across the full AI lifecycle. Tap one to learn more, or tell me what you're trying to achieve.`)], chips: serviceChips.concat([{ label: "Start an AI audit", q: "start" }]) };

  const hit = SERVICE_KEYS.find(([key]) => t.includes(key))?.[1] ?? k.capabilities.find((c) => t.includes(" " + c.shortTitle.toLowerCase() + " "))?.slug;
  if (hit) {
    const card = serviceCard(k, hit);
    if (card) return { parts: [text("Here's an overview."), card], chips: [{ label: "How do you work?", q: "approach" }, { label: "Start an AI audit", q: "start" }, { label: "Other services", q: "services" }] };
  }

  if (has(t, ["about", "mission", "who are you", "company", "vision", "values", "principle"]))
    return { parts: [text(k.mission), text("What guides us: " + k.principles.map((p) => `**${p.title}**`).join(", ") + ".")], chips: [{ label: "What do you offer?", q: "services" }, { label: "How do you work?", q: "approach" }] };

  // Last resort: loose keyword match across what the site says.
  const stop = new Set(["with", "that", "this", "have", "your", "about", "what", "does", "from", "into", "will", "would", "could", "need", "want", "like", "tell"]);
  const keys = words.filter((w) => w.length > 3 && !stop.has(w));
  let best: { slug: string; score: number } | null = null;
  for (const c of k.capabilities) {
    const hay = norm([c.title, c.benefit, ...c.outcomes].join(" "));
    const score = keys.reduce((a, w) => a + (hay.includes(w) ? 1 : 0), 0);
    if (score > 0 && (!best || score > best.score)) best = { slug: c.slug, score };
  }
  if (best) {
    const card = serviceCard(k, best.slug);
    if (card) return { parts: [text("This looks closest to what you're asking about:"), card, text("If that's not quite it, I can pass your question to the team.")], chips: [{ label: "Ask the team", q: "start" }, { label: "What do you offer?", q: "services" }] };
  }
  return {
    parts: [text("I don't have a confident answer to that from what's on this site, and I'd rather not guess. I can pass your question to the team, who will reply by email, or you can browse what we do.")],
    chips: [{ label: "Ask the team", q: "start" }, { label: "What do you offer?", q: "services" }, { label: "How do you work?", q: "approach" }],
  };
}

/* ───────── taking information ───────── */

export type LeadStage = "interest" | "name" | "email" | "orgSize" | "company" | "details" | "confirm";
export type Lead = { interest?: string; interestLabel?: string; name?: string; email?: string; orgSize?: string; company?: string; details?: string };
export type LeadState = { stage: LeadStage; lead: Lead };

const CANCEL: Chip = { label: "Cancel", q: "cancel" };
export const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

export function beginLead(k: Knowledge, interest?: string): { state: LeadState; reply: Reply } {
  const cap = interest ? k.capabilities.find((c) => c.slug === interest) : undefined;
  if (cap) {
    return { state: { stage: "name", lead: { interest: cap.slug, interestLabel: cap.shortTitle } }, reply: { parts: [text(`Happy to help with **${cap.shortTitle}**. I'll take a few quick details so the right person can follow up. What's your name?`)], chips: [CANCEL] } };
  }
  return {
    state: { stage: "interest", lead: {} },
    reply: {
      parts: [text("Happy to connect you with the team. It takes about a minute, and nothing is sent until you confirm. What are you most interested in?")],
      chips: k.capabilities.map((c) => ({ label: c.shortTitle, q: c.shortTitle })).concat([{ label: "Not sure yet", q: "Not sure yet" }, CANCEL]),
    },
  };
}

export function leadStep(s: LeadState, input: string, k: Knowledge): { state: LeadState | null; reply: Reply } {
  const t = input.trim();
  const lead: Lead = { ...s.lead };
  if (/^(cancel|stop|never ?mind|exit)$/i.test(t)) return { state: null, reply: { parts: [text("No problem, I've cleared that. Is there anything else you'd like to know?")], chips: HOME_CHIPS } };
  const skip = /^skip$/i.test(t);

  switch (s.stage) {
    case "interest": {
      const cap = k.capabilities.find((c) => norm(c.shortTitle).trim() === norm(t).trim() || norm(c.title).trim() === norm(t).trim());
      lead.interest = cap?.slug ?? "general";
      lead.interestLabel = cap?.shortTitle ?? "General enquiry";
      return { state: { stage: "name", lead }, reply: { parts: [text("Great. What's your name?")], chips: [CANCEL] } };
    }
    case "name":
      if (!t) return { state: s, reply: { parts: [text("What name should I put on this?")], chips: [CANCEL] } };
      lead.name = t.slice(0, 120);
      return { state: { stage: "email", lead }, reply: { parts: [text(`Nice to meet you, **${lead.name.split(" ")[0]}**. What's the best email to reach you on?`)], chips: [CANCEL] } };
    case "email":
      if (!emailOk(t)) return { state: s, reply: { parts: [text("That doesn't look like a valid email address. Could you check it? (for example name@company.com)")], chips: [CANCEL] } };
      lead.email = t.slice(0, 200);
      return { state: { stage: "orgSize", lead }, reply: { parts: [text("Thanks. What kind of organization are you with?")], chips: k.orgSizes.map((o) => ({ label: o.label, q: o.label })).concat([CANCEL]) } };
    case "orgSize": {
      const o = k.orgSizes.find((x) => norm(x.label).trim() === norm(t).trim()) ?? k.orgSizes.find((x) => norm(t).includes(" " + x.value.split("-")[0] + " "));
      if (!o) return { state: s, reply: { parts: [text("Please pick the closest match.")], chips: k.orgSizes.map((x) => ({ label: x.label, q: x.label })).concat([CANCEL]) } };
      lead.orgSize = o.value;
      return { state: { stage: "company", lead }, reply: { parts: [text("Which company or organization? You can skip this.")], chips: [{ label: "Skip", q: "skip" }, CANCEL] } };
    }
    case "company":
      lead.company = skip ? "" : t.slice(0, 160);
      return { state: { stage: "details", lead }, reply: { parts: [text("Last one: tell me a little about what you'd like to achieve, or any question for the team. You can skip this too.")], chips: [{ label: "Skip", q: "skip" }, CANCEL] } };
    case "details":
      lead.details = skip ? "" : t.slice(0, 1500);
      return { state: { stage: "confirm", lead }, reply: { parts: [], chips: [] } };
    default:
      return { state: s, reply: { parts: [], chips: [] } };
  }
}

/** The /api/contact payload for a finished lead. `message` is always at least 20 characters, as the schema requires. */
export function leadPayload(lead: Lead) {
  const label = lead.interestLabel ?? "General enquiry";
  return {
    name: lead.name ?? "",
    email: lead.email ?? "",
    company: lead.company ?? "",
    role: "",
    orgSize: lead.orgSize ?? "",
    interest: lead.interest ?? "general",
    message: `${lead.details ? lead.details + "\n\n" : ""}Sent via the website assistant. Interested in: ${label}.`,
    website: "",
  };
}
