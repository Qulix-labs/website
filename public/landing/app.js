/* Qulixlabs landing page.
 *
 * EDIT HERE: SITE (about, audiences, contact, footer) and COLLECTIONS (the rows of cards) hold all copy.
 * Services, technology areas, industries and principles mirror the Qulixlabs website content.
 * There are no results, client names, partners or statistics here, and none should be added without approval.
 * Product focus areas are exploratory: nothing in "AI Products" has launched.
 */

const SITE = {
  name: "Qulixlabs",
  tagline: "Beyond Intelligence. Into Autonomy.",
  contact: [
    { label: "Email", value: "arun@qulixlabs.com", href: "mailto:arun@qulixlabs.com" },
    { label: "Location", value: "Sacramento, United States" },
  ],
  about: {
    lead: "To empower businesses, startups, and organizations of every size to harness artificial intelligence through intelligent automation, AI auditing, custom product engineering, enterprise modernization, and access to emerging technologies.",
    pillars: [
      { title: "Practical", text: "AI should solve a real problem and earn its place in your operation." },
      { title: "Secure", text: "Security, privacy and governance are designed in, not added at the end." },
      { title: "Accessible", text: "Organizations of every size deserve serious AI engineering." },
      { title: "Measurable", text: "We agree what success looks like and track it honestly." },
      { title: "Commercially valuable", text: "Technology choices are judged by the business value they create." },
    ],
  },
  audiences: ["Startups", "Small & medium businesses", "Mid-sized companies", "Large enterprises", "Technology & product companies", "Public sector", "Nonprofits", "Professional services firms"],
  lifecycle: [
    { title: "Discover", body: "Understand goals, constraints and where AI could help." },
    { title: "Audit", body: "Assess systems, data, risk and readiness." },
    { title: "Architect", body: "Design secure, scalable solutions that fit what you have." },
    { title: "Develop", body: "Engineer workflows, products and integrations." },
    { title: "Integrate", body: "Connect to existing systems and put them into production." },
    { title: "Optimize", body: "Measure, tune and improve continuously." },
  ],
};

const CAP_NAME = { "ai-auditing": "AI Auditing", "ai-workflow-automation": "AI Workflows", "ai-product-development": "AI Products", "enterprise-ai": "Enterprise AI", "emerging-technologies": "Emerging Tech", "ai-strategy": "AI Strategy", "voice-agents": "Voice Agents", "ai-governance": "AI Governance" };

