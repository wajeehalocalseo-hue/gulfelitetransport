import { cta, links, ol, p, section, standardTakeaways, table, ul, type Article } from "../types";

/**
 * Figures: the Makkah to Taif route page (src/content/saudi/makkah-routes/specs-1.ts): about 88.8 km by road and about 73 minutes in
 * light traffic (OpenStreetMap routing), King Abdulaziz Road and Prince Sultan Road for about 21 km, then about 60 km on the Al Kara to
 * Al Hada road, ending on King Faisal Road in Taif. Al Hada, Ash Shafa and Al Hawiyah figures come from their own route pages.
 * Vehicles, payment and changes come from src/content/saudi/fares.ts. No fare is quoted.
 */
export const post: Article = {
  slug: "mecca-to-taif-by-taxi-mountain-road-travel-time-and-fare",
  h1: "Mecca to Taif by Taxi: The Mountain Road, Travel Time and How the Fare Works",
  description: "Makkah (Mecca) to Taif by private taxi: about 89 km over the Al Hada mountain road, around 1 hour 15 minutes in light traffic, and how the fare is set.",
  category: "Intercity travel",
  tags: ["Makkah to Taif", "Mecca to Taif", "Taif taxi", "Al Hada road", "Intercity taxi"],
  published: "2027-01-01",
  answer:
    "Makkah (often spelled Mecca) to Taif is about 89 km by road. In light traffic the drive takes around 1 hour 15 minutes. Most of it is on the Al Kara to Al Hada mountain road, which climbs from the Makkah basin to the Taif plateau. A private taxi charges one fare for the whole car, agreed with you on WhatsApp before the trip, and you pay the driver in cash.",
  sections: [
    section(
      "names",
      "Mecca or Makkah: the same trip",
      p("Mecca and Makkah are two English spellings of the same city. Road signs and official names in Saudi Arabia use Makkah, and many travellers search for Mecca. Whichever spelling you use, the journey to Taif is the same road and the same booking."),
      p("Taif sits high in the Hijaz mountains east of Makkah. Families often go up for cooler air, gardens and a break after Umrah, and many people travel the other way, from Taif down to Makkah for prayers. A private taxi covers both directions."),
    ),
    section(
      "road",
      "The road from Makkah to Taif",
      p("Routing data leaves central Makkah on King Abdulaziz Road and then follows Prince Sultan Road for about 21 km. From there the climb starts on the Al Kara to Al Hada road, which carries about 60 km of the trip. The route ends on King Faisal Road in Taif."),
      p("The mountain road is steep and winding in places. Fog and rain are common on the upper part, and traffic builds at weekends and in holidays. So the driver sets the pace for the conditions, and a pickup window is more realistic than a fixed minute."),
      table(
        ["Part of the trip", "What to expect"],
        [
          ["Makkah streets", "King Abdulaziz Road and Prince Sultan Road, about 21 km"],
          ["The climb", "The Al Kara to Al Hada road, about 60 km, steep and winding in places"],
          ["Arriving in Taif", "King Faisal Road, then your hotel, home or landmark"],
        ],
        { note: "From OpenStreetMap routing between the two city centres. Your exact route depends on your pickup and drop-off." },
      ),
    ),
    section(
      "time",
      "How long does it take?",
      p("About 1 hour 15 minutes in light traffic for the 89 km between the two centres. This is not a promised time. The climb is slower than the descent, and fog, rain, prayer-time traffic and busy weekends all add to it."),
      p("If you are going past Taif to the mountain areas, the figures change. From Makkah, Al Hada is about 70 km, Ash Shafa about 117 km and Al Hawiyah about 109 km by road."),
      links(
        { name: "Makkah to Taif taxi", href: "/taxi-saudi-arabia/routes/makkah-to-taif", note: "Both directions, with the fare cards and the booking buttons" },
        { name: "Makkah to Hada taxi", href: "/taxi-saudi-arabia/routes/makkah-to-hada", note: "About 70 km, at the top of the climb" },
        { name: "Makkah to Ash Shafa taxi", href: "/taxi-saudi-arabia/routes/makkah-to-ash-shafa", note: "About 117 km, south of Taif" },
        { name: "Makkah to Al Hawiyah taxi", href: "/taxi-saudi-arabia/routes/makkah-to-al-hawiyah", note: "About 109 km, north of Taif" },
      ),
    ),
    cta("Going from Makkah to Taif?", "Send your pickup in Makkah, your drop-off in Taif, the date and the number of people and bags on WhatsApp. We confirm the car and the fare before you travel."),
    section(
      "fare",
      "How the Makkah to Taif taxi fare is set",
      p("The fare is for the car, not for each person. Everyone in the vehicle travels on one fare, and it is agreed with you before the trip. We do not publish a fixed price because the fare depends on a few things you tell us."),
      ul(
        { title: "The car you need", text: "A sedan for up to four passengers, an SUV such as the GMC Yukon or Toyota Fortuner for up to six, a van such as the Hyundai Staria, Starex or Toyota Hiace for larger families, or a Toyota Coaster for a group." },
        { title: "Your exact addresses", text: "A hotel near the Haram, a district on the edge of Makkah, or a place past Taif such as Al Hada changes the distance." },
        { title: "One way or return", text: "A same-day return with waiting time is planned differently from a one-way ride." },
        { title: "The date and time", text: "Weekends, holidays and the Umrah and Hajj seasons are busier." },
      ),
      p("You pay the driver in cash. Changes and cancellations are free if you tell us before the pickup time."),
    ),
    section(
      "book",
      "How to book, step by step",
      ol(
        { title: "Choose the direction", text: "Makkah to Taif, Taif to Makkah, or both on the same day." },
        { title: "Send both addresses", text: "The hotel, tower or district in Makkah and the hotel, neighbourhood or landmark in Taif, or a map pin." },
        { title: "Say who is travelling", text: "Adults, children and large bags, and whether you need a child seat. This decides the car." },
        { title: "Agree the fare", text: "We reply on WhatsApp with the car and the fare. Nothing is booked until you say yes." },
      ),
    ),
    section(
      "notes",
      "Good to know before you go",
      ul(
        { title: "Pickup near the Haram", text: "Vehicle access around the Haram is controlled, so the meeting point in Makkah is agreed with you in advance." },
        { title: "Entry to Makkah", text: "Entry to Makkah is for Muslims only. This is the traveller's responsibility." },
        { title: "Cooler weather", text: "Taif is noticeably cooler than Makkah, especially in the evening. Keep a light jacket in your bag." },
        { title: "Motion on the climb", text: "The road has many bends. If someone in your group feels car sick, tell the driver, and plan a short stop." },
      ),
    ),
  ],
  faq: [
    { q: "How far is Mecca from Taif by road?", a: "About 89 km between the two city centres, by the Al Kara to Al Hada mountain road." },
    { q: "How long is the drive from Makkah to Taif?", a: "Around 1 hour 15 minutes in light traffic. Fog, rain and busy weekends can make it longer, so it is not a promised time." },
    { q: "Is the Makkah to Taif taxi fare per person?", a: "No. One fare covers the whole car, and it is agreed with you before the trip." },
    { q: "Can I book a return taxi from Taif to Makkah?", a: "Yes. Ask for both rides in one message, with a pickup window for the return." },
    { q: "How do I pay for the taxi?", a: "You pay the driver in cash. Changes and cancellations are free if you tell us before the pickup time." },
  ],
  takeaways: standardTakeaways("What is confirmed with you before a Makkah to Taif ride:"),
};
