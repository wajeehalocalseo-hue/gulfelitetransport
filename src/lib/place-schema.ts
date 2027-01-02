import type { PlacePage } from "@/content/saudi/types";
import { pageGraph } from "./schema";
import { ROUTE_FARES, fareFaqs } from "@/content/saudi/fares";
import { CLASS_PHOTO, fleetPhotos, showsFleet } from "@/content/saudi/fleet";
import { abs } from "./site";

const wikiUrl = (title: string) => `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;

const entityNode = (e: PlacePage["entities"][number]) => {
  const base: Record<string, unknown> = { "@type": e.type, name: e.name };
  const alt = [...(e.ar ? [e.ar] : []), ...(e.alt ?? []).filter((x) => x !== e.ar)];
  if (alt.length) base.alternateName = alt.length === 1 ? alt[0] : alt;
  const same = [...(e.wiki ? [wikiUrl(e.wiki)] : []), ...(e.wikidata ? [`https://www.wikidata.org/wiki/${e.wikidata}`] : [])];
  if (same.length) base.sameAs = same.length === 1 ? same[0] : same;
  if (e.iata) base.iataCode = e.iata;
  if (e.icao) base.identifier = { "@type": "PropertyValue", propertyID: "ICAO", value: e.icao };
  if (e.lat !== undefined && e.lng !== undefined) base.geo = { "@type": "GeoCoordinates", latitude: e.lat, longitude: e.lng };
  return base;
};

/**
 * WebPage + BreadcrumbList + Service for a Saudi taxi page. The Service names the places it applies to
 * (areaServed, with Arabic names, coordinates and Wikipedia references) so search and AI systems can tie
 * the page to those real-world entities. The WebPage is "about" the organisation and its primary place.
 * It contains no ratings, reviews or availability claims. Route pages add the fare questions (per car, vehicles, payment, changes).
 */
export function placeGraph(page: PlacePage) {
  const graph = pageGraph({
    path: page.path,
    name: page.title,
    description: page.description,
    type: page.kind === "hub" || page.kind === "region" ? "CollectionPage" : "WebPage",
    crumbs: page.crumbs,
    service: {
      name: `Taxi and cab rides: ${page.name}`,
      description: page.directAnswer,
      serviceType: "Taxi and cab service",
      parentPath: "/services/taxi-cab-services",
      children: page.children,
    },
  });
  const nodes = graph["@graph"] as Record<string, unknown>[];
  const service = nodes.find((n) => n["@type"] === "Service");
  if (service) service.areaServed = page.entities.map(entityNode);
  if (service && page.kind === "route" && page.route) {
    // The vehicle photos shown on the page: the fares cards on every route page, and the car gallery on the Makkah routes.
    const photos = [...Object.values(CLASS_PHOTO), ...(showsFleet(page) ? fleetPhotos(page) : [])];
    service.image = photos.map((ph) => ({ "@type": "ImageObject", contentUrl: abs(ph.file), width: ph.width, height: ph.height, caption: ph.alt }));
    if (page.route.from === "Makkah") service.alternateName = `Mecca to ${page.route.to} taxi`;
    if (page.route.from === "Dubai") {
      service.serviceType = "Cross-border taxi service";
      service.alternateName = [`Dubai to ${page.route.to} cab`, `Taxi from Dubai to ${page.route.to}`, `UAE to ${page.route.to} taxi`];
    }
  }
  if (service && page.kind === "airport") {
    service.image = fleetPhotos(page).map((ph) => ({ "@type": "ImageObject", contentUrl: abs(ph.file), width: ph.width, height: ph.height, caption: ph.alt }));
    service.serviceType = "Airport taxi and transfer service";
  }
  const webpage = nodes[0];
  const primary = page.entities[0];
  if (webpage && primary && page.kind !== "hub") {
    webpage.about = [webpage.about, entityNode(primary)];
  }
  const rich = page.landing?.rich ?? (page.town ? { faq: page.town.faq } : undefined);
  // Route pages also show the fare questions (components/RouteFares.tsx), so they are part of the FAQPage.
  const fareQs =
    page.kind === "route" && page.route
      ? fareFaqs(page.route.from, page.route.to, Object.keys(ROUTE_FARES[page.path.split("/").pop() ?? ""] ?? {}).length > 0)
      : [];
  const existing = nodes.find((n) => n["@type"] === "FAQPage");
  // The visible FAQ: the rich or town FAQ, otherwise the page's own FAQ sections.
  const visible = rich?.faq ?? page.sections.flatMap((s) => (s.kind === "faq" ? s.items : []));
  const faqs = [...visible, ...fareQs];
  if (existing && fareQs.length) {
    existing.mainEntity = [...((existing.mainEntity as unknown[]) ?? []), ...fareQs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))];
  } else if (faqs.length && (rich || page.kind === "route" || page.kind === "airport" || page.path.endsWith("/international/dubai-to-saudi-arabia"))) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${nodes[0]["@id"]}-faq`,
      isPartOf: { "@id": nodes[0]["@id"] },
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return graph;
}
