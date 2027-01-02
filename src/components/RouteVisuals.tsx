import ImageSlot from "./ImageSlot";
import type { PlacePage } from "@/content/saudi/types";

/** Rich layouts that only hold landmark photos, with no route map of their own. */
const PHOTO_ONLY = new Set(["abha", "albaha", "ahsa", "kharj", "khobar", "alula", "arar", "qassim", "dhahran", "hafar", "hail", "jazan", "jubail", "najran", "sakaka", "tabuk", "taif", "yanbu"]);

/**
 * Route maps for the city-to-city pages that have no route map of their own: the plain route layout and the
 * rich layouts that only hold landmark photos. Four images from public/images/routes/<route id>/: the road route, a journey diagram, where the destination is
 * in Saudi Arabia, and a route facts card. The files and their alt text (alt.json) are generated from OpenStreetMap
 * road routing and the page's own facts.
 */
export default function RouteVisuals({ page }: { page: PlacePage }) {
  const variant = page.landing?.rich?.variant;
  if (page.kind !== "route" || !page.route || page.town || (variant && !PHOTO_ONLY.has(variant))) return null;
  const { from, to, km } = page.route;
  const folder = page.path.split("/").pop() ?? "";
  const origin = from.toLowerCase().replace(/[^a-z]+/g, "-");
  const dist = `about ${Math.round(km).toLocaleString("en-US")} km`;
  return (
    <section aria-labelledby="route-map-title" className="bg-surface py-14">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="route-map-title" className="text-2xl font-bold text-navy sm:text-3xl">
          {from} to {to} route map
        </h2>
        <p className="mt-3 max-w-3xl text-muted">
          The road from {from} to {to} is {dist}. The map below follows the road the drivers normally take, and the diagram under it
          shows the trip from pickup to drop-off. The same road is used for the return trip from {to} to {from}.
        </p>
        <figure className="mt-8 overflow-hidden rounded-2xl border border-black/5 bg-white">
          <ImageSlot folder={folder} slot="hero" alt={`Route map from ${from} to ${to}, ${dist} by road`} label={`Route map: ${from} to ${to}`} width={1200} height={520} sizes="(min-width: 1152px) 1152px, 100vw" />
        </figure>
        <figure className="mt-6 overflow-hidden rounded-2xl border border-black/5 bg-white">
          <ImageSlot folder={folder} slot="highway" alt={`Journey diagram from ${from} to ${to}`} label={`Journey: ${from} to ${to}`} width={1200} height={300} sizes="(min-width: 1152px) 1152px, 100vw" />
        </figure>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border border-black/5 bg-white">
            <ImageSlot folder={folder} slot="destination" alt={`Map of Saudi Arabia showing where ${to} is`} label={`Where ${to} is`} width={640} height={520} sizes="(min-width: 768px) 50vw, 100vw" />
          </figure>
          <figure className="overflow-hidden rounded-2xl border border-black/5 bg-white">
            <ImageSlot folder={folder} slot={origin} alt={`${from} to ${to} route facts`} label={`Route facts: ${from} to ${to}`} width={640} height={520} sizes="(min-width: 768px) 50vw, 100vw" />
          </figure>
        </div>
      </div>
    </section>
  );
}
