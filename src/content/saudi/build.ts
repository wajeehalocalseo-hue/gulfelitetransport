import { routeExtras, umrahPages, UMRAH_BASE } from "../umrah/pages";
import { airports, areas, routes } from "./places";
import { buildPairs, bearing } from "./pairs";
import { routeProfiles, type RouteProfile } from "./route-profiles";
import { jeddahRich, jeddahSeo } from "./route-rich/riyadh-to-jeddah";
import { dammamRich, dammamSeo } from "./route-rich/riyadh-to-dammam";
import { makkahRich, makkahSeo } from "./route-rich/riyadh-to-makkah";
import { madinahRich, madinahSeo } from "./route-rich/riyadh-to-madinah";
import { buraydahRich, buraydahSeo } from "./route-rich/riyadh-to-buraydah";
import { hofufRich, hofufSeo } from "./route-rich/riyadh-to-al-hofuf";
import { hailRich, hailSeo } from "./route-rich/riyadh-to-hail";
import { kharjRich, kharjSeo } from "./route-rich/riyadh-to-al-kharj";
import { khobarRich, khobarSeo } from "./route-rich/riyadh-to-al-khobar";
import { dhahranRich, dhahranSeo } from "./route-rich/riyadh-to-dhahran";
import { taifRich, taifSeo } from "./route-rich/riyadh-to-taif";
import { abhaRich, abhaSeo } from "./route-rich/riyadh-to-abha";
import { jubailRich, jubailSeo } from "./route-rich/riyadh-to-jubail";
import { yanbuRich, yanbuSeo } from "./route-rich/riyadh-to-yanbu";
import { alulaRich, alulaSeo } from "./route-rich/riyadh-to-alula";
import { najranRich, najranSeo } from "./route-rich/riyadh-to-najran";
import { tabukRich, tabukSeo } from "./route-rich/riyadh-to-tabuk";
import { jazanRich, jazanSeo } from "./route-rich/riyadh-to-jazan";
import { albahaRich, albahaSeo } from "./route-rich/riyadh-to-al-baha";
import { sakakaRich, sakakaSeo } from "./route-rich/riyadh-to-sakaka";
import { ararRich, ararSeo } from "./route-rich/riyadh-to-arar";
import { hafarRich, hafarSeo } from "./route-rich/riyadh-to-hafar-al-batin";
import routeTimes from "./route-times.json";
import { riyadhAreas, riyadhAreaById } from "./riyadh-areas";
import { districtOverrides, fmtKm, fmtMin } from "./riyadh-districts";
import { districtRich } from "./district-rich";
import { buildTownRoute } from "./town-routes/factory";
import { townSpecs } from "./town-routes/specs";
import { makkahSpecs } from "./makkah-routes/specs";
import { madinahSpecs } from "./madinah-routes/specs";
import { RIYADH_ORIGIN, type Origin, type TownSpec } from "./town-routes/factory";
import { airportRuhRich } from "./district-rich/airport-ruh";
import { airportRichPage, AIRPORT_RICH } from "./airport-rich";
import journeysJson from "./riyadh-journeys.json";
import { intlRoutes } from "./international";
import { DUBAI_DESTS, DUBAI_HUB, dubaiHubPage, dubaiRoutePage } from "./dubai-routes";
import { riyadhMain, riyadhSections } from "./riyadh-main";
import { cities } from "./cities";
import { cityGeo, regionExtras } from "./geo";
import { regions } from "./regions";
import type { Airport, Area, City, PageKind, PlaceLayout, PlacePage, Section } from "./types";

export const BASE = "/taxi-saudi-arabia";
export const TAXI_SERVICE = "Taxi & Cab Services";
const COUNTRY_WIKI = "Saudi Arabia";

const byId = <T extends { id: string }>(list: T[]) => new Map(list.map((x) => [x.id, x]));
const regionById = byId(regions);
const cityById = byId(cities);
const airportById = byId(airports);

const need = <T,>(v: T | undefined, what: string): T => {
  if (!v) throw new Error(`Saudi taxi data: missing ${what}`);
  return v;
};

// ---------------------------------------------------------------------------- layouts
const HEROES: Record<PageKind, PlaceLayout["hero"][]> = {
  hub: ["centered"],
  region: ["dark", "ledger", "light", "inset", "centered"],
  city: ["dark", "light", "ledger", "inset", "centered"],
  area: ["light", "ledger", "inset", "dark"],
  airport: ["board", "dark"],
  route: ["routeline", "routeband", "ledger", "light", "inset", "dark"],
  pair: ["schematic", "routeline", "routeband", "ledger", "light", "inset", "dark"],
  topic: ["dark", "light", "ledger", "inset", "centered"],
};
const holyCity = (n: string) => n === "Makkah" || n === "Madinah";
const BODIES: PlaceLayout["body"][] =["cards", "columns", "tiles", "checklist", "accordion", "table"];
const FORMS: PlaceLayout["form"][] = ["aside", "bottom", "hero"];

/** Placeholder; real layouts are assigned after all pages exist (see assignLayouts) so no two pages share a combination. */
function layoutFor(kind: PageKind, i: number): PlaceLayout {
  return { hero: HEROES[kind][i % HEROES[kind].length], body: "cards", form: "bottom" };
}