const COLLECTIONS = [
  {
    id: "services",
    title: "Our Capabilities",
    sub: "Eight connected capabilities across the full AI lifecycle.",
    cards: [
      { title: "AI Auditing", tag: "01", vis: "audit", kicker: "Readiness & assessment",
        line: "Find out where AI will create value, and where it won't, before you commit budget.",
        copy: ["We assess your current systems, workflows and AI initiatives to show where AI can help, where the risks are, and what to do first. You get specific, prioritized recommendations rather than a generic report.", "Know where AI can create value, before you invest."],
        lists: [{ h: "What it covers", items: ["Readiness & maturity", "Systems & architecture", "Quality, risk & governance"] }, { h: "What you get", items: ["Clarity on opportunity", "Visibility into risk", "A plan you can act on"] }] },
      { title: "AI Workflows", tag: "02", vis: "flow", kicker: "Workflow automation",
        line: "Hand repetitive, multi-step work to reliable workflows, with people in the loop where judgement matters.",
        copy: ["We design, build and run workflows that cut manual effort across operations, sales, finance and service. We use deterministic automation where rules are clear and AI where it adds measurable value, with monitoring and human approval built in.", "From repetitive tasks to intelligent execution."],
        lists: [{ h: "What it covers", items: ["Workflow engineering", "Functional automation", "Integration & operations"] }, { h: "What you get", items: ["Less manual effort", "Consistent execution", "Control by design"] }] },
      { title: "AI Products", tag: "03", vis: "neural", kicker: "Product development",
        line: "Take an AI product from idea to a reliable production release, and keep improving it after launch.",
        copy: ["We design, build, launch and maintain AI-powered software. That includes custom products for startups, businesses and enterprises, and our own proprietary products, built with the same engineering discipline.", "From AI idea to production-ready product."],
        lists: [{ h: "What it covers", items: ["Custom AI product engineering", "Proprietary Qulixlabs products"] }, { h: "What you get", items: ["Validated direction", "Production quality", "A product that keeps improving"] }] },
      { title: "Enterprise AI", tag: "04", vis: "layers", kicker: "Modernization",
        line: "Bring AI into the systems you already run. Extend your existing investments instead of replacing them.",
        copy: ["We help organizations modernize applications, data and operations with AI. We start from the platforms you already rely on and only recommend replacing something when the case is clear.", "Your existing technology, reimagined with AI."],
        lists: [{ h: "What it covers", items: ["Integration & modernization", "Knowledge & data", "Engineering & operations"] }, { h: "What you get", items: ["Value from current investments", "Knowledge that's findable", "Secure, governed operation"] }] },
      { title: "Emerging Tech", tag: "05", vis: "interference", kicker: "Applied research",
        line: "Separate what's practical today from what's still experimental, and put the practical parts to work.",
        copy: ["We keep evaluating new AI techniques, frameworks and computing approaches, and apply them when they solve a real problem. Every focus area is labelled by maturity, so you can see what is available today, what is experimental and what is still research.", "Turning emerging technology into practical advantage."],
        lists: [{ h: "How it is organised", items: ["Available today", "Experimental", "Research"] }, { h: "What you get", items: ["Informed decisions", "Low-risk experimentation", "Early, practical advantage"] }] },
      { title: "AI Strategy", tag: "06", vis: "contour", kicker: "Strategy & optimization",
        line: "Connect AI investment to business priorities, then keep systems performing and cost-efficient over time.",
        copy: ["We support organizations through the whole AI adoption journey: setting direction, choosing technology, preparing teams and governance, and continuously improving what's in production.", "From AI strategy to measurable business outcomes."],
        lists: [{ h: "What it covers", items: ["Strategy & planning", "Advisory", "Enablement & optimization"] }, { h: "What you get", items: ["Aligned priorities", "Better technology decisions", "Sustained performance"] }] },
      { title: "Voice Agents", tag: "07", vis: "voice", kicker: "Conversational AI",
        line: "Natural, real-time voice agents that answer calls, resolve requests and hand off to people when it matters.",
        copy: ["We design and deploy voice agents for inbound and outbound calls, appointment booking, customer support and internal help desks. They connect to your telephony, CRM and knowledge base, follow your scripts and policies, and escalate to a person with full context when needed.", "Conversations that scale, without losing the human touch."],
        lists: [{ h: "What it covers", items: ["Inbound & outbound calling", "Telephony & CRM integration", "Escalation & call analytics"] }, { h: "What you get", items: ["Faster response times", "Round-the-clock availability", "Consistent, compliant conversations"] }] },
      { title: "AI Governance", tag: "08", vis: "governance", kicker: "Risk & compliance",
        line: "Put policies, controls and oversight around AI so it stays safe, compliant and accountable as it scales.",
        copy: ["We help you set up the frameworks, controls and monitoring that responsible AI needs: usage policies, model risk assessment, data protection, audit trails and human oversight. We align them with the regulations and standards that apply to you, such as the EU AI Act, ISO/IEC 42001 and the NIST AI Risk Management Framework.", "Responsible AI, built into how you operate."],
        lists: [{ h: "What it covers", items: ["Policies & accountability", "Risk & compliance assessment", "Monitoring & audit trails"] }, { h: "What you get", items: ["Confidence to scale AI", "Regulatory readiness", "Clear ownership & oversight"] }] },
    ],
  },
  {
    id: "technology",
    title: "Technology Expertise",
    sub: "We choose technology to fit the problem, without tying you to any one vendor.",
    cards: [
      { title: "LLMs & Generative AI", tag: "01", vis: "attention", kicker: "Models", line: "Language and generative models applied to reasoning, content and decision support.", copy: ["Language and generative models applied to reasoning, content and decision support."] },
      { title: "Agentic Frameworks", tag: "02", vis: "agents", kicker: "Agents", line: "Orchestrated agents that plan, use tools and work with people in the loop.", copy: ["Orchestrated agents that plan, use tools and work with people in the loop."] },
      { title: "Cloud & AI Infrastructure", tag: "03", vis: "layers", kicker: "Infrastructure", line: "Scalable, secure and cost-aware infrastructure for AI workloads.", copy: ["Scalable, secure and cost-aware infrastructure for AI workloads."] },
      { title: "Machine Learning", tag: "04", vis: "embeddings", kicker: "Models", line: "Classical and modern ML for prediction, classification and optimization.", copy: ["Classical and modern ML for prediction, classification and optimization."] },
      { title: "API & Enterprise Integration", tag: "05", vis: "flow", kicker: "Integration", line: "Reliable connections between AI services and the systems you run.", copy: ["Reliable connections between AI services and the systems you run."] },
      { title: "Workflow Orchestration", tag: "06", vis: "circuit", kicker: "Automation", line: "Durable, observable pipelines for multistep automated processes.", copy: ["Durable, observable pipelines for multistep automated processes."] },
      { title: "Data & Knowledge Engineering", tag: "07", vis: "lattice", kicker: "Data", line: "Retrieval, knowledge graphs and data pipelines that ground AI in your information.", copy: ["Retrieval, knowledge graphs and data pipelines that ground AI in your information."] },
      { title: "Emerging Computing", tag: "08", vis: "lissajous", kicker: "Frontier", line: "Edge AI, private models and next-generation computing methods, evaluated with care.", copy: ["Edge AI, private models and next-generation computing methods, evaluated with care."] },
    ].map((c) => ({ ...c, lists: [{ h: "How we approach it", items: ["Fit the technology to the problem", "No vendor lock-in by default", "Judge maturity before adopting"] }] })),
  },
  {
    id: "industries",
    title: "Industries",
    sub: "How the capabilities apply across sectors. Where the work fits, not client claims.",
    cards: [
      { title: "Financial services", vis: "ribbons", kicker: "Sector", body: "Document-heavy, rules-driven processes where accuracy, auditability and control are essential.", ex: ["Document and data extraction", "Back-office automation", "Knowledge assistants for internal teams"], caps: ["ai-auditing", "ai-workflow-automation", "enterprise-ai"] },
      { title: "Healthcare & life sciences", vis: "honeycomb", kicker: "Sector", body: "Administrative and knowledge workflows that need privacy-conscious architecture and human oversight.", ex: ["Administrative workflow automation", "Research and knowledge retrieval", "AI readiness and governance assessments"], caps: ["ai-auditing", "ai-workflow-automation", "ai-strategy"] },
      { title: "Retail & e-commerce", vis: "density", kicker: "Sector", body: "Customer-facing experiences and operations that benefit from personalization and automation.", ex: ["Customer service automation", "Product content generation", "Sales and CRM workflows"], caps: ["ai-workflow-automation", "ai-product-development"] },
      { title: "Manufacturing & logistics", vis: "tunnel", kicker: "Sector", body: "Operational data, documentation and planning problems suited to intelligent systems.", ex: ["Operational knowledge search", "Exception handling workflows", "Optimization proofs of concept"], caps: ["enterprise-ai", "emerging-technologies", "ai-workflow-automation"] },
      { title: "Technology & SaaS", vis: "neural", kicker: "Sector", body: "Product teams adding AI-native features, agents and copilots to software they already ship.", ex: ["Copilots and in-product agents", "RAG-powered search", "Model evaluation and cost optimization"], caps: ["ai-product-development", "emerging-technologies", "ai-auditing"] },
      { title: "Professional services", vis: "attention", kicker: "Sector", body: "Firms whose value lives in documents, expertise and client communication.", ex: ["Document review assistance", "Knowledge management", "Proposal and reporting workflows"], caps: ["ai-workflow-automation", "enterprise-ai", "ai-strategy"] },
      { title: "Public sector & nonprofits", vis: "horizon", kicker: "Sector", body: "Mission-driven organizations that need accountable, cost-conscious and well-governed AI.", ex: ["Service request automation", "Knowledge access for staff", "Responsible AI planning"], caps: ["ai-strategy", "ai-auditing", "ai-workflow-automation"] },
    ].map((c) => ({ title: c.title, vis: c.vis, kicker: c.kicker, line: c.body, copy: [c.body], lists: [{ h: "Examples", items: c.ex }, { h: "Related capabilities", items: c.caps.map((k) => CAP_NAME[k]) }] })),
  },
  {
    id: "products",
    title: "AI Products",
    sub: "Where Qulixlabs is exploring its own products. Nothing below has launched yet.",
    cards: [
      { title: "AI productivity applications", vis: "neural", body: "Tools that help individuals and teams get more done with AI assistance." },
      { title: "Agentic AI platforms", vis: "agents", body: "Infrastructure for building, running and supervising AI agents." },
      { title: "Intelligent SaaS applications", vis: "layers", body: "Software where AI is central to the product, not added on." },
      { title: "AI content & creative tools", vis: "density", body: "Applications for generating, editing and managing content." },
      { title: "Automation products", vis: "flow", body: "Packaged automations for common business workflows." },
      { title: "Enterprise knowledge assistants", vis: "attention", body: "Assistants grounded in an organization's own information." },
      { title: "Industry-specific AI applications", vis: "horizon", body: "Focused products for the workflows of particular sectors." },
    ].map((c) => ({ title: c.title, tag: "Exploring", vis: c.vis, kicker: "Focus area", line: c.body, copy: [c.body], banner: "Exploring. This is a focus area, not a launched product.", lists: [] })),
  },
];

/* ───────────────────────── helpers ───────────────────────── */
const $ = (s, el = document) => el.querySelector(s);
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const GOLD = "201,165,92";
const SIGNAL = "111,227,210"; // the one cool accent: "the AI is live" (spark, signals, data flow)

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

