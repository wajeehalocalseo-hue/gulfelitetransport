import type { VehicleClass } from "./fares";
import type { PlacePage } from "./types";

/**
 * The owner's own vehicle photos (public/images/fleet/). Number plates are blurred, metadata is removed and every file is
 * 100 KB or less. Alt text describes only what is in the photo: do not add a place, a year or a claim the photo does not show.
 */
export type FleetPhoto = { file: string; width: number; height: number; alt: string; caption: string };

const p = (file: string, width: number, height: number, alt: string, caption: string): FleetPhoto => ({ file: `/images/fleet/${file}.webp`, width, height, alt, caption });

export const FLEET = {
  camryFront: p("toyota-camry-front", 900, 1200, "White Toyota Camry, front view, on a red carpet", "Toyota Camry"),
  camryRear: p("toyota-camry-rear", 675, 1200, "Rear of a white Toyota Camry on a red carpet at night", "Toyota Camry"),
  camryTeal: p("toyota-camry-teal-front", 675, 1200, "Teal Toyota Camry, front view", "Toyota Camry"),
  crownHotel: p("toyota-crown-hotel-pickup", 900, 1200, "Silver Toyota Crown parked at the entrance of the Novotel Thakher hotel", "Toyota Crown at a hotel entrance"),
  crownFront: p("toyota-crown-front", 675, 1200, "Silver Toyota Crown parked on a pedestrian street at sunset", "Toyota Crown"),
  crownRear: p("toyota-crown-rear", 900, 1200, "Rear of a silver Toyota Crown at a mountain viewpoint", "Toyota Crown"),
  taurusFront: p("ford-taurus-front", 1104, 1200, "Black Ford Taurus sedan, front view", "Ford Taurus"),
  taurusRear: p("ford-taurus-rear", 1200, 1110, "Rear of a black Ford Taurus sedan", "Ford Taurus"),
  taurusSeats: p("ford-taurus-front-seats", 900, 1200, "Front seats and dashboard of a Ford Taurus", "Ford Taurus front seats"),
  cerato: p("kia-cerato-front", 675, 1200, "White Kia Cerato sedan, front view", "Kia Cerato"),
  lexusFront: p("lexus-es-front", 900, 1200, "Black Lexus ES sedan, front view", "Lexus ES"),
  lexusRear: p("lexus-es-rear", 900, 1200, "Black Lexus ES 300h sedan, rear view", "Lexus ES"),
  lexusSeats: p("lexus-es-rear-seats", 900, 1200, "Tan leather rear seats with a fold-down armrest in a Lexus ES", "Lexus ES rear seats"),
  yukonFront: p("gmc-yukon-front", 900, 1200, "Black GMC Yukon SUV, front view", "GMC Yukon"),
  yukonRear: p("gmc-yukon-rear", 780, 1040, "Rear of a black GMC Yukon SUV", "GMC Yukon"),
  yukonSeats: p("gmc-yukon-second-row", 780, 1040, "Grey leather second-row seats in a GMC Yukon", "GMC Yukon second row"),
  fortunerFront: p("toyota-fortuner-front", 1040, 780, "White Toyota Fortuner SUV, front view, parked by a hotel", "Toyota Fortuner"),
  fortunerSide: p("toyota-fortuner-side", 1040, 780, "White Toyota Fortuner SUV parked beside a hotel entrance", "Toyota Fortuner"),
  staria: p("hyundai-staria-front", 1030, 1200, "Black Hyundai Staria van, front view", "Hyundai Staria"),
  starex: p("hyundai-starex-front", 1080, 930, "Silver Hyundai Starex van, front view, outside a hotel entrance", "Hyundai Starex"),
  vanSeats: p("passenger-van-leather-seats", 1200, 560, "Black leather passenger seats with seat belts inside a van", "Van passenger seats"),
  hiaceFront: p("toyota-hiace-front", 900, 1200, "White Toyota Hiace high-roof van on a road with rocky hills behind", "Toyota Hiace"),
  hiaceRear: p("toyota-hiace-rear", 900, 1200, "Rear of a white Toyota Hiace high-roof van at dusk", "Toyota Hiace"),
  coaster: p("toyota-coaster-front", 900, 1200, "White Toyota Coaster minibus at night, front view", "Toyota Coaster"),
  coasterSeats: p("minibus-passenger-seats", 900, 1200, "Rows of cloth passenger seats with seat belts and curtains inside a minibus", "Minibus seats"),
} as const;

/** The photo on each vehicle card in the fares section (components/RouteFares.tsx). */
export const CLASS_PHOTO: Record<VehicleClass, FleetPhoto> = {
  sedan: FLEET.camryFront,
  suv: FLEET.yukonFront,
  van: FLEET.staria,
  bus: FLEET.coaster,
};

const SEDANS = [FLEET.crownHotel, FLEET.taurusFront, FLEET.lexusFront, FLEET.cerato, FLEET.crownFront, FLEET.camryRear, FLEET.taurusRear, FLEET.camryTeal, FLEET.crownRear, FLEET.lexusRear];
const INSIDE = [FLEET.lexusSeats, FLEET.yukonSeats, FLEET.taurusSeats, FLEET.vanSeats, FLEET.coasterSeats];
const SUVS = [FLEET.fortunerFront, FLEET.yukonRear, FLEET.fortunerSide];
const VANS = [FLEET.hiaceFront, FLEET.starex, FLEET.hiaceRear];

/** Four photos for a route page's car gallery, picked by the page's position so that neighbouring pages show different cars. */
export function galleryFor(i: number): FleetPhoto[] {
  return [SEDANS[i % SEDANS.length], INSIDE[i % INSIDE.length], SUVS[i % SUVS.length], VANS[i % VANS.length]];
}

/** Pages that show the car gallery: the Makkah city-to-city routes, the Dubai to Saudi Arabia routes and the airport pages. */
export const showsFleet = (page: PlacePage) =>
  page.kind === "airport" ||
  (page.kind === "route" && !!page.route && ((page.route.from === "Makkah" && page.path.includes("/routes/makkah-to-")) || (page.route.from === "Dubai" && page.path.includes("/international/dubai-to-"))));

/** A stable number for a page, so each page keeps the same photos from build to build. */
const seed = (s: string) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);

/** The four gallery photos of a route page (also listed in the page schema). */
export const fleetPhotos = (page: PlacePage) => galleryFor(seed(page.path));

