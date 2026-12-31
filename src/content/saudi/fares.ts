/**
 * Fares and vehicles shown on every city-to-city route page (components/RouteFares.tsx).
 *
 * Everything here comes from the owner:
 *  - the vehicles and their seats (owner's list, 31 December 2026; seats as the owner gave them),
 *  - payment by cash to the driver, and free changes or cancellation before the pickup time,
 *  - fares: one-way, per car, "from" prices. A route with no price here shows "fare on request".
 * Do not add a price, a vehicle or a rule that the owner has not given.
 */

export type VehicleClass = "sedan" | "suv" | "van" | "bus";

export const VEHICLE_CLASSES: { id: VehicleClass; name: string; seats: string; vehicles: { name: string; seats: number }[] }[] = [
  {
    id: "sedan",
    name: "Sedan",
    seats: "5-seater",
    vehicles: [
      { name: "Toyota Camry 2026", seats: 5 },
      { name: "Kia Cerato", seats: 5 },
      { name: "Toyota Crown", seats: 5 },
      { name: "Ford Taurus", seats: 5 },
      { name: "Lexus", seats: 5 },
    ],
  },
  {
    id: "suv",
    name: "SUV",
    seats: "7-seater",
    vehicles: [
      { name: "GMC Yukon XL", seats: 7 },
      { name: "Toyota Fortuner", seats: 7 },
    ],
  },
  {
    id: "van",
    name: "Family van",
    seats: "9 to 12 seats",
    vehicles: [
      { name: "Hyundai Staria", seats: 9 },
      { name: "Hyundai Starex", seats: 10 },
      { name: "Toyota Hiace", seats: 12 },
    ],
  },
  {
    id: "bus",
    name: "Minibus",
    seats: "18-seater",
    vehicles: [{ name: "Toyota Coaster", seats: 18 }],
  },
];

/**
 * One-way "from" fares in SAR per car, by route id (the last part of the route URL, for example "riyadh-to-jeddah").
 * Only the owner's prices go here. A missing class shows "on request".
 */
export const ROUTE_FARES: Record<string, Partial<Record<VehicleClass, number>>> = {};

export const PAYMENT_NOTE = "Pay the driver in cash.";
export const CHANGE_NOTE = "Changes and cancellations are free if you tell us before the pickup time.";

/** Questions added to the FAQ of every route page (shown on the page and in its FAQPage data). */
export function fareFaqs(from: string, to: string, hasFare: boolean) {
  return [
    {
      q: `Is the ${from} to ${to} fare per person or per car?`,
      a: `Per car. The fare is for the whole vehicle and everyone travelling in it, one way, and it is agreed with you before you travel.${hasFare ? " The prices on this page are starting fares for each type of vehicle." : ""}`,
    },
    {
      q: "Which vehicles can I choose?",
      a: `Sedans (Toyota Camry 2026, Kia Cerato, Toyota Crown, Ford Taurus, Lexus), 7-seat SUVs (GMC Yukon XL, Toyota Fortuner), family vans (Hyundai Staria, Hyundai Starex, Toyota Hiace) and an 18-seat Toyota Coaster. Tell us how many people and bags are travelling and we confirm the right vehicle.`,
    },
    { q: "How do I pay?", a: `${PAYMENT_NOTE} The fare is agreed with you on WhatsApp before the trip.` },
    { q: "Can I change or cancel my booking?", a: `Yes. ${CHANGE_NOTE}` },
  ];
}
