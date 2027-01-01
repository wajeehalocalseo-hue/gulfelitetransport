import Image from "next/image";
import { fleetPhotos, showsFleet } from "@/content/saudi/fleet";
import type { PlacePage } from "@/content/saudi/types";

/**
 * Photos of the owner's own cars (plates blurred) on a route page, with a short paragraph on choosing the vehicle.
 * The vehicle cards in the fares section show the Camry, Yukon, Staria and Coaster, so the gallery uses the other photos.
 */
export default function RouteFleet({ page }: { page: PlacePage }) {
  if (!showsFleet(page)) return null;
  const airport = page.kind === "airport";
  if (!airport && !page.route) return null;
  const from = page.route?.from ?? "";
  const to = page.route?.to ?? "";
  const trip = airport ? `${page.h1.replace(/ Taxi( Service)?$/, "")} transfers` : `the ${from} to ${to} trip`;
  const photos = fleetPhotos(page);
  return (
    <section aria-labelledby="fleet-title" className="bg-white py-14">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="fleet-title" className="text-2xl font-bold text-navy sm:text-3xl">
          Cars for {trip}
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted">
          These are photos of cars our drivers use. A sedan such as the Camry, Crown, Taurus, Cerato or Lexus takes up to four passengers. The GMC Yukon and
          Toyota Fortuner take up to six with more room for bags. For a larger family or a group, the Staria, Starex and Hiace vans and the Coaster minibus
          carry more people and luggage. Tell us how many people and bags are travelling{airport ? "" : ` from ${from} to ${to}`}, and we suggest the right car before you book.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {photos.map((ph) => (
            <li key={ph.file}>
              <figure className="overflow-hidden rounded-2xl border border-black/5 bg-surface">
                <div className="relative aspect-[4/5]">
                  <Image src={ph.file} alt={ph.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="px-4 py-3 text-sm font-semibold text-navy">{ph.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
