import { faqs } from "@/content/home";
import { regions } from "@/content/saudi/regions";
import { services } from "@/content/services";
import { pageGraph } from "./schema";
import { abs, site } from "./site";

const orgId = `${site.url}/#organization`;
const countryId = `${site.url}/#saudi-arabia`;
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export const homeTitle = "Gulf Elite Transport Group | Taxi & Freight in Saudi Arabia";
export const homeDescription =
  "Private taxi service across Saudi Arabia: airport transfers, Umrah rides and city-to-city trips by sedan, SUV or van, plus freight services. Book 24/7.";

/**
 * Home page graph: WebPage (with speakable answer block) -> ItemList of services, a taxi Service whose
 * areaServed is the country and its regions (entities), and a FAQPage built from the visible FAQ.
 * Only facts shown on the page are marked up; no ratings, prices or reviews.
 */
export function homeGraph() {
  const base = pageGraph({
    path: "/",
    name: homeTitle,
    description: homeDescription,
    items: services.map((s) => ({ name: s.title, path: `/services/${s.slug}` })),
  });
  const graph = base["@graph"] as Record<string, unknown>[];
  const page = graph.find((g) => g["@type"] === "WebPage");
  if (page) {
    page.speakable = { "@type": "SpeakableSpecification", cssSelector: ["#answer-title", "#answer-text"] };
    page.mentions = [{ "@id": countryId }];
  }

  graph.push(
    {
      "@type": "Country",
      "@id": countryId,
      name: "Saudi Arabia",
      alternateName: "المملكة العربية السعودية",
      sameAs: ["https://en.wikipedia.org/wiki/Saudi_Arabia", "https://www.wikidata.org/wiki/Q851"],
    },
    {
      "@type": "Service",
      "@id": `${site.url}/#taxi-service`,
      name: "Taxi and cab rides in Saudi Arabia",
      serviceType: "Taxi and cab service",
      description:
        "Taxi and cab rides, airport transfers and intercity trips across Saudi Arabia, organised by region, city, airport and route. Vehicle, driver and fare are confirmed before you commit.",
      url: abs("/services/taxi-cab-services"),
      provider: { "@id": orgId },
      areaServed: [
        { "@id": countryId },
        ...regions.map((r) => ({ "@type": "AdministrativeArea", name: r.name, containedInPlace: { "@id": countryId } })),
      ],
      availableChannel: [
        { "@type": "ServiceChannel", serviceUrl: abs("/#hero-quote"), name: "Online ride request form" },
        ...(site.whatsapp ? [{ "@type": "ServiceChannel", serviceUrl: `https://wa.me/${site.whatsapp}`, name: "WhatsApp booking" }] : []),
      ],
      // Open 24 hours, 7 days a week (confirmed by the owner, site.ts).
      hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
      // The owner's own cars shown on the home page (number plates blurred).
      image: [
        { file: "hero-car", w: 1600, h: 900, caption: "A white Toyota Camry, a black GMC Yukon and a black Hyundai Staria" },
        { file: "sedan", w: 900, h: 506, caption: "Toyota Crown sedan" },
        { file: "suv", w: 900, h: 506, caption: "GMC Yukon SUV" },
        { file: "family-van", w: 900, h: 506, caption: "Hyundai Staria van" },
        { file: "group-van", w: 900, h: 506, caption: "Toyota Hiace van" },
        { file: "minibus", w: 900, h: 506, caption: "Toyota Coaster minibus" },
      ].map((x) => ({ "@type": "ImageObject", contentUrl: abs(`/images/home/${x.file}.webp`), width: x.w, height: x.h, caption: x.caption })),
    },
    {
      "@type": "FAQPage",
      "@id": `${abs("/")}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
      })),
    },
  );
  return base;
}
