import "@/index.css";
import { SiteChrome } from "./site-chrome";
import { SITE_URL } from "@/lib/seo";
import { organizationJsonLd, personJsonLd } from "@/lib/jsonld";
import { sanityFetch } from "@/lib/sanity";
import { getNavigation, getCompanies, getContact } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const revalidate = 0;

export const metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: "Kailash Group, Legal, Property Investment & Development",
  description:
    "Where legal expertise meets property investment and development, delivering trusted solutions across Australia.",
};

export default async function RootLayout({ children }) {
  const navigation = await getNavigation();
  const companies = await getCompanies();
  const contact = await getContact();

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
      </head>
      <body className="grain">
        <SiteChrome navigation={navigation} companies={companies} contact={contact}>{children}</SiteChrome>
      </body>
    </html>
  );
}
