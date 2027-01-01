import drivesJson from "./airport-drives.json";
import { fmtMin } from "./riyadh-districts";
import type { Faq, PlacePage, Section } from "./types";

/**
 * The hand-written airport pages (every airport except RUH, which has its own file: district-rich/airport-ruh.ts).
 * build.ts airportPages() uses this content when an airport has an entry here.
 *
 * SOURCES (reviewed 1-2 January 2027):
 *  - Airport names, Arabic names, IATA and ICAO codes, coordinates and Wikidata ids: Wikidata.
 *  - Airport facts (opening years, terminals, renamings, passenger figures): the English Wikipedia article of each airport.
 *  - Road distance, light-traffic driving time and the roads named in the directions: OpenStreetMap routing (OSRM) from the
 *    airport's coordinates to each destination (airport-drives.json). They are estimates, never promised journey times.
 *  - Company facts (vehicles and seats, cash to the driver, free changes before pickup, open 24 hours, WhatsApp): the owner (fares.ts, site.ts).
 * NOT stated on purpose: fares, terminal allocation by airline, kerb or pickup zones, parking rules, meet-and-greet, flight tracking,
 * fixed waiting time, airport permits, security events. Each is agreed with the traveller for the request, or left out.
 * One primary keyword per page ("<City> Airport Taxi"), in the title, H1, lead and description. The Umrah pages own
 * "Jeddah airport to Makkah" and "Madinah airport to hotel"; these pages link to them instead of competing.
 */

type Drive = { km: number; min: number };
const DRIVES = drivesJson as Record<string, Record<string, Drive | null>>;

export type AirportRich = {
  code: string;
  keyword: string;
  /** Official and common names, for the Airport entity in the page schema. */
  altNames: string[];
  ar: string;
  icao: string;
  wiki: string;
  wikidata: string;
  lat: number;
  lng: number;
  title: string;
  description: string;
  lead: string;
  /** The place most people ride to, and its key in airport-drives.json. */
  main: { key: string; name: string };
  location: string;
  about: string[];
  arrivals: string[];
  departures: string[];
  onward: { h2: string; paragraphs: string[] };
  drives: { key: string; name: string; href?: string }[];
  directions: string;
  mapGroups: { title: string; links: string[] }[];
  mapArea: string;
  links: { name: string; href: string; note: string }[];
  faq: Faq[];
};

const d = (code: string, key: string): Drive => {
  const v = DRIVES[code]?.[key];
  if (!v) throw new Error(`airport-drives.json has no drive ${code} -> ${key}`);
  return v;
};
/** "about 26 km by road, around 25 min" */
export const drive = (code: string, key: string) => {
  const v = d(code, key);
  return `about ${v.km} km by road, around ${fmtMin(v.min)} in light traffic`;
};
const km = (code: string, key: string) => `about ${d(code, key).km} km`;
const mins = (code: string, key: string) => `around ${fmtMin(d(code, key).min)}`;

const PAY = "You pay the driver in cash, and the fare is agreed on WhatsApp before the trip. Changes and cancellations are free if you tell us before the pickup time. We take requests 24 hours a day, 7 days a week.";

const sharedFaq = (name: string, code: string): Faq[] => [
  { q: `How do I book a taxi at ${name}?`, a: `Message us on WhatsApp or use the booking form. Send your flight number, the date and landing or departure time, your pickup point or destination and the number of passengers and bags. We confirm the vehicle, driver and fare before you commit.` },
  { q: "Which cars can I choose?", a: "Sedans for up to 4 passengers (Toyota Camry, Toyota Crown, Ford Taurus, Kia Cerato, Lexus), SUVs for up to 6 (GMC Yukon XL, Toyota Fortuner), vans for 8 to 11 (Hyundai Staria, Hyundai Starex, Toyota Hiace) and a Toyota Coaster minibus for up to 17." },
  { q: `Is the ${code} airport fare per person or per car?`, a: "Per car. One fare covers the whole vehicle and everyone in it, and it is agreed with you before you travel. You pay the driver in cash." },
  { q: "What if my flight is delayed or I need to change the booking?", a: "Send us your flight number and tell us as early as you can. Changes and cancellations are free before the pickup time, and how a delay is handled is agreed with you for the request. We do not promise flight tracking or a fixed waiting time." },
];