/* ───────────────────────── abstract scientific visuals (SVG) ───────────────────────── */
const g = (c, a, w = 0.8) => `stroke="rgba(${c},${a})" stroke-width="${w}" fill="none"`;
const V = {
  interference(r) {
    let s = "";
    const a = [r() * 60 + 90, r() * 70 + 90], b = [r() * 60 + 250, r() * 70 + 90], step = 9 + r() * 3;
    for (let i = 1; i < 30; i++) { s += `<circle cx="${a[0]}" cy="${a[1]}" r="${i * step}" ${g(GOLD, 0.34, 0.7)}/>`; s += `<circle cx="${b[0]}" cy="${b[1]}" r="${i * step}" ${g(GOLD, 0.34, 0.7)}/>`; }
    return s + `<circle cx="${a[0]}" cy="${a[1]}" r="2.4" fill="#F3EFE6"/><circle cx="${b[0]}" cy="${b[1]}" r="2.4" fill="#F3EFE6"/>`;
  },
  bloch(r) {
    const cx = 200, cy = 118, R = 84, th = 0.5 + r() * 1.0, ph = r() * 6.28;
    const x = cx + R * Math.sin(th) * Math.cos(ph) * 0.9, y = cy - R * Math.cos(th) + R * Math.sin(th) * Math.sin(ph) * 0.18;
    return `<circle cx="${cx}" cy="${cy}" r="${R}" ${g(GOLD, 0.7, 1)}/>
      <ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * 0.28}" ${g(GOLD, 0.55, 0.9)}/>
      <path d="M${cx - R} ${cy}A${R} ${R * 0.28} 0 0 1 ${cx + R} ${cy}" stroke="rgba(${GOLD},0.25)" stroke-width="0.9" stroke-dasharray="3 4" fill="none"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${R * 0.28}" ry="${R}" ${g(GOLD, 0.3, 0.7)}/>
      <path d="M${cx} ${cy - R - 16}V${cy + R + 16}" stroke="rgba(243,239,230,0.35)" stroke-width="0.8"/>
      <path d="M${cx} ${cy}L${x} ${y}" stroke="#E3C887" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="4" fill="#F3EFE6"/>
      <circle cx="${cx}" cy="${cy - R}" r="2" fill="rgba(${GOLD},0.9)"/><circle cx="${cx}" cy="${cy + R}" r="2" fill="rgba(${GOLD},0.9)"/>`;
  },
  lattice(r) {
    const cols = 9, rows = 5, dx = 40, dy = 40, ox = 40, oy = 25, pts = [];
    let s = "";
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const p = [ox + i * dx + (r() - 0.5) * 6, oy + j * dy + (r() - 0.5) * 6]; pts.push(p); }
    for (let k = 0; k < 16; k++) { const a = pts[(r() * pts.length) | 0], b = pts[(r() * pts.length) | 0]; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - 30 - r() * 30; s += `<path d="M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}" ${g(GOLD, 0.32 + r() * 0.3, 0.8)}/>`; }
    for (const p of pts) s += `<circle cx="${p[0]}" cy="${p[1]}" r="2.2" fill="rgba(${GOLD},0.85)"/>`;
    const a = pts[10], b = pts[34]; s += `<path d="M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 - 70} ${b[0]} ${b[1]}" stroke="#F3EFE6" stroke-width="1.3" fill="none"/>`;
    return s;
  },
  ribbons(r) {
    let s = ""; const ph = r() * 6, f = 0.03 + r() * 0.02;
    for (let k = 0; k < 24; k++) {
      const y0 = 54 + k * 7.4; let d = "";
      for (let x = 10; x <= 390; x += 4) { const env = Math.exp(-Math.pow((x - 200) / 85, 2)); const y = y0 - env * 26 * Math.sin(x * f * 2 + ph + k * 0.28); d += (x === 10 ? "M" : "L") + x + " " + y.toFixed(1); }
      s += `<path d="${d}" ${g(GOLD, 0.2 + 0.5 * (1 - Math.abs(k - 12) / 12), 0.9)}/>`;
    }
    return s;
  },
  density(r) {
    let s = ""; const cx = 150 + r() * 100, cy = 105 + r() * 40, kk = 0.09 + r() * 0.05;
    for (let i = 0; i < 900; i++) {
      const u = r(), v = r(), rad = Math.sqrt(-2 * Math.log(u + 1e-6)) * 38, a = v * 6.283;
      if (Math.pow(Math.sin(rad * kk * 3), 2) < r() * 0.9) continue;
      const x = cx + rad * Math.cos(a) * 1.5, y = cy + rad * Math.sin(a);
      if (x < 4 || x > 396 || y < 4 || y > 246) continue;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.6 + r() * 0.9).toFixed(2)}" fill="rgba(${GOLD},${(0.25 + r() * 0.55).toFixed(2)})"/>`;
    }
    return s;
  },
  circuit(r) {
    let s = ""; const ys = [58, 102, 146, 190];
    ys.forEach((y) => { s += `<path d="M24 ${y}H376" stroke="rgba(243,239,230,0.35)" stroke-width="0.8"/>`; });
    for (let c = 0; c < 8; c++) {
      const x = 48 + c * 42, kind = r();
      if (kind < 0.5) { const y = ys[(r() * 4) | 0]; s += `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" fill="#0a0a0a" ${g(GOLD, 0.9, 1.1)}/>`; }
      else { const a = (r() * 4) | 0; let b = (r() * 4) | 0; if (b === a) b = (a + 1) % 4; s += `<path d="M${x} ${ys[a]}V${ys[b]}" stroke="rgba(${GOLD},0.8)" stroke-width="1.1"/><circle cx="${x}" cy="${ys[a]}" r="3.4" fill="rgb(${GOLD})"/><circle cx="${x}" cy="${ys[b]}" r="9" fill="#0a0a0a" ${g(GOLD, 0.95, 1.1)}/><path d="M${x - 9} ${ys[b]}H${x + 9}" stroke="rgba(${GOLD},0.95)" stroke-width="1.1"/>`; }
    }
    ys.forEach((y) => { s += `<rect x="350" y="${y - 12}" width="24" height="24" fill="#0a0a0a" stroke="rgba(243,239,230,0.7)" stroke-width="1"/><path d="M355 ${y + 5}A8 8 0 0 1 369 ${y + 5}" stroke="rgba(243,239,230,0.7)" stroke-width="1" fill="none"/><path d="M362 ${y + 5}L367 ${y - 5}" stroke="rgba(243,239,230,0.7)" stroke-width="1"/>`; });
    return s;
  },
  lissajous(r) {
    let s = "";
    for (let k = 0; k < 3; k++) {
      const a = 2 + ((r() * 3) | 0), b = 3 + ((r() * 3) | 0), ph = r() * 3, d = [];
      for (let t = 0; t <= 6.2832 * 1.002; t += 0.03) d.push(`${(200 + 150 * Math.sin(a * t + ph)).toFixed(1)} ${(125 + 95 * Math.sin(b * t)).toFixed(1)}`);
      s += `<path d="M${d.join("L")}" ${g(GOLD, 0.35 + k * 0.2, 0.9)}/>`;
    }
    return s;
  },
  slit(r) {
    let s = "";
    s += `<path d="M110 0V102M110 148V250M110 102H114M110 148H114" stroke="rgba(243,239,230,0.6)" stroke-width="2"/>`;
    s += `<path d="M24 125L110 105M24 125L110 145" stroke="rgba(${GOLD},0.6)" stroke-width="0.9"/><circle cx="24" cy="125" r="3" fill="#F3EFE6"/>`;
    for (let i = 1; i < 14; i++) { s += `<path d="M${110 + i * 12} ${105 - i * 11 - 6}A${i * 14} ${i * 14} 0 0 1 ${110 + i * 12} ${105 + i * 11 + 6}" ${g(GOLD, 0.34, 0.7)}/>`; s += `<path d="M${110 + i * 12} ${145 - i * 11 - 6}A${i * 14} ${i * 14} 0 0 1 ${110 + i * 12} ${145 + i * 11 + 6}" ${g(GOLD, 0.34, 0.7)}/>`; }
    for (let y = 10; y < 240; y += 3) { const I = Math.pow(Math.cos((y - 125) * 0.075), 2) * Math.exp(-Math.pow((y - 125) / 90, 2)); s += `<rect x="${372 - I * 56}" y="${y}" width="${(I * 56).toFixed(1)}" height="2" fill="rgba(${GOLD},${(0.3 + I * 0.6).toFixed(2)})"/>`; }
    return s + `<path d="M372 0V250" stroke="rgba(243,239,230,0.3)" stroke-width="0.8"/>`;
  },
  honeycomb(r) {
    let s = "", R = 20; const hexes = [];
    const hex = (cx, cy) => { let d = ""; for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; d += (i ? "L" : "M") + (cx + R * Math.cos(a)).toFixed(1) + " " + (cy + R * Math.sin(a)).toFixed(1); } return d + "Z"; };
    for (let row = -1; row < 8; row++) for (let col = -1; col < 14; col++) { const cx = col * R * 1.732 + (row % 2 ? R * 0.866 : 0), cy = row * R * 1.5; hexes.push([cx, cy]); s += `<path d="${hex(cx, cy)}" ${g(GOLD, 0.2, 0.7)}/>`; }
    let p = hexes[60 + ((r() * 20) | 0)], d = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}`; const nodes = [p];
    for (let i = 0; i < 9; i++) { const near = hexes.filter((h) => { const dd = Math.hypot(h[0] - p[0], h[1] - p[1]); return dd > 1 && dd < R * 1.9 && h[0] >= p[0] - 1; }); if (!near.length) break; p = near[(r() * near.length) | 0]; nodes.push(p); d += `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }
    s += `<path d="${d}" stroke="#E3C887" stroke-width="1.8" fill="none"/>`;
    nodes.forEach((n) => { s += `<circle cx="${n[0].toFixed(1)}" cy="${n[1].toFixed(1)}" r="3" fill="#F3EFE6"/>`; });
    return s;
  },
  tunnel(r) {
    let s = ""; const rot = 0.09 + r() * 0.06;
    for (let i = 0; i < 18; i++) { const sc = 1 - i * 0.052, hw = 150 * sc, hh = 100 * sc, a = i * rot; const pts = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => `${(200 + x * Math.cos(a) - y * Math.sin(a)).toFixed(1)} ${(125 + x * Math.sin(a) + y * Math.cos(a)).toFixed(1)}`); s += `<path d="M${pts.join("L")}Z" ${g(GOLD, 0.15 + i * 0.04, 0.9)}/>`; }
    return s + `<circle cx="200" cy="125" r="3" fill="#F3EFE6"/>`;
  },
  horizon(r) {
    let s = "";
    for (let i = 1; i < 14; i++) s += `<ellipse cx="200" cy="215" rx="${i * 34}" ry="${i * 15}" ${g(GOLD, 0.7 - i * 0.045, 0.9)}/>`;
    for (let i = 0; i < 60; i++) s += `<circle cx="${(r() * 400).toFixed(0)}" cy="${(r() * 130).toFixed(0)}" r="${(0.5 + r() * 0.9).toFixed(2)}" fill="rgba(243,239,230,${(0.2 + r() * 0.6).toFixed(2)})"/>`;
    return s + `<path d="M0 215H400" stroke="rgba(243,239,230,0.45)" stroke-width="0.8"/>`;
  },
  neural(r) {
    const layers = [3, 5, 5, 3], xs = [70, 150, 250, 330], pts = [];
    let s = "";
    layers.forEach((n, li) => { const col = []; for (let i = 0; i < n; i++) col.push([xs[li] + (r() - 0.5) * 8, 125 + (i - (n - 1) / 2) * 38 + (r() - 0.5) * 8]); pts.push(col); });
    for (let l = 0; l < 3; l++) for (const a of pts[l]) for (const b of pts[l + 1]) s += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" ${g(GOLD, 0.16, 0.6)}/>`;
    for (let l = 0; l < 3; l++) { const a = pts[l][(r() * pts[l].length) | 0], b = pts[l + 1][(r() * pts[l + 1].length) | 0]; s += `<path class="fl" d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#E3C887" stroke-width="1.4" stroke-dasharray="3 9" fill="none"/>`; }
    pts.forEach((col) => col.forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="5" fill="#0a0a0a" ${g(GOLD, 0.95, 1.1)}/><circle cx="${x}" cy="${y}" r="1.6" fill="rgba(${GOLD},${(0.4 + r() * 0.6).toFixed(2)})"/>`; }));
    return s;
  },
  embeddings(r) {
    let s = `<path d="M30 220H376M30 220V24" stroke="rgba(243,239,230,0.25)" stroke-width="0.8"/>`;
    const centers = [[110, 90], [250, 80], [200, 175], [320, 165]];
    centers.forEach(([cx, cy], k) => {
      const n = 46; for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.pow(r(), 0.7) * 34; s += `<circle cx="${(cx + Math.cos(a) * d * 1.3).toFixed(1)}" cy="${(cy + Math.sin(a) * d).toFixed(1)}" r="${(1 + r() * 1.3).toFixed(1)}" fill="rgba(${GOLD},${(0.3 + r() * 0.6).toFixed(2)})"/>`; }
      s += `<circle cx="${cx}" cy="${cy}" r="46" ${g(GOLD, 0.3, 0.8)} stroke-dasharray="2 5"/>`;
      s += `<circle cx="${cx}" cy="${cy}" r="3.2" fill="#F3EFE6"/>`;
    });
    s += `<path class="fl" d="M110 90L250 80L320 165L200 175Z" stroke="rgba(243,239,230,0.5)" stroke-width="0.9" stroke-dasharray="3 8" fill="none"/>`;
    return s;
  },
  attention(r) {
    let s = ""; const n = 11, c = 22, ox = 200 - (n * c) / 2, oy = 125 - (n * c) / 2 + 2;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const diag = Math.exp(-Math.pow(i - j, 2) / 3), hot = r() < 0.09 ? 0.7 : 0, a = Math.min(0.95, 0.06 + diag * 0.6 + hot * r());
      s += `<rect x="${(ox + j * c).toFixed(1)}" y="${(oy + i * c).toFixed(1)}" width="${c - 3}" height="${c - 3}" fill="rgba(${GOLD},${a.toFixed(2)})"/>`;
    }
    for (let k = 0; k < 4; k++) { const i = (r() * n) | 0, j = (r() * n) | 0; s += `<rect class="fl" x="${(ox + j * c - 1.5).toFixed(1)}" y="${(oy + i * c - 1.5).toFixed(1)}" width="${c}" height="${c}" fill="none" stroke="#F3EFE6" stroke-width="1" stroke-dasharray="3 5"/>`; }
    return s;
  },
  flow(r) {
    let s = ""; const lanes = [60, 125, 190];
    lanes.forEach((y, k) => {
      s += `<path d="M30 ${y}H150" stroke="rgba(243,239,230,0.3)" stroke-width="0.9"/><path class="fl" d="M30 ${y}H150" stroke="rgba(${GOLD},0.9)" stroke-width="1.5" stroke-dasharray="3 9" fill="none"/>`;
      s += `<rect x="30" y="${y - 12}" width="24" height="24" fill="#0a0a0a" ${g(GOLD, 0.9, 1)}/>`;
      s += `<path d="M150 ${y}C190 ${y} 190 125 224 125" ${g(GOLD, 0.4, 0.9)}/><path class="fl" d="M150 ${y}C190 ${y} 190 125 224 125" stroke="#E3C887" stroke-width="1.3" stroke-dasharray="3 10" fill="none"/>`;
    });
    s += `<circle cx="248" cy="125" r="26" fill="#0a0a0a" ${g(GOLD, 0.95, 1.3)}/><circle cx="248" cy="125" r="12" ${g(GOLD, 0.6, 1)}/><circle cx="248" cy="125" r="3" fill="#F3EFE6"/>`;
    s += `<path d="M274 125H372" stroke="rgba(243,239,230,0.3)" stroke-width="0.9"/><path class="fl" d="M274 125H372" stroke="rgba(${GOLD},0.9)" stroke-width="1.5" stroke-dasharray="3 9" fill="none"/><path d="M362 118L372 125L362 132" stroke="rgb(${GOLD})" stroke-width="1.3" fill="none"/>`;
    return s;
  },
  agents(r) {
    let s = "", n = 7; const cx = 200, cy = 125, pts = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + r() * 0.3, d = 70 + r() * 40; pts.push([cx + Math.cos(a) * d * 1.45, cy + Math.sin(a) * d * 0.85]); }
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; s += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" ${g(GOLD, 0.2, 0.7)} stroke-dasharray="2 4"/>`; }
    pts.forEach(([x, y]) => { s += `<path d="M${cx} ${cy}L${x} ${y}" ${g(GOLD, 0.45, 0.9)}/><path class="fl" d="M${cx} ${cy}L${x} ${y}" stroke="#E3C887" stroke-width="1.4" stroke-dasharray="3 10" fill="none"/>`; s += `<circle cx="${x}" cy="${y}" r="9" fill="#0a0a0a" ${g(GOLD, 0.9, 1.1)}/><circle cx="${x}" cy="${y}" r="2.4" fill="rgba(${GOLD},0.9)"/>`; });
    return s + `<circle cx="${cx}" cy="${cy}" r="18" fill="#0a0a0a" ${g(GOLD, 1, 1.4)}/><circle cx="${cx}" cy="${cy}" r="6" fill="#F3EFE6"/>`;
  },
  contour(r) {
    let s = ""; const mins = [[130 + r() * 30, 120 + r() * 20], [270 + r() * 30, 130 + r() * 20]], ph = [r() * 6, r() * 6];
    for (let k = 1; k <= 8; k++) mins.forEach(([cx, cy], m) => { let d = ""; for (let a = 0; a <= 6.2832; a += 0.1) { const rr = k * 9.5 * (1 + 0.16 * Math.sin(3 * a + ph[m]) + 0.08 * Math.sin(5 * a + k)); d += (a === 0 ? "M" : "L") + (cx + Math.cos(a) * rr * 1.5).toFixed(1) + " " + (cy + Math.sin(a) * rr).toFixed(1); } s += `<path d="${d}Z" ${g(GOLD, 0.7 - k * 0.06, 0.8)}/>`; });
    const path = `M52 36C110 60 120 100 ${mins[0][0] + 6} ${mins[0][1] - 4}`;
    return s + `<path class="fl" d="${path}" stroke="#F3EFE6" stroke-width="1.4" stroke-dasharray="3 7" fill="none"/><circle cx="52" cy="36" r="3.2" fill="#F3EFE6"/>` + mins.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="rgb(${GOLD})"/>`).join("");
  },
  layers(r) {
    let s = ""; const slabs = 4;
    for (let i = 0; i < slabs; i++) {
      const y = 190 - i * 36, w = 120 - i * 6, h = 34, cx = 200;
      s += `<path d="M${cx - w} ${y}L${cx} ${y - h}L${cx + w} ${y}L${cx} ${y + h}Z" fill="rgba(10,10,10,0.86)" ${g(GOLD, 0.35 + i * 0.16, 1)}/>`;
      for (let k = 0; k < 5; k++) { const t = (k + 1) / 6; s += `<circle cx="${(cx - w + 2 * w * t).toFixed(1)}" cy="${y}" r="1.6" fill="rgba(${GOLD},${0.4 + r() * 0.5})"/>`; }
    }
    s += `<path class="fl" d="M200 156V40" stroke="#F3EFE6" stroke-width="1.2" stroke-dasharray="3 8" fill="none"/><path d="M194 48L200 38L206 48" stroke="#F3EFE6" stroke-width="1.2" fill="none"/>`;
    return s;
  },
  voice(r) {
    let s = ""; const n = 41, w = 6, gap = 2.6, ox = 200 - (n * (w + gap)) / 2, cy = 125;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), env = Math.sin(t * Math.PI), h = 8 + env * (28 + 62 * Math.abs(Math.sin(i * 0.55 + r() * 0.9)) * (0.5 + r() * 0.5));
      const hot = Math.abs(i - 20) < 4;
      s += `<rect x="${(ox + i * (w + gap)).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w}" height="${h.toFixed(1)}" rx="3" fill="rgba(${hot ? "243,239,230" : GOLD},${(hot ? 0.85 : 0.25 + env * 0.55).toFixed(2)})"/>`;
    }
    s += `<path d="M24 ${cy}H376" ${g(GOLD, 0.18, 0.8)}/><path class="fl" d="M24 ${cy}H376" stroke="rgba(${SIGNAL},0.9)" stroke-width="1.2" stroke-dasharray="3 9" fill="none"/>`;
    return s;
  },
  governance(r) {
    let s = ""; const cx = 200, cy = 122;
    const shield = (k) => `M${cx} ${cy - k * 1.1}C${cx + k * 0.55} ${cy - k * 0.85} ${cx + k * 0.85} ${cy - k * 0.9} ${cx + k * 0.95} ${cy - k * 0.82}C${cx + k * 0.95} ${cy + k * 0.1} ${cx + k * 0.6} ${cy + k * 0.7} ${cx} ${cy + k * 1.05}C${cx - k * 0.6} ${cy + k * 0.7} ${cx - k * 0.95} ${cy + k * 0.1} ${cx - k * 0.95} ${cy - k * 0.82}C${cx - k * 0.85} ${cy - k * 0.9} ${cx - k * 0.55} ${cy - k * 0.85} ${cx} ${cy - k * 1.1}Z`;
    for (let k = 5; k >= 1; k--) s += `<path d="${shield(k * 19)}" fill="${k === 1 ? "#0a0a0a" : "none"}" ${g(GOLD, 0.15 + (5 - k) * 0.16, k === 1 ? 1.4 : 0.9)}/>`;
    s += `<path d="M${cx - 9} ${cy}L${cx - 2} ${cy + 7}L${cx + 11} ${cy - 8}" stroke="#F3EFE6" stroke-width="2" fill="none"/>`;
    const nodes = [[54, 60], [346, 60], [54, 190], [346, 190], [40, 125], [360, 125]];
    nodes.forEach(([x, y], i) => {
      const bx = x < cx ? cx - 70 : cx + 70, by = cy + (y - cy) * 0.35;
      s += `<path d="M${x} ${y}L${bx} ${by.toFixed(1)}" ${g(GOLD, 0.35, 0.8)}/><path class="fl" d="M${x} ${y}L${bx} ${by.toFixed(1)}" stroke="rgba(${SIGNAL},0.85)" stroke-width="1.2" stroke-dasharray="3 9" fill="none"/>`;
      s += `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" fill="#0a0a0a" ${g(GOLD, 0.85, 1)}/><rect x="${x - 3}" y="${y - 3}" width="6" height="6" fill="rgba(${r() < 0.2 ? "243,239,230" : GOLD},0.9)"/>`;
    });
    return s;
  },
  audit(r) {
    let s = ""; const rows = 7, flag = 2 + ((r() * 3) | 0);
    for (let i = 0; i < rows; i++) {
      const y = 36 + i * 28, len = 120 + r() * 160, bad = i === flag;
      s += `<rect x="40" y="${y}" width="14" height="14" fill="none" ${g(bad ? "243,239,230" : GOLD, bad ? 0.9 : 0.7, 1)}/>`;
      s += bad ? `<path d="M43 ${y + 3}L51 ${y + 11}M51 ${y + 3}L43 ${y + 11}" stroke="#F3EFE6" stroke-width="1.2"/>` : `<path d="M43 ${y + 7}L47 ${y + 11}L52 ${y + 3}" stroke="rgb(${GOLD})" stroke-width="1.3" fill="none"/>`;
      s += `<rect x="68" y="${y + 3}" width="${len.toFixed(0)}" height="8" fill="rgba(${bad ? "243,239,230" : GOLD},${bad ? 0.5 : 0.25})"/>`;
    }
    return s + `<rect class="scan" x="26" y="26" width="348" height="2" fill="rgb(${GOLD})"/><rect x="26" y="26" width="348" height="198" ${g(GOLD, 0.2, 0.8)}/>`;
  },
};
function visual(kind, seedKey) {
  const r = seeded(hash(seedKey));
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="presentation" focusable="false">
    <defs><radialGradient id="rg-${hash(seedKey)}" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#1a1710"/><stop offset="1" stop-color="#070707"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#rg-${hash(seedKey)})"/>${V[kind](r)}</svg>`;
}

