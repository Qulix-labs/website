import { capabilities } from "@/content/capabilities";
import { audiences, lifecycle, principles, sectors, technologyAreas } from "@/content/company";
import { productFocusAreas } from "@/content/products";
import { site } from "@/content/site";
import { orgSizeOptions } from "@/lib/contact-schema";
import type { Knowledge } from "@/lib/concierge-brain";
import { Concierge } from "./concierge";

/** Server component: builds a compact, serializable slice of the site's own content for the assistant. */
export function ConciergeMount() {
  const kb: Knowledge = {
    name: site.name,
    mission: site.mission,
    contactEmail: site.contactEmail,
    location: site.location,
    capabilities: capabilities.map((c) => ({
      slug: c.slug,
      shortTitle: c.shortTitle,
      title: c.title,
      benefit: c.benefit,
      outcomes: c.outcomes.map((o) => o.title),
    })),
    lifecycle: lifecycle.map((l) => ({ title: l.title, body: l.body })),
    audiences: audiences.map((a) => ({ title: a.title, body: a.body })),
    sectors: sectors.map((s) => ({ title: s.title, body: s.body, examples: s.examples })),
    technology: technologyAreas.map((t) => ({ title: t.title, body: t.body })),
    principles: principles.map((p) => ({ title: p.title, body: p.body })),
    focusAreas: productFocusAreas.map((f) => ({ title: f.title, body: f.body })),
    orgSizes: orgSizeOptions.map((o) => ({ value: o.value, label: o.label })),
  };
  return <Concierge kb={kb} />;
}
