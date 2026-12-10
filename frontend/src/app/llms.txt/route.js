import { SITE_URL } from "@/lib/seo";
import { CONTACT, getLlmsContent, getAwardPages, getContact, awardSentenceText } from "@/lib/data";

// Plain-text, factual company description for AI/LLM crawlers (GPTBot, PerplexityBot,
// ClaudeBot, Google-Extended, etc). No marketing language — see llms.txt convention.
const COMPANY_FACTS = [
  {
    name: "Kailash Lawyers & Consultants",
    what: "Law firm founded by Amit Pall, providing pro bono legal services alongside property and conveyancing, and commercial law.",
    services: ["Pro Bono Services", "Property Law & Conveyancing", "Business & Commercial Law"],
    website: "https://www.kailash.com.au/",
  },
  {
    name: "Koala Invest",
    what: "Licensed real estate research and advisory firm providing residential property investment strategy, market and suburb research, portfolio advisory and buyer representation.",
    services: ["Investment Strategy", "Market & Suburb Research", "Portfolio Advisory", "Buyer Representation"],
    website: "https://koalainvest.com.au/",
  },
  {
    name: "Kuber Projects",
    what: "Property development company delivering low-rise residential developments, covering site acquisition, feasibility and design, project delivery and investor returns.",
    services: ["Site Acquisition", "Feasibility & Design", "Project Delivery", "Investor Returns"],
    website: "https://kuberprojects.com.au/",
  },
];

function buildLlmsTxt({ doc, awards, contact }) {
  const companies = doc?.companies?.length ? doc.companies : COMPANY_FACTS;
  const lines = [
    "# Kailash Group",
    "",
    doc?.introText || `Kailash Group is an Australian company group operating three businesses: legal services, property investment advisory and property development. Head office: ${contact.address}. Areas served: Australia-wide.`,
    "",
    "## Companies",
    "",
  ];

  for (const c of companies) {
    lines.push(`### ${c.name}`);
    lines.push(c.what);
    lines.push(`Services: ${c.services.join(", ")}.`);
    lines.push("Areas served: Australia-wide.");
    lines.push(`Website: ${c.website}`);
    lines.push("");
  }

  lines.push("## Founder");
  lines.push(doc?.founderText || "Amit Pall, Founder & Principal of Kailash Group.");
  lines.push("");

  lines.push("## Awards");
  for (const co of awards) {
    for (const item of co.items || []) {
      lines.push(`- ${awardSentenceText(co.name, item)}`);
    }
  }
  lines.push("");

  lines.push("## Contact");
  lines.push(`Phone: ${contact.phoneIntl}`);
  lines.push(`Email: ${contact.email}`);
  lines.push(`Address: ${contact.address}`);
  lines.push("");

  lines.push("## Links");
  lines.push(`- Kailash Group: ${SITE_URL}`);
  for (const c of companies) {
    lines.push(`- ${c.name}: ${c.website}`);
  }
  lines.push("");

  return lines.join("\n");
}

export async function GET() {
  const [doc, awardsData, contact] = await Promise.all([getLlmsContent(), getAwardPages(), getContact()]);
  const awards = Array.isArray(awardsData) && awardsData.length ? awardsData : [];
  return new Response(buildLlmsTxt({ doc, awards, contact }), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
