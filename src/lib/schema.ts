import { services } from "@/content/services";
import { abs, site } from "./site";

/**
 * Entity model (stable @ids):
 *   Organization (/#organization)
 *     |- hasOfferCatalog -> Service (<page>#service) for each published service
 *   WebSite (/#website) -> publisher Organization
 *   WebPage (<page>#webpage) -> isPartOf WebSite, about Organization,
 *                               breadcrumb BreadcrumbList, mainEntity Service / ItemList
 *   Service (<page>#service) -> provider Organization
 */
const orgId = `${site.url}/#organization`;
const siteId = `${site.url}/#website`;

const description =
  "Gulf Elite Transport provides taxi and cab rides, freight and cargo transport, passenger transport, equipment and machinery moving, contract fleet, delivery, distribution and storage services in Saudi Arabia.";

/** Organization + WebSite. Rendered once, in the root layout. No unverified data is included. */
export const baseGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: { "@type": "ImageObject", url: abs("/logo.svg"), width: 512, height: 512 },
      image: abs("/opengraph-image"),
      description,
      ...(site.email || site.phone
        ? {
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
              ...(site.phone ? { telephone: site.phone } : {}),
              ...(site.email ? { email: site.email } : {}),
            },
          }
        : {}),
      ...(site.address && site.country
        ? { address: { "@type": "PostalAddress", streetAddress: site.address, addressCountry: site.country } }
        : {}),
      ...(site.socialProfiles.length ? { sameAs: [...site.socialProfiles] } : {}),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${site.name} services`,
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@id": `${abs(`/services/${s.slug}`)}#service` },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": siteId,
      url: site.url,
      name: site.name,
      publisher: { "@id": orgId },
      inLanguage: site.language,
    },
  ],
};

type PageOpts = {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ProfilePage";
  crumbs?: { name: string; path: string }[];
  service?: {
    name: string;
    description: string;
    serviceType: string;
    /** Page path of the parent service (Level 2 and 3). */
    parentPath?: string;
    /** Published child services (Level 1 and 2). */
    children?: { name: string; path: string }[];
    /** Regions shown in the page's coverage section; they become AdministrativeArea entries inside Saudi Arabia. */
    regions?: string[];
  };
  items?: { name: string; path: string }[];
  /** Questions and answers shown on the page (FAQPage). */
  faq?: { q: string; a: string }[];
};

/** Per-page WebPage (or subtype), optional Service, ItemList and BreadcrumbList, all linked by @id. */
export function pageGraph(o: PageOpts) {
  const url = abs(o.path);
  const pageId = `${url}#webpage`;
  const page: Record<string, unknown> = {
    "@type": o.type ?? "WebPage",
    "@id": pageId,
    url,
    name: o.name,
    description: o.description,
    isPartOf: { "@id": siteId },
    about: { "@id": orgId },
    inLanguage: site.language,
  };
  if (o.type === "AboutPage" || o.type === "ContactPage") page.mainEntity = { "@id": orgId };
  const graph: object[] = [page];

  if (o.crumbs?.length) {
    page.breadcrumb = { "@id": `${url}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: o.crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: abs(c.path),
      })),
    });
  }
  if (o.items?.length) {
    page.mainEntity = { "@id": `${url}#services` };
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#services`,
      itemListElement: o.items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        url: abs(it.path),
        item: { "@id": `${abs(it.path)}${it.path.startsWith("/blog/") ? "#article" : "#service"}` },
      })),
    });
  }
  if (o.service) {
    page.mainEntity = { "@id": `${url}#service` };
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: o.service.name,
      description: o.service.description,
      serviceType: o.service.serviceType,
      url,
      mainEntityOfPage: { "@id": pageId },
      provider: { "@id": orgId },
      ...(o.service.parentPath ? { isRelatedTo: { "@id": `${abs(o.service.parentPath)}#service` } } : {}),
      ...(o.service.children?.length
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${o.service.name} solutions`,
              itemListElement: o.service.children.map((c) => ({
                "@type": "Offer",
                itemOffered: { "@id": `${abs(c.path)}#service` },
              })),
            },
          }
        : {}),
      ...(o.service.regions?.length
        ? { areaServed: [{ "@type": "Country", name: site.country }, ...o.service.regions.map((r) => ({ "@type": "AdministrativeArea", name: r, containedInPlace: { "@type": "Country", name: site.country } }))] }
        : site.serviceAreas.length
          ? { areaServed: site.serviceAreas.map((a) => ({ "@type": "Place", name: a })) }
          : {}),
    });
  }
  if (o.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      isPartOf: { "@id": pageId },
      mainEntity: o.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
