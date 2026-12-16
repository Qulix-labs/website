import { describe, expect, it } from "vitest";
import { capabilities } from "@/content/capabilities";
import { audiences, lifecycle, principles, sectors, technologyAreas } from "@/content/company";
import { productFocusAreas } from "@/content/products";
import { orgSizeOptions, contactSchema } from "@/lib/contact-schema";
import { answer, beginLead, leadPayload, leadStep, type Knowledge, type LeadState } from "@/lib/concierge-brain";

const kb: Knowledge = {
  name: "Qulixlabs",
  mission: "Our mission.",
  contactEmail: "arun@qulixlabs.com",
  location: "Sacramento, United States",
  capabilities: capabilities.map((c) => ({ slug: c.slug, shortTitle: c.shortTitle, title: c.title, benefit: c.benefit, outcomes: c.outcomes.map((o) => o.title) })),
  lifecycle: lifecycle.map((l) => ({ ...l })),
  audiences: audiences.map((a) => ({ ...a })),
  sectors: sectors.map((s) => ({ title: s.title, body: s.body, examples: s.examples })),
  technology: technologyAreas.map((t) => ({ ...t })),
  principles: principles.map((p) => ({ ...p })),
  focusAreas: productFocusAreas.map((f) => ({ ...f })),
  orgSizes: orgSizeOptions.map((o) => ({ ...o })),
};
const textOf = (r: ReturnType<typeof answer>) => r.parts.map((p) => (p.type === "text" ? p.text : p.type === "card" ? `${p.title} ${p.text ?? ""}` : "")).join(" ");

describe("concierge answers", () => {
  it("lists the capabilities from site content", () => {
    const r = answer("what do you offer?", kb);
    expect(textOf(r)).toContain(String(kb.capabilities.length));
    expect(r.chips.map((c) => c.label)).toContain(kb.capabilities[0].shortTitle);
  });
  it("explains a specific service with a link and a lead action", () => {
    const r = answer("tell me about workflow automation", kb);
    const card = r.parts.find((p) => p.type === "card");
    expect(card && card.type === "card" && card.actions?.some((a) => a.kind === "link" && a.href === "/services/ai-workflow-automation")).toBe(true);
  });
  it("shows the lifecycle", () => {
    expect(answer("how do you work?", kb).parts.some((p) => p.type === "steps")).toBe(true);
  });
  it("never quotes a price", () => {
    const r = answer("how much does it cost?", kb);
    expect(textOf(r)).toMatch(/don't publish fixed prices/i);
    expect(textOf(r)).not.toMatch(/\$\s?\d/);
  });
  it("starts the lead flow when asked for a quote", () => {
    expect(answer("I want a quote", kb).startLead).toBeDefined();
  });
  it("admits when it does not know instead of guessing", () => {
    const r = answer("do you build rocket engines", kb);
    expect(textOf(r)).toMatch(/rather not guess/i);
    expect(r.chips.some((c) => c.q === "start")).toBe(true);
  });
  it("labels product ideas as focus areas, not launched products", () => {
    expect(textOf(answer("what are you building", kb))).toMatch(/not launched products/i);
  });
});

describe("concierge lead capture", () => {
  const run = (inputs: string[]) => {
    const { state } = beginLead(kb);
    let s: LeadState | null = state;
    for (const i of inputs) { if (!s) break; s = leadStep(s, i, kb).state; }
    return s;
  };
  it("walks through every step and produces a payload the contact schema accepts", () => {
    const s = run(["AI Workflows", "Priya Sharma", "priya@example.com", "Mid-sized (51–1,000)", "Skip", "Skip"]);
    expect(s?.stage).toBe("confirm");
    const payload = leadPayload(s!.lead);
    expect(payload.interest).toBe("ai-workflow-automation");
    expect(contactSchema.safeParse(payload).success).toBe(true);
  });
  it("keeps the message valid even with no details", () => {
    const s = run(["Not sure yet", "Ada", "ada@example.com", "Startup", "Skip", "Skip"]);
    expect(leadPayload(s!.lead).message.length).toBeGreaterThanOrEqual(20);
    expect(contactSchema.safeParse(leadPayload(s!.lead)).success).toBe(true);
  });
  it("rejects a bad email and stays on that step", () => {
    const s = run(["AI Auditing", "Ada", "not-an-email"]);
    expect(s?.stage).toBe("email");
  });
  it("cancel clears the flow", () => {
    expect(run(["AI Auditing", "cancel"])).toBeNull();
  });
});