/* ───────────────────────── collections ───────────────────────── */
const ARROW = (dir) => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${dir < 0 ? "M12.5 3.5L6 10l6.5 6.5" : "M7.5 3.5L14 10l-6.5 6.5"}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>`;
const cardRefs = new Map();

function renderCollections() {
  const root = $("#collections");
  COLLECTIONS.forEach((col) => {
    const sec = document.createElement("section");
    sec.className = "collection reveal-on-scroll";
    sec.id = col.id;
    sec.setAttribute("aria-labelledby", col.id + "-t");
    sec.innerHTML = `
      <div class="col-head">
        <div><h2 class="col-title" id="${col.id}-t">${col.title}</h2><p class="col-sub">${col.sub}</p></div>
        <div class="col-ctrl">
          <button type="button" class="arrow-btn" data-dir="-1" aria-label="Previous in ${col.title}">${ARROW(-1)}</button>
          <button type="button" class="arrow-btn" data-dir="1" aria-label="Next in ${col.title}">${ARROW(1)}</button>
        </div>
      </div>
      <div class="rail" role="group" aria-roledescription="carousel" aria-label="${col.title}"></div>`;
    const rail = $(".rail", sec);
    col.cards.forEach((c, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "card";
      b.setAttribute("aria-haspopup", "dialog");
      b.setAttribute("aria-label", `${c.title}, ${col.title}. Opens details`);
      b.innerHTML = `<span class="card-vis">${visual(c.vis, col.id + c.title)}</span>${c.tag ? `<span class="chip">${c.tag}</span>` : ""}
        <span class="card-text"><span class="card-kicker">${c.kicker}</span><span class="card-title" style="display:block">${c.title}</span><span class="card-line" style="display:block">${c.line}</span></span>`;
      b.addEventListener("click", () => openPanel(col, c, b));
      tilt(b);
      rail.appendChild(b);
      cardRefs.set(b, { col, c });
    });
    wireRail(sec, rail);
    root.appendChild(sec);
  });
}

function wireRail(sec, rail) {
  const [prev, next] = sec.querySelectorAll(".arrow-btn");
  const step = () => { const c = rail.querySelector(".card"); return c ? c.getBoundingClientRect().width + 20 : 320; };
  const update = () => {
    prev.disabled = rail.scrollLeft < 4;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
  };
  const go = (dir) => rail.scrollBy({ left: dir * step() * (rail.clientWidth > 900 ? 2 : 1), behavior: reduceMotion() ? "auto" : "smooth" });
  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  rail.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  new ResizeObserver(update).observe(rail);
  // Arrow keys move between cards while one has focus.
  rail.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    const cards = [...rail.querySelectorAll(".card")], i = cards.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const j = e.key === "Home" ? 0 : e.key === "End" ? cards.length - 1 : Math.min(cards.length - 1, Math.max(0, i + (e.key === "ArrowRight" ? 1 : -1)));
    cards[j].focus();
    cards[j].scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", inline: "nearest", block: "nearest" });
  });
  update();
}

/* Cards lean gently toward the pointer (mouse only, never with reduced motion). */
function tilt(card) {
  if (!matchMedia("(hover: hover)").matches) return;
  card.addEventListener("pointermove", (e) => {
    if (reduceMotion() || e.pointerType !== "mouse") return;
    const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    card.style.setProperty("--ry", (px * 9).toFixed(2) + "deg");
    card.style.setProperty("--rx", (-py * 7).toFixed(2) + "deg");
  });
  card.addEventListener("pointerleave", () => { card.style.removeProperty("--ry"); card.style.removeProperty("--rx"); });
}

/* ───────────────────────── detail panel ───────────────────────── */
const panel = $("#panel");
let lastTrigger = null;
function openPanel(col, c, trigger) {
  lastTrigger = trigger;
  $("#panelVisual").innerHTML = visual(c.vis, col.id + c.title);
  $("#panelKicker").textContent = `${col.title} · ${c.kicker}`;
  $("#panelTitle").textContent = c.title;
  const banner = $("#panelBanner");
  banner.hidden = !c.banner; banner.textContent = c.banner || "";
  const copy = $("#panelCopy"); copy.textContent = "";
  c.copy.forEach((t) => { const p = document.createElement("p"); p.textContent = t; copy.appendChild(p); });
  const lists = $("#panelLists"); lists.textContent = "";
  (c.lists || []).forEach((l) => {
    const h = document.createElement("h3"); h.className = "panel-sub"; h.textContent = l.h;
    const ul = document.createElement("ul"); ul.className = "panel-list";
    l.items.forEach((t) => { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
    lists.append(h, ul);
  });
  panel.showModal();
  $(".panel-body", panel).scrollTop = 0;
  $("#panelClose").focus();
}
function closePanel() { if (panel.open) panel.close(); }
$("#panelClose").addEventListener("click", closePanel);
$("#panelCta").addEventListener("click", () => { lastTrigger = null; closePanel(); });
panel.addEventListener("click", (e) => { if (e.target === panel) closePanel(); }); // click on the backdrop
panel.addEventListener("close", () => { if (lastTrigger) lastTrigger.focus({ preventScroll: true }); });

/* ───────────────────────── about / contact / footer ───────────────────────── */
function renderStatic() {
  $("#aboutLead").textContent = SITE.about.lead;
  $("#pillars").innerHTML = SITE.about.pillars.map(() => `<li><h3></h3><p></p></li>`).join("");
  [...$("#pillars").children].forEach((li, i) => { $("h3", li).textContent = SITE.about.pillars[i].title; $("p", li).textContent = SITE.about.pillars[i].text; });
  const dl = $("#contactList");
  SITE.contact.forEach((row) => {
    const wrap = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = row.label;
    if (row.href) { const a = document.createElement("a"); a.href = row.href; a.textContent = row.value; dd.appendChild(a); } else dd.textContent = row.value;
    wrap.append(dt, dd); dl.appendChild(wrap);
  });
  const aud = $("#audiences");
  SITE.audiences.forEach((t) => { const li = document.createElement("li"); li.textContent = t; aud.appendChild(li); });
  $("#footerTag").textContent = SITE.tagline;
  $("#footerContact").textContent = SITE.contact.map((c) => c.value).join(" · ");
  $("#year").textContent = new Date().getFullYear();
}

/* ───────────────────────── approach: lifecycle with a travelling signal ───────────────────────── */
function renderApproach() {
  const ol = $("#steps");
  SITE.lifecycle.forEach((st, i) => {
    const li = document.createElement("li");
    li.style.setProperty("--i", i);
    const node = document.createElement("span"); node.className = "node"; node.setAttribute("aria-hidden", "true");
    const num = document.createElement("span"); num.className = "num"; num.textContent = String(i + 1).padStart(2, "0");
    const h = document.createElement("h3"); h.textContent = st.title;
    const p = document.createElement("p"); p.textContent = st.body;
    li.append(node, num, h, p); ol.appendChild(li);
  });
  // Animate only while the section is on screen.
  const sec = $("#approach");
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => sec.classList.toggle("run", e.isIntersecting), { threshold: 0.2 }).observe(sec);
  else sec.classList.add("run");
}

/* ───────────────────────── navigation ───────────────────────── */
const nav = $("#nav"), menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 24);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
menuBtn.addEventListener("click", () => { const o = navLinks.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", String(o)); });
navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });
addEventListener("keydown", (e) => { if (e.key === "Escape" && navLinks.classList.contains("open")) { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.focus(); } });

function revealOnScroll() {
  const els = document.querySelectorAll(".reveal-on-scroll");
  if (!("IntersectionObserver" in window) || reduceMotion()) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  els.forEach((e) => io.observe(e));
}

/* ───────────────────────── hero background ─────────────────────────
 * A living network: nodes drift, link to their neighbours with hairlines, and signals travel along the links
 * (the "neural" layer), over slow interference waveforms (the wave layer). The cursor becomes a node:
 * nearby nodes link to it and lean toward it. Touch devices get the same field without the cursor.
 */
function heroBackground() {
  const cv = $("#heroBg"), hero = cv.parentElement, ctx = cv.getContext("2d");
  if (!ctx) return;
  let W = 0, H = 0, dpr = 1, visible = true, raf = 0, last = performance.now(), spawnT = 0, LINK = 140;
  const mouse = { x: -9999, y: -9999, on: false };
  let nodes = [];
  const pulses = [];
  const rnd = seeded(11);
  const build = () => {
    const n = W < 700 ? 34 : Math.min(78, Math.round((W * H) / 20000));
    nodes = Array.from({ length: n }, () => ({ x: rnd() * W, y: rnd() * H, vx: (rnd() - 0.5) * 14, vy: (rnd() - 0.5) * 10, r: 0.9 + rnd() * 1.5, ph: rnd() * 6.28 }));
    LINK = Math.max(105, Math.min(165, Math.min(W, H) * 0.2));
  };
  const resize = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); build(); draw(performance.now(), 0); };
  hero.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true; });
  hero.addEventListener("pointerleave", () => { mouse.on = false; mouse.x = mouse.y = -9999; });

  function draw(now, dt) {
    const t = now / 1000, still = reduceMotion();
    ctx.clearRect(0, 0, W, H);
    // interference waveforms
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      const base = H * (0.66 + k * 0.06), amp = 12 + k * 5;
      for (let x = 0; x <= W; x += 8) {
        const y = base + Math.sin(x * 0.006 + t * (0.25 + k * 0.05) + k) * amp + Math.sin(x * 0.014 - t * 0.18 + k * 2) * amp * 0.45;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${GOLD},${0.045 + k * 0.02})`; ctx.lineWidth = 1; ctx.stroke();
    }
    // move nodes
    if (!still) for (const n of nodes) {
      n.x += n.vx * dt; n.y += n.vy * dt;
      if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
      if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;
      if (mouse.on) { const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy); if (d < 190 && d > 1) { n.x += (dx / d) * 14 * dt * (1 - d / 190); n.y += (dy / d) * 14 * dt * (1 - d / 190); } }
    }
    // links
    const edges = [];
    ctx.lineWidth = 0.8;
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < LINK) { const al = (1 - d / LINK) * 0.2; ctx.strokeStyle = `rgba(${GOLD},${al})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); edges.push([a, b]); }
    }
    if (mouse.on) for (const n of nodes) { const d = Math.hypot(mouse.x - n.x, mouse.y - n.y); if (d < 190) { ctx.strokeStyle = `rgba(227,200,135,${(1 - d / 190) * 0.38})`; ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(n.x, n.y); ctx.stroke(); } }
    // nodes
    for (const n of nodes) { const a = 0.35 + 0.35 * Math.sin(t * 1.3 + n.ph); ctx.fillStyle = `rgba(${GOLD},${a})`; ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 6.283); ctx.fill(); }
    if (mouse.on) { ctx.fillStyle = "rgba(243,239,230,0.85)"; ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 2.2, 0, 6.283); ctx.fill(); }
    // signals travelling along links
    if (!still) {
      spawnT += dt;
      if (spawnT > 0.28 && pulses.length < 16 && edges.length) { spawnT = 0; const e = edges[(rnd() * edges.length) | 0]; pulses.push({ a: e[0], b: e[1], p: 0, sp: 0.5 + rnd() * 0.7 }); }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const q = pulses[i]; q.p += q.sp * dt;
        if (q.p >= 1) { pulses.splice(i, 1); continue; }
        const x = q.a.x + (q.b.x - q.a.x) * q.p, y = q.a.y + (q.b.y - q.a.y) * q.p, tx = q.a.x + (q.b.x - q.a.x) * Math.max(0, q.p - 0.14), ty = q.a.y + (q.b.y - q.a.y) * Math.max(0, q.p - 0.14);
        const fade = Math.sin(q.p * Math.PI);
        ctx.strokeStyle = `rgba(227,200,135,${0.55 * fade})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = `rgba(${SIGNAL},${0.95 * fade})`; ctx.beginPath(); ctx.arc(x, y, 1.8, 0, 6.283); ctx.fill();
      }
    }
  }
  const loop = (now) => { raf = requestAnimationFrame(loop); const dt = Math.min(0.05, (now - last) / 1000); last = now; if (visible && !document.hidden) draw(now, dt); };
  new ResizeObserver(resize).observe(cv);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(cv);
  resize();
  if (!reduceMotion()) raf = requestAnimationFrame(loop);
}

