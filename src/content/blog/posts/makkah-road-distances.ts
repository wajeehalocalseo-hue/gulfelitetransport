import { cta, p, section, standardTakeaways, table, ul, type Article } from "../types";

/**
 * Figures: the km and light-traffic minutes of each Makkah route page (src/content/saudi/makkah-routes/specs-*.ts), from OpenStreetMap
 * routing between the centre of Makkah and the centre of each place. They are estimates, not promised journey times.
 */
const R: [string, string, number, number][] = [
  ["Al Jumum", "al-jumum", 31.6, 27],
  ["Bahrah", "bahrah", 46.7, 37],
  ["Hada", "hada", 70.1, 58],
  ["Jeddah", "jeddah", 88.7, 65],
  ["Taif", "taif", 88.8, 73],
  ["Al Hawiyah", "al-hawiyah", 109.4, 80],
  ["Ash Shafa", "ash-shafa", 117.2, 98],
  ["Khulais", "khulais", 126.2, 88],
  ["Dhahban", "dhahban", 126.6, 91],
  ["Thuwal", "thuwal", 145.4, 95],
  ["Qiya", "qiya", 161.5, 124],
  ["Al Kamil", "al-kamil", 161.6, 143],
  ["Maysan", "maysan", 191.3, 163],
  ["Al Lith", "al-lith", 202.1, 146],
  ["Rabigh", "rabigh", 206.5, 135],
  ["Turbah", "turbah", 245, 176],
  ["Adham", "adham", 276.8, 257],
  ["Al Muwayh", "al-muwayh", 280.8, 197],
  ["Khurma", "khurma", 316, 225],
  ["Al Qunfudhah", "al-qunfudhah", 358, 250],
  ["Hali", "hali", 430.4, 299],
  ["Ranyah", "ranyah", 449.4, 318],
];

const time = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`);

export const post: Article = {
  slug: "makkah-to-nearby-cities-road-distance-and-driving-time",
  h1: "Makkah to Nearby Cities and Towns: Road Distance and Driving Time",
  description: "Road distance and light-traffic driving time from Makkah (Mecca) to Jeddah, Taif, Rabigh, Al Lith, Al Qunfudhah and 17 more towns, in one table.",
  category: "Intercity travel",
  tags: ["Makkah", "Mecca", "Road distance", "Driving time", "Makkah Region"],
  published: "2027-01-01",
  answer:
    "From Makkah, Jeddah and Taif are each about 89 km by road, roughly 1 hour to 1 hour 15 minutes in light traffic. Al Jumum (about 32 km) and Bahrah (about 47 km) are the closest towns in the table. Ranyah (about 449 km) and Hali (about 430 km) are the farthest, at around 5 hours each.",
  sections: [
    section(
      "table",
      "Distance and driving time from Makkah",
      p("The table lists 22 cities and towns that people travel to from Makkah by private taxi, sorted by road distance. Each figure is measured by road from the centre of Makkah to the centre of the destination, with the time for light traffic. Click a place to open its taxi page, which covers both directions."),
      table(
        ["Destination", "Road distance", "Light-traffic drive"],
        R.map(([n, , km, m]) => [`Makkah to ${n}`, `about ${Math.round(km)} km`, time(m)]),
        { hrefs: R.map(([, id]) => `/taxi-saudi-arabia/routes/makkah-to-${id}`), note: "Estimates from OpenStreetMap routing between the two centres. Traffic, weather, prayer times and your exact addresses change the real figure." },
      ),
    ),
    section(
      "groups",
      "Short, medium and long trips",
      ul(
        { title: "Under an hour", text: "Al Jumum, Bahrah and Hada. These are easy trips out and back on the same day." },
        { title: "One to two hours", text: "Jeddah, Taif, Al Hawiyah, Ash Shafa, Khulais, Dhahban and Thuwal. Jeddah is on the Route 40 expressway, and Taif and Hada are reached by the mountain road." },
        { title: "Two to three and a half hours", text: "Qiya, Al Kamil, Maysan, Al Lith, Rabigh, Turbah and Al Muwayh. Plan a rest stop on the way." },
        { title: "Three and a half hours or more", text: "Khurma, Adham, Al Qunfudhah, Hali and Ranyah. These are long drives, so an early start and a stop are sensible." },
      ),
      p("Distance alone does not decide the time. Adham is closer than Al Muwayh but takes longer, because the route uses slower roads for much of the way. The Taif side of the Hijaz is steep and winding, and fog can slow it."),
    ),
    cta("Travelling from Makkah?", "Send your pickup, your destination, the date and the number of people and bags on WhatsApp. We confirm the car and the fare before you travel."),
    section(
      "fare",
      "What this means for the fare",
      p("A private taxi charges one fare for the whole car, not per person. The distance in the table is a starting point, but the fare also depends on the car you need, your exact addresses, whether you want a return, and the date. It is agreed with you before the trip, and you pay the driver in cash."),
      p("For up to four people a sedan such as the Toyota Camry is usual. An SUV such as the GMC Yukon or Toyota Fortuner takes up to six with more room for bags, and vans such as the Hyundai Staria or Toyota Hiace suit larger families. A Toyota Coaster carries a group."),
    ),
    section(
      "tips",
      "Tips for trips from Makkah",
      ul(
        { title: "Agree the meeting point near the Haram", text: "Vehicle access around the Haram is controlled, so the pickup point in Makkah is agreed with you in advance." },
        { title: "Allow for prayer times and seasons", text: "Traffic builds around prayer times, in Ramadan and in the Hajj season. Leave extra time if you have a flight or an appointment." },
        { title: "Going to Madinah?", text: "The Makkah to Madinah trip is a longer journey with its own page: see the Makkah to Madinah taxi page for details." },
        { title: "Entry to Makkah", text: "Entry to Makkah is for Muslims only. This is the traveller's responsibility." },
      ),
    ),
  ],
  faq: [
    { q: "How far is Jeddah from Makkah by road?", a: "About 89 km between the two city centres, around 1 hour 5 minutes in light traffic." },
    { q: "How far is Taif from Makkah?", a: "About 89 km by the mountain road, around 1 hour 15 minutes in light traffic." },
    { q: "Which town in the table is closest to Makkah?", a: "Al Jumum, about 32 km by road, followed by Bahrah at about 47 km." },
    { q: "Are these driving times guaranteed?", a: "No. They are light-traffic estimates. Traffic, weather, prayer times and your exact addresses change the real time." },
  ],
  takeaways: standardTakeaways("What is confirmed with you before a trip from Makkah:"),
};