export const AIRPORT_RICH: Record<string, AirportRich> = {
  // ---------------------------------------------------------------- Jeddah
  "king-abdulaziz-international-airport": {
    code: "JED",
    keyword: "Jeddah Airport Taxi",
    altNames: ["Jeddah Airport", "Jeddah International Airport", "KAIA", "مطار الملك عبد العزيز الدولي"],
    ar: "مطار الملك عبد العزيز الدولي",
    icao: "OEJN",
    wiki: "King Abdulaziz International Airport",
    wikidata: "Q153592",
    lat: 21.6617,
    lng: 39.173,
    title: "Jeddah Airport Taxi | King Abdulaziz Airport JED to Makkah",
    description: "Jeddah Airport Taxi: private car from King Abdulaziz Airport (JED) to Jeddah, about 26 km, or to Makkah, about 98 km. Sedan, SUV or van. Book on WhatsApp.",
    lead: "Jeddah Airport Taxi from Gulf Elite Transport: a private, pre-booked car between King Abdulaziz International Airport (JED) and your hotel in Jeddah, Makkah, Madinah or Taif, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "jeddah", name: "central Jeddah" },
    location: "north of Jeddah",
    about: [
      "King Abdulaziz International Airport, code JED, is the airport most people mean when they say Jeddah Airport. It lies about 19 km north of the city, on the Red Sea coast, and it serves both Jeddah and Makkah, which has no airport of its own. It opened in 1981 to replace the old Kandara airport in the south of the city, and it is named after King Abdulaziz, the founder of Saudi Arabia.",
      "By passenger numbers it is the busiest airport in the kingdom, partly because of its role in the Hajj and Umrah. It has three passenger terminals, one of them the Hajj Terminal, which handles pilgrim flights in the pilgrimage season, and a station on the Haramain high-speed railway to Makkah and Madinah. It is the main hub of Saudia and a base for flynas and flyadeal.",
      "Because it serves two cities an hour apart, the first question for every ride is where you are going. A ride into Jeddah is a short city trip. A ride to Makkah is an intercity journey of about 98 km to the Haram area, and many travellers land in their ihram and want to go straight to the hotel. This page covers the private car for both, and for longer rides to Madinah, Taif and King Abdullah Economic City.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and the name of your hotel or the address. Tell us which terminal your airline uses if your ticket shows it, and say if you are coming in on a pilgrim flight, because those can use the Hajj Terminal. We plan the pickup around your landing time and agree the meeting point with you; it follows the airport's own rules.",
      "Pilgrims often arrive tired, late at night and with a lot of luggage, including Zamzam on the way home. Give us the number of passengers and suitcases, and we plan a car with enough space, or two cars for a larger group.",
    ],
    departures: [
      "For a flight out of Jeddah, send the flight number, the departure time, your terminal if you know it and the address you leave from. From central Jeddah the airport is about 26 km by road, but the city's traffic changes that a lot at busy hours. From Makkah it is about 98 km, so build in a generous margin and tell us if you need to stop at the Miqat or elsewhere on the way.",
    ],
    onward: {
      h2: "From Jeddah Airport to Makkah, Madinah and Taif",
      paragraphs: [
        `Makkah is the most requested ride from JED. The Masjid al-Haram area is ${drive("JED", "haram")}. Vehicle access near the Haram is controlled, so the drop-off point close to your hotel is agreed in advance. Our Jeddah Airport to Makkah page covers that ride and the big hotels around the Haram in detail.`,
        `Madinah is a long intercity ride: the Prophet's Mosque area is ${drive("JED", "nabawi")}. Taif is ${km("JED", "taif")} away, up the mountain road, and King Abdullah Economic City on the coast is ${km("JED", "kaec")}. Some travellers take the Haramain train from the airport station instead; we arrange the car for those who want a door-to-door ride with their luggage.`,
      ],
    },
    drives: [
      { key: "jeddah", name: "Central Jeddah", href: "/taxi-saudi-arabia/makkah-region/jeddah" },
      { key: "balad", name: "Al-Balad (historic Jeddah)", href: "/taxi-saudi-arabia/makkah-region/jeddah/al-balad" },
      { key: "obhur", name: "Obhur (north Jeddah)", href: "/taxi-saudi-arabia/makkah-region/jeddah/obhur" },
      { key: "haram", name: "Masjid al-Haram, Makkah", href: "/umrah-hajj-taxi/jeddah-airport-to-makkah" },
      { key: "kaec", name: "King Abdullah Economic City" },
      { key: "taif", name: "Taif", href: "/taxi-saudi-arabia/routes/jeddah-to-taif" },
      { key: "nabawi", name: "Prophet's Mosque, Madinah", href: "/umrah-hajj-taxi/jeddah-airport-to-madinah" },
    ],
    directions:
      "Routing data for the drive from the airport into central Jeddah follows Prince Majid Road south for most of the way, then King Abdullah Road and Madinah Road into the centre. For Makkah, the route leaves the airport on Prince Majid Road and Prince Ahmed bin Abdulaziz Road, joins the Jeddah Bypass Highway and then runs east to Makkah, entering the city on King Abdulaziz Road. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your terminal, your hotel and the traffic.",
    mapGroups: [
      { title: "Jeddah", links: ["Al-Balad, Jeddah", "Jeddah Corniche", "Obhur, Jeddah", "King Fahd's Fountain", "Red Sea Mall", "Al Hamra, Jeddah"] },
      { title: "Makkah and beyond", links: ["Masjid al-Haram", "Abraj Al Bait", "Taif", "King Abdullah Economic City", "Al-Masjid an-Nabawi"] },
    ],
    mapArea: "Jeddah, Saudi Arabia",
    links: [
      { name: "Jeddah Airport to Makkah", href: "/umrah-hajj-taxi/jeddah-airport-to-makkah", note: "The ride to the Haram hotels" },
      { name: "Jeddah Airport to Madinah", href: "/umrah-hajj-taxi/jeddah-airport-to-madinah", note: "Long ride to the Prophet's Mosque" },
      { name: "Taxi & Cab Service in Jeddah", href: "/taxi-saudi-arabia/makkah-region/jeddah", note: "City rides and districts" },
      { name: "Taxi & Cab Service in Makkah", href: "/taxi-saudi-arabia/makkah-region/makkah", note: "Rides in and around Makkah" },
      { name: "Makkah to Jeddah taxi", href: "/taxi-saudi-arabia/routes/makkah-to-jeddah", note: "The ride back to Jeddah" },
      { name: "Jeddah to Taif", href: "/taxi-saudi-arabia/routes/jeddah-to-taif", note: "The mountain road" },
      { name: "Umrah & Hajj taxi", href: "/umrah-hajj-taxi", note: "Pilgrim rides and Ziyarat" },
    ],
    faq: [
      { q: "How far is Jeddah Airport from Makkah?", a: `The Masjid al-Haram area is ${drive("JED", "haram")}. Traffic, your terminal and the drop-off point near your hotel change the time, so it is a guide, not a promise.` },
      { q: "How far is Jeddah Airport from the city centre?", a: `Central Jeddah is ${drive("JED", "jeddah")}. Al-Balad, the historic old town, is ${km("JED", "balad")} and Obhur in the north is ${km("JED", "obhur")}.` },
      { q: "Can you take me straight from Jeddah Airport to my hotel in Makkah?", a: "Yes. Send the hotel name with your flight details. Vehicle access near the Haram is controlled, so the nearest practical drop-off point is agreed with you in advance." },
      { q: "Which terminal should I give for my flight?", a: "Give the terminal on your ticket or shown by your airline. Pilgrim flights in the Hajj season can use the Hajj Terminal. If you are not sure, send the airline and flight number and tell us." },
      { q: "Is a car or the Haramain train better from Jeddah Airport to Makkah?", a: "Both serve the trip. The train runs from the airport station to Makkah station, and you still need a ride from the station to your hotel. A private car goes door to door with your luggage, which many families and groups prefer." },
    ],
  },

  // ---------------------------------------------------------------- Madinah
  "prince-mohammad-bin-abdulaziz-international-airport": {
    code: "MED",
    keyword: "Madinah Airport Taxi",
    altNames: ["Madinah Airport", "Medina Airport", "Prince Mohammed bin Abdulaziz Airport", "مطار الأمير محمد بن عبد العزيز الدولي"],
    ar: "مطار الأمير محمد بن عبد العزيز الدولي",
    icao: "OEMA",
    wiki: "Prince Mohammad bin Abdulaziz International Airport",
    wikidata: "Q1205940",
    lat: 24.5517,
    lng: 39.7142,
    title: "Madinah Airport Taxi | Medina Airport MED to Haram Hotels",
    description: "Madinah Airport Taxi: private car from Medina Airport (MED) to the Prophet's Mosque hotels, about 20 km, or on to Makkah. Sedan, SUV or van. Book on WhatsApp.",
    lead: "Madinah Airport Taxi from Gulf Elite Transport: a private, pre-booked car between Prince Mohammad bin Abdulaziz International Airport (MED), also called Medina Airport, and your hotel near the Prophet's Mosque, or on to Makkah, Yanbu and AlUla. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "nabawi", name: "the Prophet's Mosque" },
    location: "north-east of Madinah",
    about: [
      "Prince Mohammad bin Abdulaziz International Airport, code MED, is the airport of Madinah and is usually called Madinah or Medina Airport. It lies north-east of the city and is named after Prince Mohammad bin Abdulaziz, the first governor of Madinah Province. Pilgrims can enter Saudi Arabia here or at Jeddah, and in the Hajj and Umrah seasons the airport also receives charter international flights.",
      "It is one of the busiest airports in the country, with more than 10.9 million passengers in 2024. The current terminal opened in 2015 and was the first commercial airport terminal in the Middle East and North Africa to receive a LEED Gold rating for its environmental design.",
      "Most people who land here are going to a hotel near Al-Masjid an-Nabawi, the Prophet's Mosque. The Central Area around the mosque has controlled roads and heavy foot traffic at prayer times, so the practical drop-off point is agreed in advance. Others continue to Makkah, a long ride of about 458 km, or to Yanbu and AlUla.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and the name of your hotel. Many Madinah hotels share similar names, so the full name and the street or the gate of the mosque nearest to it help. Say how many people and bags are travelling; pilgrims often carry large suitcases and Zamzam bottles.",
      "The pickup point follows the airport's own rules and is agreed with you. If you are landing close to a prayer time, tell us, because roads near the Haram can be closed or crowded for a while.",
    ],
    departures: [
      `For a flight out of Madinah, send the flight number, the departure time and your hotel. The Prophet's Mosque area is ${drive("MED", "nabawi")}, but the slowest part is often leaving the Central Area after a prayer. Leave enough margin and tell us if you are a large group, so we can plan the right car or more than one.`,
    ],
    onward: {
      h2: "From Madinah Airport to Makkah, Yanbu and AlUla",
      paragraphs: [
        `The longest common ride is to Makkah for Umrah: the Masjid al-Haram area is ${drive("MED", "haram")}. Tell us if you need to stop at the Miqat at Dhul Hulaifah on the way. Our Madinah Airport to Makkah page covers that trip in detail.`,
        `Yanbu on the Red Sea coast is ${km("MED", "yanbu")}, and AlUla's old town is ${km("MED", "alulaOld")}, a long drive north. Khaybar is ${km("MED", "khaybar")}. For Ziyarat inside Madinah, Quba Mosque is ${km("MED", "quba")} from the airport and Mount Uhud ${km("MED", "uhud")}.`,
      ],
    },
    drives: [
      { key: "nabawi", name: "Prophet's Mosque (Central Area)", href: "/umrah-hajj-taxi/madinah-airport-to-madinah-hotel" },
      { key: "uhud", name: "Mount Uhud" },
      { key: "quba", name: "Quba Mosque" },
      { key: "khaybar", name: "Khaybar", href: "/taxi-saudi-arabia/routes/madinah-to-khaybar" },
      { key: "yanbu", name: "Yanbu", href: "/taxi-saudi-arabia/routes/madinah-to-yanbu" },
      { key: "alulaOld", name: "AlUla Old Town", href: "/taxi-saudi-arabia/routes/madinah-to-al-ula" },
      { key: "jeddah", name: "Jeddah" },
      { key: "haram", name: "Masjid al-Haram, Makkah", href: "/umrah-hajj-taxi/madinah-airport-to-makkah" },
    ],
    directions:
      "Routing data for the drive from the airport to the Prophet's Mosque follows Airport Road south-west towards the city, then the First Ring Road, King Faisal Road, which circles the Central Area around the mosque. Hotels sit on the streets inside and just outside that ring, and the final approach depends on which gate or hotel you are going to and on the roads open at the time. These roads come from OpenStreetMap routing and are a guide only. Tell us your hotel and we agree the best drop-off point.",
    mapGroups: [
      { title: "Around the Prophet's Mosque", links: ["Al-Masjid an-Nabawi", "Quba Mosque", "Mount Uhud", "Masjid al-Qiblatayn", "Al-Baqi Cemetery"] },
      { title: "Beyond Madinah", links: ["Khaybar", "Yanbu", "AlUla", "Badr, Saudi Arabia"] },
    ],
    mapArea: "Madinah, Saudi Arabia",
    links: [
      { name: "Madinah Airport to Madinah hotel", href: "/umrah-hajj-taxi/madinah-airport-to-madinah-hotel", note: "The ride to the Haram hotels" },
      { name: "Madinah Airport to Makkah", href: "/umrah-hajj-taxi/madinah-airport-to-makkah", note: "The long ride for Umrah" },
      { name: "Madinah Ziyarat rides", href: "/umrah-hajj-taxi/madinah-ziyarat-rides", note: "Quba, Uhud and the historic mosques" },
      { name: "Taxi & Cab Service in Madinah", href: "/taxi-saudi-arabia/madinah-region/madinah", note: "City rides" },
      { name: "Makkah to Madinah taxi", href: "/taxi-saudi-arabia/routes/makkah-to-madinah", note: "Between the two Holy Cities" },
      { name: "Madinah to Yanbu", href: "/taxi-saudi-arabia/routes/madinah-to-yanbu", note: "To the Red Sea coast" },
      { name: "Madinah to AlUla", href: "/taxi-saudi-arabia/routes/madinah-to-al-ula", note: "North to AlUla" },
    ],
    faq: [
      { q: "How far is Madinah Airport from the Prophet's Mosque?", a: `The Central Area around the Prophet's Mosque is ${drive("MED", "nabawi")}. Leaving after a prayer or reaching a hotel on a closed street can take longer.` },
      { q: "Can I go straight from Madinah Airport to Makkah?", a: `Yes. The Masjid al-Haram area is ${drive("MED", "haram")}. Tell us if you want to stop at the Miqat at Dhul Hulaifah, and send your Makkah hotel so the drop-off point can be agreed.` },
      { q: "Is Medina Airport the same as Madinah Airport?", a: "Yes. Medina and Madinah are two spellings of the same city, and its airport's official name is Prince Mohammad bin Abdulaziz International Airport, code MED." },
      { q: "Can you drop me at my hotel door near the Haram?", a: "Roads in the Central Area are controlled and some close at prayer times, so the nearest practical drop-off point is agreed with you in advance." },
    ],
  },

  // ---------------------------------------------------------------- Dammam
  "king-fahd-international-airport": {
    code: "DMM",
    keyword: "Dammam Airport Taxi",
    altNames: ["Dammam Airport", "Dammam International Airport", "King Fahd Airport", "KFIA", "مطار الملك فهد الدولي"],
    ar: "مطار الملك فهد الدولي",
    icao: "OEDF",
    wiki: "King Fahd International Airport",
    wikidata: "Q911155",
    lat: 26.4711,
    lng: 49.7978,
    title: "Dammam Airport Taxi | King Fahd Airport DMM to Khobar",
    description: "Dammam Airport Taxi: private car from King Fahd Airport (DMM) to Dammam, about 37 km, Al Khobar 57 km, Dhahran or Jubail. Sedan, SUV or van. Book on WhatsApp.",
    lead: "Dammam Airport Taxi from Gulf Elite Transport: a private, pre-booked car between King Fahd International Airport (DMM) and Dammam, Al Khobar, Dhahran, Jubail, Qatif and the rest of the Eastern Province, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "dammam", name: "central Dammam" },
    location: "north-west of Dammam",
    about: [
      "King Fahd International Airport, code DMM, is the airport of Dammam and the whole Eastern Province. People call it Dammam Airport or King Fahd Airport. It lies about 31 km north-west of downtown Dammam, well outside the built-up area, so every airport ride is a real drive rather than a short hop. It has handled commercial flights since November 1999 and replaced the old Dhahran airport, which is now an air base.",
      "It is the third-busiest airport in the kingdom, with more than 10 million passengers a year, and a hub for flynas and flyadeal. It has three terminal buildings: the main Passenger Terminal, the Aramco Terminal used only by Saudi Aramco employees on company flights, and the Royal Terminal.",
      "The airport sits between the three cities that make up the Dammam metropolitan area, and many passengers are business travellers and Aramco or industrial staff heading to Dhahran, Al Khobar or Jubail. Tell us which city and which building you are going to, not just 'Dammam'.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and the address or hotel. If you are flying on a Saudi Aramco Aviation flight, tell us, because the Aramco Terminal is separate from the main Passenger Terminal. The pickup point follows the airport's own rules and is agreed with you.",
      "Compound and company addresses often need a gate name and a pass. Send the compound name, the gate and a contact number so the driver is not stopped at the wrong entrance.",
    ],
    departures: [
      `For a flight out of the Eastern Province, send the flight number, the departure time and the address you leave from. Central Dammam is ${drive("DMM", "dammam")}, Al Khobar ${km("DMM", "khobar")} and Jubail ${km("DMM", "jubail")}. Morning and late-afternoon traffic follows office and shift times, so leave a margin.`,
    ],
    onward: {
      h2: "From Dammam Airport to Al Khobar, Dhahran, Jubail and Bahrain",
      paragraphs: [
        `Al Khobar is ${drive("DMM", "khobar")}, and Dhahran ${km("DMM", "dhahran")}. Qatif is ${km("DMM", "qatif")} and Jubail, the industrial city on the coast to the north, ${drive("DMM", "jubail")}.`,
        `The King Fahd Causeway to Bahrain starts ${km("DMM", "causeway")} from the airport. Al Hofuf in Al-Ahsa is ${km("DMM", "hofuf")} and Riyadh ${drive("DMM", "riyadh")}. Crossing to Bahrain needs the right documents for the border; tell us your plans and we confirm what can be arranged.`,
      ],
    },
    drives: [
      { key: "qatif", name: "Qatif", href: "/taxi-saudi-arabia/eastern-province/al-qatif" },
      { key: "dammam", name: "Central Dammam", href: "/taxi-saudi-arabia/eastern-province/dammam" },
      { key: "dhahran", name: "Dhahran", href: "/taxi-saudi-arabia/eastern-province/dhahran" },
      { key: "khobar", name: "Al Khobar", href: "/taxi-saudi-arabia/eastern-province/al-khobar" },
      { key: "jubail", name: "Jubail", href: "/taxi-saudi-arabia/eastern-province/jubail" },
      { key: "causeway", name: "King Fahd Causeway (to Bahrain)" },
      { key: "hofuf", name: "Al Hofuf (Al-Ahsa)", href: "/taxi-saudi-arabia/eastern-province/al-hofuf" },
      { key: "riyadh", name: "Riyadh", href: "/taxi-saudi-arabia/routes/riyadh-to-dammam" },
    ],
    directions:
      "Routing data for the drive from the airport to central Dammam follows Airport Road out of the terminal area and then King Fahd Road for more than 30 km into the city. For Al Khobar, the route stays on King Fahd Road, joins the Dhahran–Jubail Expressway briefly and then follows the Custodian of the Two Holy Mosques Road into Al Khobar. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your address, the compound gate and the traffic at the time.",
    mapGroups: [
      { title: "Dammam metropolitan area", links: ["Dammam Corniche", "Al Khobar Corniche", "Dhahran", "King Abdulaziz Center for World Culture", "Half Moon Bay, Saudi Arabia"] },
      { title: "Further afield", links: ["Jubail", "Qatif", "King Fahd Causeway", "Al Hofuf"] },
    ],
    mapArea: "Eastern Province, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in Dammam", href: "/taxi-saudi-arabia/eastern-province/dammam", note: "City rides" },
      { name: "Taxi & Cab Service in Al Khobar", href: "/taxi-saudi-arabia/eastern-province/al-khobar", note: "City rides" },
      { name: "Taxi & Cab Service in Dhahran", href: "/taxi-saudi-arabia/eastern-province/dhahran", note: "City rides" },
      { name: "Dammam to Jubail", href: "/taxi-saudi-arabia/routes/dammam-to-jubail", note: "Up the coast" },
      { name: "Dammam to Al Hofuf", href: "/taxi-saudi-arabia/routes/dammam-to-al-hofuf", note: "To Al-Ahsa" },
      { name: "Riyadh to Dammam", href: "/taxi-saudi-arabia/routes/riyadh-to-dammam", note: "To the capital" },
    ],
    faq: [
      { q: "How far is Dammam Airport from Al Khobar?", a: `Al Khobar is ${drive("DMM", "khobar")}. Dhahran is ${km("DMM", "dhahran")} and central Dammam ${km("DMM", "dammam")}.` },
      { q: "How far is King Fahd International Airport from Dammam city?", a: `The airport is about 31 km north-west of downtown Dammam in a straight line, and ${km("DMM", "dammam")} by road, ${mins("DMM", "dammam")} in light traffic.` },
      { q: "Can you pick me up from the Aramco Terminal?", a: "Tell us if you are flying with Saudi Aramco Aviation, because the Aramco Terminal is separate from the main Passenger Terminal. The pickup point is agreed with you for the request." },
      { q: "Can I take a taxi from Dammam Airport to Bahrain?", a: `The King Fahd Causeway starts ${km("DMM", "causeway")} from the airport. A cross-border ride needs the right documents for the car and the passengers, so tell us your plans and we confirm what can be arranged.` },
    ],
  },

  // ---------------------------------------------------------------- Taif
  "taif-international-airport": {
    code: "TIF",
    keyword: "Taif Airport Taxi",
    altNames: ["Taif Airport", "Taif Regional Airport", "مطار الطائف الدولي"],
    ar: "مطار الطائف الدولي",
    icao: "OETF",
    wiki: "Taif International Airport",
    wikidata: "Q2876136",
    lat: 21.4833,
    lng: 40.5444,
    title: "Taif Airport Taxi | Taif Airport TIF to Taif and Makkah",
    description: "Taif Airport Taxi: private car from Taif International Airport (TIF) to Taif, about 30 km, Al Hada or Makkah, 113 km. Sedan, SUV or van. Book on WhatsApp.",
    lead: "Taif Airport Taxi from Gulf Elite Transport: a private, pre-booked car between Taif International Airport (TIF) and Taif, Al Hada, Makkah and Jeddah, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "taif", name: "central Taif" },
    location: "north-east of Taif",
    about: [
      "Taif International Airport, code TIF, serves the mountain city of Taif. It was a regional airport until 2009, when international airlines were allowed to fly there to take pressure off the kingdom's main airports. It has a place in Saudi aviation history: it is where the plane of King Abdulaziz, the founder of the kingdom, first landed.",
      "The airport lies outside the city, and the drive into central Taif is about 30 km. For Umrah travellers it is a smaller alternative to Jeddah: the Masjid al-Haram area in Makkah is about 113 km away by road, down the escarpment.",
      "Taif itself sits high on the Sarawat mountains, with a cooler climate than the coast, rose farms and the Al Hada and Al Shafa areas above the city. Many arrivals are summer visitors and families going to hotels and chalets there.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and the hotel, chalet or address. Chalets in Al Hada and Al Shafa are often found by a map pin rather than a street name, so send the pin. The pickup point follows the airport's own rules and is agreed with you.",
    ],
    departures: [
      `For a flight out of Taif, send the flight number, the departure time and your pickup address. Central Taif is ${drive("TIF", "taif")}. If you are coming from Makkah, the airport is ${km("TIF", "haram")} from the Haram area, ${mins("TIF", "haram")} in light traffic, so leave a generous margin.`,
    ],
    onward: {
      h2: "From Taif Airport to Makkah, Al Hada and Jeddah",
      paragraphs: [
        `For Umrah, the Masjid al-Haram area is ${drive("TIF", "haram")}. The Miqat for travellers coming from Taif is at As-Sayl al-Kabir (Qarn al-Manazil); tell us if you want to stop there. Our Umrah pages cover the ride from Taif Airport to the main Makkah hotels.`,
        `Al Hada, at the top of the mountain road, is ${km("TIF", "hada")} from the airport. Jeddah is ${km("TIF", "jeddah")} and Al Bahah, to the south, ${km("TIF", "bahah")}.`,
      ],
    },
    drives: [
      { key: "taif", name: "Central Taif", href: "/taxi-saudi-arabia/makkah-region/taif" },
      { key: "hada", name: "Al Hada" },
      { key: "haram", name: "Masjid al-Haram, Makkah", href: "/umrah-hajj-taxi/taif-airport-to-makkah-clock-royal-tower-fairmont" },
      { key: "jeddah", name: "Jeddah", href: "/taxi-saudi-arabia/routes/jeddah-to-taif" },
      { key: "bahah", name: "Al Bahah" },
    ],
    directions:
      "Routing data for the drive from the airport into central Taif follows Airport Road for about 25 km into the city. For Makkah, the route leaves on Airport Road, then follows the Makkah Road west for more than 80 km, down from the mountains, and enters Makkah on King Faisal Road and King Abdulaziz Road. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your hotel, the time of day and the traffic.",
    mapGroups: [
      { title: "Taif", links: ["Al Hada", "Al Shafa, Taif", "Shubra Palace", "Al Rudaf Park", "Souq Okaz"] },
      { title: "Beyond Taif", links: ["Masjid al-Haram", "Qarn al-Manazil", "Jeddah", "Al Bahah"] },
    ],
    mapArea: "Taif, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in Taif", href: "/taxi-saudi-arabia/makkah-region/taif", note: "City rides" },
      { name: "Makkah to Taif taxi", href: "/taxi-saudi-arabia/routes/makkah-to-taif", note: "The mountain road" },
      { name: "Jeddah to Taif", href: "/taxi-saudi-arabia/routes/jeddah-to-taif", note: "From the coast" },
      { name: "Taif Airport to Makkah Clock Royal Tower", href: "/umrah-hajj-taxi/taif-airport-to-makkah-clock-royal-tower-fairmont", note: "Umrah hotel ride" },
      { name: "Riyadh to Taif", href: "/taxi-saudi-arabia/routes/riyadh-to-taif", note: "From the capital" },
    ],
    faq: [
      { q: "How far is Taif Airport from the city?", a: `Central Taif is ${drive("TIF", "taif")}.` },
      { q: "How far is Taif Airport from Makkah?", a: `The Masjid al-Haram area is ${drive("TIF", "haram")}, down the mountain road. Traffic in Makkah and the drop-off point near your hotel change the time.` },
      { q: "Can I land at Taif for Umrah?", a: "Yes, if your flight lands there. We can drive you from Taif Airport to your Makkah hotel, with a stop at the Miqat at As-Sayl al-Kabir if you need it." },
    ],
  },

  // ---------------------------------------------------------------- Yanbu
  "prince-abdulmohsen-bin-abdulaziz-international-airport": {
    code: "YNB",
    keyword: "Yanbu Airport Taxi",
    altNames: ["Yanbu Airport", "Prince Abdulmohsin bin Abdulaziz Airport", "مطار الأمير عبد المحسن بن عبد العزيز"],
    ar: "مطار الأمير عبد المحسن بن عبد العزيز",
    icao: "OEYN",
    wiki: "Prince Abdul Mohsin bin Abdulaziz International Airport",
    wikidata: "Q2875998",
    lat: 24.1442,
    lng: 38.0636,
    title: "Yanbu Airport Taxi | Prince Abdulmohsen Airport YNB",
    description: "Yanbu Airport Taxi: private car from Yanbu Airport (YNB) to Yanbu, about 17 km, Madinah, about 252 km, or Jeddah. Sedan, SUV or van. Book on WhatsApp.",
    lead: "Yanbu Airport Taxi from Gulf Elite Transport: a private, pre-booked car between Prince Abdulmohsen Bin Abdulaziz International Airport (YNB) and Yanbu, Madinah, Jeddah and the Red Sea coast, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "yanbu", name: "central Yanbu" },
    location: "north of Yanbu",
    about: [
      "Prince Abdulmohsen Bin Abdulaziz International Airport, code YNB, is usually just called Yanbu Airport. It serves the Yanbu Governorate on the Red Sea coast of Madinah Province and is named after Prince Abdulmohsen bin Abdulaziz, governor of Madinah Province from 1965 to 1985.",
      "A new passenger terminal opened in 2007 and the expanded airport was inaugurated in 2009, with two passenger airbridges, the first at a regional airport in Saudi Arabia. International flights began in December 2009. It handles both domestic and international flights.",
      "Yanbu is two places in one: the old port town of Yanbu al-Bahr and the large industrial city to the south, with its refineries and plants. Many passengers are engineers and contractors, and others are divers and families heading for the coast. Tell us which part of Yanbu you are going to.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and the address. For the industrial city, give the company name, the site gate and a contact number, because sites have their own entrances and passes. The pickup point follows the airport's own rules and is agreed with you.",
    ],
    departures: [
      `For a flight out of Yanbu, send the flight number, the departure time and the address. Central Yanbu is ${drive("YNB", "yanbu")}, so it is a short ride, but allow extra time from the industrial area at shift-change hours.`,
    ],
    onward: {
      h2: "From Yanbu Airport to Madinah, Jeddah and AlUla",
      paragraphs: [
        `Madinah is the most common long ride: the Prophet's Mosque area is ${drive("YNB", "nabawi")}. Jeddah is ${km("YNB", "jeddah")} down the coast and King Abdullah Economic City ${km("YNB", "kaec")}. AlUla's old town is ${km("YNB", "alulaOld")} to the north-east.`,
      ],
    },
    drives: [
      { key: "yanbu", name: "Central Yanbu", href: "/taxi-saudi-arabia/madinah-region/yanbu" },
      { key: "nabawi", name: "Prophet's Mosque, Madinah", href: "/taxi-saudi-arabia/routes/madinah-to-yanbu" },
      { key: "kaec", name: "King Abdullah Economic City" },
      { key: "jeddah", name: "Jeddah", href: "/taxi-saudi-arabia/routes/jeddah-to-yanbu" },
      { key: "alulaOld", name: "AlUla Old Town" },
    ],
    directions:
      "Routing data for the drive from the airport into central Yanbu follows the Umluj Road south for about 12 km into the town. The industrial city lies further south along the coast, and the approach to each plant or compound depends on its own gate. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your address and the traffic at the time.",
    mapGroups: [
      { title: "Yanbu", links: ["Yanbu al-Bahr", "Yanbu Corniche", "Yanbu Industrial City", "Sharm Yanbu"] },
      { title: "Beyond Yanbu", links: ["Al-Masjid an-Nabawi", "King Abdullah Economic City", "Umluj", "Badr, Saudi Arabia"] },
    ],
    mapArea: "Yanbu, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in Yanbu", href: "/taxi-saudi-arabia/madinah-region/yanbu", note: "City rides" },
      { name: "Madinah to Yanbu", href: "/taxi-saudi-arabia/routes/madinah-to-yanbu", note: "To the Holy City" },
      { name: "Jeddah to Yanbu", href: "/taxi-saudi-arabia/routes/jeddah-to-yanbu", note: "Along the coast" },
      { name: "Makkah to Yanbu", href: "/taxi-saudi-arabia/routes/makkah-to-yanbu", note: "From Makkah" },
      { name: "Riyadh to Yanbu", href: "/taxi-saudi-arabia/routes/riyadh-to-yanbu", note: "From the capital" },
    ],
    faq: [
      { q: "How far is Yanbu Airport from the city?", a: `Central Yanbu is ${drive("YNB", "yanbu")}.` },
      { q: "How far is Yanbu Airport from Madinah?", a: `The Prophet's Mosque area is ${drive("YNB", "nabawi")}.` },
      { q: "Can you take me to a plant in Yanbu Industrial City?", a: "Yes. Send the company name, the gate and a contact number, and have your site pass ready. Each site decides where a car can stop." },
    ],
  },

  // ---------------------------------------------------------------- AlUla
  "alula-international-airport": {
    code: "ULH",
    keyword: "AlUla Airport Taxi",
    altNames: ["AlUla Airport", "Al-Ula International Airport", "Prince Abdul Majeed bin Abdulaziz Airport", "مطار العلا الدولي", "تاكسي العلا"],
    ar: "مطار العلا الدولي",
    icao: "OEAO",
    wiki: "Al-Ula International Airport",
    wikidata: "Q4120431",
    lat: 26.4833,
    lng: 38.1169,
    title: "AlUla Airport Taxi | AlUla Airport ULH to Hegra & Old Town",
    description: "AlUla Airport Taxi: private car from AlUla International Airport (ULH) to AlUla Old Town, about 33 km, Hegra or Madinah. Sedan, SUV or van. Book on WhatsApp.",
    lead: "AlUla Airport Taxi from Gulf Elite Transport (تاكسي العلا): a private, pre-booked car between AlUla International Airport (ULH) and AlUla Old Town, your hotel or resort, Hegra, Khaybar and Madinah, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "alulaOld", name: "AlUla Old Town" },
    location: "south-east of AlUla",
    about: [
      "AlUla International Airport, code ULH, serves the AlUla governorate in Madinah Province. It opened on 31 October 2011 as Prince Abdul Majeed bin Abdulaziz Domestic Airport, and was the first airport in Saudi Arabia built specially for people visiting a region. After an expansion in 2021, when international flights were approved, it was renamed AlUla International Airport, and its capacity rose from 100,000 to 400,000 passengers a year.",
      "It is the closest airport to Hegra, the ancient Nabataean city that was Saudi Arabia's first UNESCO World Heritage Site, and to the AlUla old town. The airport lies south of the valley, and the drive to the old town is about 33 km.",
      "AlUla's hotels and resorts are spread along a long valley and out into the desert canyons, and many are found by their name and a map pin rather than a street address. Send us the exact property name.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and your hotel or resort. If you have booked a visit or a tour, send its meeting point and time too, so the ride can be planned around it. The pickup point follows the airport's own rules and is agreed with you.",
    ],
    departures: [
      `For a flight out of AlUla, send the flight number, the departure time and where we collect you. The old town is ${drive("ULH", "alulaOld")}; resorts in the canyons can be further, so give the exact property name.`,
    ],
    onward: {
      h2: "From AlUla Airport to Hegra, Khaybar and Madinah",
      paragraphs: [
        `Hegra is ${drive("ULH", "hegra")}. Entry to the site is by ticket, so send the meeting point on your booking and we drive you there. Khaybar is ${km("ULH", "khaybar")} to the south, Madinah's Prophet's Mosque ${drive("ULH", "nabawi")} and Tabuk ${km("ULH", "tabuk")} to the north-west.`,
      ],
    },
    drives: [
      { key: "alulaOld", name: "AlUla Old Town", href: "/taxi-saudi-arabia/madinah-region/alula" },
      { key: "hegra", name: "Hegra (Mada'in Salih)" },
      { key: "khaybar", name: "Khaybar" },
      { key: "nabawi", name: "Prophet's Mosque, Madinah", href: "/taxi-saudi-arabia/routes/madinah-to-al-ula" },
      { key: "tabuk", name: "Tabuk", href: "/taxi-saudi-arabia/tabuk-region/tabuk" },
    ],
    directions:
      "Routing data for the drive from the airport to AlUla Old Town follows Route 375 north for most of the way, then King Fahd Road into the old town area. Hegra lies further north along the valley, and the canyon resorts are reached by their own access roads. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your hotel and on the access rules at the heritage sites.",
    mapGroups: [
      { title: "AlUla", links: ["AlUla Old Town", "Hegra", "Elephant Rock, AlUla", "Maraya, AlUla", "Dadan, AlUla", "Jabal Ikmah"] },
      { title: "Beyond AlUla", links: ["Khaybar", "Al-Masjid an-Nabawi", "Tabuk"] },
    ],
    mapArea: "AlUla, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in AlUla", href: "/taxi-saudi-arabia/madinah-region/alula", note: "Rides in the valley" },
      { name: "Madinah to AlUla", href: "/taxi-saudi-arabia/routes/madinah-to-al-ula", note: "From Madinah" },
      { name: "Riyadh to AlUla", href: "/taxi-saudi-arabia/routes/riyadh-to-alula", note: "From the capital" },
      { name: "Taxi & Cab Service in Madinah", href: "/taxi-saudi-arabia/madinah-region/madinah", note: "City rides" },
    ],
    faq: [
      { q: "How far is AlUla Airport from the old town?", a: `AlUla Old Town is ${drive("ULH", "alulaOld")}.` },
      { q: "How far is AlUla Airport from Hegra?", a: `Hegra is ${drive("ULH", "hegra")}. Entry is by ticket, so send us the meeting point on your booking.` },
      { q: "Can I book a taxi in AlUla in Arabic?", a: "Yes. You can message us on WhatsApp in Arabic or English (تاكسي العلا)." },
    ],
  },

  // ---------------------------------------------------------------- Abha
  "abha-international-airport": {
    code: "AHB",
    keyword: "Abha Airport Taxi",
    altNames: ["Abha Airport", "مطار أبها الدولي"],
    ar: "مطار أبها الدولي",
    icao: "OEAB",
    wiki: "Abha International Airport",
    wikidata: "Q2743319",
    lat: 18.2404,
    lng: 42.6566,
    title: "Abha Airport Taxi | Abha Airport AHB to Khamis Mushait",
    description: "Abha Airport Taxi: private car from Abha International Airport (AHB) to Abha, about 21 km, Khamis Mushait, 20 km, or Rijal Almaa. Book on WhatsApp.",
    lead: "Abha Airport Taxi from Gulf Elite Transport: a private, pre-booked car between Abha International Airport (AHB) and Abha, Khamis Mushait, the mountain villages of Asir and Jazan, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "abha", name: "central Abha" },
    location: "between Abha and Khamis Mushait",
    about: [
      "Abha International Airport, code AHB, serves Abha, the capital of Asir Province, and its larger neighbour Khamis Mushait. It was built on a new site between the two cities and opened in 1977; before that, domestic flights used the military airfield near Khamis Mushait.",
      "It is a high airport, at about 2,090 metres above sea level, with one runway. Because it sits between the two cities, central Abha and central Khamis Mushait are each about 20 km away by road.",
      "Asir is the kingdom's mountain region, with a cool climate, terraced villages and steep, winding roads. Summer brings many visitors, and many arrivals are families going to hotels, chalets and farms outside the cities. Send a map pin for anything outside the centre.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and whether you are going to Abha or Khamis Mushait, with the hotel or address. The two cities almost merge, but they are different destinations. The pickup point follows the airport's own rules and is agreed with you.",
    ],
    departures: [
      `For a flight out of Abha, send the flight number, the departure time and your pickup address. Central Abha is ${drive("AHB", "abha")} and Khamis Mushait ${drive("AHB", "khamis")}. Mountain roads and summer traffic can be slow, so leave a margin.`,
    ],
    onward: {
      h2: "From Abha Airport to Rijal Almaa, Al Namas, Jazan and Najran",
      paragraphs: [
        `Rijal Almaa, the stone village below the escarpment, is ${drive("AHB", "rijal")}, down a steep mountain road. Al Namas, to the north, is ${km("AHB", "namas")}. Jazan on the coast is ${km("AHB", "jazan")} and Najran ${km("AHB", "najran")}.`,
      ],
    },
    drives: [
      { key: "khamis", name: "Khamis Mushait", href: "/taxi-saudi-arabia/asir-region/khamis-mushait" },
      { key: "abha", name: "Central Abha", href: "/taxi-saudi-arabia/asir-region/abha" },
      { key: "rijal", name: "Rijal Almaa" },
      { key: "namas", name: "Al Namas" },
      { key: "jazan", name: "Jazan", href: "/taxi-saudi-arabia/routes/abha-to-jazan" },
      { key: "najran", name: "Najran", href: "/taxi-saudi-arabia/najran-region/najran" },
    ],
    directions:
      "Routing data for the drive from the airport into central Abha follows King Fahd Road west for about 11 km into the city. The drive to Khamis Mushait also follows King Fahd Road, in the other direction, for a similar distance. Rijal Almaa and the villages below the escarpment are reached by steep mountain roads with many bends. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your address and the traffic.",
    mapGroups: [
      { title: "Abha and Khamis Mushait", links: ["Abha", "Khamis Mushait", "Al Soudah", "Al Muftaha Village", "Abha Dam Lake"] },
      { title: "Asir and beyond", links: ["Rijal Almaa", "Al-Namas", "Jazan", "Najran"] },
    ],
    mapArea: "Asir, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in Abha", href: "/taxi-saudi-arabia/asir-region/abha", note: "City rides" },
      { name: "Taxi & Cab Service in Khamis Mushait", href: "/taxi-saudi-arabia/asir-region/khamis-mushait", note: "City rides" },
      { name: "Abha to Khamis Mushait", href: "/taxi-saudi-arabia/routes/abha-to-khamis-mushait", note: "Between the two cities" },
      { name: "Abha to Jazan", href: "/taxi-saudi-arabia/routes/abha-to-jazan", note: "Down to the coast" },
      { name: "Jeddah to Abha", href: "/taxi-saudi-arabia/routes/jeddah-to-abha", note: "The long road south" },
      { name: "Riyadh to Abha", href: "/taxi-saudi-arabia/routes/riyadh-to-abha", note: "From the capital" },
    ],
    faq: [
      { q: "How far is Abha Airport from Abha city?", a: `Central Abha is ${drive("AHB", "abha")}.` },
      { q: "How far is Abha Airport from Khamis Mushait?", a: `Central Khamis Mushait is ${drive("AHB", "khamis")}. The airport sits between the two cities and serves both.` },
      { q: "Can you take me from Abha Airport to Rijal Almaa?", a: `Yes. Rijal Almaa is ${drive("AHB", "rijal")}, on a steep mountain road.` },
    ],
  },

  // ---------------------------------------------------------------- Tabuk
  "tabuk-regional-airport": {
    code: "TUU",
    keyword: "Tabuk Airport Taxi",
    altNames: ["Tabuk Airport", "Prince Sultan bin Abdulaziz Airport", "Tabuk Regional Airport", "مطار الأمير سلطان بن عبد العزيز"],
    ar: "مطار الأمير سلطان بن عبد العزيز",
    icao: "OETB",
    wiki: "Prince Sultan bin Abdulaziz Airport",
    wikidata: "Q2876145",
    lat: 28.3656,
    lng: 36.6189,
    title: "Tabuk Airport Taxi | Prince Sultan Airport TUU Transfers",
    description: "Tabuk Airport Taxi: private car from Prince Sultan bin Abdulaziz Airport (TUU) to Tabuk, about 8 km, Duba, Haql or AlUla. Sedan, SUV or van. Book on WhatsApp.",
    lead: "Tabuk Airport Taxi from Gulf Elite Transport: a private, pre-booked car between Prince Sultan bin Abdulaziz Airport (TUU), Tabuk's airport, and the city, Duba, Haql, the Red Sea coast and AlUla, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "tabuk", name: "central Tabuk" },
    location: "on the edge of Tabuk",
    about: [
      "Prince Sultan bin Abdulaziz International Airport, code TUU, is usually called Tabuk Airport. It is a joint civil and military airport on the edge of the city of Tabuk, in the north-west of the kingdom. A new passenger terminal of more than 16,000 square metres, with two airbridges, opened in April 2011 and allowed international flights. In 2024 the airport handled about 2.4 million passengers.",
      "The airport is close to the city: central Tabuk is only about 8 km by road. The longer rides go west and south to the Red Sea coast, to Duba, Haql and the new tourism areas, and south-east to AlUla.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and the address or hotel. For a long onward ride to the coast, say so when you book, so the car and timing are planned for the distance. The pickup point follows the airport's own rules and is agreed with you.",
    ],
    departures: [
      `For a flight out of Tabuk, send the flight number, the departure time and the pickup address. Central Tabuk is ${drive("TUU", "tabuk")}. From the coast, allow for the long drive: Duba is ${km("TUU", "duba")} and Haql ${km("TUU", "haql")} from the airport.`,
    ],
    onward: {
      h2: "From Tabuk Airport to Duba, Haql and AlUla",
      paragraphs: [
        `Duba on the Red Sea is ${drive("TUU", "duba")}. Haql, on the Gulf of Aqaba, is ${drive("TUU", "haql")}. AlUla's old town is ${km("TUU", "alulaOld")} to the south-east. These are long desert and coast roads, so tell us about stops you want on the way.`,
      ],
    },
    drives: [
      { key: "tabuk", name: "Central Tabuk", href: "/taxi-saudi-arabia/tabuk-region/tabuk" },
      { key: "duba", name: "Duba" },
      { key: "haql", name: "Haql" },
      { key: "alulaOld", name: "AlUla Old Town", href: "/taxi-saudi-arabia/madinah-region/alula" },
    ],
    directions:
      "Routing data for the drive from the airport into central Tabuk is short: it follows King Fahd Road and then Prince Fahd bin Sultan bin Abdulaziz Road into the city, about 8 km in all. For the coast, the routes leave the city to the west and south-west on long desert highways. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your address and the traffic.",
    mapGroups: [
      { title: "Tabuk", links: ["Tabuk Castle", "Tabuk", "King Fahd Park, Tabuk"] },
      { title: "The coast and beyond", links: ["Duba, Saudi Arabia", "Haql", "AlUla"] },
    ],
    mapArea: "Tabuk, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in Tabuk", href: "/taxi-saudi-arabia/tabuk-region/tabuk", note: "City rides" },
      { name: "Tabuk Region", href: "/taxi-saudi-arabia/tabuk-region", note: "Cities and routes in the region" },
      { name: "Riyadh to Tabuk", href: "/taxi-saudi-arabia/routes/riyadh-to-tabuk", note: "From the capital" },
    ],
    faq: [
      { q: "How far is Tabuk Airport from the city?", a: `Central Tabuk is ${drive("TUU", "tabuk")}.` },
      { q: "What is the official name of Tabuk Airport?", a: "Prince Sultan bin Abdulaziz Airport, code TUU. It is a joint civil and military airport." },
      { q: "Can I take a taxi from Tabuk Airport to Duba or Haql?", a: `Yes. Duba is ${drive("TUU", "duba")} and Haql ${drive("TUU", "haql")}.` },
    ],
  },

  // ---------------------------------------------------------------- Qassim
  "prince-naif-bin-abdulaziz-international-airport": {
    code: "ELQ",
    keyword: "Qassim Airport Taxi",
    altNames: ["Qassim Airport", "Al-Qassim Airport", "Buraydah Airport", "Prince Nayef bin Abdulaziz International Airport", "مطار الأمير نايف بن عبد العزيز الدولي"],
    ar: "مطار الأمير نايف بن عبد العزيز الدولي",
    icao: "OEGS",
    wiki: "Prince Nayef bin Abdulaziz International Airport",
    wikidata: "Q2672934",
    lat: 26.3028,
    lng: 43.7742,
    title: "Qassim Airport Taxi | Buraydah Airport ELQ to Unaizah",
    description: "Qassim Airport Taxi: private car from Prince Naif Airport (ELQ) to Buraydah, about 30 km, Unaizah, 48 km, Ar Rass or Riyadh. Sedan, SUV or van. WhatsApp us.",
    lead: "Qassim Airport Taxi from Gulf Elite Transport: a private, pre-booked car between Prince Naif bin Abdulaziz International Airport (ELQ), known as Qassim Airport, and Buraydah, Unaizah, Ar Rass, Hail and Riyadh, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "buraydah", name: "central Buraydah" },
    location: "west of Buraydah",
    about: [
      "Prince Naif bin Abdulaziz International Airport, code ELQ, is the main airport of Al-Qassim Province. It was officially called Al-Qassim Airport until 2012, when it was renamed by royal decree after Crown Prince Naif bin Abdulaziz, and most people still call it Qassim Airport. It was established in 1964 and is in Buraydah, the capital of the province.",
      "The airport lies between the province's main cities, so it serves Buraydah, Unaizah and Ar Rass. Central Buraydah is about 30 km by road and Unaizah about 48 km. Riyadh is about 375 km away.",
      "Qassim is a farming province, famous for its dates, and many visitors come for business, family visits or the date season. Tell us which city you are going to, because 'Qassim' on its own covers several.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and whether you are going to Buraydah, Unaizah or Ar Rass, with the address or hotel. Farms and family homes outside the cities are easiest to find with a map pin. The pickup point follows the airport's own rules and is agreed with you.",
    ],
    departures: [
      `For a flight out of Qassim, send the flight number, the departure time and your pickup address. Central Buraydah is ${drive("ELQ", "buraydah")}, Unaizah ${km("ELQ", "unaizah")} and Ar Rass ${km("ELQ", "rass")}.`,
    ],
    onward: {
      h2: "From Qassim Airport to Unaizah, Ar Rass, Hail and Riyadh",
      paragraphs: [
        `Unaizah is ${drive("ELQ", "unaizah")} and Ar Rass ${drive("ELQ", "rass")}. For longer rides, Hail is ${km("ELQ", "hail")} to the north and Riyadh ${drive("ELQ", "riyadh")}.`,
      ],
    },
    drives: [
      { key: "buraydah", name: "Central Buraydah", href: "/taxi-saudi-arabia/qassim-region/buraydah" },
      { key: "unaizah", name: "Unaizah" },
      { key: "rass", name: "Ar Rass" },
      { key: "hail", name: "Hail", href: "/taxi-saudi-arabia/routes/hail-to-buraydah" },
      { key: "riyadh", name: "Riyadh", href: "/taxi-saudi-arabia/routes/riyadh-to-buraydah" },
    ],
    directions:
      "Routing data for the drive from the airport to central Buraydah follows Airport Road, then King Salman Road east for about 19 km and King Abdulaziz Road into the centre. For Unaizah, the route also starts on Airport Road and King Salman Road, then follows the Western Ring Road south and King Abdulaziz Road into Unaizah. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your address and the traffic.",
    mapGroups: [
      { title: "Qassim", links: ["Buraydah", "Unaizah", "Ar Rass", "Buraydah Date Market", "King Abdullah Park, Buraydah"] },
      { title: "Beyond Qassim", links: ["Hail", "Riyadh"] },
    ],
    mapArea: "Al-Qassim, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in Buraydah", href: "/taxi-saudi-arabia/qassim-region/buraydah", note: "City rides" },
      { name: "Qassim Region", href: "/taxi-saudi-arabia/qassim-region", note: "Cities and routes" },
      { name: "Riyadh to Buraydah", href: "/taxi-saudi-arabia/routes/riyadh-to-buraydah", note: "To the capital" },
      { name: "Hail to Buraydah", href: "/taxi-saudi-arabia/routes/hail-to-buraydah", note: "North to Hail" },
    ],
    faq: [
      { q: "How far is Qassim Airport from Buraydah?", a: `Central Buraydah is ${drive("ELQ", "buraydah")}.` },
      { q: "How far is Qassim Airport from Unaizah?", a: `Unaizah is ${drive("ELQ", "unaizah")}.` },
      { q: "Is Qassim Airport the same as Prince Naif bin Abdulaziz Airport?", a: "Yes. Its official name is Prince Naif bin Abdulaziz International Airport, code ELQ. It was called Al-Qassim Airport until 2012, and most people still use that name." },
      { q: "Can I take a taxi from Qassim Airport to Riyadh?", a: `Yes. Riyadh is ${drive("ELQ", "riyadh")}.` },
    ],
  },

  // ---------------------------------------------------------------- Hail
  "hail-regional-airport": {
    code: "HAS",
    keyword: "Hail Airport Taxi",
    altNames: ["Hail Airport", "Hail International Airport", "Prince Muqrin bin Abdulaziz Airport", "Ha'il Regional Airport", "مطار حائل الدولي"],
    ar: "مطار حائل الدولي",
    icao: "OEHL",
    wiki: "Hail International Airport",
    wikidata: "Q2876123",
    lat: 27.4397,
    lng: 41.6864,
    title: "Hail Airport Taxi | Prince Muqrin Airport HAS Transfers",
    description: "Hail Airport Taxi: private car from Hail International Airport (HAS), now Prince Muqrin Airport, to Hail, about 10 km, Jubbah or Buraydah. Book on WhatsApp.",
    lead: "Hail Airport Taxi from Gulf Elite Transport: a private, pre-booked car between Hail International Airport (HAS), now officially Prince Muqrin bin Abdulaziz Airport, and the city of Hail, Jubbah and Qassim, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "hail", name: "central Hail" },
    location: "south-east of Hail",
    about: [
      "Hail International Airport, code HAS, serves the city of Hail and Hail Province in north-central Saudi Arabia. It opened in 1979 as a regional airport and became an international airport in 2017. On 14 December 2026 King Salman ordered it renamed Prince Muqrin bin Abdulaziz Airport, after Prince Muqrin, governor of Hail Province from 1980 to 1999; many people still call it Hail Airport.",
      "The airport is close to the city: central Hail is about 10 km by road. Visitors often continue to Jubbah, where the rock art of the Hail region, a UNESCO World Heritage Site, is found, about 131 km away.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and the hotel or address. For a trip out to Jubbah or the desert, say so when you book, so the right car is planned. The pickup point follows the airport's own rules and is agreed with you.",
    ],
    departures: [
      `For a flight out of Hail, send the flight number, the departure time and your pickup address. Central Hail is ${drive("HAS", "hail")}.`,
    ],
    onward: {
      h2: "From Hail Airport to Jubbah and Qassim",
      paragraphs: [
        `Jubbah is ${drive("HAS", "jubbah")}, across the Nafud desert to the north-west. Buraydah in Qassim is ${drive("HAS", "buraydah")}.`,
      ],
    },
    drives: [
      { key: "hail", name: "Central Hail", href: "/taxi-saudi-arabia/hail-region/hail" },
      { key: "jubbah", name: "Jubbah (rock art)" },
      { key: "buraydah", name: "Buraydah", href: "/taxi-saudi-arabia/routes/hail-to-buraydah" },
    ],
    directions:
      "Routing data for the drive from the airport into central Hail is short: it follows Prince Abdulaziz bin Musaed Street north-west into the city, about 10 km in all. For Jubbah, the route leaves the city to the north-west across the desert, and for Buraydah the highway runs south-east. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your address and the traffic.",
    mapGroups: [
      { title: "Hail", links: ["A'arif Fort", "Qishlah Palace", "Hail", "Aja Mountains"] },
      { title: "Beyond Hail", links: ["Jubbah, Saudi Arabia", "Buraydah"] },
    ],
    mapArea: "Hail, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in Hail", href: "/taxi-saudi-arabia/hail-region/hail", note: "City rides" },
      { name: "Hail to Buraydah", href: "/taxi-saudi-arabia/routes/hail-to-buraydah", note: "To Qassim" },
      { name: "Riyadh to Hail", href: "/taxi-saudi-arabia/routes/riyadh-to-hail", note: "From the capital" },
    ],
    faq: [
      { q: "How far is Hail Airport from the city?", a: `Central Hail is ${drive("HAS", "hail")}.` },
      { q: "What is the new name of Hail Airport?", a: "On 14 December 2026 it was renamed Prince Muqrin bin Abdulaziz Airport. Its code is still HAS, and many people still call it Hail Airport." },
      { q: "Can you take me from Hail Airport to Jubbah?", a: `Yes. Jubbah is ${drive("HAS", "jubbah")}.` },
    ],
  },

  // ---------------------------------------------------------------- Jazan
  "king-abdullah-bin-abdulaziz-airport": {
    code: "GIZ",
    keyword: "Jazan Airport Taxi",
    altNames: ["Jazan Airport", "Jizan Airport", "Jizan International Airport", "King Abdullah bin Abdulaziz International Airport", "مطار الملك عبد الله الدولي"],
    ar: "مطار الملك عبد الله الدولي",
    icao: "OEGN",
    wiki: "King Abdullah bin Abdulaziz Airport",
    wikidata: "Q2672950",
    lat: 16.9011,
    lng: 42.5858,
    title: "Jazan Airport Taxi | King Abdullah Airport GIZ Transfers",
    description: "Jazan Airport Taxi: private car from King Abdullah bin Abdulaziz Airport (GIZ) to Jazan city, Sabya, Abu Arish or Abha, about 200 km. Book on WhatsApp.",
    lead: "Jazan Airport Taxi from Gulf Elite Transport: a private, pre-booked car between King Abdullah bin Abdulaziz International Airport (GIZ), Jazan's airport, and Jazan city, Sabya, Abu Arish and Abha, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "jazan", name: "central Jazan" },
    location: "in Jazan city",
    about: [
      "King Abdullah bin Abdulaziz International Airport, code GIZ, is the airport of Jazan (also spelled Jizan or Gizan), the capital of Jazan Province in the far south-west of the kingdom. It is named after King Abdullah and is usually called Jazan Airport.",
      "It sits almost at sea level on the Red Sea coast, inside the city, so central Jazan is only a few kilometres away. It has one main terminal with separate departures and arrivals sectors, and a smaller terminal for short international flights.",
      "The province stretches from the coast up to the mountains, with towns such as Sabya and Abu Arish inland and the Farasan Islands offshore. Tell us which town you are going to.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and the address or hotel. If you are going on to the Farasan Islands, tell us the ferry time so the ride to the port is planned. The pickup point follows the airport's own rules and is agreed with you.",
    ],
    departures: [
      `For a flight out of Jazan, send the flight number, the departure time and your pickup address. Central Jazan is ${drive("GIZ", "jazan")}; Sabya is ${km("GIZ", "sabya")} and Abu Arish ${km("GIZ", "abuarish")}.`,
    ],
    onward: {
      h2: "From Jazan Airport to Sabya, Abu Arish and Abha",
      paragraphs: [
        `Sabya is ${drive("GIZ", "sabya")} and Abu Arish ${drive("GIZ", "abuarish")}. Abha, up in the Asir mountains, is ${drive("GIZ", "abha")}.`,
      ],
    },
    drives: [
      { key: "jazan", name: "Central Jazan", href: "/taxi-saudi-arabia/jazan-region/jazan" },
      { key: "abuarish", name: "Abu Arish" },
      { key: "sabya", name: "Sabya" },
      { key: "abha", name: "Abha", href: "/taxi-saudi-arabia/routes/abha-to-jazan" },
    ],
    directions:
      "Routing data for the drive from the airport into central Jazan is very short: it follows Airport Street into the city, a few kilometres in all. Sabya and Abu Arish are reached on the highways that run north and east from the city, and Abha by the road that climbs the escarpment. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your address and the traffic.",
    mapGroups: [
      { title: "Jazan", links: ["Jazan Corniche", "Jazan", "Jazan Port"] },
      { title: "Beyond Jazan", links: ["Sabya", "Abu Arish", "Farasan Islands", "Abha"] },
    ],
    mapArea: "Jazan, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in Jazan", href: "/taxi-saudi-arabia/jazan-region/jazan", note: "City rides" },
      { name: "Jazan Region", href: "/taxi-saudi-arabia/jazan-region", note: "Towns and routes" },
      { name: "Abha to Jazan", href: "/taxi-saudi-arabia/routes/abha-to-jazan", note: "Up to Asir" },
      { name: "Riyadh to Jazan", href: "/taxi-saudi-arabia/routes/riyadh-to-jazan", note: "From the capital" },
    ],
    faq: [
      { q: "How far is Jazan Airport from the city?", a: `Central Jazan is ${drive("GIZ", "jazan")}. The airport is inside the city.` },
      { q: "Is Jizan Airport the same as King Abdullah bin Abdulaziz Airport?", a: "Yes. Jazan, Jizan and Gizan are spellings of the same city, and its airport is King Abdullah bin Abdulaziz International Airport, code GIZ." },
      { q: "Can you take me from Jazan Airport to Abha?", a: `Yes. Abha is ${drive("GIZ", "abha")}, up the mountain road.` },
    ],
  },

  // ---------------------------------------------------------------- Najran
  "najran-airport": {
    code: "EAM",
    keyword: "Najran Airport Taxi",
    altNames: ["Najran Regional Airport", "Najran Domestic Airport", "مطار نجران الإقليمي"],
    ar: "مطار نجران الإقليمي",
    icao: "OENG",
    wiki: "Najran Domestic Airport",
    wikidata: "Q1528888",
    lat: 17.6114,
    lng: 44.4192,
    title: "Najran Airport Taxi | Najran Airport EAM to Najran City",
    description: "Najran Airport Taxi: private car from Najran Regional Airport (EAM) to Najran city, about 37 km, Sharurah, Abha or Khamis Mushait. Book on WhatsApp.",
    lead: "Najran Airport Taxi from Gulf Elite Transport: a private, pre-booked car between Najran Regional Airport (EAM) and Najran city, Sharurah, Abha and Khamis Mushait, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "najran", name: "central Najran" },
    location: "north-east of Najran",
    about: [
      "Najran Regional Airport, code EAM, serves the city of Najran and Najran Province in the south of the kingdom, near the border with Yemen. It lies outside the city to the north-east, so the drive into central Najran is about 37 km by road.",
      "Najran is an oasis city of palm groves and mud-brick houses, with the old fort and the Al-Ukhdood archaeological site. The province is large: Sharurah, in the desert to the east, is more than 300 km away and has its own domestic airport.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and the address or hotel. Farms and homes along the wadi are easiest to find with a map pin. The pickup point follows the airport's own rules and is agreed with you.",
    ],
    departures: [
      `For a flight out of Najran, send the flight number, the departure time and your pickup address. Central Najran is ${drive("EAM", "najran")}, so allow for the drive.`,
    ],
    onward: {
      h2: "From Najran Airport to Sharurah, Abha and Khamis Mushait",
      paragraphs: [
        `Sharurah is ${drive("EAM", "sharurah")}, across the desert. Khamis Mushait is ${km("EAM", "khamis")} and Abha ${drive("EAM", "abha")}, up in the Asir mountains.`,
      ],
    },
    drives: [
      { key: "najran", name: "Central Najran", href: "/taxi-saudi-arabia/najran-region/najran" },
      { key: "khamis", name: "Khamis Mushait", href: "/taxi-saudi-arabia/asir-region/khamis-mushait" },
      { key: "abha", name: "Abha", href: "/taxi-saudi-arabia/asir-region/abha" },
      { key: "sharurah", name: "Sharurah" },
    ],
    directions:
      "Routing data for the drive from the airport into central Najran follows Route 177 out of the airport and then King Abdulaziz Road south-west for about 31 km into the city. For Abha and Khamis Mushait, the road heads west into the mountains, and for Sharurah east across the desert. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your address and the traffic.",
    mapGroups: [
      { title: "Najran", links: ["Al-Ukhdood", "Najran Fort", "Najran", "Najran Valley Dam"] },
      { title: "Beyond Najran", links: ["Sharurah", "Khamis Mushait", "Abha"] },
    ],
    mapArea: "Najran, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in Najran", href: "/taxi-saudi-arabia/najran-region/najran", note: "City rides" },
      { name: "Najran Region", href: "/taxi-saudi-arabia/najran-region", note: "Towns and routes" },
      { name: "Riyadh to Najran", href: "/taxi-saudi-arabia/routes/riyadh-to-najran", note: "From the capital" },
    ],
    faq: [
      { q: "How far is Najran Airport from the city?", a: `Central Najran is ${drive("EAM", "najran")}.` },
      { q: "Can you take me from Najran Airport to Abha?", a: `Yes. Abha is ${drive("EAM", "abha")}.` },
    ],
  },

  // ---------------------------------------------------------------- Al-Ahsa
  "al-ahsa-international-airport": {
    code: "HOF",
    keyword: "Al Ahsa Airport Taxi",
    altNames: ["Al-Ahsa Airport", "Hofuf Airport", "Prince Abdullah bin Jalawi Airport", "مطار الأحساء الدولي"],
    ar: "مطار الأحساء الدولي",
    icao: "OEAH",
    wiki: "Al-Ahsa International Airport",
    wikidata: "Q2875750",
    lat: 25.2853,
    lng: 49.4852,
    title: "Al Ahsa Airport Taxi | Hofuf Airport HOF Transfers",
    description: "Al Ahsa Airport Taxi: private car from Al-Ahsa International Airport (HOF) to Al Hofuf, about 15 km, Dammam, Al Khobar or Riyadh. Book on WhatsApp.",
    lead: "Al Ahsa Airport Taxi from Gulf Elite Transport: a private, pre-booked car between Al-Ahsa International Airport (HOF) and Al Hofuf, Al Mubarraz, Dammam, Al Khobar and Riyadh, in both directions. Send your flight details on WhatsApp and we confirm the car, driver and fare before you commit.",
    main: { key: "hofuf", name: "central Al Hofuf" },
    location: "south-west of Al Hofuf",
    about: [
      "Al-Ahsa International Airport, code HOF, serves the Al-Ahsa Governorate in the Eastern Province. Its official name is Prince Abdullah bin Jalawi Airport, and it is often called Hofuf Airport, after the main city of the oasis. It began as an airstrip in 1945, was upgraded in 1985 as an alternative to King Fahd International Airport, and received international status in 2011.",
      "The airport lies close to the city, and central Al Hofuf is about 15 km by road. Al-Ahsa is one of the largest palm oases in the world and a UNESCO World Heritage Site, with Jabal Al-Qarah, the historic souqs and many farms.",
    ],
    arrivals: [
      "For an arrival, send your flight number, your landing time and whether you are going to Al Hofuf, Al Mubarraz or a village in the oasis, with the address. Farms are easiest to find with a map pin. The pickup point follows the airport's own rules and is agreed with you.",
    ],
    departures: [
      `For a flight out of Al-Ahsa, send the flight number, the departure time and your pickup address. Central Al Hofuf is ${drive("HOF", "hofuf")}.`,
    ],
    onward: {
      h2: "From Al-Ahsa Airport to Dammam, Al Khobar and Riyadh",
      paragraphs: [
        `Dammam is ${drive("HOF", "dammam")} and Al Khobar ${km("HOF", "khobar")}. Riyadh is ${drive("HOF", "riyadh")}. If your flight lands at King Fahd International Airport in Dammam instead, see our Dammam Airport taxi page.`,
      ],
    },
    drives: [
      { key: "hofuf", name: "Central Al Hofuf", href: "/taxi-saudi-arabia/eastern-province/al-hofuf" },
      { key: "dammam", name: "Dammam", href: "/taxi-saudi-arabia/routes/dammam-to-al-hofuf" },
      { key: "khobar", name: "Al Khobar", href: "/taxi-saudi-arabia/routes/al-hofuf-to-al-khobar" },
      { key: "riyadh", name: "Riyadh", href: "/taxi-saudi-arabia/routes/riyadh-to-al-hofuf" },
    ],
    directions:
      "Routing data for the drive from the airport into central Al Hofuf follows Prince Sultan bin Abdulaziz Road and then Riyadh Road into the city, about 15 km in all. For Dammam and Al Khobar, the highway runs north through the oasis and then across the desert, and for Riyadh it heads west. These roads come from OpenStreetMap routing and are a guide only. The best route depends on your address and the traffic.",
    mapGroups: [
      { title: "Al-Ahsa", links: ["Al Hofuf", "Al Mubarraz", "Jabal Al-Qarah", "Qaisariya Souq", "Ibrahim Palace, Hofuf"] },
      { title: "Beyond Al-Ahsa", links: ["Dammam", "Al Khobar", "Riyadh"] },
    ],
    mapArea: "Al-Ahsa, Saudi Arabia",
    links: [
      { name: "Taxi & Cab Service in Al Hofuf", href: "/taxi-saudi-arabia/eastern-province/al-hofuf", note: "City rides" },
      { name: "Dammam to Al Hofuf", href: "/taxi-saudi-arabia/routes/dammam-to-al-hofuf", note: "To Dammam" },
      { name: "Al Hofuf to Al Khobar", href: "/taxi-saudi-arabia/routes/al-hofuf-to-al-khobar", note: "To Al Khobar" },
      { name: "Riyadh to Al Hofuf", href: "/taxi-saudi-arabia/routes/riyadh-to-al-hofuf", note: "From the capital" },
      { name: "Dammam Airport taxi", href: "/taxi-saudi-arabia/airports/king-fahd-international-airport", note: "King Fahd International (DMM)" },
    ],
    faq: [
      { q: "How far is Al-Ahsa Airport from Al Hofuf?", a: `Central Al Hofuf is ${drive("HOF", "hofuf")}.` },
      { q: "Is Hofuf Airport the same as Al-Ahsa International Airport?", a: "Yes. Its official name is Prince Abdullah bin Jalawi Airport, code HOF, and it is also called Al-Ahsa or Hofuf Airport." },
      { q: "Can I take a taxi from Al-Ahsa Airport to Dammam?", a: `Yes. Dammam is ${drive("HOF", "dammam")}.` },
    ],
  },
};