/* ───────────────────────── opening animation ─────────────────────────
 * 0.0–0.9  interference lines + faint gold particles emerge from black
 * 0.9–1.9  particles split into pairs, overlap, pulse and link up like a network; signals run along the links
 * 1.9–2.8  motion coordinates: everything is drawn to the centre and onto the QX strokes
 * 2.6–3.4  the crisp monogram draws over the particles
 * 3.4–4.0  hold, then the monogram glides to its place in the hero as the page is revealed
 */
const html = document.documentElement;
function finishIntro(intro, flipFromSvg) {
  try { sessionStorage.setItem("qulix-intro-seen", "1"); } catch (e) {}
  const site = $("#site");
  site.removeAttribute("inert");
  const done = () => { intro.classList.add("is-done"); html.classList.remove("intro-on"); html.classList.add("intro-skip"); $("#skipIntro").blur(); };
  html.classList.add("hero-in");
  if (!flipFromSvg || reduceMotion()) {
    intro.style.transition = "opacity .5s linear"; intro.style.opacity = "0";
    $("#heroQx").classList.add("first-run");
    setTimeout(done, 520); return;
  }
  // Fly the intro monogram onto the hero monogram (FLIP), while the black dissolves.
  const target = $("#heroQx svg").getBoundingClientRect(), from = flipFromSvg.getBoundingClientRect();
  const dx = target.left + target.width / 2 - (from.left + from.width / 2), dy = target.top + target.height / 2 - (from.top + from.height / 2), s = target.width / from.width;
  $("#heroQx").style.opacity = "0";
  intro.classList.add("intro-bg-fade", "reveal");
  $("#introCanvas").style.transition = "opacity .5s linear"; $("#introCanvas").style.opacity = "0";
  $("#skipIntro").style.opacity = "0";
  const anim = flipFromSvg.animate([{ transform: "translate(-50%,-50%)" }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${s})` }], { duration: 1000, easing: "cubic-bezier(0.19,1,0.22,1)", fill: "forwards" });
  anim.onfinish = () => { $("#heroQx").style.opacity = ""; $("#heroQx").classList.add("first-run"); done(); };
}

function runIntro() {
  const intro = $("#intro"), cv = $("#introCanvas"), svg = $("#introQx"), site = $("#site"), skip = $("#skipIntro");
  site.setAttribute("inert", "");
  skip.focus({ preventScroll: true });
  let finished = false, raf = 0;
  const end = (withFlip) => { if (finished) return; finished = true; cancelAnimationFrame(raf); removeEventListener("keydown", onKey); finishIntro(intro, withFlip ? svg : null); };
  const onKey = (e) => { if (e.key === "Escape") end(false); };
  addEventListener("keydown", onKey);
  skip.addEventListener("click", () => end(false));

  const ctx = cv.getContext("2d");
  if (reduceMotion() || !ctx) {
    // Static fallback: quick fade to the completed monogram, a short hold, then the page.
    intro.classList.add("intro-static");
    requestAnimationFrame(() => svg.classList.add("show"));
    setTimeout(() => end(false), 1500);
    return;
  }

  let W = 0, H = 0, dpr = 1, S = 0, cx = 0, cy = 0;
  const mobile = innerWidth < 700;
  const N = mobile ? 380 : 800;
  const resize = () => { dpr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); S = Math.min(0.46 * Math.min(W, H), 340); cx = W / 2; cy = H / 2; buildTargets(); };

  // Points along the monogram's strokes, in screen space. viewBox is "4 6 112 112", centre (60,62).
  const geo = [];
  let targets = [];
  const rnd = seeded(7);
  const toScreen = (vx, vy) => [cx + (vx - 60) * (S / 112), cy + (vy - 62) * (S / 112)];
  function buildTargets() {
    targets = [];
    const ringLen = 2 * Math.PI * 30, lineLen = Math.hypot(38, 38), tot = ringLen + 2 * lineLen;
    for (let i = 0; i < N; i++) {
      const u = (i + 0.5) / N * tot; let vx, vy;
      if (u < ringLen) { const a = u / 30; vx = 44 + 30 * Math.cos(a); vy = 46 + 30 * Math.sin(a); }
      else if (u < ringLen + lineLen) { const f = (u - ringLen) / lineLen; vx = 99 - 38 * f; vy = 63 + 38 * f; }
      else { const f = (u - ringLen - lineLen) / lineLen; vx = 61 + 38 * f; vy = 63 + 38 * f; }
      // Keep a little black negative space where the strokes cross.
      if (u >= ringLen && u < ringLen + lineLen) { const f = (u - ringLen) / lineLen; if (Math.abs(f - 0.5) < 0.07) { vx += 0; } }
      targets.push(toScreen(vx, vy));
    }
  }
  const P = [];
  for (let i = 0; i < N; i++) {
    const a = rnd() * 6.283, d = Math.pow(rnd(), 0.6);
    P.push({ hx: 0.5 + Math.cos(a) * d * 0.5, hy: 0.5 + Math.sin(a) * d * 0.5, ph: rnd() * 6.283, sp: 0.5 + rnd() * 1.1, am: 6 + rnd() * 22, dirx: rnd() * 2 - 1, diry: rnd() * 2 - 1, sz: 0.6 + rnd() * 1.3, swirl: (rnd() - 0.5) * 2.4, t: Math.floor(rnd() * N) });
  }
  // Each particle gets a distinct slot on the monogram.
  const slots = [...Array(N).keys()]; for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [slots[i], slots[j]] = [slots[j], slots[i]]; }
  P.forEach((p, i) => (p.t = slots[i]));

  const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : 1 - Math.pow(1 - x, 3));
  const easeIO = (x) => (x < 0 ? 0 : x > 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const clamp01 = (x) => Math.max(0, Math.min(1, x));

  function base(p, t) { // position of a particle's centre while it still drifts freely
    const tt = Math.min(t, 1.9);
    return [p.hx * W + Math.sin(tt * p.sp + p.ph) * p.am * (1 + 0.6 * clamp01(tt - 0.9)), p.hy * H + Math.cos(tt * p.sp * 0.8 + p.ph) * p.am * (1 + 0.6 * clamp01(tt - 0.9))];
  }
  const t0 = performance.now(); let svgShown = false, flipStarted = false;
  resize(); addEventListener("resize", resize);
  const TOTAL_HOLD_END = 4.0;

  function frame(now) {
    if (finished) return;
    raf = requestAnimationFrame(frame);
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);

    // interference lines
    const wa = ease(t / 0.9) * (1 - easeIO((t - 1.9) / 0.9));
    if (wa > 0.01) {
      const lines = mobile ? 22 : 34, s1 = [W * 0.32, H * 0.5], s2 = [W * 0.68, H * 0.5], kk = 0.022, om = 2.2, squeeze = 1 - easeIO((t - 1.9) / 0.9);
      for (let l = 0; l < lines; l++) {
        const y0 = H * (0.12 + 0.76 * l / (lines - 1)); ctx.beginPath();
        const yc = cy + (y0 - cy) * squeeze;
        for (let x = 0; x <= W; x += 8) {
          const d1 = Math.hypot(x - s1[0], y0 - s1[1]), d2 = Math.hypot(x - s2[0], y0 - s2[1]);
          const y = yc + (Math.sin(d1 * kk - t * om) + Math.sin(d2 * kk - t * om)) * 9 * squeeze;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${GOLD},${0.14 * wa})`; ctx.lineWidth = 1; ctx.stroke();
      }
    }

    // particles
    const split = Math.sin(clamp01((t - 0.9) / 1.0) * Math.PI);          // 0→1→0 : split, then overlap
    const pulse = 1 + 0.7 * Math.sin(clamp01((t - 0.9) / 1.0) * Math.PI * 3);
    const conv = easeIO((t - 1.9) / 0.9);
    const fadeIn = ease(t / 0.7), canvasFade = 1 - clamp01((t - 3.0) / 0.5);
    ctx.lineWidth = 0.7;
    for (let i = 0; i < N; i++) {
      const p = P[i], [bx, by] = base(p, t);
      let x = bx, y = by;
      if (conv > 0) {
        const T = targets[p.t], ang = (1 - conv) * p.swirl;
        const rx = bx - cx, ry = by - cy, ca = Math.cos(ang), sa = Math.sin(ang);
        const sx = cx + rx * ca - ry * sa, sy = cy + rx * sa + ry * ca;
        x = sx + (T[0] - sx) * conv; y = sy + (T[1] - sy) * conv;
      }
      const spread = split * 26 * (1 - conv);
      const ox = p.dirx * spread, oy = p.diry * spread;
      const a = fadeIn * canvasFade * (0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2 + p.ph)));
      const r = p.sz * (conv > 0.7 ? 1 : pulse) * (mobile ? 0.9 : 1);
      ctx.fillStyle = `rgba(${GOLD},${a})`;
      ctx.beginPath(); ctx.arc(x + ox, y + oy, r, 0, 6.283); ctx.fill();
      if (spread > 0.5) {
        ctx.beginPath(); ctx.arc(x - ox, y - oy, r, 0, 6.283); ctx.fill();
        if (i % 3 === 0) { ctx.strokeStyle = `rgba(${GOLD},${0.35 * fadeIn * (1 - conv) * Math.min(1, spread / 10)})`; ctx.beginPath(); ctx.moveTo(x + ox, y + oy); ctx.lineTo(x - ox, y - oy); ctx.stroke(); }
      }
    }
    // entanglement hairlines between neighbours, once coordinated
    const link = clamp01((t - 1.2) / 0.5) * (1 - conv);
    if (link > 0.02) {
      ctx.strokeStyle = `rgba(${GOLD},${0.16 * link})`;
      ctx.beginPath();
      const sigs = [];
      for (let i = 0; i < N; i += 7) { const a = base(P[i], t), b = base(P[(i * 5 + 11) % N], t); if (Math.hypot(a[0] - b[0], a[1] - b[1]) < Math.min(W, H) * 0.28) { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); sigs.push([a, b, i]); } }
      ctx.stroke();
      // a bright signal travelling along each link
      ctx.fillStyle = `rgba(${SIGNAL},${0.85 * link})`;
      for (const [a, b, i] of sigs) { const f = (t * 0.9 + i * 0.37) % 1; ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 1.5, 0, 6.283); ctx.fill(); }
    }

    if (t > 2.6 && !svgShown) { svgShown = true; svg.classList.add("show"); }
    if (t > TOTAL_HOLD_END && !flipStarted) { flipStarted = true; end(true); }
  }
  raf = requestAnimationFrame(frame);
}

/* ───────────────────────── boot ───────────────────────── */
renderStatic();
renderCollections();
renderApproach();
revealOnScroll();
heroBackground();
if (html.classList.contains("intro-on")) runIntro();
else html.classList.add("hero-in");