// ---------------------------------------------------------------------------- shared text
const names = (ids: string[]) => ids.map((id) => need(cityById.get(id), `city ${id}`).name);
const and = (xs: string[]) => (xs.length <= 1 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const cityEntity = (c: City) => ({ type: "City" as const, name: c.name, wiki: c.wiki, ar: cityGeo[c.id]?.ar, lat: cityGeo[c.id]?.lat, lng: cityGeo[c.id]?.lng });
const regionEntity = (id: string, name: string) => ({ type: "AdministrativeArea" as const, name, wiki: regionExtras[id]?.wiki, ar: regionExtras[id]?.ar });
const join = (xs: string[]) => (xs.length <= 1 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} or ${xs[xs.length - 1]}`);

const bookingSteps = (where: string) => ({
  id: "how",
  h2: "How a request works",
  kind: "steps" as const,
  items: [
    { title: "Send the details", text: `Tell us the pickup point ${where}, the destination, the date and time, and the number of passengers and bags.` },
    { title: "We check availability", text: "We look at whether a suitable car and driver can be arranged for that request." },
    { title: "You get the confirmation", text: "The vehicle, driver details and fare are confirmed with you before you commit to anything." },
    { title: "Take the ride", text: "Your driver collects you at the agreed point and takes you to your destination." },
  ],
});

const notAssumed: Section = {
  id: "limits",
  h2: "What is confirmed for each request",
  kind: "items",
  intro: "To keep this page accurate, the following are not published here and are agreed with you for each request.",
  items: [
    { title: "Fares", text: "No standard fares are published. The fare is confirmed before you commit." },
    { title: "Journey time", text: "Timing depends on traffic, route and stops, so no journey time is promised in advance." },
    { title: "Vehicle and driver", text: "The car type and driver are confirmed for your request." },
    { title: "Availability", text: "Availability depends on the place, the date and the time of day." },
  ],
};


/** A second, place-specific paragraph for each area page. */
const areaGetting: Record<string, string> = {
  olaya:
    "Olaya Street and the roads beside it are busy at lunchtime and in the evening, so a pickup on a side street next to the tower or hotel entrance is often quicker than waiting on the main road. King Khalid International Airport lies to the north, and the King Abdullah Financial District is further north again.",
  "king-abdullah-financial-district":
    "KAFD has its own internal roads, car parks and a metro station, and not every tower shares an entrance. State the tower name and whether you will be at the metro station, a podium entrance or a hotel lobby. Rides to the airport and to Olaya are the most common onward trips.",
  "diplomatic-quarter":
    "Ask your host which gate and which pass reference apply before the ride, and give us the host's name. The district's own roads are quiet, but queues form at the gates at busy times. Olaya and the airport are the most common onward destinations.",
  diriyah:
    "Roads into Diriyah can be congested on weekend evenings, and the main visitor car parks are set apart from the heritage area. Say whether you will be dropped at At-Turaif, Bujairi Terrace or another entrance, and agree the return pickup time before you go in.",
  hittin:
    "Hittin is mainly residential with business parks, so pickups are often from villa gates or office buildings; a gate number or building name speeds up the pickup. Rides to King Khalid International Airport, Olaya and KAFD are the most frequent.",
  "al-balad":
    "The narrow lanes and traditional houses of the old town limit vehicle access, and some streets are for walking only. Expect the car to meet you at an entrance on the edge of the district and allow time to walk the last stretch. The Corniche and Al-Hamra are short rides away.",
  "al-hamra":
    "Al-Hamra sits between the Corniche and the city's main roads, so traffic is heaviest at midday and in the evening. Name the hotel or office entrance for the pickup. King Abdulaziz International Airport is in the north of Jeddah, so airport rides are longer than most city trips.",
  "al-rawdah":
    "Evenings are the peak, when the cafes and restaurants fill up and the roads are crowded, so give a side-street landmark for the pickup. Malls, the Corniche and neighbouring districts are the most common short destinations.",
  "al-shati":
    "On weekend evenings the Corniche road is crowded and parking is scarce, so a pickup on a nearby side street can be quicker. Waterfront hotels make good named meeting points.",
  obhur:
    "Obhur is on the northern edge of Jeddah, so rides from the centre are long and are heaviest on Thursday and Friday afternoons. Many visitors go to private beach resorts, so name the resort and its entrance when you request a ride.",
};
const airportOf = (c: City): Airport | undefined => (c.airport ? airportById.get(c.airport) : undefined);

// ---------------------------------------------------------------------------- page builders
function cityPath(c: City) {
  return `${BASE}/${c.region}/${c.id}`;
}

const country = { type: "Country" as const, name: "Saudi Arabia", wiki: COUNTRY_WIKI };

// ---------------------------------------------------------------------------- Riyadh pilot: area-to-area rides
const RIYADH = need(cityById.get("riyadh"), "riyadh");
const RIYADH_PATH = `${BASE}/riyadh-region/riyadh`;
/** The Riyadh landing page lives on a keyword slug; the old city URL redirects to it (see worker.js). */
export const RIYADH_MAIN = "/riyadh-taxi-service";
export const RIYADH_CITY_PATH = RIYADH_PATH;
const shortName = (n: string) => n.replace(/\s*\(.*\)\s*$/, "");
/** Riyadh areas that do not yet have a hand-written area page get one generated from the area data. */
const riyadhExtraAreas: Area[] = riyadhAreas
  .filter((a) => a.kind !== "airport" && !areas.some((x) => x.id === a.id && x.city === "riyadh"))
  .map((a) => ({
    id: a.id,
    city: "riyadh",
    name: a.name,
    tagline: a.tagline,
    about: a.about,
    places: a.landmarks.map((l) => ({ name: l, note: `Found in or around ${shortName(a.name)}` })),
    faq: a.faq,
  }));
const allAreas: Area[] = [...areas, ...riyadhExtraAreas];
const riyadhAccess = Object.fromEntries(riyadhAreas.map((a) => [a.id, a.access]));
const riyadhPairs = buildPairs(riyadhAreas, {
  cityName: "Riyadh",
  basePath: BASE,
  hubPath: BASE,
  regionName: "Riyadh Region",
  regionPath: `${BASE}/riyadh-region`,
  cityPath: RIYADH_PATH,
  areaHref: (id) => (riyadhAreas.find((a) => a.id === id)?.kind === "airport" ? `${BASE}/airports/king-khalid-international-airport` : `${RIYADH_PATH}/${id}`),
  bookingSteps,
  notAssumed,
  entities: [country],
  cityEntity: cityEntity(RIYADH),
});

function hubPage(): PlacePage {
  return {
    kind: "hub",
    path: BASE,
    name: "Taxi & Cab Services in Saudi Arabia",
    title: "Taxi & Cab Services in Saudi Arabia by Region and City",
    description:
      "Find taxi and cab rides across Saudi Arabia by region, city, airport and route. Fares and availability are confirmed for each request by Gulf Elite Transport.",
    h1: "Taxi & Cab Services in Saudi Arabia",
    lead: "Choose your region, city, airport or route. Every page lists real places and what to tell us when you request a ride.",
    directAnswer:
      "Gulf Elite Transport arranges taxi and cab rides across Saudi Arabia, organised here by region, city, airport and intercity route. Tell us where you are starting, where you are going, when and how many people are travelling, and we confirm the vehicle, driver and fare for your request before you commit. Fares, journey times and availability are not published.",
    crumbs: [{ name: "Home", path: "/" }, { name: "Taxi & Cab Services in Saudi Arabia", path: BASE }],
    facts: [
      { label: "Regions", value: `${regions.length} regions of Saudi Arabia` },
      { label: "City pages", value: `${cities.length} cities so far` },
      { label: "Airports", value: `${airports.length} airport pages` },
      { label: "Routes", value: `${routes.length} intercity routes` },
    ],
    sections: [
      bookingSteps("(a city, airport or address)"),
      {
        id: "regions",
        h2: "Browse by region",
        kind: "links",
        intro: "Saudi Arabia has 13 regions. Pick yours to see its cities, airports and routes.",
        items: regions.map((r) => ({ name: r.name, href: `${BASE}/${r.id}`, note: `Capital: ${need(cityById.get(r.capital), r.capital).name}` })),
      },
      {
        id: "cities",
        h2: "Popular cities",
        kind: "links",
        items: cities.slice(0, 12).map((c) => ({ name: c.name, href: cityPath(c), note: need(regionById.get(c.region), c.region).name })),
      },
      {
        id: "airports",
        h2: "Airport transfers",
        kind: "links",
        items: airports.slice(0, 6).map((a) => ({ name: a.name, href: `${BASE}/airports/${a.id}`, note: a.code })),
      },
      {
        id: "routes",
        h2: "Popular intercity routes",
        kind: "links",
        items: routes.slice(0, 10).map((r) => ({ name: `${need(cityById.get(r.from), r.from).name} to ${need(cityById.get(r.to), r.to).name}`, href: `${BASE}/routes/${r.id}`, note: `about ${r.km} km` })),
      },
      notAssumed,
      {
        id: "faq",
        h2: "Taxi and cab services in Saudi Arabia: questions",
        kind: "faq",
        items: [
          { q: "Which cities can I request a ride in?", a: "Pages are published for the main cities of every region, and requests from other towns can be discussed. Availability is confirmed for each request." },
          { q: "Are your fares fixed?", a: "No standard fares are published. We confirm the fare for your ride before you commit." },
          { q: "Can I book an airport transfer?", a: "Yes. Each airport page explains what to tell us, such as your terminal, flight number and final destination." },
          { q: "Do you provide Hajj or Umrah transport?", a: "Yes. See the Umrah & Hajj taxi pages for airport transfers, rides to the Haram, journeys between Makkah and Madinah and groups of any size. Movement during Hajj is controlled by the authorities, so we confirm what can be arranged for your dates." },
          { q: "Do you serve countries other than Saudi Arabia?", a: "These pages cover Saudi Arabia only." },
        ],
      },
    ],
    layout: { hero: "centered", body: "cards", form: "bottom" },
    entities: [country],
    children: regions.map((r) => ({ name: r.name, path: `${BASE}/${r.id}` })),
  };
}

function regionPages(): PlacePage[] {
  return regions.map((r, i) => {
    const x = need(regionExtras[r.id], `region extras ${r.id}`);
    const regionCities = cities.filter((c) => c.region === r.id);
    const regionAirports = airports.filter((a) => need(cityById.get(a.city), a.city).region === r.id);
    const cityIds = new Set(regionCities.map((c) => c.id));
    const regionRoutes = routes.filter((q) => cityIds.has(q.from) || cityIds.has(q.to));
    const capital = need(cityById.get(r.capital), r.capital);
    const capGeo = need(cityGeo[r.capital], `geo ${r.capital}`);
    const codes = regionAirports.map((a) => a.code);
    const routeText = regionRoutes.slice(0, 2).map((q) => `${need(cityById.get(q.from), q.from).name} to ${need(cityById.get(q.to), q.to).name}`);
    const direct = `Gulf Elite Transport arranges taxi and cab rides in ${r.name} (${x.ar}), including ${and(regionCities.map((c) => c.name))}. ${r.tagline.replace(/\.$/, "")}. Rides cover city trips${codes.length ? `, airport transfers at ${and(codes)}` : ""}${routeText.length ? ` and intercity routes such as ${and(routeText)}` : ""}. Fares, journey times and availability are confirmed for each request and are not published.`;
    const sections: Section[] = [
      {
        id: "about",
        h2: `Getting around ${r.name}`,
        kind: "text",
        paragraphs: [r.about, `${r.name} is also written ${x.ar} in Arabic. Its capital is ${capital.name} (${cityGeo[r.capital]?.ar ?? ""}).`],
      },
      { id: "getting-in", h2: `How people reach and cross ${r.name}`, kind: "text", paragraphs: [x.gettingIn] },
      {
        id: "cities",
        h2: `Cities with a ride guide in ${r.name}`,
        kind: "links",
        intro: `The regional capital is ${capital.name}. Each guide lists the real places riders travel to.`,
        items: regionCities.map((c) => ({ name: `${c.name} (${cityGeo[c.id]?.ar ?? ""})`, href: cityPath(c), note: c.tagline.replace(/\.$/, "") })),
      },
      { id: "requests", h2: `Common ride requests in ${r.name}`, kind: "items", items: x.scenarios },
    ];
    if (regionAirports.length) {
      sections.push({
        id: "airports",
        h2: `Airport transfers in ${r.name}`,
        kind: "links",
        items: regionAirports.map((a) => ({ name: `${a.name} (${a.code})`, href: `${BASE}/airports/${a.id}`, note: a.tagline.replace(/\.$/, "") })),
      });
    }
    if (regionRoutes.length) {
      sections.push({
        id: "routes",
        h2: `Intercity routes from ${r.name}`,
        kind: "links",
        intro: "Road distances are approximate. The exact route, vehicle and fare are confirmed for each request.",
        items: regionRoutes.slice(0, 8).map((q) => ({ name: `${need(cityById.get(q.from), q.from).name} to ${need(cityById.get(q.to), q.to).name}`, href: `${BASE}/routes/${q.id}`, note: `about ${q.km} km` })),
      });
    }
    if (r.id === "riyadh-region" && townSpecs.length) {
      sections.push({
        id: "towns",
        h2: `Taxi routes from Riyadh to towns in ${r.name}`,
        kind: "links",
        intro: "Each page covers the ride in both directions, with the road distance, driving directions and places around the town.",
        items: townSpecs.map((s) => ({ name: `Riyadh to ${s.name}`, href: `${BASE}/routes/riyadh-to-${s.id}`, note: `about ${Math.round(s.km)} km` })),
      });
    }
    if (r.id === "makkah-region" && makkahSpecs.length) {
      sections.push({
        id: "towns",
        h2: `Taxi routes from Makkah to cities and towns in ${r.name}`,
        kind: "links",
        intro: "Each page covers the ride in both directions, with the road distance, driving directions and places around the destination.",
        items: makkahSpecs.map((s) => ({ name: `Makkah to ${s.name}`, href: `${BASE}/routes/makkah-to-${s.id}`, note: `about ${Math.round(s.km)} km` })),
      });
    }
    if (r.id === "madinah-region" && madinahSpecs.length) {
      sections.push({
        id: "towns",
        h2: `Taxi routes from Madinah to towns in ${r.name} and beyond`,
        kind: "links",
        intro: "Each page covers the ride in both directions, with the road distance, driving directions and places around the destination. A few destinations lie in the neighbouring Tabuk and Qassim regions and are marked as such.",
        items: madinahSpecs.map((s) => ({ name: `Madinah to ${s.name}`, href: `${BASE}/routes/madinah-to-${s.id}`, note: `about ${Math.round(s.km)} km` })),
      });
    }
    sections.push(
      { id: "tips", h2: `Planning notes for ${r.name}`, kind: "items", items: x.tips },
      {
        id: "nearby",
        h2: "Neighbouring regions",
        kind: "links",
        items: x.neighbours.map((id) => ({ name: need(regionById.get(id), id).name, href: `${BASE}/${id}`, note: need(regionExtras[id], id).ar })),
      },
      {
        id: "other",
        h2: `Other towns in ${r.name}`,
        kind: "text",
        paragraphs: [r.id === "riyadh-region" && townSpecs.length ? `Requests from other towns and villages in ${r.name} that are not listed above can be discussed. Availability is confirmed for each request.` : `Requests from other towns such as ${and(r.other)} can be discussed. These towns do not have their own page yet, and availability is confirmed for each request.`],
      },
      bookingSteps(`in ${r.name}`),
      notAssumed,
      {
        id: "faq",
        h2: `${r.name}: questions`,
        kind: "faq",
        items: [
          ...x.faqs,
          { q: `Do you cover every town in ${r.name}?`, a: `Main cities have their own guide, and requests from other towns in the region can be discussed. Availability is confirmed for each request.` },
          { q: `Can I travel from ${capital.name} to another region?`, a: "Yes, intercity rides can be requested. The route, vehicle and fare are confirmed for each request." },
          { q: "Are taxi fares published?", a: "No. The fare is confirmed with you before you commit, so there is no standard price list." },
        ],
      },
    );
    return {
      kind: "region" as const,
      path: `${BASE}/${r.id}`,
      name: r.name,
      title: `Taxi & Cab Rides in ${r.name}, Saudi Arabia`,
      description: `Taxi and cab rides in ${r.name} (${x.ar}): ${and(regionCities.slice(0, 3).map((c) => c.name))}${codes.length ? `, ${and(codes)} airport transfers` : ""} and intercity routes. Fares confirmed for each request.`,
      h1: `Taxi & Cab Services in ${r.name}`,
      lead: r.tagline,
      directAnswer: direct,
      crumbs: [{ name: "Home", path: "/" }, { name: "Taxi & Cab Services in Saudi Arabia", path: BASE }, { name: r.name, path: `${BASE}/${r.id}` }],
      facts: [
        { label: "Capital", value: `${capital.name} (${cityGeo[r.capital]?.ar ?? ""})` },
        { label: "Arabic name", value: x.ar },
        { label: "Main airports", value: codes.length ? and(codes) : "See city pages" },
        { label: "Ride guides", value: `${regionCities.length} cities, ${regionRoutes.length} routes` },
      ],
      sections,
      layout: layoutFor("region", i),
      entities: [
        { type: "AdministrativeArea", name: r.name, wiki: x.wiki, ar: x.ar, lat: capGeo.lat, lng: capGeo.lng },
        ...regionCities.map(cityEntity),
        country,
      ],
      children: regionCities.map((c) => ({ name: c.name, path: cityPath(c) })),
      prefill: { pickup: capital.name },
    };
  });
}
function cityPages(): PlacePage[] {
  return cities.map((c, i) => {
    const region = need(regionById.get(c.region), c.region);
    const ap = airportOf(c);
    const cityAreas = areas.filter((a) => a.city === c.id);
    const cityRoutes = routes.filter((x) => x.from === c.id || x.to === c.id);
    const p = c.places;
    const direct = [
      `You can request a taxi or cab in ${c.name} from Gulf Elite Transport for rides to places such as ${p[0].name}, ${p[1].name} and ${(p[2] ?? p[0]).name}. Tell us the pickup point, destination, date and number of passengers, and the vehicle, driver and fare are confirmed for each request before you commit.`,
      `Gulf Elite Transport arranges taxi and cab rides in ${c.name}: city trips${ap ? `, transfers to and from ${ap.name}` : ""} and longer rides to ${join(names(c.nearby.slice(0, 2)))}. Availability and fares are not published, so every request is confirmed with you first.`,
      `Need a car in ${c.name}? Send your pickup and drop-off points to Gulf Elite Transport and we confirm the vehicle, driver and fare before anything is agreed. Typical requests include ${p[0].name}, ${p[1].name} and ${ap ? ap.name : (p[2] ?? p[0]).name}.`,
    ][i % 3];
    const rides = {
      id: "rides",
      h2: `Ride types in ${c.name}`,
      kind: "items" as const,
      intro: "Each of these is confirmed for each request.",
      items: [
        { title: `City rides in ${c.name}`, text: `Trips between ${p[0].name}, ${p[1].name} and other districts, or to hotels, offices and shops.` },
        ...(ap ? [{ title: "Airport transfers", text: `Pickups and drop-offs at ${ap.name} (${ap.code}).` }] : []),
        { title: "Intercity trips", text: `Longer rides to ${join(names(c.nearby.slice(0, 2)))} and other cities.` },
        { title: "Several stops or longer hire", text: "A car for a series of stops over a few hours, which can be discussed." },
      ],
    };
    const links: { name: string; href: string; note?: string }[] = [
      ...(ap ? [{ name: ap.name, href: `${BASE}/airports/${ap.id}`, note: `Airport ${ap.code}` }] : []),
      ...(["makkah", "madinah", "jeddah", "taif"].includes(c.id) ? [{ name: "Umrah & Hajj taxi", href: UMRAH_BASE, note: "Pilgrim rides" }] : []),
      ...cityAreas.map((a) => ({ name: a.name, href: `${cityPath(c)}/${a.id}`, note: "Area guide" })),
      ...cityRoutes.map((x) => ({ name: `${need(cityById.get(x.from), x.from).name} to ${need(cityById.get(x.to), x.to).name}`, href: `${BASE}/routes/${x.id}`, note: `about ${x.km} km` })),
      ...(c.id === "madinah" ? newMadinah.map((s) => ({ name: `Madinah to ${s.name}`, href: `${BASE}/routes/madinah-to-${s.id}`, note: `about ${Math.round(s.km)} km` })) : []),
      ...(c.id === "makkah" ? newMakkah.map((s) => ({ name: `Makkah to ${s.name}`, href: `${BASE}/routes/makkah-to-${s.id}`, note: `about ${Math.round(s.km)} km` })) : []),
      ...(c.id === "riyadh" ? riyadhPairs.pages.slice(0, 12).map((x) => ({ name: x.name, href: x.path, note: "Area-to-area ride" })) : []),
      ...c.nearby.map((id) => ({ name: need(cityById.get(id), id).name, href: cityPath(need(cityById.get(id), id)), note: "Nearby city" })),
    ];
    const sections: Section[] = [
      { id: "about", h2: `Riding in ${c.name}`, kind: "text", paragraphs: [c.about, c.getting, `${c.name} (${cityGeo[c.id]?.ar ?? ""}) is in ${region.name}, Saudi Arabia.`] },
      { id: "places", h2: `Places people travel to in ${c.name}`, kind: "items", items: c.places.map((x) => ({ title: x.name, text: x.note })) },
      rides,
      bookingSteps(`in ${c.name}`),
      notAssumed,
      { id: "links", h2: `More around ${c.name}`, kind: "links", items: links },
      {
        id: "faq",
        h2: `${c.name}: questions`,
        kind: "faq",
        items: [
          { q: `How do I request a taxi or cab in ${c.name}?`, a: `Send the pickup point, destination, date, time and number of passengers. We confirm the vehicle, driver and fare for your request before you commit.` },
          c.faq,
          { q: "Do you publish fares?", a: "No. A fare is confirmed with you for each request, so there is no standard price list." },
        ],
      },
    ];
    // Riyadh's main page is a landing page on a keyword slug; its area, ride and route pages stay under the city path.
    const main = c.id === "riyadh";
    if (main) {
      sections.splice(
        0,
        sections.length,
        ...riyadhSections({
          bookingSteps: bookingSteps("in Riyadh"),
          notAssumed,
          moreLinks: links,
          km: { dammam: kmOf("riyadh-to-dammam"), buraydah: kmOf("riyadh-to-buraydah"), hofuf: kmOf("riyadh-to-al-hofuf"), makkah: kmOf("riyadh-to-makkah"), madinah: kmOf("riyadh-to-madinah"), jeddah: kmOf("riyadh-to-jeddah"), kharj: kmOf("riyadh-to-al-kharj") },
        }),
      );
    }
    return {
      kind: "city" as const,
      path: main ? RIYADH_MAIN : cityPath(c),
      simple: main || undefined,
      name: c.name,
      title: main ? riyadhMain.title : `Taxi & Cab Service in ${c.name}, Saudi Arabia`,
      description: main ? riyadhMain.description : `Request a taxi or cab in ${c.name}: rides to ${p[0].name} and ${p[1].name}${ap ? `, plus ${ap.code} airport transfers` : ""}. Fares confirmed for each request.`,
      h1: main ? riyadhMain.h1 : `Taxi & Cab Service in ${c.name}`,
      lead: main ? riyadhMain.lead : c.tagline,
      directAnswer: main ? riyadhMain.directAnswer : direct,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Taxi & Cab Services in Saudi Arabia", path: BASE },
        { name: region.name, path: `${BASE}/${region.id}` },
        { name: c.name, path: cityPath(c) },
      ],
      facts: [
        { label: "Region", value: region.name },
        { label: "Airport", value: ap ? `${ap.name} (${ap.code})` : "No airport page yet" },
        { label: "Key places", value: p.slice(0, 2).map((x) => x.name).join(", ") },
        { label: "Nearby", value: names(c.nearby.slice(0, 3)).join(", ") },
      ],
      sections,
      layout: layoutFor("city", i),
      entities: [cityEntity(c), regionEntity(region.id, region.name), country, ...(ap ? [{ type: "Airport" as const, name: ap.name, iata: ap.code }] : [])],
      children: cityAreas.map((a) => ({ name: a.name, path: `${cityPath(c)}/${a.id}` })),
      prefill: { pickup: c.name },
    };
  });
}
const kmOf = (id: string) => need(routes.find((r) => r.id === id), id).km;

function areaPages(): PlacePage[] {
  let rIndex = 0;
  return allAreas.map((a, i) => {
    const c = need(cityById.get(a.city), a.city);
    const region = need(regionById.get(c.region), c.region);
    const ap = airportOf(c);
    const path = `${cityPath(c)}/${a.id}`;
    const siblings = allAreas.filter((x) => x.city === a.city && x.id !== a.id);
    const links = [
      { name: `Taxi & Cab Service in ${c.name}`, href: cityPath(c), note: "City page" },
      ...(ap ? [{ name: ap.name, href: `${BASE}/airports/${ap.id}`, note: `Airport ${ap.code}` }] : []),
      ...siblings.map((x) => ({ name: x.name, href: `${cityPath(c)}/${x.id}`, note: `Other area in ${c.name}` })),
    ];
    // Riyadh districts are landing pages: commercial copy, driving distances, map and sources (see riyadh-districts.ts).
    const info = a.city === "riyadh" ? riyadhAreaById.get(a.id) : undefined;
    const baseRd = info
      ? districtOverrides({
          area: a,
          info,
          all: riyadhAreas,
          index: rIndex++,
          pairs: riyadhPairs.index[a.id] ?? [],
          districtHref: (id) => `${RIYADH_PATH}/${id}`,
          bookingSteps: bookingSteps(`in ${a.name}`),
          notAssumed,
          moreLinks: [{ name: "Riyadh Taxi Service", href: RIYADH_MAIN, note: "Main Riyadh page" }, ...links.filter((l) => !l.note?.startsWith("Other area")).slice(1)],
        })
      : undefined;
    // Districts with a hand-written page (district-rich/) use it instead of the generic template.
    const rich =
      baseRd && info
        ? districtRich(info.id, {
            all: riyadhAreas,
            districtHref: (id) => `${RIYADH_PATH}/${id}`,
            pairs: riyadhPairs.index[a.id] ?? [],
            bookingSteps: bookingSteps(`in ${a.name}`),
            notAssumed,
          })
        : undefined;
    const rd = baseRd ? { ...baseRd, ...(rich ?? {}) } : undefined;
    return {
      kind: "area" as const,
      path,
      simple: rd ? true : undefined,
      whatsappMessage: rich?.whatsappMessage,
      name: a.name,
      title: rd?.title ?? `Taxi & Cab Rides in ${a.name}, ${c.name}`,
      description: rd?.description ?? `Request a taxi or cab in ${a.name}, ${c.name}: ${a.places[0].name} and nearby places. Fares and availability confirmed for each request.`,
      h1: rd?.h1 ?? `Taxi & Cab Service in ${a.name}, ${c.name}`,
      lead: rd?.lead ?? a.tagline,
      directAnswer: rd?.directAnswer ?? `Gulf Elite Transport arranges taxi and cab rides to and from ${a.name} in ${c.name}. Tell us the exact building, gate or street for the pickup, plus your destination and the number of passengers, and we confirm the vehicle, driver and fare for your request before you commit.`,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Taxi & Cab Services in Saudi Arabia", path: BASE },
        { name: region.name, path: `${BASE}/${region.id}` },
        { name: c.name, path: cityPath(c) },
        { name: a.name, path },
      ],
      facts: rd?.facts ?? [
        { label: "City", value: c.name },
        { label: "Region", value: region.name },
        { label: "Known for", value: a.places[0].name },
        { label: "Airport", value: ap ? ap.code : "See city page" },
      ],
      sections: rd?.sections ?? [
        { id: "about", h2: `About ${a.name}`, kind: "text", paragraphs: [a.about, areaGetting[a.id] ?? (a.city === "riyadh" ? riyadhAccess[a.id] : undefined) ?? ""].filter(Boolean) },
        { id: "places", h2: `Places in and around ${a.name}`, kind: "items", items: a.places.map((x) => ({ title: x.name, text: x.note })) },
        ...(a.city === "riyadh" && riyadhPairs.index[a.id]
          ? [{ id: "rides", h2: `Rides from ${shortName(a.name)} to nearby areas`, kind: "links" as const, intro: "Each page covers both directions, so the ride back is on the same page.", items: (riyadhPairs.index[a.id] ?? []).map((r) => ({ name: r.name, href: r.href, note: `about ${r.km < 10 ? r.km.toFixed(1) : Math.round(r.km)} km` })) }]
          : []),
        bookingSteps(`in ${a.name}`),
        { id: "links", h2: `More in ${c.name}`, kind: "links", items: links },
        { id: "faq", h2: `${a.name}: questions`, kind: "faq", items: [a.faq, { q: "Do you publish fares?", a: "No. The fare is confirmed with you before you commit." }] },
      ],
      layout: layoutFor("area", i),
      entities: [
        info ? { type: "Place" as const, name: `${a.name}, ${c.name}`, ar: info.ar, lat: info.lat, lng: info.lng } : { type: "Place" as const, name: `${a.name}, ${c.name}` },
        cityEntity(c),
        country,
        ...(info && ap ? [{ type: "Airport" as const, name: ap.name, iata: ap.code }] : []),
      ],
      children: [],
      prefill: { pickup: `${a.name}, ${c.name}` },
    };
  });
}

/** Entity data for Riyadh's airport (its page content lives in district-rich/airport-ruh.ts). Source: Wikidata Q47157. */
const AIRPORT_RICH_RUH = { icao: "OERK", ar: "مطار الملك خالد الدولي", wiki: "King Khalid International Airport", wikidata: "Q47157", lat: 24.9576, lng: 46.6988, altNames: ["Riyadh Airport", "King Khaled International Airport", "مطار الملك خالد الدولي"] };

function airportPages(): PlacePage[] {
  return airports.map((a, i) => {
    const c = need(cityById.get(a.city), a.city);
    const region = need(regionById.get(c.region), c.region);
    const path = `${BASE}/airports/${a.id}`;
    const served = cities.filter((x) => x.airport === a.id);
    const links = [
      ...(["king-abdulaziz-international-airport", "prince-mohammad-bin-abdulaziz-international-airport"].includes(a.id) ? [{ name: "Umrah & Hajj taxi", href: UMRAH_BASE, note: "Pilgrim rides" }] : []),
      ...served.map((x) => ({ name: `Taxi & Cab Service in ${x.name}`, href: cityPath(x), note: "City page" })),
      ...(a.id === "king-khalid-international-airport" ? riyadhPairs.pages.filter((x) => x.pair?.type === "airport").slice(0, 8).map((x) => ({ name: x.name, href: x.path, note: "Area-to-area ride" })) : []),
      ...routes.filter((r) => served.some((x) => x.id === r.from || x.id === r.to)).slice(0, 6).map((r) => ({ name: `${need(cityById.get(r.from), r.from).name} to ${need(cityById.get(r.to), r.to).name}`, href: `${BASE}/routes/${r.id}`, note: `about ${r.km} km` })),
    ];
    // Riyadh's airport page targets "king khalid international airport transfer": commercial wording and real distances.
    const ruh = a.id === "king-khalid-international-airport";
    const JR = journeysJson as Record<string, Record<string, { km: number; min: number }>>;
    const toRuh = (id: string) => JR[id]["king-khalid-international-airport"];
    const ruhRows = [
      { id: "olaya", name: "Olaya" },
      { id: "king-abdullah-financial-district", name: "KAFD" },
      { id: "diriyah", name: "Diriyah" },
      { id: "ad-dirah", name: "Ad Dirah (old city)" },
    ].map((h) => ({ cells: [`${a.code} to ${h.name}`, `~${fmtKm(toRuh(h.id).km)} km`, `~${fmtMin(toRuh(h.id).min)}`], href: `${RIYADH_PATH}/king-khalid-international-airport-to-${h.id}` }));
    const ruhRich = ruh
      ? airportRuhRich({
          all: riyadhAreas,
          districtHref: (id) => `${RIYADH_PATH}/${id}`,
          pairs: riyadhPairs.pages.filter((x) => x.pair?.type === "airport").map((x) => ({ name: x.name, href: x.path, km: x.pair?.km ?? 0 })),
          bookingSteps: bookingSteps("(the terminal at RUH, if you know it)"),
          notAssumed,
        })
      : undefined;
    // Every other airport: the hand-written page in airport-rich.ts.
    const apRich = ruh ? undefined : airportRichPage(a.id, a.name, { bookingSteps: bookingSteps(`(the terminal at ${a.code}, if you know it)`), notAssumed });
    const rich = ruhRich ?? apRich;
    const ent = AIRPORT_RICH[a.id] ?? AIRPORT_RICH_RUH;
    return {
      kind: "airport" as const,
      path,
      simple: rich ? true : undefined,
      whatsappMessage: rich?.whatsappMessage,
      name: a.name,
      title: rich?.title ?? `Taxi & Cab Transfers at ${a.name} (${a.code})`,
      description: rich?.description ?? (ruh
        ? `Pre-book a private King Khalid International Airport (RUH) transfer to Olaya (about ${fmtKm(toRuh("olaya").km)} km), KAFD or Diriyah. Fare confirmed before you commit.`
        : `Request a taxi or cab transfer at ${a.name} (${a.code}) for ${served.map((x) => x.name).slice(0, 3).join(", ")}. Fares and availability confirmed for each request.`),
      h1: rich?.h1 ?? `Taxi & Cab Transfers at ${a.name} (${a.code})`,
      lead: rich?.lead ?? a.tagline,
      directAnswer: rich?.directAnswer ?? (ruh
        ? `Gulf Elite Transport takes bookings for private King Khalid International Airport (RUH) transfers, in both directions. The airport is in the north of Riyadh, about ${fmtKm(toRuh("olaya").km)} km by road from Olaya and about ${fmtKm(toRuh("king-abdullah-financial-district").km)} km from KAFD. Send your flight number, terminal, destination and the number of passengers and bags, and we confirm the vehicle, driver and fare before you commit. Fares are not published, because each transfer is quoted for your request.`
        : `Gulf Elite Transport arranges taxi and cab transfers to and from ${a.name} (${a.code}). Send your flight details, the terminal if you know it, your destination and the number of passengers and bags, and we confirm the vehicle, driver and fare for your request before you commit.`),
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Taxi & Cab Services in Saudi Arabia", path: BASE },
        { name: region.name, path: `${BASE}/${region.id}` },
        { name: a.name, path },
      ],
      facts: rich?.facts ?? [
        { label: "IATA code", value: a.code },
        { label: "City", value: c.name },
        { label: "Region", value: region.name },
        { label: "Serves", value: served.map((x) => x.name).slice(0, 3).join(", ") },
      ],
      sections: rich?.sections ?? [
        { id: "about", h2: `About ${a.name}`, kind: "text", paragraphs: [a.about] },
        ...(ruh
          ? [{ id: "journeys", h2: "Popular transfers from King Khalid International Airport", kind: "table" as const, intro: "Driving distance and time from the airport to the places people ask about most. Each row opens the full ride page, which covers both directions.", head: ["Route", "Approx. distance", "Typical driving time"], rows: ruhRows, note: "Estimates for light traffic from OpenStreetMap routing, reviewed November 2026. Peak hours add time." }]
          : []),
        { id: "tips", h2: "What to tell us for a transfer", kind: "items", items: a.tips.map((t, k) => ({ title: `Tip ${k + 1}`, text: t })) },
        bookingSteps(`(the terminal at ${a.code}, if you know it)`),
        notAssumed,
        { id: "links", h2: "Nearby pages", kind: "links", items: links },
        {
          id: "faq",
          h2: `${a.code} airport: questions`,
          kind: "faq",
          items: [
            { q: `Can I book a ride from ${a.name}?`, a: `Yes. Send your flight details and destination and we confirm the ride for your request.` },
            { q: "What if my flight is delayed?", a: "Give us your flight number so the plan can be discussed. How delays are handled is confirmed with you for each request." },
            { q: "Are airport fares published?", a: "No. The fare is confirmed with you before you commit." },
          ],
        },
      ],
      layout: layoutFor("airport", i),
      entities: [{ type: "Airport", name: a.name, iata: a.code, ...(ent ? { icao: ent.icao, ar: ent.ar, wiki: ent.wiki, wikidata: ent.wikidata, lat: ent.lat, lng: ent.lng, alt: ent.altNames } : {}) }, cityEntity(c), country],
      children: [],
      prefill: { pickup: a.name },
    };
  });
}

const COMPASS8 = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"];
const compassOf = (deg: number) => COMPASS8[Math.round(deg / 45) % 8];

/** Landing-page content for one Riyadh intercity route. */
function riyadhRouteLanding(r: (typeof routes)[number], from: City, to: City, ap: Airport | undefined, prof: RouteProfile, rt: { km: number; min: number }) {
  const name = to.name === "Al Bahah" ? "Al Baha" : to.name;
  const time = fmtMin(rt.min);
  const g0 = cityGeo[from.id];
  const g1 = cityGeo[to.id];
  const dir = g0 && g1 ? compassOf(bearing(g0, g1)) : "";
  const region = need(regionById.get(to.region), to.region);
  const relatedLinks = prof.related.map((id) => {
    if (id.startsWith("intl:")) {
      const x = intlRoutes.find((q) => q.id === id.slice(5));
      return x ? { name: `Riyadh to ${x.name}`, href: `${BASE}/international/${x.id}`, note: `${x.country}, about ${x.km} km` } : undefined;
    }
    const x = routes.find((q) => q.id === id);
    const dest = x ? cityById.get(x.to) : undefined;
    return x && dest ? { name: `Riyadh to ${dest.name}`, href: `${BASE}/routes/${x.id}`, note: `about ${x.km} km` } : undefined;
  }).filter((x): x is { name: string; href: string; note: string } => Boolean(x));
  const words = (z: string) => new Set(z.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 3));
  const similar = (a: string, b: string) => {
    const x = words(a);
    const y = words(b);
    let both = 0;
    for (const w of x) if (y.has(w)) both++;
    return both / (x.size + y.size - both || 1) >= 0.4;
  };
  const factPara = `${name} lies ${dir ? `${dir} of Riyadh` : "from Riyadh"}, about ${r.km} km away and roughly ${time} by road in light traffic, in ${region.name}. ${ap ? `Its airport is ${ap.name} (${ap.code}), and a ride can start or end there. ` : ""}Both directions are covered on this page, so the ride back from ${name} to Riyadh is arranged in the same request.`;
  const tipItems = r.tips.filter((t) => !similar(t, prof.plan) && !similar(t, prof.intro));
  const sections: Section[] = [
    {
      id: "glance",
      h2: `Riyadh to ${name} at a glance`,
      kind: "table",
      intro: `The facts that matter when you plan the ride. Both directions are covered on this page.`,
      head: ["Detail", `Riyadh to ${name}`],
      rows: [
        { cells: ["Road distance", `about ${r.km} km`] },
        { cells: ["Typical driving time", `about ${time} without stops`] },
        ...(dir ? [{ cells: ["Direction from Riyadh", `${name} lies ${dir} of Riyadh`] }] : []),
        { cells: ["Region", region.name], href: `${BASE}/${region.id}` },
        ...(ap ? [{ cells: ["Airport at the destination", `${ap.name} (${ap.code})`], href: `${BASE}/airports/${ap.id}` }] : []),
        { cells: ["Return", `${name} to Riyadh is on the same page`] },
      ],
      note: `Distance and time are estimates from OpenStreetMap routing between the city centres, reviewed ${"November 2026"}. Rest stops, traffic and the border or checkpoint queues add time.`,
    },
    { id: "about", h2: `About the Riyadh to ${name} route`, kind: "text", paragraphs: [prof.intro, factPara] },
    { id: "why", h2: `Why book a private taxi from Riyadh to ${name}`, kind: "items", items: prof.why },
    {
      id: "places",
      h2: `Where rides in ${name} go`,
      kind: "items",
      intro: `Drop-offs and pickups in ${name} are given as a hotel, a district or a named place.`,
      items: [...to.places.map((x) => ({ title: x.name, text: x.note })), ...(ap ? [{ title: `${ap.name} (${ap.code})`, text: "Send the flight number and terminal and the ride is planned around the flight." }] : [])],
    },
    {
      id: "pickup",
      h2: "Pickup points in Riyadh",
      kind: "links",
      intro: "Rides start from your door, hotel or office in Riyadh. These are the starting points people ask for most.",
      items: [
        { name: "King Khalid International Airport (RUH)", href: `${BASE}/airports/king-khalid-international-airport`, note: "Airport pickups" },
        { name: "Olaya", href: `${RIYADH_MAIN}/olaya-taxi-service`, note: "Hotels, towers and malls" },
        { name: "King Abdullah Financial District (KAFD)", href: `${RIYADH_MAIN}/king-abdullah-financial-district-taxi-service`, note: "Office towers and metro" },
        { name: "Riyadh Taxi Service", href: RIYADH_MAIN, note: "All Riyadh pickups and areas" },
      ],
    },
    {
      id: "plan",
      h2: "Planning your journey",
      kind: "items",
      items: [
        { title: "Timing", text: prof.plan },
        ...tipItems.map((t) => ({ title: "Good to know", text: t })),
        { title: "Passengers and bags", text: "Tell us how many people are travelling and how many bags, and we confirm a vehicle that fits." },
      ],
    },
    { id: "riders", h2: "Who travels this route", kind: "items", items: r.riders.map((t, k) => ({ title: `Traveller ${k + 1}`, text: t })) },
    bookingSteps("in Riyadh"),
    notAssumed,
    {
      id: "links",
      h2: "Related routes and pages",
      kind: "links",
      items: [
        ...relatedLinks,
        { name: `Taxi & Cab Service in ${name}`, href: cityPath(to), note: "Destination city page" },
        { name: "Riyadh Taxi Service", href: RIYADH_MAIN, note: "Main Riyadh page" },
        { name: "All intercity routes", href: `${BASE}/routes`, note: "Routes within Saudi Arabia" },
      ],
    },
    {
      id: "faq",
      h2: `Riyadh to ${name} taxi: questions`,
      kind: "faq",
      items: [
        { q: `How far is ${name} from Riyadh?`, a: `About ${r.km} km by road, which is roughly ${time} of driving without stops. These are estimates, and the exact route and plan are confirmed for your request.` },
        { q: `How do I book a taxi from Riyadh to ${name}?`, a: `Use the request form at the top or the bottom of this page, or contact us, and send your pickup in Riyadh, your drop-off in ${name}, the date, the time and the number of passengers and bags. We confirm the vehicle, driver and fare before you commit.` },
        ...prof.faq,
        { q: "Do you publish fares for this route?", a: "No standard fares are published. Each ride is quoted for your request, and you confirm the fare before you commit." },
      ],
    },
  ];
  const itemsOf = (id: string) => {
    const sec = sections.find((x) => x.id === id);
    return sec && "items" in sec ? (sec.items as { title?: string; text?: string; name?: string; href?: string; note?: string; q?: string; a?: string; cells?: string[] }[]) : [];
  };
  const toItems = (id: string) => itemsOf(id).map((x) => ({ title: x.title ?? "", text: x.text ?? "" }));
  const toLinks = (id: string) => itemsOf(id).map((x) => ({ name: x.name ?? "", href: x.href ?? "", note: x.note }));
  const placesSec = sections.find((x) => x.id === "places");
  const faqSec = sections.find((x) => x.id === "faq");
  const variant = (Math.max(0, Object.keys(routeProfiles).indexOf(r.id)) % 4) as 0 | 1 | 2 | 3;
  const cap = (z: string) => z.charAt(0).toUpperCase() + z.slice(1);
  const landing: NonNullable<PlacePage["landing"]> = {
    variant,
    from: "Riyadh",
    to: name,
    km: r.km,
    stats: [
      { label: "Road distance", value: `about ${r.km} km`, icon: "arrow" },
      { label: "Driving time", value: `about ${time}`, icon: "bolt" },
      { label: "Direction", value: dir ? `${cap(dir)} of Riyadh` : region.name, icon: "globe" },
      ap ? { label: "Airport", value: `${ap.name} (${ap.code})`, icon: "bus" } : { label: "Return", value: "Same page, both ways", icon: "bus" },
    ],
    about: [prof.intro, factPara],
    why: prof.why,
    placesIntro: placesSec && "intro" in placesSec && placesSec.intro ? placesSec.intro : "",
    places: toItems("places"),
    pickups: toLinks("pickup"),
    plan: toItems("plan").filter((x, i, all) => all.findIndex((y) => y.text === x.text) === i),
    riders: toItems("riders"),
    steps: [
      { title: "Send the details", text: "Tell us the pickup point in Riyadh, the drop-off, the date and time, and the number of passengers and bags." },
      { title: "We check availability", text: "We look at whether a suitable car and driver can be arranged for that request." },
      { title: "You get the confirmation", text: "The vehicle, driver details and fare are confirmed with you before you commit to anything." },
      { title: "Take the ride", text: "Your driver collects you at the agreed point and takes you to your destination." },
    ],
    related: toLinks("links"),
    limits: toItems("limits"),
    faq: faqSec && faqSec.kind === "faq" ? faqSec.items : [],
    note: `Distance and time are estimates from OpenStreetMap routing between the city centres, reviewed November 2026. Rest stops, traffic and any checkpoint queues add time.`,
  };
  const seo = r.id === "riyadh-to-jeddah" ? jeddahSeo : r.id === "riyadh-to-dammam" ? dammamSeo : r.id === "riyadh-to-makkah" ? makkahSeo : r.id === "riyadh-to-madinah" ? madinahSeo : r.id === "riyadh-to-buraydah" ? buraydahSeo : r.id === "riyadh-to-al-hofuf" ? hofufSeo : r.id === "riyadh-to-hail" ? hailSeo : r.id === "riyadh-to-al-kharj" ? kharjSeo : r.id === "riyadh-to-al-khobar" ? khobarSeo : r.id === "riyadh-to-dhahran" ? dhahranSeo : r.id === "riyadh-to-taif" ? taifSeo : r.id === "riyadh-to-abha" ? abhaSeo : r.id === "riyadh-to-jubail" ? jubailSeo : r.id === "riyadh-to-yanbu" ? yanbuSeo : r.id === "riyadh-to-alula" ? alulaSeo : r.id === "riyadh-to-najran" ? najranSeo : r.id === "riyadh-to-tabuk" ? tabukSeo : r.id === "riyadh-to-jazan" ? jazanSeo : r.id === "riyadh-to-al-baha" ? albahaSeo : r.id === "riyadh-to-sakaka" ? sakakaSeo : r.id === "riyadh-to-arar" ? ararSeo : r.id === "riyadh-to-hafar-al-batin" ? hafarSeo : null;
  const rich = r.id === "riyadh-to-jeddah" ? jeddahRich : r.id === "riyadh-to-dammam" ? dammamRich : r.id === "riyadh-to-makkah" ? makkahRich : r.id === "riyadh-to-madinah" ? madinahRich : r.id === "riyadh-to-buraydah" ? buraydahRich : r.id === "riyadh-to-al-hofuf" ? hofufRich : r.id === "riyadh-to-hail" ? hailRich : r.id === "riyadh-to-al-kharj" ? kharjRich : r.id === "riyadh-to-al-khobar" ? khobarRich : r.id === "riyadh-to-dhahran" ? dhahranRich : r.id === "riyadh-to-taif" ? taifRich : r.id === "riyadh-to-abha" ? abhaRich : r.id === "riyadh-to-jubail" ? jubailRich : r.id === "riyadh-to-yanbu" ? yanbuRich : r.id === "riyadh-to-alula" ? alulaRich : r.id === "riyadh-to-najran" ? najranRich : r.id === "riyadh-to-tabuk" ? tabukRich : r.id === "riyadh-to-jazan" ? jazanRich : r.id === "riyadh-to-al-baha" ? albahaRich : r.id === "riyadh-to-sakaka" ? sakakaRich : r.id === "riyadh-to-arar" ? ararRich : r.id === "riyadh-to-hafar-al-batin" ? hafarRich : null;
  return {
    title: seo ? seo.title : prof.title,
    description: seo ? seo.description : `Book a private taxi from Riyadh to ${name}: about ${r.km} km, roughly ${time} by road. ${prof.tail} Fare confirmed before you commit.`,
    h1: seo ? seo.h1 : `Private Taxi from Riyadh to ${name === "Makkah" ? "Makkah (Mecca)" : name === "Madinah" ? "Madinah (Medina)" : name}`,
    lead: seo ? seo.lead : `About ${r.km} km and roughly ${time} by road. We confirm the vehicle, driver and fare before you commit.`,
    directAnswer: seo ? seo.directAnswer : `Gulf Elite Transport takes bookings for private taxi rides from Riyadh to ${name}, about ${r.km} km by road (roughly ${time} of driving), and from ${name} back to Riyadh. ${ap ? `The airport at the destination is ${ap.name} (${ap.code}). ` : ""}Send your pickup, drop-off, date, and the number of passengers and bags, and we confirm the vehicle, driver and fare before you commit. Fares are not published, because each ride is quoted for your request.`,
    sections,
    landing: rich ? { ...landing, rich } : landing,
  };
}


/** Riyadh Region town routes (town-routes/): one page per town, covering both directions. Existing route ids are never rebuilt here. */
/** Existing route pages that the Makkah set replaces (same URL, rebuilt from a spec). */
const UPGRADED_ROUTES = new Set<string>(["makkah-to-taif", "makkah-to-jeddah", "madinah-to-yanbu"]);

const newMakkah = makkahSpecs.filter((s) => !UPGRADED_ROUTES.has(`makkah-to-${s.id}`));
const newMadinah = madinahSpecs.filter((s) => !UPGRADED_ROUTES.has(`madinah-to-${s.id}`));

const MAKKAH_ORIGIN: Origin = {
  name: "Makkah",
  slot: "makkah",
  idPrefix: "makkah-to-",
  areaSuffix: "Makkah Region, Saudi Arabia",
  pickupIntro: "Tell us exactly where in Makkah the trip begins: the hotel, the tower, the district or a map pin. Vehicle access around the Haram is controlled, so the pickup point is agreed with you first.",
  moreLinks: [
    { href: "/umrah-hajj-taxi", label: "Umrah and Hajj taxi" },
    { href: "/taxi-saudi-arabia/makkah-region", label: "Makkah Region" },
    { href: "/taxi-saudi-arabia/airports/king-abdulaziz-international-airport", label: "Jeddah airport" },
  ],
};

const MADINAH_ORIGIN: Origin = {
  name: "Madinah",
  slot: "madinah",
  idPrefix: "madinah-to-",
  areaSuffix: "Madinah Region, Saudi Arabia",
  regionName: "Madinah Region",
  pickupIntro: "Tell us exactly where in Madinah the trip begins: the hotel, the district or a map pin. Traffic near the Prophet's Mosque is controlled at busy times, so the pickup point is agreed with you first.",
  moreLinks: [
    { href: "/umrah-hajj-taxi", label: "Umrah and Hajj taxi" },
    { href: "/taxi-saudi-arabia/madinah-region", label: "Madinah Region" },
    { href: "/taxi-saudi-arabia/airports/prince-mohammad-bin-abdulaziz-international-airport", label: "Madinah airport" },
  ],
};

function townRoutePages(): PlacePage[] {
  return [
    ...buildTownSet(townSpecs, RIYADH_ORIGIN, "riyadh", "riyadh-region", `${BASE}/airports/king-khalid-international-airport`),
    ...buildTownSet(makkahSpecs, MAKKAH_ORIGIN, "makkah", "makkah-region", `${BASE}/airports/king-abdulaziz-international-airport`),
    ...buildTownSet(madinahSpecs, MADINAH_ORIGIN, "madinah", "madinah-region", `${BASE}/airports/prince-mohammad-bin-abdulaziz-international-airport`),
  ];
}

function buildTownSet(specs: TownSpec[], origin: Origin, cityId: string, regionId: string, airportHref: string): PlacePage[] {
  const riyadh = need(cityById.get(cityId), cityId);
  const region = need(regionById.get(regionId), regionId);
  const geo = need(cityGeo[cityId], `${cityId} geo`);
  const routeKey = (id: string) => `${origin.idPrefix}${id}`;
  const targets: Record<string, { href: string; name: string; note: string }> = {};
  for (const r of routes) targets[r.id] = { href: `${BASE}/routes/${r.id}`, name: `${need(cityById.get(r.from), r.from).name} to ${need(cityById.get(r.to), r.to).name}`, note: `about ${r.km} km` };
  for (const s of specs) targets[s.id] = { href: `${BASE}/routes/${routeKey(s.id)}`, name: `${origin.name} to ${s.name} Taxi Service`, note: `about ${Math.round(s.km)} km` };
  return specs.map((spec, i) => {
    if (routes.some((r) => r.id === routeKey(spec.id) && !UPGRADED_ROUTES.has(r.id))) throw new Error(`${spec.name}: this route already exists, do not rebuild it`);
    const path = `${BASE}/routes/${routeKey(spec.id)}`;
    const b = buildTownRoute(spec, {
      origin,
      riyadh: geo,
      index: i,
      routeTargets: targets,
      airportHref,
      regionHref: `${BASE}/${region.id}`,
      routesHref: `${BASE}/routes`,
    });
    return {
      kind: "route" as const,
      path,
      simple: true,
      compactForm: true,
      whatsappMessage: b.whatsappMessage,
      name: `${origin.name} to ${spec.name}`,
      title: b.title,
      description: b.description,
      h1: b.h1,
      lead: b.lead,
      directAnswer: b.directAnswer,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Taxi & Cab Services in Saudi Arabia", path: BASE },
        { name: "Routes", path: `${BASE}/routes` },
        { name: `${origin.name} to ${spec.name}`, path },
      ],
      facts: b.facts,
      sections: b.sections,
      town: b.town,
      layout: layoutFor("route", i),
      entities: [
        { type: "Place" as const, name: `${spec.name}, ${spec.regionLabel ?? "Riyadh Region"}`, ar: spec.ar, lat: spec.lat, lng: spec.lng },
        cityEntity(riyadh),
        regionEntity(region.id, region.name),
        country,
      ],
      route: { from: origin.name, to: spec.name, km: Math.round(spec.km) },
      children: [],
      prefill: { pickup: origin.name, dropoff: spec.name },
    };
  });
}

function routePages(): PlacePage[] {
  return routes.filter((r) => !UPGRADED_ROUTES.has(r.id)).map((r, i) => {
    const from = need(cityById.get(r.from), r.from);
    const to = need(cityById.get(r.to), r.to);
    const path = `${BASE}/routes/${r.id}`;
    const apFrom = airportOf(from);
    const apTo = airportOf(to);
    const related = routes.filter((x) => x.id !== r.id && (x.from === r.from || x.to === r.from || x.from === r.to || x.to === r.to)).slice(0, 5);
    const links = [
      { name: `Taxi & Cab Service in ${from.name}`, href: cityPath(from), note: "City page" },
      { name: `Taxi & Cab Service in ${to.name}`, href: cityPath(to), note: "City page" },
      ...(apFrom ? [{ name: apFrom.name, href: `${BASE}/airports/${apFrom.id}`, note: `Airport ${apFrom.code}` }] : []),
      ...(apTo && apTo.id !== apFrom?.id ? [{ name: apTo.name, href: `${BASE}/airports/${apTo.id}`, note: `Airport ${apTo.code}` }] : []),
      ...related.map((x) => ({ name: `${need(cityById.get(x.from), x.from).name} to ${need(cityById.get(x.to), x.to).name}`, href: `${BASE}/routes/${x.id}`, note: `about ${x.km} km` })),
    ];
    // Alias only when one end is a holy city, so a title such as Makkah to Madinah stays short.
    const alias = (n: string) => (holyCity(from.name) && holyCity(to.name) ? n : n === "Makkah" ? "Makkah (Mecca)" : n === "Madinah" ? "Madinah (Medina)" : n);
    const direct = [
      `Gulf Elite Transport arranges taxi and cab rides from ${from.name} to ${to.name}, about ${r.km} km by road, and the same route in the other direction. Tell us the pickup point, drop-off point, date, passengers and bags, and we confirm the vehicle, driver and fare for your request before you commit.`,
      `Planning to travel between ${from.name} and ${to.name}? The road distance is roughly ${r.km} km. Send your details to Gulf Elite Transport and we confirm the vehicle, driver, route and fare before anything is agreed; no fare or journey time is promised in advance.`,
    ][i % 2];
    // The 22 Riyadh routes are landing pages with their own content (route-profiles.ts) and a compact booking form.
    const prof = routeProfiles[r.id];
    const rt = routeTimes[r.id as keyof typeof routeTimes];
    const lp = prof && rt ? riyadhRouteLanding(r, from, to, apTo, prof, rt) : undefined;
    return {
      kind: "route" as const,
      path,
      compactForm: lp ? true : undefined,
      name: `${from.name} to ${to.name}`,
      // Search Console shows people also type Mecca and Medina, so those spellings appear once in the title, description and heading.
      title: lp?.title ?? `Taxi from ${alias(from.name)} to ${alias(to.name)}: Intercity Cab Ride`,
      description: lp?.description ?? `Request an intercity taxi or cab from ${alias(from.name)} to ${alias(to.name)}, about ${r.km} km by road. Fare, vehicle and timing confirmed for each request.`,
      h1: lp?.h1 ?? `Taxi from ${alias(from.name)} to ${alias(to.name)}`,
      lead: lp?.lead ?? `About ${r.km} km by road. Fare, vehicle and timing are confirmed for each request.`,
      directAnswer: lp?.directAnswer ?? direct,
      landing: lp?.landing,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Taxi & Cab Services in Saudi Arabia", path: BASE },
        { name: "Routes", path: `${BASE}/routes` },
        { name: `${from.name} to ${to.name}`, path },
      ],
      facts: [
        { label: "Road distance", value: `about ${r.km} km (approximate)` },
        { label: "From", value: from.name },
        { label: "To", value: to.name },
        { label: "Direction", value: "Both directions" },
      ],
      sections: lp?.sections ?? [
        { id: "about", h2: `About the ${from.name} to ${to.name} route`, kind: "text", paragraphs: [r.about] },
        { id: "riders", h2: "Who travels this route", kind: "items", items: r.riders.map((t, k) => ({ title: `Traveller ${k + 1}`, text: t })) },
        { id: "tips", h2: "Good to know before you ask", kind: "items", items: r.tips.map((t, k) => ({ title: `Note ${k + 1}`, text: t })) },
        ...(routeExtras[r.id] ?? []),
        bookingSteps(`in ${from.name}`),
        notAssumed,
        { id: "links", h2: "Both ends and related routes", kind: "links", items: links },
        {
          id: "faq",
          h2: `${from.name} to ${to.name}: questions`,
          kind: "faq",
          items: [
            { q: `How far is ${from.name} from ${to.name}?`, a: `About ${r.km} km by road. This is an approximate figure, and the exact route is confirmed for your request.` },
            { q: "How long does the journey take?", a: "It depends on traffic, the route and any stops, so we do not promise a journey time in advance. We confirm the plan for each request." },
            { q: "Can I book a one-way or return trip?", a: `Both can be discussed. Tell us whether you travel one way or want a return from ${to.name} to ${from.name}.` },
          ],
        },
      ],
      layout: layoutFor("route", i),
      route: { from: from.name, to: to.name, km: r.km },
      entities: [cityEntity(from), cityEntity(to), country],
      children: [],
      prefill: { pickup: from.name, dropoff: to.name },
    };
  });
}

// ---------------------------------------------------------------------------- cross-border routes from Riyadh
const INTL_PATH = `${BASE}/international`;

function internationalPages(): PlacePage[] {
  const riyadh = need(cityById.get("riyadh"), "riyadh");
  return intlRoutes.map((r, i) => {
    const path = `${INTL_PATH}/${r.id}`;
    const name = `Riyadh to ${r.name}`;
    const others = intlRoutes.filter((x) => x.id !== r.id && (x.country === r.country || x.id === "riyadh-to-dubai")).slice(0, 4);
    return {
      kind: "route" as const,
      path,
      name,
      title: `Taxi from Riyadh to ${r.name}: Cross-Border Cab Ride`,
      description: `Request a cross-border taxi or cab from Riyadh to ${r.name}, ${r.country}, about ${r.km} km by road. Fare, vehicle and timing confirmed for each request.`,
      h1: `Taxi from Riyadh to ${r.name}`,
      lead: `About ${r.km} km by road, both directions. Fare, vehicle, border plan and timing are confirmed for each request.`,
      directAnswer: [
        `Gulf Elite Transport takes requests for private taxi and cab rides from Riyadh to ${r.name}, ${r.country}, about ${r.km} km by road, and from ${r.name} back to Riyadh. Tell us the pickup point, drop-off point, date, passengers and bags, and we confirm the vehicle, driver, border plan and fare for your request before you commit.`,
        `Planning a road trip between Riyadh and ${r.name}? The distance is roughly ${r.km} km. Send your details and travel documents plan to Gulf Elite Transport, and the vehicle, driver, crossing and fare are confirmed with you before anything is agreed; no fare or journey time is promised in advance.`,
      ][i % 2],
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Taxi & Cab Services in Saudi Arabia", path: BASE },
        { name: "International routes", path: INTL_PATH },
        { name, path },
      ],
      facts: [
        { label: "Road distance", value: `about ${r.km} km (approximate)` },
        { label: "From", value: "Riyadh, Saudi Arabia" },
        { label: "To", value: `${r.name}, ${r.country}` },
        { label: "Direction", value: "Both directions" },
      ],
      sections: [
        { id: "about", h2: `About the Riyadh to ${r.name} route`, kind: "text", paragraphs: [r.about] },
        { id: "border", h2: "Border crossing and travel documents", kind: "items", intro: r.crossing, items: [
          { title: "Documents are yours to prepare", text: "Passports, visas, residence or exit and entry permits and any vehicle paperwork are the traveller's responsibility. Requirements differ by nationality and can change." },
          { title: "Tell us who is travelling", text: "Send the number of passengers and their nationalities with your request, so the plan can allow for the border checks." },
          { title: "Allow for waiting time", text: "Queues at borders vary by day and time, so the plan allows extra time and does not promise a crossing time." },
        ] },
        { id: "riders", h2: "Who travels this route", kind: "items", items: r.riders.map((t, k) => ({ title: `Traveller ${k + 1}`, text: t })) },
        { id: "tips", h2: "Good to know before you ask", kind: "items", items: r.tips.map((t, k) => ({ title: `Note ${k + 1}`, text: t })) },
        ...(r.airports ? [{ id: "airports", h2: `Airports in ${r.name}`, kind: "text" as const, paragraphs: [`Rides can start or end at ${r.airports}. Give the terminal and flight number if you are connecting with a flight, and the plan is built around it.`] }] : []),
        bookingSteps(`in ${riyadh.name}`),
        notAssumed,
        { id: "links", h2: "Both ends and related routes", kind: "links", items: [
          { name: "Taxi & Cab Service in Riyadh", href: cityPath(riyadh), note: "City page" },
          { name: "All international routes", href: INTL_PATH, note: `${intlRoutes.length} routes` },
          { name: "Riyadh intercity routes", href: `${BASE}/routes`, note: "Within Saudi Arabia" },
          ...(r.country === "United Arab Emirates" ? [{ name: r.id === "riyadh-to-dubai" ? "Dubai to Riyadh taxi" : "Dubai to Saudi Arabia taxi", href: r.id === "riyadh-to-dubai" ? `${INTL_PATH}/dubai-to-riyadh` : DUBAI_HUB, note: "Rides that start in Dubai" }] : []),
          ...others.map((x) => ({ name: `Riyadh to ${x.name}`, href: `${INTL_PATH}/${x.id}`, note: `about ${x.km} km` })),
        ] },
        {
          id: "faq",
          h2: `Riyadh to ${r.name}: questions`,
          kind: "faq",
          items: [
            { q: `How far is ${r.name} from Riyadh?`, a: `About ${r.km} km by road. This is an approximate figure, and the exact route and crossing are confirmed for your request.` },
            { q: "Who arranges the visas and border paperwork?", a: "The traveller is responsible for passports, visas and permits. Send us your plan and nationalities, and we allow for the border checks when we plan the ride." },
            { q: "How long does the journey take?", a: "It depends on traffic, the border queue and any stops, so we do not promise a journey time in advance. We confirm the plan for each request." },
            { q: `Can I book a return from ${r.name} to Riyadh?`, a: `Yes, tell us whether you travel one way or want a return, and give the date you want to travel back.` },
          ],
        },
      ],
      layout: layoutFor("route", i),
      route: { from: "Riyadh", to: r.name, km: r.km },
      entities: [
        cityEntity(riyadh),
        { type: "City" as const, name: r.name, ar: r.ar, lat: r.lat, lng: r.lng },
        { type: "Country" as const, name: r.country },
        country,
      ],
      children: [],
      prefill: { pickup: "Riyadh", dropoff: r.name },
    };
  });
}

function internationalIndex(): PlacePage {
  return {
    kind: "hub",
    path: INTL_PATH,
    name: "International taxi routes from Riyadh",
    title: "International Taxi Routes from Riyadh: UAE, Gulf, Jordan",
    description: "Cross-border taxi and cab requests from Riyadh to the UAE, Bahrain, Qatar, Kuwait, Oman and Jordan, with approximate road distances. Fare confirmed for each request.",
    h1: "International Taxi Routes from Riyadh",
    lead: "Pick a destination to see the approximate road distance, the border crossing and what to tell us when you ask.",
    directAnswer:
      "Gulf Elite Transport takes requests for private taxi and cab rides from Riyadh to the UAE, Bahrain, Qatar, Kuwait, Oman and Jordan, in both directions. Each page gives an approximate road distance, notes on the border crossing and what to include in your request. Fares, journey times and border plans are confirmed for each request and are not published here.",
    crumbs: [{ name: "Home", path: "/" }, { name: "Taxi & Cab Services in Saudi Arabia", path: BASE }, { name: "International routes", path: INTL_PATH }],
    facts: [
      { label: "Routes", value: String(intlRoutes.length) },
      { label: "Countries", value: String(new Set(intlRoutes.map((r) => r.country)).size) },
      { label: "Distances", value: "Approximate road distances" },
      { label: "Directions", value: "Both ways" },
    ],
    sections: [
      { id: "routes", h2: "All international routes", kind: "links", items: intlRoutes.map((r) => ({ name: `Riyadh to ${r.name}`, href: `${INTL_PATH}/${r.id}`, note: `${r.country}, about ${r.km} km` })) },
      { id: "dubai", h2: "Taxi routes from Dubai to Saudi Arabia", kind: "links", intro: `Private rides from Dubai to ${DUBAI_DESTS.length} places in Saudi Arabia, all through the Ghuwaifat and Al Batha border.`, items: [{ name: "Dubai to Saudi Arabia taxi", href: DUBAI_HUB, note: `All ${DUBAI_DESTS.length} routes` }, ...["dammam", "riyadh", "makkah", "madinah", "jeddah", "al-ahsa"].map((id) => DUBAI_DESTS.find((d) => d.id === id)!).map((d) => ({ name: `Dubai to ${d.name} taxi`, href: `${INTL_PATH}/dubai-to-${d.slug}`, note: d.region }))] },
      {
        id: "documents",
        h2: "Before you travel",
        kind: "items",
        items: [
          { title: "Documents", text: "Passports, visas, permits and vehicle paperwork are the traveller's responsibility, and requirements differ by nationality." },
          { title: "Border waiting time", text: "Queues vary by day and time, so no crossing time is promised." },
          { title: "Confirmed per request", text: "The vehicle, driver, crossing and fare are confirmed with you before you commit." },
        ],
      },
      notAssumed,
    ],
    layout: { hero: "ledger", body: "tiles", form: "aside" },
    entities: [country],
    children: [...intlRoutes.map((r) => ({ name: `Riyadh to ${r.name}`, path: `${INTL_PATH}/${r.id}` })), { name: "Dubai to Saudi Arabia", path: DUBAI_HUB }],
  };
}

/** Hub for /routes so the breadcrumb target is a real page. */
function routesIndex(): PlacePage {
  return {
    kind: "hub",
    path: `${BASE}/routes`,
    name: "Intercity taxi routes in Saudi Arabia",
    title: "Intercity Taxi & Cab Routes Across Saudi Arabia",
    description: `Intercity taxi and cab routes across Saudi Arabia, with approximate road distances: Riyadh, Jeddah, Makkah, Madinah, Dammam and more. Fares confirmed for each request.`,
    h1: "Intercity Taxi & Cab Routes in Saudi Arabia",
    lead: "Pick a route to see its approximate distance, who travels it and what to tell us when you request a ride.",
    directAnswer:
      "Gulf Elite Transport arranges intercity taxi and cab rides between Saudi cities. Each route page gives an approximate road distance, notes on the journey and what to include in your request. Fares, journey times and availability are confirmed for each request and are not published.",
    crumbs: [{ name: "Home", path: "/" }, { name: "Taxi & Cab Services in Saudi Arabia", path: BASE }, { name: "Routes", path: `${BASE}/routes` }],
    facts: [
      { label: "Routes", value: String(routes.length + townSpecs.length + newMakkah.length + newMadinah.length) },
      { label: "Longest listed", value: `${need(cityById.get("riyadh"), "riyadh").name} to ${need(cityById.get("jeddah"), "jeddah").name}, about 950 km` },
      { label: "Distances", value: "Approximate road distances" },
      { label: "Directions", value: "Both ways" },
    ],
    sections: [
      {
        id: "routes",
        h2: "All routes",
        kind: "links",
        items: [
          ...routes.map((r) => ({ name: `${need(cityById.get(r.from), r.from).name} to ${need(cityById.get(r.to), r.to).name}`, href: `${BASE}/routes/${r.id}`, note: `about ${r.km} km` })),
          ...townSpecs.map((s) => ({ name: `Riyadh to ${s.name}`, href: `${BASE}/routes/riyadh-to-${s.id}`, note: `about ${Math.round(s.km)} km` })),
          ...newMakkah.map((s) => ({ name: `Makkah to ${s.name}`, href: `${BASE}/routes/makkah-to-${s.id}`, note: `about ${Math.round(s.km)} km` })),
          ...newMadinah.map((s) => ({ name: `Madinah to ${s.name}`, href: `${BASE}/routes/madinah-to-${s.id}`, note: `about ${Math.round(s.km)} km` })),
        ],
      },
      {
        id: "international",
        h2: "Routes beyond Saudi Arabia",
        kind: "links",
        items: [{ name: "International taxi routes from Riyadh", href: INTL_PATH, note: `${intlRoutes.length} destinations` }],
      },
      notAssumed,
    ],
    layout: { hero: "ledger", body: "tiles", form: "aside" },
    entities: [country],
    children: [
      ...routes.map((r) => ({ name: `${need(cityById.get(r.from), r.from).name} to ${need(cityById.get(r.to), r.to).name}`, path: `${BASE}/routes/${r.id}` })),
      ...townSpecs.map((s) => ({ name: `Riyadh to ${s.name}`, path: `${BASE}/routes/riyadh-to-${s.id}` })),
      ...newMakkah.map((s) => ({ name: `Makkah to ${s.name}`, path: `${BASE}/routes/makkah-to-${s.id}` })),
      ...newMadinah.map((s) => ({ name: `Madinah to ${s.name}`, path: `${BASE}/routes/madinah-to-${s.id}` })),
    ],
  };
}

/**
 * Search titles and descriptions for the city-to-city route pages (/routes/<from>-to-<to>), written to one pattern so every page
 * leads with the searched phrase "<From> to <To> Taxi" and the description carries the facts people compare before booking:
 * road distance, light-traffic time (OpenStreetMap routing, the same figures the page shows), both directions, the vehicle types,
 * one fare per car and WhatsApp. The page's H1 and body text are not changed. Three wordings rotate so the descriptions differ.
 */
const roughTime = (min: number) => {
  if (min < 55) return `${Math.max(5, Math.round(min / 5) * 5)} minutes`;
  if (min < 150) {
    const m5 = Math.round(min / 5) * 5;
    const hh = Math.floor(m5 / 60), mm = m5 % 60;
    return `${hh} hour${hh > 1 ? "s" : ""}${mm ? ` ${mm} min` : ""}`;
  }
  const h = Math.round((min / 60) * 2) / 2;
  return `${h} hour${h === 1 ? "" : "s"}`;
};
function routeMinutes(p: PlacePage): number | undefined {
  const id = p.path.split("/").pop() ?? "";
  const t = (routeTimes as Record<string, { min: number }>)[id];
  if (t) return t.min;
  const f = p.facts.find((x) => x.label === "Light-traffic drive")?.value.match(/(\d+)/);
  return f ? Number(f[1]) : undefined;
}
function routeMeta(p: PlacePage, i: number): PlacePage {
  if (p.kind !== "route" || !p.route || !p.path.startsWith(`${BASE}/routes/`)) return p;
  const { from, to, km } = p.route;
  const min = routeMinutes(p);
  const dist = `about ${Math.round(km)} km${min ? `, around ${roughTime(min)}` : ""}`;
  const titles = [`${from} to ${to} Taxi: Private Car, Both Ways`, `${from} to ${to} Taxi | Private Car Service`, `${from} to ${to} Taxi: Door-to-Door Private Ride`];
  const title = titles.map((t, k) => titles[(i + k) % 3]).find((t) => t.length <= 48) ?? `${from} to ${to} Taxi`;
  const descs = [
    `${from} to ${to} taxi, ${dist}. Private car both ways: sedan, SUV or van, one fare per car. Send your trip on WhatsApp for a quote.`,
    `Private ${from} to ${to} taxi: ${dist}, door to door in both directions. Sedan, SUV or family van, fare per car. Book on WhatsApp.`,
    `Book a ${from} to ${to} taxi on WhatsApp. ${dist[0].toUpperCase()}${dist.slice(1)}, private car both ways, sedan to Coaster, one fare per car.`,
  ];
  const description = [descs[i % 3], descs[(i + 1) % 3], descs[(i + 2) % 3], `${from} to ${to} taxi, ${dist}. Private car both ways, one fare per car. Book on WhatsApp.`].find((d) => d.length <= 158) ?? `${from} to ${to} taxi, private car both ways. Book on WhatsApp.`;
  if (from === "Makkah") {
    // People search both spellings ("mecca to taif"), so the Makkah routes carry "Mecca" in the title and the description.
    const mt = [`Makkah to ${to} Taxi | Mecca to ${to} Private Car`, `Makkah to ${to} Taxi | Mecca to ${to} Cab`, title].find((t) => t.length <= 60) ?? title;
    const md = [
      i % 2 === 0
        ? `Makkah (Mecca) to ${to} taxi, ${dist}. Private car both ways: sedan, SUV, van or minibus, one fare per car. Send your trip on WhatsApp.`
        : `Private Makkah to ${to} taxi (Mecca to ${to}): ${dist}, door to door both ways. Sedan, SUV or family van, fare per car. Book on WhatsApp.`,
      `Makkah (Mecca) to ${to} taxi, ${dist}. Private car both ways: sedan, SUV or van, one fare per car. Book on WhatsApp.`,
      `Makkah (Mecca) to ${to} taxi, ${dist}. Private car both ways, one fare per car. Book on WhatsApp.`,
    ].find((d) => d.length <= 158) ?? description;
    return { ...p, title: mt, description: md };
  }
  return { ...p, title, description };
}

export const placePages: PlacePage[] = [hubPage(), ...regionPages(), ...cityPages(), ...areaPages(), ...airportPages(), routesIndex(), ...routePages(), ...townRoutePages(), internationalIndex(), ...internationalPages(), dubaiHubPage({ bookingSteps: bookingSteps("in Dubai"), notAssumed }), ...DUBAI_DESTS.map((d, i) => dubaiRoutePage(d, i, { bookingSteps: bookingSteps("in Dubai"), notAssumed })), ...riyadhPairs.pages, ...umrahPages].map(routeMeta);

/** Pairs that the quality gate left out, for the build log. */
export const droppedPairs = riyadhPairs.dropped;

/**
 * Gives every page its own hero/body/form combination. Routes and airports are placed first because they
 * have their own heroes (route line, route band, departures board), then regions, cities and areas share the rest.
 */
function assignLayouts(pages: PlacePage[]) {
  const key = (l: PlaceLayout) => `${l.hero}/${l.body}/${l.form}`;
  const used = new Set<string>();
  for (const p of pages) if (p.kind === "hub") used.add(key(p.layout));
  // Intercity routes and Riyadh's many area pages each have their own pool, so growing them does not use up the shared one.
  const usedRoute = new Set<string>();
  const usedRiyadhArea = new Set<string>();
  const isRiyadhArea = (p: PlacePage) => p.kind === "area" && p.path.startsWith(`${RIYADH_PATH}/`);
  const groups: { name: string; h: PlaceLayout["hero"][]; pool: Set<string>; match: (p: PlacePage) => boolean }[] = [
    { name: "route", h: HEROES.route, pool: usedRoute, match: (p) => p.kind === "route" && !p.path.startsWith(`${INTL_PATH}/`) },
    { name: "international", h: HEROES.route, pool: new Set<string>(), match: (p) => p.kind === "route" && p.path.startsWith(`${INTL_PATH}/`) },
    { name: "airport", h: HEROES.airport, pool: used, match: (p) => p.kind === "airport" },
    { name: "region", h: HEROES.region, pool: used, match: (p) => p.kind === "region" },
    { name: "area", h: HEROES.area, pool: used, match: (p) => p.kind === "area" && !isRiyadhArea(p) },
    { name: "riyadh-area", h: [...HEROES.area, "centered"], pool: usedRiyadhArea, match: isRiyadhArea },
    { name: "city", h: HEROES.city, pool: used, match: (p) => p.kind === "city" },
  ];
  for (const g of groups) {
    const h = g.h;
    const used = g.pool;
    pages
      .filter(g.match)
      .forEach((p, i) => {
        // Landing-page style pages have no side form, so only the hero and body vary; the section order varies too.
        if (p.simple) {
          p.layout = { hero: h[i % h.length], body: BODIES[Math.floor(i / h.length) % BODIES.length], form: "bottom" };
          return;
        }
        for (let k = 0; k < h.length * BODIES.length * FORMS.length; k++) {
          const n = i + k;
          const cand: PlaceLayout = {
            hero: h[n % h.length],
            body: BODIES[Math.floor(n / h.length) % BODIES.length],
            form: FORMS[Math.floor(n / (h.length * BODIES.length)) % FORMS.length],
          };
          if (!used.has(key(cand))) {
            used.add(key(cand));
            p.layout = cand;
            return;
          }
        }
        throw new Error(`No unused layout left for ${p.path}`);
      });
  }
  // Umrah and Hajj pages also have their own pool, so they are unique among themselves.
  const usedTopic = new Set<string>();
  const usedTaif = new Set<string>();
  pages
    .filter((p) => p.kind === "topic")
    .forEach((p, i) => {
      // Hotel transfer pages carry a route (airport to hotel), so they may also use the route-line heroes.
      // Taif Airport hotel pages have their own pool (offset), so a hotel looks different from its Jeddah Airport page.
      const taif = p.name.startsWith("Taif Airport and ");
      const used = taif ? usedTaif : usedTopic;
      const h: PlaceLayout["hero"][] = taif || p.name.startsWith("Jeddah Airport and ") ? [...HEROES.topic, "routeline", "routeband"] : HEROES.topic;
      for (let k = 0; k < h.length * BODIES.length * FORMS.length; k++) {
        const n = i + k + (taif ? 37 : 0);
        const cand: PlaceLayout = {
          hero: h[n % h.length],
          body: BODIES[Math.floor(n / h.length) % BODIES.length],
          form: FORMS[Math.floor(n / (h.length * BODIES.length)) % FORMS.length],
        };
        if (!used.has(key(cand))) {
          used.add(key(cand));
          p.layout = cand;
          return;
        }
      }
      throw new Error(`No unused layout left for ${p.path}`);
    });
  // Area-to-area pages have their own pool: each gets a different hero/body/form combination from the others.
  const usedPair = new Set<string>();
  pages
    .filter((p) => p.kind === "pair")
    .forEach((p, i) => {
      const h: PlaceLayout["hero"][] = p.pair?.type === "airport" ? ["board", "schematic"] : HEROES.pair;
      for (let k = 0; k < h.length * BODIES.length * FORMS.length; k++) {
        const n = i + k;
        const cand: PlaceLayout = {
          hero: h[n % h.length],
          body: BODIES[Math.floor(n / h.length) % BODIES.length],
          form: FORMS[Math.floor(n / (h.length * BODIES.length)) % FORMS.length],
        };
        if (!usedPair.has(key(cand))) {
          usedPair.add(key(cand));
          p.layout = cand;
          return;
        }
      }
      throw new Error(`No unused layout left for ${p.path}`);
    });
}
assignLayouts(placePages);

/**
 * Riyadh's keyword URLs: the city page is /riyadh-taxi-service, a district is /riyadh-taxi-service/<district>-taxi-service
 * and a ride between two districts is /riyadh-taxi-service/<a>-to-<b>-taxi. The old addresses redirect (see worker.js).
 */
export const riyadhUrl = (path: string) => {
  if (path === RIYADH_PATH) return RIYADH_MAIN;
  if (!path.startsWith(`${RIYADH_PATH}/`)) return path;
  const slug = path.slice(RIYADH_PATH.length + 1);
  return `${RIYADH_MAIN}/${slug}${slug.includes("-to-") ? "-taxi" : "-taxi-service"}`;
};
// Every page and every link uses the keyword URL, so nothing on the site goes through the redirect.
for (const p of placePages) {
  p.path = riyadhUrl(p.path);
  p.crumbs = p.crumbs.map((c) => ({ ...c, path: riyadhUrl(c.path) }));
  p.children = p.children.map((c) => ({ ...c, path: riyadhUrl(c.path) }));
  for (const s of p.sections) {
    if (s.kind === "links") s.items = s.items.map((i) => ({ ...i, href: riyadhUrl(i.href) }));
    if (s.kind === "table") s.rows = s.rows.map((r) => ({ ...r, href: r.href ? riyadhUrl(r.href) : r.href }));
  }
}

const byPath = new Map<string, PlacePage>();
for (const p of placePages) {
  if (byPath.has(p.path)) throw new Error(`Duplicate place page path: ${p.path}`);
  byPath.set(p.path, p);
}
const seenTitles = new Set<string>();
for (const p of placePages) {
  if (seenTitles.has(p.title)) throw new Error(`Duplicate place page title: ${p.title}`);
  seenTitles.add(p.title);
}

export const placeByPath = (path: string) => byPath.get(path);
export const subPages = placePages.filter((p) => p.path.startsWith(`${BASE}/`));
export const umrahHub = placePages.find((p) => p.path === UMRAH_BASE)!;
export const umrahSubPages = placePages.filter((p) => p.path.startsWith(`${UMRAH_BASE}/`));