/** The page content of an airport that has an entry above. */
export function airportRichPage(
  id: string,
  name: string,
  ctx: { bookingSteps: Section; notAssumed: Section },
): (Pick<PlacePage, "title" | "description" | "h1" | "lead" | "directAnswer" | "facts" | "sections"> & { whatsappMessage: string; rich: AirportRich }) | undefined {
  const r = AIRPORT_RICH[id];
  if (!r) return undefined;
  const { code } = r;
  if (r.title.length > 60) throw new Error(`${code}: title is ${r.title.length} characters`);
  if (r.description.length > 158) throw new Error(`${code}: description is ${r.description.length} characters`);
  for (const [label, v] of [["title", r.title], ["lead", r.lead], ["description", r.description]] as const)
    if (!v.includes(r.keyword)) throw new Error(`${code}: the keyword "${r.keyword}" is missing from the ${label}`);
  const main = d(code, r.main.key);
  const text = (sid: string, h2: string, paragraphs: string[]): Section => ({ id: sid, h2, kind: "text", paragraphs });

  const sections: Section[] = [
    text("about", `About ${name} (${code})`, r.about),
    {
      id: "journeys",
      h2: `Popular rides from ${r.keyword.replace(/ Taxi$/, "")}`,
      kind: "table",
      intro: `Road distance and light-traffic driving time from ${name} to the places travellers ask about most. Rows with a link open the full page for that ride.`,
      head: ["Ride", "Approx. road distance", "Light-traffic estimate"],
      rows: r.drives.map((x) => ({ cells: [`${code} to ${x.name}`, `about ${d(code, x.key).km} km`, `about ${fmtMin(d(code, x.key).min)}`], href: x.href })),
      note: "Estimates from OpenStreetMap routing between the airport and each place, reviewed in January 2027. They are road distances, not straight lines. Traffic, your terminal, your exact address and any stops change the time, so they are not a promised journey time.",
    },
    text("arrivals", `Arrivals: a taxi from ${name}`, [
      ...r.arrivals,
      "We do not promise a meet-and-greet service, flight tracking or a fixed waiting time, and we do not state where drivers wait inside the airport. If your flight changes, message us as early as you can.",
    ]),
    text("departures", `Departures: a taxi to ${name}`, [
      ...r.departures,
      "Name the gate or entrance of your hotel or building and give a phone number you will answer. If you also need the ride back, ask for it in the same request. Where the car can stop at the terminal follows the airport's own rules.",
    ]),
    text("onward", r.onward.h2, r.onward.paragraphs),
    text("payment", "Fare, payment and changes", [`The fare for a ${code} airport ride is per car, not per person: one price covers the vehicle and everyone in it, whether that is a sedan for two or a minibus for a family group. It depends on the distance, the vehicle and the time, and it is agreed with you before you travel.`, PAY]),
    ctx.bookingSteps,
    text("whatsapp", "How to book on WhatsApp", [
      `Send us your flight number, the date and time, your terminal if you know it, the hotel or address you are going to or leaving from, the number of passengers and bags, and a return time if you need one.`,
      "A WhatsApp message is a request. The booking is confirmed when we confirm the vehicle, driver and fare with you and you decide to go ahead.",
    ]),
    ctx.notAssumed,
    { id: "links", h2: `More around ${name}`, kind: "links", items: r.links },
    { id: "faq", h2: `${r.keyword}: questions`, kind: "faq", items: [...r.faq, ...sharedFaq(name, code)] },
    {
      id: "local",
      h2: `Local information for ${name}`,
      kind: "local",
      intro: "Find the airport on the map, read how the main roads connect it to the places around it, and open common destinations in Google Maps.",
      mapQuery: `${r.lat},${r.lng}`,
      mapLabel: `${name} (${code})`,
      directionsTitle: `Driving directions from ${name}`,
      directions: r.directions,
      linksTitle: "Places around the airport",
      linkGroups: r.mapGroups.map((g) => ({ title: g.title, links: g.links.map((n) => ({ name: n, query: `${n}, Saudi Arabia` })) })),
      weatherTitle: `Current weather at ${name}`,
      weather: { place: name, lat: r.lat, lng: r.lng },
    },
  ];

  return {
    title: r.title,
    description: r.description,
    h1: r.keyword,
    lead: r.lead,
    directAnswer: `Gulf Elite Transport takes bookings for private airport taxi rides at ${name} (${code}), in both directions. The airport is ${r.location}, about ${main.km} km by road from ${r.main.name}, around ${fmtMin(main.min)} in light traffic. Send your flight number, destination and the number of passengers and bags on WhatsApp or the booking form, and we confirm the vehicle, driver and fare before you commit. The fare is per car and paid to the driver in cash. We do not promise meet-and-greet or flight tracking.`,
    facts: [
      { label: "Airport codes", value: `${code} (IATA), ${r.icao} (ICAO)` },
      { label: r.main.name.replace(/^central /, "To central "), value: `about ${main.km} km by road` },
      { label: "Location", value: r.location },
      { label: "Arabic name", value: r.ar },
    ],
    sections,
    whatsappMessage: `Hello Gulf Elite Transport Group, I would like a private ride to or from ${name} (${code}). The trip is [an arrival or a departure], my flight number is [flight number], my date and time are [date and time], my destination or pickup point is [hotel, address or map pin], and there are [number] passengers and [number] bags. Please confirm availability and the fare.`,
    rich: r,
  };
}
