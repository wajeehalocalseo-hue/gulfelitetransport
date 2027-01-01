import Image from "next/image";
import { whatsappUrl } from "@/lib/site";
import { CLASS_PHOTO } from "@/content/saudi/fleet";
import { CHANGE_NOTE, PAYMENT_NOTE, ROUTE_FARES, VEHICLE_CLASSES, fareFaqs } from "@/content/saudi/fares";
import type { PlacePage } from "@/content/saudi/types";
import FaqList from "./Faq";

const routeId = (path: string) => path.split("/").pop() ?? "";

/**
 * Fares and vehicles for a city-to-city route page: one card per vehicle class with its seats and the owner's "from" fare
 * (or "fare on request"), how the fare works, payment, changes, and the fare questions. Shown on every page of kind "route".
 */
export default function RouteFares({ page }: { page: PlacePage }) {
  if (page.kind !== "route" || !page.route) return null;
  const { from, to } = page.route;
  const fares = ROUTE_FARES[routeId(page.path)] ?? {};
  const hasFare = Object.keys(fares).length > 0;
  const faqs = fareFaqs(from, to, hasFare);

  return (
    <section id="fares" aria-labelledby="fares-title" className="border-b border-navy/10 bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <p className="text-sm font-bold uppercase tracking-wider text-accent">Fares and vehicles</p>
        <h2 id="fares-title" className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
          {from} to {to} taxi fare
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
          One fare per car, not per person, for a one-way private ride from your door in {from} to your address in {to}.
          {hasFare ? " The prices below are starting fares." : ""} Tell us the date, the passengers and the bags, and we confirm the vehicle and the fare with you on WhatsApp before you travel.
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VEHICLE_CLASSES.map((c) => {
            const price = fares[c.id];
            const msg = `Hello, I would like a ${c.name.toLowerCase()} from ${from} to ${to}. Date:  Time:  Passengers:  Bags: `;
            return (
              <li key={c.id} className="flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm">
                <div className="relative aspect-[4/3] bg-navy/5">
                  <Image src={CLASS_PHOTO[c.id].file} alt={CLASS_PHOTO[c.id].alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-extrabold text-navy">{c.name}</h3>
                <p className="mt-1 text-sm font-semibold text-accent">{c.seats}</p>
                <p className="mt-4 text-sm leading-6 text-muted">{c.vehicles.map((v) => (c.vehicles.length > 1 && c.id === "van" ? `${v.name} (${v.seats - 1})` : v.name)).join(", ")}</p>
                <p className="mt-auto pt-5 text-navy">
                  {price ? (
                    <>
                      <span className="text-sm text-muted">From </span>
                      <span className="text-2xl font-extrabold">{price.toLocaleString("en-US")} SAR</span>
                      <span className="block text-xs text-muted">one way, per car</span>
                    </>
                  ) : (
                    <span className="text-base font-bold">Fare on request</span>
                  )}
                </p>
                <a
                  href={whatsappUrl(msg) ?? "/book"}
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-accent hover:text-navy"
                >
                  {price ? `Book the ${c.name.toLowerCase()}` : "Ask for the fare"}
                </a>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <p className="rounded-2xl bg-white p-5 leading-7 text-navy ring-1 ring-navy/10">
            <strong className="block">One fare per car</strong>
            Everyone in the vehicle travels on one fare, agreed before the trip.
          </p>
          <p className="rounded-2xl bg-white p-5 leading-7 text-navy ring-1 ring-navy/10">
            <strong className="block">Payment</strong>
            {PAYMENT_NOTE}
          </p>
          <p className="rounded-2xl bg-white p-5 leading-7 text-navy ring-1 ring-navy/10">
            <strong className="block">Changes</strong>
            {CHANGE_NOTE}
          </p>
        </div>

        <h3 className="mt-12 text-2xl font-extrabold text-navy">Fare and booking questions</h3>
        <div className="mt-4">
          <FaqList items={faqs} />
        </div>
      </div>
    </section>
  );
}
