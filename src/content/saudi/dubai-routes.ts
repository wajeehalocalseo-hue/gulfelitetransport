import drivesJson from "./dubai-drives.json";
import { fmtMin } from "./riyadh-districts";
import type { Faq, PlacePage, Section } from "./types";

/**
 * Dubai to Saudi Arabia taxi routes: one page per Saudi destination, plus the hub page "Dubai to Saudi Arabia Taxi".
 * URLs: /taxi-saudi-arabia/international/dubai-to-<slug> and /taxi-saudi-arabia/international/dubai-to-saudi-arabia.
 *
 * SOURCES (reviewed 2 January 2027):
 *  - Road distance, light-traffic driving time, the roads and the distance to each stage: OpenStreetMap routing (OSRM) from
 *    central Dubai to each destination (dubai-drives.json). Estimates only: they leave out the border and any stops.
 *  - The crossing: every road route from the UAE into Saudi Arabia uses Ghuwaifat (UAE side) and Al Batha (Saudi side);
 *    the crossing is reported open 24 hours. Queues are reported to be longest on Thursday and Friday evenings.
 *  - Names, Arabic names and Wikidata ids of the places: Wikipedia and Wikidata.
 *  - Place facts (UNESCO listings, regional capitals, airports): the English Wikipedia article of each place.
 *  - Company facts (vehicles and seats, fare per car, cash to the driver, free changes before pickup, open 24 hours, WhatsApp): the owner.
 * NOT stated on purpose: fares, visa rules for any nationality, how the car or driver crosses the border, a crossing time,
 * a fixed overnight stop, or any border permit. The border plan is confirmed with the traveller for each request.
 */

type Drive = { km: number; min: number; stages: [string, number][]; roads: string[] };
const DRIVES = drivesJson as unknown as Record<string, Drive>;

export const DUBAI_BASE = "/taxi-saudi-arabia/international";
export const DUBAI_HUB = `${DUBAI_BASE}/dubai-to-saudi-arabia`;
const T = "/taxi-saudi-arabia";
const R = `${T}/routes`;
const A = `${T}/airports`;

export type DubaiDest = {
  /** Key in dubai-drives.json. */
  id: string;
  /** URL part after "dubai-to-". */
  slug: string;
  name: string;
  /** Other spellings people search for. */
  alt?: string[];
  region: string;
  regionPath: string;
  ar: string;
  wiki?: string;
  wikidata?: string;
  lat: number;
  lng: number;
  cityHref?: string;
  airport?: { name: string; code: string; href: string };
  /** The same trip from Riyadh, if the site has that page. */
  riyadhRoute?: string;
  about: string[];
  riders: string;
  arrive: string;
  places: string[];
  links?: { name: string; href: string; note: string }[];
  faq: Faq[];
};

const EP = { region: "Eastern Province", regionPath: `${T}/eastern-province` };
const RY = { region: "Riyadh Region", regionPath: `${T}/riyadh-region` };
const MK = { region: "Makkah Region", regionPath: `${T}/makkah-region` };
const MD = { region: "Madinah Region", regionPath: `${T}/madinah-region` };
const AS = { region: "Asir Region", regionPath: `${T}/asir-region` };

const DMM = { name: "King Fahd International Airport", code: "DMM", href: `${A}/king-fahd-international-airport` };
const HOF = { name: "Al-Ahsa International Airport", code: "HOF", href: `${A}/al-ahsa-international-airport` };
const RUH = { name: "King Khalid International Airport", code: "RUH", href: `${A}/king-khalid-international-airport` };
const JED = { name: "King Abdulaziz International Airport", code: "JED", href: `${A}/king-abdulaziz-international-airport` };
const MED = { name: "Prince Mohammad bin Abdulaziz International Airport", code: "MED", href: `${A}/prince-mohammad-bin-abdulaziz-international-airport` };
const AHB = { name: "Abha International Airport", code: "AHB", href: `${A}/abha-international-airport` };
const UMRAH = { name: "Umrah and Hajj taxi", href: "/umrah-hajj-taxi", note: "Rides between Jeddah, Makkah and Madinah" };

export const DUBAI_DESTS: DubaiDest[] = [
  // ------------------------------------------------------------------ Eastern Province
  {
    id: "dammam", slug: "dammam", name: "Dammam", ...EP, ar: "الدمام", wiki: "Dammam", wikidata: "Q160320", lat: 26.4207, lng: 50.0888,
    cityHref: `${T}/eastern-province/dammam`, airport: DMM, riyadhRoute: `${R}/riyadh-to-dammam`,
    about: [
      "Dammam is the capital of the Eastern Province and, with Khobar and Dhahran, one of the three cities of the Dammam metropolitan area on the Gulf coast. It is the nearest large Saudi city to the UAE by road, which makes Dubai to Dammam one of the shortest routes on this site.",
      "The ride leaves Dubai on the E11, passes Abu Dhabi and follows the coast west to the border at Ghuwaifat and Al Batha. On the Saudi side the road turns north past Salwa towards Al Ahsa and then up to Dammam, so the whole trip stays on main highways.",
    ],
    riders: "Families visiting relatives in the Eastern Province, engineers and contractors going to work in Dammam, students returning to university and travellers whose flight from Dubai has been cancelled ask for this ride. Dammam's airport, King Fahd International, is also a common drop-off for people who want to fly on from Saudi Arabia.",
    arrive: "Dammam is spread out, so give the district or the hotel name, not only the city. Common drop-offs are the Corniche, Al Faisaliyah, Al Shati, the King Fahd Park area and King Fahd International Airport, which is north-west of the city. If you go on to Khobar or Qatif, say so in the same request.",
    places: ["Dammam Corniche", "King Fahd Park Dammam", "Marjan Island Dammam", "Dammam Railway Station", "King Fahd International Airport", "Al Faisaliyah Dammam"],
    links: [{ name: "Dammam to Al Khobar taxi", href: `${R}/dammam-to-al-khobar`, note: "Across the metro area" }, { name: "Dammam to Jubail taxi", href: `${R}/dammam-to-jubail`, note: "North along the coast" }],
    faq: [
      { q: "How far is Dammam from Dubai by road?", a: "About 805 km, around 8 hours of driving in light traffic. The border at Ghuwaifat and Al Batha comes on top of that, and queues there vary." },
      { q: "Can the taxi take me to King Fahd International Airport in Dammam?", a: "Yes. Give your flight time and we plan the pickup in Dubai around it, leaving extra time for the border." },
      { q: "Is Dammam the closest Saudi city to Dubai?", a: "Of the large cities, yes. Al Ahsa (Al Hofuf) is a little closer, at about 736 km, and Salwa near the Qatar border is closer still." },
    ],
  },
  {
    id: "khobar", slug: "al-khobar", name: "Al Khobar", alt: ["Khobar"], ...EP, ar: "الخبر", wiki: "Khobar", wikidata: "Q311266", lat: 26.2794, lng: 50.2083,
    cityHref: `${T}/eastern-province/al-khobar`, airport: DMM, riyadhRoute: `${R}/riyadh-to-al-khobar`,
    about: [
      "Al Khobar is the coastal city of the Dammam metropolitan area, known for its corniche, shopping streets and hotels, and for the King Fahd Causeway that starts on its edge and crosses to Bahrain. Many people who work for companies in the Eastern Province live in its compounds and apartment towers.",
      "From Dubai the road runs past Abu Dhabi to the Ghuwaifat and Al Batha border, then north through the Eastern Province. Al Khobar sits at the southern end of the metro area, so it is one of the first places you reach after the long desert stretch.",
    ],
    riders: "Residents of Khobar's compounds, business travellers staying near the corniche, families visiting relatives and people continuing to Bahrain over the King Fahd Causeway ask for this ride.",
    arrive: "Tell us the compound, tower or hotel. Drop-offs are often on the Khobar Corniche, along Prince Turki Street and King Fahd Road, in Al Rakah and near the causeway approach. If you are heading on to Bahrain, say so, since that is a separate border crossing.",
    places: ["Khobar Corniche", "Al Rashid Mall", "King Fahd Causeway", "Prince Turki Street Khobar", "Al Rakah Khobar", "Scitech Khobar"],
    links: [{ name: "Dammam to Al Khobar taxi", href: `${R}/dammam-to-al-khobar`, note: "Within the metro area" }, { name: "Al Hofuf to Al Khobar taxi", href: `${R}/al-hofuf-to-al-khobar`, note: "From Al Ahsa" }],
    faq: [
      { q: "How far is Al Khobar from Dubai?", a: "About 804 km by road, around 8 hours of driving in light traffic, plus the time at the border." },
      { q: "Can I go on from Khobar to Bahrain?", a: "The King Fahd Causeway to Bahrain starts next to Khobar. Tell us if you want to continue, and the plan for that second crossing is confirmed with you." },
      { q: "Is Khobar further from Dubai than Dammam?", a: "They are almost the same distance, about 805 km, because both are reached on the same road through the Eastern Province." },
    ],
  },
  {
    id: "dhahran", slug: "dhahran", name: "Dhahran", ...EP, ar: "الظهران", wiki: "Dhahran", wikidata: "Q268915", lat: 26.2886, lng: 50.1140,
    cityHref: `${T}/eastern-province/dhahran`, airport: DMM, riyadhRoute: `${R}/riyadh-to-dhahran`,
    about: [
      "Dhahran lies between Dammam and Khobar and is best known as the home of Saudi Aramco's headquarters, King Fahd University of Petroleum and Minerals and the King Abdulaziz Center for World Culture (Ithra). Much of it is made up of residential camps and campuses with their own gates.",
      "It is about 787 km from central Dubai, slightly closer than Dammam, because the highway from Al Batha reaches the metro area from the south-west. The last part of the ride is short city driving to your gate.",
    ],
    riders: "Aramco employees and contractors, university staff and students, visitors to Ithra and families living in Dhahran's camps use this route, often with a lot of luggage after time in the UAE.",
    arrive: "Many places in Dhahran have gated access, so name the gate and make sure you have what you need to enter. Common drop-offs are Ithra, the university, the Dhahran Mall area and hotels on King Saud Road.",
    places: ["King Abdulaziz Center for World Culture", "King Fahd University of Petroleum and Minerals", "Dhahran Mall", "Saudi Aramco Dhahran", "King Saud Road Dhahran", "Dhahran Expo"],
    faq: [
      { q: "How far is Dhahran from Dubai by road?", a: "About 787 km, around 7 hours 45 minutes of driving in light traffic, not counting the border." },
      { q: "Can the driver go inside a gated camp in Dhahran?", a: "That depends on the camp's own entry rules. Tell us the gate, and if the car cannot enter we agree a drop-off at the gate." },
    ],
  },
  {
    id: "al-ahsa", slug: "al-ahsa", name: "Al Ahsa", alt: ["Al Hofuf", "Hofuf", "Al Hasa"], ...EP, ar: "الأحساء", wiki: "Hofuf", wikidata: "Q27136", lat: 25.3833, lng: 49.5860,
    cityHref: `${T}/eastern-province/al-hofuf`, airport: HOF, riyadhRoute: `${R}/riyadh-to-al-hofuf`,
    about: [
      "Al Ahsa is one of the largest oases in the world, a belt of palm groves, springs and towns around its main city, Al Hofuf. The Al-Ahsa Oasis was added to the UNESCO World Heritage List in 2018, and Jabal Al Qarah with its caves and the old Qaisariya market in Hofuf draw visitors all year.",
      "At about 736 km, Al Ahsa is the closest of the large Saudi centres to Dubai. After the Al Batha border the road runs north past Salwa and reaches the oasis from the south-east, before any of the Eastern Province coast cities.",
    ],
    riders: "Families from Al Ahsa coming home from the UAE, visitors to the oasis and its heritage sites, students at King Faisal University and people travelling on to Riyadh, which is on the same road, ask for this ride.",
    arrive: "Al Ahsa covers a wide area of towns and farms, so give the town (Al Hofuf, Al Mubarraz or a village) and the street or landmark. Common drop-offs are central Hofuf near the Qaisariya market, Al Mubarraz, King Faisal University and Al-Ahsa International Airport.",
    places: ["Al Qaisariya Souq Hofuf", "Jabal Al Qarah", "Ibrahim Palace Hofuf", "King Faisal University", "Al Mubarraz", "Al-Ahsa International Airport"],
    links: [{ name: "Dammam to Al Hofuf taxi", href: `${R}/dammam-to-al-hofuf`, note: "Within the Eastern Province" }],
    faq: [
      { q: "How far is Al Ahsa from Dubai?", a: "About 736 km by road to Al Hofuf, around 7 hours of driving in light traffic, plus the border at Ghuwaifat and Al Batha." },
      { q: "Is Al Hofuf the same as Al Ahsa?", a: "Al Hofuf is the main city of the Al Ahsa oasis. People use both names for the trip; tell us the exact town in the oasis." },
    ],
  },
  {
    id: "jubail", slug: "jubail", name: "Jubail", alt: ["Al Jubail"], ...EP, ar: "الجبيل", wiki: "Jubail", wikidata: "Q27430", lat: 27.0046, lng: 49.6580,
    cityHref: `${T}/eastern-province/jubail`, airport: DMM, riyadhRoute: `${R}/riyadh-to-jubail`,
    about: [
      "Jubail is an industrial city on the Gulf coast north of Dammam, with one of the largest industrial zones in the Middle East alongside the older fishing town. Its petrochemical plants, port and residential districts employ and house a large international workforce.",
      "The route from Dubai crosses at Ghuwaifat and Al Batha, runs up to the Dammam area and continues north along the coast highway to Jubail, about 874 km in all.",
    ],
    riders: "Engineers, plant workers and contractors on rotation, families living in Jubail Industrial City and visitors to the old town and its beaches ask for this ride.",
    arrive: "Jubail Industrial City and the old town are about 20 km apart, so say which one you need. Drop-offs are often in the Fanateer and Deffi districts, at company camps, at hotels on the corniche or in the old town centre.",
    places: ["Al Fanateer Beach", "Jubail Industrial City", "Al Deffi Jubail", "Jubail Corniche", "Al Nakheel Beach Jubail", "Jubail Commercial Port"],
    links: [{ name: "Dammam to Jubail taxi", href: `${R}/dammam-to-jubail`, note: "From the Dammam area" }],
    faq: [
      { q: "How far is Jubail from Dubai?", a: "About 874 km by road, around 8 hours 35 minutes of driving in light traffic, not counting the border." },
      { q: "Can you drop me at a plant or camp gate in Jubail?", a: "Yes, give the company, the gate and a phone number. Entry past the gate follows the site's own rules." },
    ],
  },
  {
    id: "qatif", slug: "qatif", name: "Qatif", alt: ["Al Qatif"], ...EP, ar: "القطيف", wiki: "Qatif", wikidata: "Q847660", lat: 26.5560, lng: 50.0080,
    cityHref: `${T}/eastern-province/al-qatif`, airport: DMM,
    about: [
      "Qatif is an old oasis and fishing town on the Gulf coast just north of Dammam, with palm farms, a busy fish market and Tarout Island, which is linked to the mainland by road. The governorate includes towns such as Safwa, Saihat and Awamiyah.",
      "The trip from Dubai follows the same road as Dammam and continues a few kilometres north, about 819 km from central Dubai.",
    ],
    riders: "Families from Qatif and Saihat returning home, workers at plants in the area and visitors to Tarout Island and the coast ask for this ride.",
    arrive: "Tell us the town within the governorate, such as Qatif city, Saihat, Safwa or Tarout, and the street or landmark, so the driver goes straight there.",
    places: ["Tarout Island", "Tarout Castle", "Qatif Corniche", "Saihat", "Safwa", "Qatif Fish Market"],
    links: [{ name: "Dammam to Al Qatif taxi", href: `${R}/dammam-to-al-qatif`, note: "From Dammam" }],
    faq: [
      { q: "How far is Qatif from Dubai?", a: "About 819 km by road, around 8 hours of driving in light traffic, plus the border." },
      { q: "Do you go to Tarout Island and Saihat?", a: "Yes, give the exact place in your request. Both are part of the Qatif governorate, a short drive from Qatif city." },
    ],
  },
  {
    id: "abqaiq", slug: "abqaiq", name: "Abqaiq", alt: ["Buqayq"], ...EP, ar: "بقيق", wiki: "Abqaiq", wikidata: "Q27177", lat: 25.9350, lng: 49.6670,
    airport: DMM,
    about: [
      "Abqaiq is an inland town of the Eastern Province between Al Ahsa and Dammam, built around one of the largest oil processing facilities in the world. It has a Saudi Aramco residential community as well as the town itself.",
      "From Dubai it is about 779 km: the road crosses at Ghuwaifat and Al Batha, runs north past Salwa and turns off the main Dammam highway to Abqaiq.",
    ],
    riders: "Aramco staff and contractors, families living in Abqaiq and travellers heading on to Dammam or Al Ahsa ask for this ride.",
    arrive: "Say whether you are going to the town or to the residential community, and give the gate. Entry to company areas follows the site's own rules.",
    places: ["Abqaiq", "Abqaiq Aramco Community", "Dammam", "Al Hofuf"],
    faq: [
      { q: "How far is Abqaiq from Dubai?", a: "About 779 km by road, around 7 hours 45 minutes of driving in light traffic, not counting the border." },
      { q: "Is Abqaiq on the way to Dammam?", a: "It is just off the highway between Salwa and Dammam, so a stop in Abqaiq can be added to a Dammam trip. Ask for it in your request." },
    ],
  },
  {
    id: "ras-tanura", slug: "ras-tanura", name: "Ras Tanura", ...EP, ar: "رأس تنورة", wiki: "Ras Tanura", wikidata: "Q27222", lat: 26.6440, lng: 50.1590,
    airport: DMM,
    about: [
      "Ras Tanura is on a peninsula on the Gulf coast north of Qatif, home to a large refinery and oil export terminal and a Saudi Aramco residential area with beaches. The town of Ras Tanura sits at the landward end of the peninsula.",
      "The ride from Dubai goes through the Dammam area and out along the coast past Qatif, about 852 km in all.",
    ],
    riders: "Refinery and terminal staff, contractors on rotation and families living on the peninsula ask for this ride.",
    arrive: "Tell us whether you are going to the town or the company area and which gate. Drop-off inside company areas depends on their entry rules.",
    places: ["Ras Tanura", "Ras Tanura Aramco Community", "Safwa", "Qatif"],
    faq: [
      { q: "How far is Ras Tanura from Dubai?", a: "About 852 km by road, around 8 hours 50 minutes of driving in light traffic, not counting the border." },
      { q: "Can I share the car with colleagues going to Ras Tanura?", a: "Yes. The fare is per car, so a group can travel together. Tell us the number of people and bags and we suggest the vehicle." },
    ],
  },
  {
    id: "salwa", slug: "salwa", name: "Salwa", ...EP, ar: "سلوى", lat: 24.7408, lng: 50.7583,
    airport: HOF,
    about: [
      "Salwa is a small town in the far south-east of the Eastern Province, close to the Saudi border with Qatar. The Salwa crossing, opposite Abu Samra on the Qatar side, is the only land border between Saudi Arabia and Qatar, so most traffic through the town is heading to or from Doha.",
      "It is the first Saudi town of any size after the Al Batha border, about 590 km from central Dubai. From the border the road runs north-west along the coast of the Gulf of Salwa.",
    ],
    riders: "Travellers who are heading on to Qatar, people working at the border and in the town, and families who want a shorter road trip into Saudi Arabia ask for this ride.",
    arrive: "Tell us whether you are going to Salwa town, to the Salwa border post for Qatar, or somewhere near it. If you want to continue to Doha, say so, because that is a second border crossing and the plan for it is confirmed with you.",
    places: ["Salwa", "Salwa border crossing", "Abu Samra border crossing", "Al Batha border crossing"],
    faq: [
      { q: "How far is Salwa from Dubai?", a: "About 590 km by road, around 5 hours 25 minutes of driving in light traffic, plus the time at the Ghuwaifat and Al Batha border." },
      { q: "Can I get to Qatar this way?", a: "The road from Dubai to Qatar runs through Saudi Arabia: in at Al Batha and out at Salwa. Ask us about the whole trip and we confirm what can be arranged, including both crossings." },
    ],
  },
  {
    id: "haradh", slug: "haradh", name: "Haradh", ...EP, ar: "حرض", wiki: "Haradh", wikidata: "Q3127238", lat: 24.1500, lng: 49.0700,
    airport: HOF,
    about: [
      "Haradh is a desert town in the south-west of the Eastern Province, with a large gas plant, oil fields nearby and irrigated farms. It sits on the highway that links Al Ahsa with Al Kharj and Riyadh.",
      "On the road from Dubai, the usual route crosses at Al Batha, continues to Al Ahsa and then turns south-west on Highway 10 to Haradh, about 896 km in all.",
    ],
    riders: "Staff and contractors at the gas plant and oil fields, farm workers and families living in the area ask for this ride.",
    arrive: "Give the plant, camp or farm name and the gate, with a phone number. Much of the area is industrial or agricultural, so a map pin helps the driver most.",
    places: ["Haradh", "Haradh Gas Plant", "Al Hofuf", "Al Kharj"],
    faq: [
      { q: "How far is Haradh from Dubai?", a: "About 896 km by road, around 9 hours of driving in light traffic, not counting the border." },
      { q: "Which way does the taxi go to Haradh?", a: "The route we estimate goes through Al Ahsa and then along Highway 10. The exact road is agreed with the driver for your trip." },
    ],
  },
  {
    id: "nairyah", slug: "nairyah", name: "Nairyah", alt: ["An Nairiyah"], ...EP, ar: "النعيرية", wiki: "Nariyah", wikidata: "Q3335220", lat: 27.4700, lng: 48.3800,
    airport: DMM,
    about: [
      "Nairyah is an inland town in the north of the Eastern Province, on the highway from Dammam towards Hafar Al Batin. It serves the farms and desert settlements around it and the oil and gas sites nearby.",
      "From Dubai the road runs to the Dammam area and then north-west on Highway 85 to Nairyah, about 1,009 km in all.",
    ],
    riders: "Families from Nairyah and the villages around it, workers at nearby industrial sites and travellers going on to Hafar Al Batin ask for this ride.",
    arrive: "Give the district or landmark in Nairyah, or a map pin if you are going to a farm or a camp outside the town.",
    places: ["Nairyah", "Qaryat Al Ulya", "Hafar Al Batin", "Jubail"],
    faq: [
      { q: "How far is Nairyah from Dubai?", a: "About 1,009 km by road, around 10 hours of driving in light traffic, plus the border." },
      { q: "Is Nairyah on the way to Hafar Al Batin?", a: "Yes, it is on Highway 85 between Dammam and Hafar Al Batin." },
    ],
  },
  {
    id: "khafji", slug: "khafji", name: "Khafji", alt: ["Al Khafji"], ...EP, ar: "الخفجي", wiki: "Khafji", wikidata: "Q1771721", lat: 28.4390, lng: 48.4910,
    airport: DMM,
    about: [
      "Khafji is a coastal town in the far north of the Eastern Province, right by the border with Kuwait. It grew around the offshore oil fields of the former Neutral Zone, and the Al Khafji crossing into Kuwait (Nuwaiseeb on the Kuwaiti side) is just north of the town.",
      "From Dubai the road crosses into Saudi Arabia at Al Batha, runs up to Dammam and continues north along the coast highway past Jubail, about 1,085 km in all.",
    ],
    riders: "Oil field staff, families living in Khafji and travellers going on to Kuwait ask for this ride.",
    arrive: "Tell us the district or the company site in Khafji. If you want to go on to Kuwait, say so, because the plan for that crossing is confirmed with you separately.",
    places: ["Khafji", "Khafji Corniche", "Al Khafji border crossing", "Jubail"],
    faq: [
      { q: "How far is Khafji from Dubai?", a: "About 1,085 km by road, around 10 hours 50 minutes of driving in light traffic, not counting the border." },
      { q: "Can I continue from Khafji to Kuwait?", a: "Khafji is next to the Kuwait border. Ask us about the whole trip and we confirm what can be arranged for the second crossing." },
    ],
  },
  {
    id: "hafar-al-batin", slug: "hafar-al-batin", name: "Hafar Al Batin", ...EP, ar: "حفر الباطن", wiki: "Hafar al-Batin", wikidata: "Q27400", lat: 28.4328, lng: 45.9708,
    cityHref: `${T}/eastern-province/hafar-al-batin`, riyadhRoute: `${R}/riyadh-to-hafar-al-batin`,
    about: [
      "Hafar Al Batin is the main city of the far north of the Eastern Province, in the dry valley of Wadi Al Batin near the borders with Kuwait and Iraq. It is a regional centre for the military, farming and trade of the north-east.",
      "The road from Dubai goes through the Dammam area and then north-west on Highway 85 through Nairyah, about 1,272 km in all. It is one of the longer routes in the Eastern Province and usually takes most of a day.",
    ],
    riders: "Families from Hafar Al Batin, military and government staff and travellers from the northern towns ask for this ride.",
    arrive: "Give the district or the base or office you are going to, with a phone number, since the city is spread along the valley.",
    places: ["Hafar Al Batin", "King Khalid Military City", "Nairyah", "Qaisumah"],
    faq: [
      { q: "How far is Hafar Al Batin from Dubai?", a: "About 1,272 km by road, around 12 hours 55 minutes of driving in light traffic, plus the border." },
      { q: "Can the trip be split over two days?", a: "Tell us if you want to stop overnight on the way. Any overnight stop is agreed with you before you travel." },
    ],
  },
  {
    id: "batha", slug: "al-batha-border", name: "Al Batha border", alt: ["Batha border", "Ghuwaifat border"], ...EP, ar: "منفذ البطحاء", lat: 24.1199, lng: 51.5966,
    about: [
      "Al Batha is the Saudi border post on the road from the UAE, opposite Ghuwaifat on the UAE side, in the far west of Abu Dhabi emirate. It is the only road crossing between the two countries, so every road journey from Dubai into Saudi Arabia passes through it. The crossing is reported to be open 24 hours.",
      "From central Dubai the border is about 456 km, around 4 hours of driving in light traffic, almost all of it on the E11 past Abu Dhabi and along the coast through Al Ruwais and Al Sila.",
    ],
    riders: "This page is for travellers who want a ride from Dubai to the border itself, for example to meet family or a company car on the Saudi side, and for anyone checking the first stage of a longer trip into Saudi Arabia.",
    arrive: "Tell us exactly where you want to be dropped: the UAE post at Ghuwaifat, or onward past the Saudi post at Al Batha. If you are continuing into Saudi Arabia, it is usually simpler to book the whole trip to your destination, and the border plan is confirmed with you.",
    places: ["Ghuwaifat border crossing", "Al Batha border crossing", "Al Sila", "Al Ruwais", "Salwa"],
    faq: [
      { q: "How far is the Saudi border from Dubai?", a: "About 456 km by road to Al Batha, around 4 hours of driving in light traffic, on the E11 through Abu Dhabi emirate." },
      { q: "Is the Ghuwaifat and Al Batha crossing open at night?", a: "It is reported to be open 24 hours. Queues vary, and are often longest on Thursday and Friday evenings and around holidays." },
      { q: "Is Al Batha the only road border between the UAE and Saudi Arabia?", a: "Yes, Ghuwaifat on the UAE side and Al Batha on the Saudi side is the one road crossing between the two countries." },
    ],
  },
  // ------------------------------------------------------------------ Riyadh Region
  {
    id: "riyadh", slug: "riyadh", name: "Riyadh", ...RY, ar: "الرياض", wiki: "Riyadh", wikidata: "Q3692", lat: 24.7136, lng: 46.6753,
    cityHref: "/riyadh-taxi-service", airport: RUH,
    about: [
      "Riyadh is the capital and largest city of Saudi Arabia, the seat of government and the centre of most of the country's business. It is also the hub of the Saudi road network, so many longer trips from Dubai, to Qassim, Makkah or the south, pass through it.",
      "From Dubai the road crosses at Ghuwaifat and Al Batha, runs north past Salwa to Al Ahsa and then west across the desert on the highway to Riyadh, about 1,057 km in all. It is a long day, but all of it is on main highways.",
    ],
    riders: "Business travellers, families moving between the UAE and Riyadh, government and company staff, students and travellers whose flights from Dubai are disrupted ask for this ride. Some book it to reach King Khalid International Airport and fly on from Riyadh.",
    arrive: "Riyadh is very large, so give the district and the street, hotel or office. Common drop-offs are Olaya, the King Abdullah Financial District, Al Malqa, Al Nakheel, Diplomatic Quarter hotels and King Khalid International Airport in the north.",
    places: ["Kingdom Centre Riyadh", "King Abdullah Financial District", "Al Olaya Riyadh", "Diplomatic Quarter Riyadh", "Boulevard City Riyadh", "King Khalid International Airport"],
    links: [{ name: "Riyadh to Dubai taxi", href: `${DUBAI_BASE}/riyadh-to-dubai`, note: "The same road, starting in Riyadh" }, { name: "Riyadh intercity routes", href: R, note: "Onward trips from Riyadh" }],
    faq: [
      { q: "How far is Riyadh from Dubai by road?", a: "About 1,057 km, around 10 hours 30 minutes of driving in light traffic. The Ghuwaifat and Al Batha border comes on top of that." },
      { q: "Can I take a taxi from Dubai to Riyadh airport?", a: "Yes. Give your flight time and we plan the pickup in Dubai with extra time for the border and the long drive." },
      { q: "Is there a page for the trip from Riyadh to Dubai?", a: "Yes, the Riyadh to Dubai taxi page covers rides that start in Riyadh." },
    ],
  },
  {
    id: "diriyah", slug: "diriyah", name: "Diriyah", alt: ["Al Diriyah", "Dariyah"], ...RY, ar: "الدرعية", wiki: "Diriyah", wikidata: "Q277505", lat: 24.7370, lng: 46.5750,
    cityHref: "/riyadh-taxi-service", airport: RUH,
    about: [
      "Diriyah is on the north-western edge of Riyadh, in Wadi Hanifa. It was the first capital of the Saudi state, and its At-Turaif district, with its mud-brick palaces, was added to the UNESCO World Heritage List in 2010. Today the area around At-Turaif and the Bujairi Terrace restaurants is one of the main visitor destinations in the country.",
      "The route from Dubai is the same as to Riyadh, about 1,059 km, with a short last stretch across the north-west of the city to Diriyah.",
    ],
    riders: "Visitors to At-Turaif and Bujairi, guests of the hotels in the Diriyah area and people living in the Wadi Hanifa districts ask for this ride.",
    arrive: "Give the hotel or the place in Diriyah: At-Turaif, Bujairi Terrace, a hotel or a home address. Access to some parts of the heritage area follows its own rules for vehicles.",
    places: ["At-Turaif District", "Bujairi Terrace", "Wadi Hanifa", "Diriyah Gate", "Salwa Palace Diriyah"],
    links: [{ name: "Dubai to Riyadh taxi", href: `${DUBAI_BASE}/dubai-to-riyadh`, note: "The same road to central Riyadh" }],
    faq: [
      { q: "How far is Diriyah from Dubai?", a: "About 1,059 km by road, around 10 hours 30 minutes of driving in light traffic, plus the border." },
      { q: "Is Diriyah part of Riyadh?", a: "It is its own governorate on the north-western edge of the city, a short drive from central Riyadh." },
    ],
  },
  {
    id: "al-kharj", slug: "al-kharj", name: "Al Kharj", ...RY, ar: "الخرج", wiki: "Al-Kharj", wikidata: "Q2162128", lat: 24.1556, lng: 47.3120,
    cityHref: `${T}/riyadh-region/al-kharj`, airport: RUH, riyadhRoute: `${R}/riyadh-to-al-kharj`,
    about: [
      "Al Kharj is a farming and industrial city south-east of Riyadh, known for its dairy and poultry farms, date palms and the Prince Sattam bin Abdulaziz University. Prince Sultan Air Base is nearby.",
      "The route we estimate from Dubai goes through Al Ahsa and then south-west on Highway 10 past Haradh, reaching Al Kharj without going into Riyadh, about 1,081 km in all.",
    ],
    riders: "University staff and students, farm and factory workers, base personnel and families living in Al Kharj ask for this ride.",
    arrive: "Give the district, the university campus, the farm or the company, with a phone number. The city and its farms cover a large area.",
    places: ["Al Kharj", "Prince Sattam bin Abdulaziz University", "Ain Heet Cave", "Al Dilam"],
    faq: [
      { q: "How far is Al Kharj from Dubai?", a: "About 1,081 km by road, around 11 hours of driving in light traffic, not counting the border." },
      { q: "Does the taxi have to go through Riyadh to reach Al Kharj?", a: "No. The route we estimate goes from Al Ahsa through Haradh on Highway 10. The exact road is agreed with the driver for your trip." },
    ],
  },
  {
    id: "wadi-al-dawasir", slug: "wadi-al-dawasir", name: "Wadi Al Dawasir", ...RY, ar: "وادي الدواسر", wiki: "Wadi ad-Dawasir", wikidata: "Q97290701", lat: 20.4600, lng: 45.2000,
    airport: RUH, riyadhRoute: `${R}/riyadh-to-wadi-al-dawasir`,
    about: [
      "Wadi Al Dawasir is a governorate in the far south of the Riyadh Region, an oasis valley of farms on the edge of the Empty Quarter. Its main town, Al Khamasin, sits on the highway between Riyadh and Najran.",
      "From Dubai the road runs through Al Ahsa to Riyadh and then south on Highway 10, about 1,639 km in all. It is a long trip that many travellers split into two days.",
    ],
    riders: "Families from Wadi Al Dawasir, farm owners and workers and travellers going on to Najran ask for this ride.",
    arrive: "Give the town (Al Khamasin or another) and a landmark or map pin, since farms and villages are spread along the valley.",
    places: ["Al Khamasin", "Wadi Al Dawasir", "Al Sulayyil", "Najran"],
    faq: [
      { q: "How far is Wadi Al Dawasir from Dubai?", a: "About 1,639 km by road, around 17 hours 30 minutes of driving in light traffic, plus the border." },
      { q: "Can the trip stop overnight in Riyadh?", a: "Yes, if you ask for it. Any overnight stop is agreed with you before you travel." },
    ],
  },
  // ------------------------------------------------------------------ Qassim and Hail
  {
    id: "buraydah", slug: "buraydah", name: "Buraydah", alt: ["Buraidah"], region: "Qassim Region", regionPath: `${T}/qassim-region`, ar: "بريدة", wiki: "Buraydah, Saudi Arabia", wikidata: "Q259253", lat: 26.3260, lng: 43.9750,
    cityHref: `${T}/qassim-region/buraydah`, airport: { name: "Prince Naif bin Abdulaziz International Airport", code: "ELQ", href: `${A}/prince-naif-bin-abdulaziz-international-airport` }, riyadhRoute: `${R}/riyadh-to-buraydah`,
    about: [
      "Buraydah is the capital of the Qassim Region in central Saudi Arabia, a farming centre famous for its dates and its large date market, which is busiest in the late summer harvest season.",
      "The road from Dubai crosses at Al Batha, runs through Al Ahsa to Riyadh and then north-west on Highway 65 to Qassim, about 1,390 km in all.",
    ],
    riders: "Families from Qassim, traders, students at Qassim University and travellers going on to Madinah or Hail ask for this ride.",
    arrive: "Give the district and the street or landmark in Buraydah, or tell us if you are going to Unaizah or another Qassim town.",
    places: ["Buraydah Date Market", "King Abdullah Park Buraydah", "Qassim University", "Prince Naif bin Abdulaziz International Airport", "Unaizah"],
    faq: [
      { q: "How far is Buraydah from Dubai?", a: "About 1,390 km by road, around 13 hours 35 minutes of driving in light traffic, plus the border." },
      { q: "Can I go on to Unaizah?", a: "Yes, Unaizah is about 30 km south of Buraydah. Say so in your request." },
    ],
  },
  {
    id: "unaizah", slug: "unaizah", name: "Unaizah", alt: ["Onaizah"], region: "Qassim Region", regionPath: `${T}/qassim-region`, ar: "عنيزة", wiki: "Unaizah", wikidata: "Q27138", lat: 26.0840, lng: 43.9940,
    airport: { name: "Prince Naif bin Abdulaziz International Airport", code: "ELQ", href: `${A}/prince-naif-bin-abdulaziz-international-airport` },
    about: [
      "Unaizah is the second city of the Qassim Region, south of Buraydah, with old mud-brick quarters, palm farms and a well-known date festival. It has a reputation as one of the cultural centres of central Arabia.",
      "The route from Dubai goes through Al Ahsa and Riyadh and then north-west on Highway 65, about 1,394 km in all.",
    ],
    riders: "Families from Unaizah, visitors to its heritage quarter and its date season, and students and staff at local colleges ask for this ride.",
    arrive: "Give the district, the street or the farm. If you also need to stop in Buraydah, add it to the request.",
    places: ["Unaizah Heritage Village", "Unaizah", "Buraydah", "Prince Naif bin Abdulaziz International Airport"],
    links: [{ name: "Taxi in Buraydah", href: `${T}/qassim-region/buraydah`, note: "The Qassim capital, about 30 km north" }],
    faq: [
      { q: "How far is Unaizah from Dubai?", a: "About 1,394 km by road, around 13 hours 35 minutes of driving in light traffic, not counting the border." },
      { q: "Is Unaizah far from Buraydah?", a: "No, it is about 30 km to the south, in the same region." },
    ],
  },
  {
    id: "hail", slug: "hail", name: "Hail", alt: ["Ha'il"], region: "Hail Region", regionPath: `${T}/hail-region`, ar: "حائل", wiki: "Hail (city)", wikidata: "Q675568", lat: 27.5219, lng: 41.6907,
    cityHref: `${T}/hail-region/hail`, airport: { name: "Hail International Airport", code: "HAS", href: `${A}/hail-regional-airport` }, riyadhRoute: `${R}/riyadh-to-hail`,
    about: [
      "Hail is the capital of the Hail Region in the north, set between the Aja and Salma mountains. The rock art of Jubbah and Shuwaymis nearby was added to the UNESCO World Heritage List in 2015, and the city's forts recall its time as the seat of the Al Rashid emirate.",
      "From Dubai the road runs through Al Ahsa, Riyadh and Qassim and then north on Highway 65, about 1,671 km in all, a trip that is often split into two days.",
    ],
    riders: "Families from Hail, university staff and students, visitors to the rock art sites and travellers going on to Al Jouf ask for this ride.",
    arrive: "Give the district and the street or hotel in Hail. If you want to go on to Jubbah, add it, since it is about 100 km further north.",
    places: ["Qishlah Palace Hail", "Aja Mountains", "Jubbah rock art", "University of Hail", "Hail International Airport"],
    faq: [
      { q: "How far is Hail from Dubai?", a: "About 1,671 km by road, around 16 hours 15 minutes of driving in light traffic, plus the border." },
      { q: "Can the ride include a stop in Qassim?", a: "Yes, Qassim is on the way. Ask for the stop in your request." },
    ],
  },
  // ------------------------------------------------------------------ Makkah and Madinah
  {
    id: "makkah", slug: "makkah", name: "Makkah", alt: ["Mecca"], ...MK, ar: "مكة المكرمة", wiki: "Mecca", wikidata: "Q5806", lat: 21.4225, lng: 39.8262,
    cityHref: `${T}/makkah-region/makkah`, airport: JED, riyadhRoute: `${R}/riyadh-to-makkah`,
    about: [
      "Makkah is the holiest city in Islam, home to the Masjid al-Haram and the Kaaba, and the destination of the Umrah and Hajj pilgrimages. Pilgrims from the UAE often prefer to travel by road with their family in one car, and more so when flights are disrupted.",
      "The road from Dubai crosses at Ghuwaifat and Al Batha, runs through Al Ahsa to Riyadh and then west across the country on Highway 40 past Taif, about 1,924 km in all. It is close to 20 hours of driving, so most families plan it over two days.",
    ],
    riders: "Umrah pilgrims travelling as families or groups, residents of the UAE visiting relatives in Makkah and travellers whose flights to Jeddah have been cancelled ask for this ride.",
    arrive: "Give the hotel name and its street, for example on Ibrahim Al Khalil Street, in the Aziziyah district or near the Haram. Vehicle access close to the Haram follows the traffic rules in force at the time, so the drop-off point is agreed with you.",
    places: ["Masjid al-Haram", "Abraj Al Bait", "Ibrahim Al Khalil Street", "Al Aziziyah Makkah", "Jabal al-Nour", "Mina"],
    links: [UMRAH, { name: "Makkah to Madinah taxi", href: `${R}/makkah-to-madinah`, note: "The next leg for many pilgrims" }],
    faq: [
      { q: "How far is Makkah from Dubai by road?", a: "About 1,924 km, around 20 hours of driving in light traffic, plus the border. Most travellers plan it over two days." },
      { q: "Can we do Umrah by taxi from Dubai?", a: "Yes, you can book the road trip from Dubai to Makkah. Visas and Umrah permits are the traveller's responsibility; send us your dates and hotel and we confirm the car and the plan." },
      { q: "Can the trip continue to Madinah?", a: "Yes. Many pilgrims go on from Makkah to Madinah; ask for both legs in one request." },
    ],
  },
  {
    id: "jeddah", slug: "jeddah", name: "Jeddah", ...MK, ar: "جدة", wiki: "Jeddah", wikidata: "Q374365", lat: 21.5433, lng: 39.1728,
    cityHref: `${T}/makkah-region/jeddah`, airport: JED, riyadhRoute: `${R}/riyadh-to-jeddah`,
    about: [
      "Jeddah is the main city of the Red Sea coast and the gateway for pilgrims to Makkah. Its old town, Al Balad, was added to the UNESCO World Heritage List in 2014, and its long corniche, port and King Abdulaziz International Airport make it the country's second city.",
      "From Dubai the road runs through Al Ahsa and Riyadh and then west on Highway 40 past Taif and Makkah, about 2,007 km in all. It is one of the longest routes on this site and is normally planned over two days.",
    ],
    riders: "Families moving between the UAE and Jeddah, business travellers, pilgrims who want to start in Jeddah and people whose flights from Dubai have been cancelled ask for this ride.",
    arrive: "Give the district and the hotel or address: Al Balad, the Corniche, Al Rawdah, Al Hamra, Obhur or King Abdulaziz International Airport in the north. If you want to stop in Makkah on the way, add it to the request.",
    places: ["Al Balad Jeddah", "Jeddah Corniche", "King Fahd's Fountain", "Red Sea Mall", "Obhur", "King Abdulaziz International Airport"],
    links: [UMRAH, { name: "Makkah to Jeddah taxi", href: `${R}/makkah-to-jeddah`, note: "Between Makkah and Jeddah" }],
    faq: [
      { q: "How far is Jeddah from Dubai by road?", a: "About 2,007 km, around 20 hours 50 minutes of driving in light traffic, plus the border." },
      { q: "Does the road to Jeddah pass Makkah?", a: "The usual route on Highway 40 runs past Taif and Makkah before Jeddah. Non-Muslims cannot enter Makkah, and the road is then planned around the city." },
    ],
  },
  {
    id: "taif", slug: "taif", name: "Taif", alt: ["Al Taif"], ...MK, ar: "الطائف", wiki: "Taif", wikidata: "Q182640", lat: 21.2703, lng: 40.4158,
    cityHref: `${T}/makkah-region/taif`, airport: { name: "Taif International Airport", code: "TIF", href: `${A}/taif-international-airport` }, riyadhRoute: `${R}/riyadh-to-taif`,
    about: [
      "Taif is a mountain city in the Sarawat range above Makkah, at around 1,800 metres, known for its cooler summers, rose farms and fruit orchards. It is the summer retreat of many families from the Hejaz.",
      "The road from Dubai goes through Al Ahsa and Riyadh and then west on Highway 40 to Taif, about 1,841 km in all.",
    ],
    riders: "Families on a summer holiday, visitors to the rose farms in spring, residents of Taif and pilgrims who stay in Taif before going down to Makkah ask for this ride.",
    arrive: "Give the district or the hotel, for example in Al Hada, Al Shafa or central Taif. Al Hada and Al Shafa are up in the mountains, so allow extra time for the last part of the road.",
    places: ["Al Hada Taif", "Al Shafa Taif", "Shubra Palace", "Al Rudaf Park", "Taif International Airport"],
    links: [{ name: "Makkah to Taif taxi", href: `${R}/makkah-to-taif`, note: "Down to Makkah" }],
    faq: [
      { q: "How far is Taif from Dubai?", a: "About 1,841 km by road, around 19 hours of driving in light traffic, plus the border." },
      { q: "Can I go on to Makkah from Taif?", a: "Yes, Makkah is below Taif on the mountain road. Ask for both stops in one request." },
    ],
  },
  {
    id: "madinah", slug: "madinah", name: "Madinah", alt: ["Medina", "Madina"], ...MD, ar: "المدينة المنورة", wiki: "Medina", wikidata: "Q35484", lat: 24.4672, lng: 39.6111,
    cityHref: `${T}/madinah-region/madinah`, airport: MED, riyadhRoute: `${R}/riyadh-to-madinah`,
    about: [
      "Madinah is the second holiest city in Islam, home to the Prophet's Mosque (Al-Masjid an-Nabawi) and Quba Mosque. Pilgrims visit before or after Umrah, and many families from the UAE travel to it by road.",
      "From Dubai the road runs through Al Ahsa, Riyadh and Qassim and then west on Highway 65 to Madinah, about 1,871 km in all, usually planned over two days.",
    ],
    riders: "Pilgrims on Ziyarat, families combining Madinah with Umrah in Makkah, residents of the UAE visiting relatives and travellers whose flights have been cancelled ask for this ride.",
    arrive: "Give the hotel and the side of the Haram it is on, or the street and district. Vehicle access near the Prophet's Mosque follows the traffic rules in force, so the drop-off point is agreed with you.",
    places: ["Al-Masjid an-Nabawi", "Quba Mosque", "Mount Uhud", "King Fahd Road Madinah", "Prince Mohammad bin Abdulaziz International Airport"],
    links: [UMRAH, { name: "Makkah to Madinah taxi", href: `${R}/makkah-to-madinah`, note: "Between the two holy cities" }],
    faq: [
      { q: "How far is Madinah from Dubai by road?", a: "About 1,871 km, around 18 hours of driving in light traffic, plus the border. Most travellers split it over two days." },
      { q: "Which way does the taxi go to Madinah?", a: "The route we estimate runs through Al Ahsa and Riyadh, then north-west through Qassim on Highway 65. The exact road is agreed with the driver." },
    ],
  },
  {
    id: "yanbu", slug: "yanbu", name: "Yanbu", ...MD, ar: "ينبع", wiki: "Yanbu", wikidata: "Q466027", lat: 24.0890, lng: 38.0630,
    cityHref: `${T}/madinah-region/yanbu`, airport: { name: "Prince Abdulmohsen bin Abdulaziz International Airport", code: "YNB", href: `${A}/prince-abdulmohsen-bin-abdulaziz-international-airport` }, riyadhRoute: `${R}/riyadh-to-yanbu`,
    about: [
      "Yanbu is a Red Sea port city west of Madinah, with a large industrial city, refineries and a historic old town. Its coral reefs and beaches also bring divers and weekend visitors.",
      "From Dubai the road goes through Riyadh, Qassim and Madinah and then down to the coast, about 2,103 km in all, one of the longest routes on this site.",
    ],
    riders: "Industrial city staff and contractors, families living in Yanbu and visitors to the Red Sea coast ask for this ride.",
    arrive: "Say whether you are going to Yanbu Al Bahr (the old town), the Royal Commission industrial city or Yanbu Al Nakhl, and give the district or company gate.",
    places: ["Yanbu Al Bahr", "Yanbu Industrial City", "Yanbu Corniche", "Yanbu Al Nakhl", "Prince Abdulmohsen bin Abdulaziz International Airport"],
    links: [{ name: "Madinah to Yanbu taxi", href: `${R}/madinah-to-yanbu`, note: "From Madinah" }],
    faq: [
      { q: "How far is Yanbu from Dubai?", a: "About 2,103 km by road, around 20 hours 35 minutes of driving in light traffic, plus the border." },
      { q: "Can I stop in Madinah on the way to Yanbu?", a: "Yes, Madinah is on the route. Add the stop to your request." },
    ],
  },
  {
    id: "alula", slug: "alula", name: "AlUla", alt: ["Al Ula", "Al-Ula"], ...MD, ar: "العلا", wiki: "Al-Ula", wikidata: "Q27242", lat: 26.6085, lng: 37.9232,
    cityHref: `${T}/madinah-region/alula`, airport: { name: "AlUla International Airport", code: "ULH", href: `${A}/alula-international-airport` }, riyadhRoute: `${R}/riyadh-to-alula`,
    about: [
      "AlUla is an oasis in the north-west, surrounded by sandstone mountains and ancient sites. Hegra (Al-Hijr), with its Nabataean tombs, became Saudi Arabia's first UNESCO World Heritage Site in 2008, and the old town, Elephant Rock and the Maraya concert hall draw visitors through the cooler months.",
      "From Dubai the road runs through Riyadh, Qassim and Hail and then west on Highway 70, about 2,079 km in all, a trip planned over two days.",
    ],
    riders: "Tourists visiting Hegra and the old town, guests of AlUla's resorts and people working in the area ask for this ride.",
    arrive: "Give the resort or hotel name. Many are outside the town in the valleys, so the driver needs the exact name or a map pin. Entry to Hegra and some sites follows their own visitor rules.",
    places: ["Hegra", "AlUla Old Town", "Elephant Rock", "Maraya AlUla", "AlUla International Airport"],
    links: [{ name: "Madinah to AlUla taxi", href: `${R}/madinah-to-al-ula`, note: "From Madinah" }],
    faq: [
      { q: "How far is AlUla from Dubai?", a: "About 2,079 km by road, around 21 hours of driving in light traffic, plus the border." },
      { q: "Can the trip stop in Hail?", a: "Yes, Hail is on the route we estimate. Any overnight stop is agreed with you before you travel." },
    ],
  },
  // ------------------------------------------------------------------ North
  {
    id: "tabuk", slug: "tabuk", name: "Tabuk", region: "Tabuk Region", regionPath: `${T}/tabuk-region`, ar: "تبوك", wiki: "Tabuk, Saudi Arabia", wikidata: "Q244232", lat: 28.3838, lng: 36.5550,
    cityHref: `${T}/tabuk-region/tabuk`, airport: { name: "Prince Sultan bin Abdulaziz Airport", code: "TUU", href: `${A}/tabuk-regional-airport` }, riyadhRoute: `${R}/riyadh-to-tabuk`,
    about: [
      "Tabuk is the capital of the Tabuk Region in the north-west, near the Jordan border and the NEOM area on the Red Sea. It is a farming and military city, and the starting point for trips to the mountains and coast of the north-west.",
      "At about 2,394 km, Dubai to Tabuk is the longest route on this site. The road runs through Riyadh and Qassim and then north-west across the country, and it is always planned over two days or more.",
    ],
    riders: "Families from Tabuk, military and government staff, people working on projects in the north-west and travellers going on to the coast ask for this ride.",
    arrive: "Give the district and street in Tabuk, or the project site and gate if you are going beyond the city.",
    places: ["Tabuk Castle", "Tabuk", "Prince Sultan bin Abdulaziz Airport", "Duba", "NEOM"],
    faq: [
      { q: "How far is Tabuk from Dubai?", a: "About 2,394 km by road, around 24 hours of driving in light traffic, plus the border. It is planned over at least two days." },
      { q: "Is there a shorter way to Tabuk?", a: "The route we estimate goes through Riyadh and Qassim. The exact road and any overnight stops are agreed with you before you travel." },
    ],
  },
  {
    id: "sakaka", slug: "sakaka", name: "Sakaka", alt: ["Al Jouf", "Sakakah"], region: "Al Jouf Region", regionPath: `${T}/al-jawf-region`, ar: "سكاكا", wiki: "Sakaka, Saudi Arabia", wikidata: "Q27469", lat: 29.9697, lng: 40.2064,
    cityHref: `${T}/al-jawf-region/sakaka`, riyadhRoute: `${R}/riyadh-to-sakaka`,
    about: [
      "Sakaka is the capital of the Al Jouf Region in the north, one of the oldest inhabited oases of the Arabian Peninsula. Za'abal Castle above the town and the Rajajil standing stones nearby are its best-known sites, and the region is known for its olive groves.",
      "From Dubai the road runs through Riyadh, Qassim and Hail and then north, about 2,024 km in all, usually planned over two days.",
    ],
    riders: "Families from Al Jouf, university and government staff and travellers going on to Dumat Al Jandal ask for this ride.",
    arrive: "Give the district and street in Sakaka, or tell us if you are going on to Dumat Al Jandal or Qurayyat.",
    places: ["Za'abal Castle", "Sakaka", "Dumat Al Jandal", "Rajajil Columns", "Jouf University"],
    faq: [
      { q: "How far is Sakaka from Dubai?", a: "About 2,024 km by road, around 20 hours of driving in light traffic, plus the border." },
      { q: "Is Sakaka the same as Al Jouf?", a: "Sakaka is the capital city of the Al Jouf Region, so people use both names for the trip." },
    ],
  },
  {
    id: "arar", slug: "arar", name: "Arar", region: "Northern Borders Region", regionPath: `${T}/northern-borders-region`, ar: "عرعر", wiki: "Arar, Saudi Arabia", wikidata: "Q626199", lat: 30.9753, lng: 41.0381,
    cityHref: `${T}/northern-borders-region/arar`, riyadhRoute: `${R}/riyadh-to-arar`,
    about: [
      "Arar is the capital of the Northern Borders Region, near the border with Iraq. It grew along the old Trans-Arabian Pipeline road, and the Jdeidat Arar crossing into Iraq is to the north of the city.",
      "Unlike the other northern routes, the road from Dubai to Arar does not go through Riyadh: it runs up the Gulf coast to the Dammam area and then north-west on Highway 85 through Hafar Al Batin, about 1,830 km in all.",
    ],
    riders: "Families from the Northern Borders, government and military staff and travellers from the towns along the northern highway ask for this ride.",
    arrive: "Give the district and street in Arar, or a landmark. If you are going on to Rafha or Turaif, add it to the request.",
    places: ["Arar", "Northern Border University", "Rafha", "Turaif", "Hafar Al Batin"],
    faq: [
      { q: "How far is Arar from Dubai?", a: "About 1,830 km by road, around 18 hours 45 minutes of driving in light traffic, plus the border." },
      { q: "Does the road to Arar go through Riyadh?", a: "No. The route we estimate goes through the Dammam area and then along Highway 85 past Hafar Al Batin." },
    ],
  },
  // ------------------------------------------------------------------ South
  {
    id: "abha", slug: "abha", name: "Abha", ...AS, ar: "أبها", wiki: "Abha", wikidata: "Q190948", lat: 18.2164, lng: 42.5053,
    cityHref: `${T}/asir-region/abha`, airport: AHB, riyadhRoute: `${R}/riyadh-to-abha`,
    about: [
      "Abha is the capital of the Asir Region, high in the mountains of the south-west at over 2,000 metres. Its mild summers, green terraces and the Al Soudah highlands nearby make it one of the main summer destinations in the country.",
      "From Dubai the road runs through Riyadh and then south-west across the plateau, climbing through Khamis Mushait to Abha, about 1,998 km in all, a trip planned over two days.",
    ],
    riders: "Families on summer holidays, residents of Asir and visitors to Al Soudah and Rijal Almaa ask for this ride.",
    arrive: "Give the district or the hotel in Abha, or tell us if you are staying in Al Soudah or another mountain area, where the last part of the road is slower.",
    places: ["Al Soudah", "Abha Dam Lake", "Al Muftaha Village", "Rijal Almaa", "Abha International Airport"],
    links: [{ name: "Abha to Khamis Mushait taxi", href: `${R}/abha-to-khamis-mushait`, note: "Next door" }],
    faq: [
      { q: "How far is Abha from Dubai?", a: "About 1,998 km by road, around 21 hours 40 minutes of driving in light traffic, plus the border." },
      { q: "Is the road to Abha mountainous?", a: "The last part climbs into the Asir mountains through Khamis Mushait. Tell us if anyone travelling is sensitive to mountain roads." },
    ],
  },
  {
    id: "khamis-mushait", slug: "khamis-mushait", name: "Khamis Mushait", ...AS, ar: "خميس مشيط", wiki: "Khamis Mushait", wikidata: "Q759381", lat: 18.3000, lng: 42.7300,
    cityHref: `${T}/asir-region/khamis-mushait`, airport: AHB,
    about: [
      "Khamis Mushait is the largest city of the Asir Region, a trading and military city on the plateau next to Abha. It is named after its old Thursday market.",
      "From Dubai the road runs through Riyadh and then south-west across the plateau, about 1,971 km in all, reaching Khamis Mushait just before Abha.",
    ],
    riders: "Families from Khamis Mushait, military staff, traders and visitors to the Asir mountains ask for this ride.",
    arrive: "Give the district and the street or landmark in Khamis Mushait, or tell us if you are going on to Abha.",
    places: ["Khamis Mushait", "King Khalid Air Base", "Abha", "Abha International Airport"],
    links: [{ name: "Abha to Khamis Mushait taxi", href: `${R}/abha-to-khamis-mushait`, note: "Between the two cities" }],
    faq: [
      { q: "How far is Khamis Mushait from Dubai?", a: "About 1,971 km by road, around 21 hours 25 minutes of driving in light traffic, plus the border." },
      { q: "Is Khamis Mushait close to Abha?", a: "Yes, the two cities are next to each other on the Asir plateau, about 30 km apart." },
    ],
  },
  {
    id: "al-baha", slug: "al-baha", name: "Al Baha", alt: ["Al Bahah"], region: "Al Baha Region", regionPath: `${T}/al-bahah-region`, ar: "الباحة", wiki: "Al-Baha", wikidata: "Q27176", lat: 20.0129, lng: 41.4677,
    cityHref: `${T}/al-bahah-region/al-bahah`, riyadhRoute: `${R}/riyadh-to-al-baha`,
    about: [
      "Al Baha is the capital of the Al Baha Region, in the Sarawat mountains between Taif and Abha. Its juniper forests, such as Raghadan, and the marble village of Dhee Ain below the escarpment make it a summer destination.",
      "From Dubai the road runs through Riyadh and then south-west across the plateau, about 1,963 km in all, usually planned over two days.",
    ],
    riders: "Families on summer holidays, residents of Al Baha and visitors to Dhee Ain and the forest parks ask for this ride.",
    arrive: "Give the district or the hotel in Al Baha. Dhee Ain is down the escarpment, so add it if you want to go there.",
    places: ["Raghadan Forest Park", "Dhee Ain Village", "Al Baha", "Al Mandaq"],
    faq: [
      { q: "How far is Al Baha from Dubai?", a: "About 1,963 km by road, around 21 hours 15 minutes of driving in light traffic, plus the border." },
      { q: "Is Al Baha near Taif?", a: "It is in the same mountain range, around 220 km south of Taif by road." },
    ],
  },
  {
    id: "najran", slug: "najran", name: "Najran", region: "Najran Region", regionPath: `${T}/najran-region`, ar: "نجران", wiki: "Najran", wikidata: "Q27174", lat: 17.4924, lng: 44.1277,
    cityHref: `${T}/najran-region/najran`, airport: { name: "Najran Regional Airport", code: "EAM", href: `${A}/najran-airport` }, riyadhRoute: `${R}/riyadh-to-najran`,
    about: [
      "Najran is the capital of the Najran Region in the south, near the border with Yemen. It is an oasis city of farms and mud-brick houses, with the Al Ukhdood archaeological site and the Emirate Palace among its sights.",
      "From Dubai the road runs through Riyadh and then south on Highway 10 through Wadi Al Dawasir, about 2,005 km in all, a trip planned over two days.",
    ],
    riders: "Families from Najran, government and military staff and visitors to its heritage sites ask for this ride.",
    arrive: "Give the district and street in Najran, or a landmark, since the city stretches along the valley.",
    places: ["Al Ukhdood", "Najran Emirate Palace", "Najran Valley Dam", "Najran Regional Airport"],
    faq: [
      { q: "How far is Najran from Dubai?", a: "About 2,005 km by road, around 21 hours 40 minutes of driving in light traffic, plus the border." },
      { q: "Which way does the road to Najran go?", a: "The route we estimate goes through Riyadh and then south through Wadi Al Dawasir on Highway 10." },
    ],
  },
  {
    id: "jazan", slug: "jazan", name: "Jazan", alt: ["Jizan", "Gizan"], region: "Jazan Region", regionPath: `${T}/jazan-region`, ar: "جازان", wiki: "Jizan", wikidata: "Q27660", lat: 16.8892, lng: 42.5511,
    cityHref: `${T}/jazan-region/jazan`, airport: { name: "King Abdullah bin Abdulaziz International Airport", code: "GIZ", href: `${A}/king-abdullah-bin-abdulaziz-airport` }, riyadhRoute: `${R}/riyadh-to-jazan`,
    about: [
      "Jazan is a port city on the Red Sea in the far south-west, the capital of the Jazan Region. Ferries leave from its port for the Farasan Islands, and the region's mountains and coastal plain grow coffee, mangoes and other fruit.",
      "From Dubai the road runs through Riyadh, across the plateau to Abha and down the escarpment to the coast, about 2,193 km in all, a trip planned over two days.",
    ],
    riders: "Families from Jazan, port and industrial staff and visitors going on to the Farasan Islands ask for this ride.",
    arrive: "Give the district and street in Jazan, or say if you are going to the ferry port, Jazan Economic City or a town such as Sabya.",
    places: ["Jazan Corniche", "Jazan Port", "Farasan Islands", "Sabya", "King Abdullah bin Abdulaziz International Airport"],
    faq: [
      { q: "How far is Jazan from Dubai?", a: "About 2,193 km by road, around 24 hours of driving in light traffic, plus the border." },
      { q: "Does the road to Jazan go through Abha?", a: "The route we estimate goes through Khamis Mushait and Abha and then down to the coast." },
    ],
  },
];

// ---------------------------------------------------------------------------------------------- helpers
const drive = (id: string): Drive => {
  const v = DRIVES[id];
  if (!v) throw new Error(`dubai-drives.json has no route to ${id}`);
  return v;
};
const kmStr = (n: number) => n.toLocaleString("en-US");
const hours = (min: number) => `around ${fmtMin(min)}`;
const PAY = "You pay the driver in cash, and the fare is agreed with you on WhatsApp before the trip. Changes and cancellations are free if you tell us before the pickup time. We take requests 24 hours a day, 7 days a week.";

const ROAD_NAMES: Record<string, string> = {
  E11: "the E11 through Abu Dhabi emirate",
  "95": "Highway 95 along the Gulf coast",
  "615": "Highway 615 to Al Ahsa",
  "75": "Highway 75",
  "522": "Highway 522",
  "40": "Highway 40, the Dammam to Riyadh and Riyadh to Makkah highway",
  "65": "Highway 65 north-west from Riyadh through Qassim",
  "10": "Highway 10",
  "85": "Highway 85, the old pipeline road to the north",
  "613": "Highway 613 to Jubail",
  "60": "Highway 60",
  "5": "Highway 5 along the Red Sea coast",
  "70": "Highway 70",
  "80": "Highway 80",
  "15": "Highway 15",
  "30": "Highway 30",
  "255": "Highway 255",
  "267": "Highway 267",
  "177": "Highway 177",
};

const dest = (d: DubaiDest) => (d.id === "batha" ? "the Saudi border at Al Batha" : d.name);
const pathOf = (d: DubaiDest) => `${DUBAI_BASE}/dubai-to-${d.slug}`;

/** A title of 60 characters or fewer that starts with the keyword. */
function titleFor(d: DubaiDest, i: number): string {
  const k = d.id === "batha" ? "Dubai to Saudi Border Taxi" : `Dubai to ${d.name} Taxi`;
  const alt = d.alt?.[0];
  const options = [
    ...(d.id === "makkah" ? ["Dubai to Makkah Taxi | Mecca by Road from UAE"] : []),
    ...(d.id === "madinah" ? ["Dubai to Madinah Taxi | Medina by Road from UAE"] : []),
    ...(d.id === "batha" ? ["Dubai to Saudi Border Taxi | Ghuwaifat and Al Batha"] : []),
    i % 2 === 0 ? `${k} | Private Car via Batha Border` : `${k} | Private Cab from UAE to Saudi`,
    i % 2 === 0 ? `${k} | Private Cab from UAE to Saudi` : `${k} | Private Car via Batha Border`,
    alt && !d.name.includes(alt) ? `${k} | ${alt} by Road` : "",
    `${k} | Private Car by Road`,
    `${k} | UAE to Saudi`,
    k,
  ].filter(Boolean);
  return options.find((t) => t.length <= 60) ?? k;
}

function descriptionFor(d: DubaiDest, v: Drive, i: number): string {
  const k = d.id === "batha" ? "Dubai to Saudi border taxi" : `Dubai to ${d.name} taxi`;
  const km = kmStr(v.km);
  const t = fmtMin(v.min);
  const options = [
    i % 2 === 0
      ? `${k}: about ${km} km by road, around ${t} plus the border at Ghuwaifat and Al Batha. Sedan, SUV, van or minibus. Book 24/7 on WhatsApp.`
      : `Private ${k}, about ${km} km via the Ghuwaifat and Al Batha border. Sedan, SUV or van, one fare per car, paid in cash. Book on WhatsApp 24/7.`,
    `${k}: about ${km} km by road via the Al Batha border. Private sedan, SUV or van, fare per car. Book on WhatsApp 24/7.`,
    `${k}: about ${km} km by road. Private car, fare per car. Book on WhatsApp.`,
  ];
  return options.find((x) => x.length <= 158) ?? options[options.length - 1];
}

function roadsSentence(v: Drive): string {
  const names = v.roads.map((r) => ROAD_NAMES[r] ?? `Highway ${r}`);
  if (names.length <= 1) return `The road is ${names[0] ?? "the E11"} almost all the way.`;
  return `The roads, in order, are ${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}.`;
}

// ---------------------------------------------------------------------------------------------- pages
type Ctx = { bookingSteps: Section; notAssumed: Section };

export function dubaiRoutePage(d: DubaiDest, i: number, ctx: Ctx): PlacePage {
  const v = drive(d.id);
  const path = pathOf(d);
  const name = d.id === "batha" ? "Dubai to the Saudi border" : `Dubai to ${d.name}`;
  const keyword = d.id === "batha" ? "Dubai to Saudi Border Taxi" : `Dubai to ${d.name} Taxi`;
  const title = titleFor(d, i);
  const description = descriptionFor(d, v, i);
  if (title.length > 60) throw new Error(`${path}: title is ${title.length} characters`);
  if (description.length > 158) throw new Error(`${path}: description is ${description.length} characters`);
  const km = kmStr(v.km);
  const long = v.min > 12 * 60;
  const to = dest(d);
  const altNote = d.alt?.length ? ` (also written ${d.alt.join(", ")})` : "";
  const text = (id: string, h2: string, paragraphs: string[]): Section => ({ id, h2, kind: "text", paragraphs });

  const stages = v.stages.filter(([n]) => n !== d.name);
  const stageRows = [
    { cells: ["Dubai", "0 km", "Pickup at your address in Dubai"] },
    ...stages.map(([n, k]) => ({
      cells: [n, `about ${kmStr(k)} km`, n === "Al Batha border" ? "UAE exit at Ghuwaifat, Saudi entry at Al Batha" : n === "Abu Dhabi" ? "The E11 passes the city" : "On the way"],
    })),
    { cells: [d.id === "batha" ? "Al Batha (Saudi border post)" : d.name, `about ${km} km`, "Drop-off at your address"] },
  ];

  const sameRoad = DUBAI_DESTS.filter((x) => x.id !== d.id && x.region === d.region).slice(0, 4);
  const links = [
    ...(d.cityHref ? [{ name: d.cityHref === "/riyadh-taxi-service" ? "Riyadh taxi service" : `Taxi in ${d.name.replace(/ border$/, "")}`, href: d.cityHref, note: "Rides inside the city" }] : []),
    ...(d.airport ? [{ name: `${d.airport.name} (${d.airport.code}) taxi`, href: d.airport.href, note: "Airport rides" }] : []),
    ...(d.riyadhRoute ? [{ name: `Riyadh to ${d.name} taxi`, href: d.riyadhRoute, note: "The same destination from Riyadh" }] : []),
    ...(d.links ?? []),
    { name: `Taxi in the ${d.region}`, href: d.regionPath, note: "Cities and towns in the region" },
    { name: "Dubai to Saudi Arabia taxi", href: DUBAI_HUB, note: `All ${DUBAI_DESTS.length} routes from Dubai` },
    ...sameRoad.map((x) => ({ name: `Dubai to ${x.id === "batha" ? "the Saudi border" : x.name} taxi`, href: pathOf(x), note: `about ${kmStr(drive(x.id).km)} km` })),
  ];

  const opener = [
    `A Dubai to ${d.name} taxi is a private car for the road trip from your address in Dubai to ${to}${altNote}, about ${km} km by road.`,
    `Our Dubai to ${d.name} taxi is a private, door-to-door car from anywhere in Dubai to ${to}${altNote}, about ${km} km by road.`,
    `Book a private Dubai to ${d.name} taxi for the road trip from Dubai to ${to}${altNote}: about ${km} km by road, in one car with the same passengers all the way.`,
  ][i % 3];

  const sections: Section[] = [
    text("about", d.id === "batha" ? "About the ride from Dubai to the Saudi border" : `About the Dubai to ${d.name} taxi`, [
      `${opener} The driving time is ${hours(v.min)} in light traffic, not counting the border or any stops. ${d.about[0]}`,
      ...d.about.slice(1),
      d.riders,
    ]),
    {
      id: "stages",
      h2: d.id === "batha" ? "The road from Dubai to the border" : `The road from Dubai to ${d.name}, stage by stage`,
      kind: "table",
      intro: `${roadsSentence(v)} The table shows roughly how far each stage is from central Dubai.`,
      head: ["Stage", "From Dubai", "What happens"],
      rows: stageRows,
      note: "Distances are estimates from OpenStreetMap routing from central Dubai, reviewed in January 2027. Your pickup address, the exact road and any stops change them, and they are not a promised journey time.",
    },
    text("border", "Crossing from the UAE into Saudi Arabia", [
      `Every road trip from Dubai into Saudi Arabia crosses at the same place: Ghuwaifat on the UAE side and Al Batha on the Saudi side, about 455 km from central Dubai. You leave the UAE at Ghuwaifat, drive a short stretch and enter Saudi Arabia at Al Batha. The crossing is reported to be open 24 hours. Waiting time there changes a lot: it is often longest on Thursday and Friday evenings and around public holidays, so the plan allows extra time and does not promise a crossing time.`,
      `Passports, visas and any permits are the traveller's responsibility, and the rules depend on nationality. GCC citizens usually travel on their national ID or passport; other travellers normally need a valid Saudi visa before they reach the border. Check the current rules on the official Saudi visa platform before you book, and carry the originals of your documents. Send us the number of passengers and their nationalities with your request, and the border plan for your ride is confirmed with you before you travel.`,
    ]),
    text("flights", `When flights to ${d.id === "batha" ? "Saudi Arabia" : d.name} are disrupted`, [
      `On 2 January 2027 a partial closure of UAE airspace led to delays and cancellations at Dubai International (DXB) and Al Maktoum International (DWC), and several airlines suspended flights to and from Dubai for part of the day. When that happens, the road is the one way to reach ${to} that does not depend on flights.`,
      `A private car also keeps a family or a group together with all their luggage, and it goes from your door in Dubai to the address you give in ${d.id === "batha" ? "Saudi Arabia" : d.name}. If your flight has been cancelled, send us your original flight details and the address you need to reach, and we tell you what can be arranged and when.`,
    ]),
    text("plan", long ? `Planning a ${Math.round(v.min / 60)}-hour road trip` : "Planning the trip", [
      long
        ? `At about ${km} km, Dubai to ${d.name} is a long trip: ${hours(v.min)} of driving before the border and any stops are added. Tell us if you want to stop overnight on the way, for example in ${v.stages.some(([n]) => n === "Riyadh") ? "Riyadh" : v.stages.some(([n]) => n === "Al Ahsa") ? "Al Ahsa" : "a city on the route"}, and the plan, including any overnight stop, is agreed with you before you travel.`
        : `Dubai to ${d.name} is about ${km} km, ${hours(v.min)} of driving in light traffic, so it fits into one day with time at the border and a few stops. Leaving Dubai early in the morning avoids arriving late at night.`,
      "The E11 and the Saudi highways have fuel stations, mosques and places to eat at regular intervals. Tell us if you need stops for prayer, meals or rest, if anyone travelling is elderly or unwell, or if you are travelling with small children, so the plan fits the people in the car.",
    ]),
    text("arrive", d.id === "batha" ? "Where the ride ends" : `Arriving in ${d.name}`, [d.arrive]),
    text("payment", "Fare, payment and changes", [
      `The fare for a Dubai to ${d.name} taxi is per car, not per person: one price covers the vehicle and everyone in it, whether that is a sedan for two or the Coaster minibus for a group. It depends on the vehicle, the date and whether you want an overnight stop, and it is agreed with you before you travel.`,
      PAY,
    ]),
    ctx.bookingSteps,
    text("whatsapp", "How to book on WhatsApp", [
      `Send us your pickup address in Dubai, your address in ${d.id === "batha" ? "Saudi Arabia" : d.name}, the date and time you want to leave, the number of passengers and their nationalities, the number of bags, and whether you want an overnight stop or a return trip.`,
      "A WhatsApp message is a request. The booking is confirmed when we confirm the vehicle, driver, border plan and fare with you and you decide to go ahead.",
    ]),
    ctx.notAssumed,
    { id: "links", h2: `More for your trip to ${d.id === "batha" ? "Saudi Arabia" : d.name}`, kind: "links", items: links },
    {
      id: "faq",
      h2: `${keyword}: questions`,
      kind: "faq",
      items: [
        ...d.faq,
        { q: "What documents do I need to travel from Dubai to Saudi Arabia by road?", a: "A valid passport, and a Saudi visa unless you are a GCC citizen, plus your UAE residence document if you have one. Rules depend on nationality and can change, so check the official Saudi visa platform before you travel." },
        { q: "How long does the border take?", a: "It varies from a short stop to several hours, depending on the day and time. Thursday and Friday evenings and holidays are usually busiest, so we do not promise a crossing time." },
        { q: `Can I book a return from ${d.id === "batha" ? "Saudi Arabia" : d.name} to Dubai?`, a: "Yes. Tell us the date you want to travel back, and the return is confirmed with you in the same way." },
      ],
    },
    {
      id: "local",
      h2: d.id === "batha" ? "Map and weather at the border" : `Local information for ${d.name}`,
      kind: "local",
      intro: `Find ${to} on the map, read how the road from Dubai reaches it, and open common destinations in Google Maps.`,
      mapQuery: `${d.lat},${d.lng}`,
      mapLabel: d.id === "batha" ? "Al Batha border crossing" : `${d.name}, Saudi Arabia`,
      directionsTitle: `Driving directions from Dubai to ${to}`,
      directions: `From Dubai, take the E11 south-west towards Abu Dhabi and keep on it west along the coast through Al Ruwais and Al Sila to the border at Ghuwaifat, about 455 km from central Dubai. ${d.id === "batha" ? "The Saudi post at Al Batha is just after the UAE post." : `After Saudi entry at Al Batha, ${v.stages.map(([n]) => n).filter((n) => !["Abu Dhabi", "Al Batha border"].includes(n)).length ? `the road continues through ${v.stages.map(([n]) => n).filter((n) => !["Abu Dhabi", "Al Batha border"].includes(n)).join(", ")} to ${d.name}` : `the road continues to ${d.name}`}, about ${km} km from Dubai in all.`} ${roadsSentence(v)}`,
      linksTitle: `Places in and around ${d.id === "batha" ? "the border" : d.name}`,
      linkGroups: [{ title: "Open in Google Maps", links: d.places.map((n) => ({ name: n, query: `${n}, ${d.id === "batha" || /Ghuwaifat|Sila|Ruwais|Abu Samra/.test(n) ? "" : "Saudi Arabia"}`.replace(/, $/, "") })) }],
      weatherTitle: "Current weather in Dubai",
      weather: { place: "Dubai", lat: 25.2048, lng: 55.2708 },
      weather2Title: `Current weather in ${d.id === "batha" ? "Al Batha" : d.name}`,
      weather2: { place: d.id === "batha" ? "Al Batha" : d.name, lat: d.lat, lng: d.lng },
    },
  ];

  const directAnswer = `Gulf Elite Transport takes bookings for private taxi rides from Dubai to ${to}, about ${km} km by road and ${hours(v.min)} of driving in light traffic, plus the border at Ghuwaifat (UAE) and Al Batha (Saudi Arabia). Send your pickup address in Dubai, your address in ${d.id === "batha" ? "Saudi Arabia" : d.name}, the date, and the number of passengers, their nationalities and bags on WhatsApp or the booking form, and we confirm the vehicle, driver, border plan and fare before you commit. The fare is per car and paid to the driver in cash. Visas and travel documents are the traveller's responsibility.`;

  return {
    kind: "route",
    path,
    name,
    title,
    description,
    h1: keyword,
    lead: `${keyword}: a private car from your door in Dubai to ${to}, about ${km} km by road through the Al Batha border. Sedan, SUV, van or minibus, one fare per car, booked 24/7 on WhatsApp.`,
    directAnswer,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Taxi & Cab Services in Saudi Arabia", path: T },
      { name: "International routes", path: DUBAI_BASE },
      { name: "Dubai to Saudi Arabia", path: DUBAI_HUB },
      { name, path },
    ],
    facts: [
      { label: "Road distance", value: `about ${km} km (approximate)` },
      { label: "Driving time", value: `${hours(v.min)}, plus the border` },
      { label: "Border crossing", value: "Ghuwaifat (UAE) and Al Batha (Saudi Arabia)" },
      { label: d.id === "batha" ? "Arabic name" : `${d.name} in Arabic`, value: d.ar },
    ],
    sections,
    layout: { hero: "routeband", body: "columns", form: "bottom" },
    route: { from: "Dubai", to: d.id === "batha" ? "Al Batha border" : d.name, km: v.km },
    entities: [
      d.id === "batha"
        ? { type: "Place" as const, name: "Al Batha border crossing", ar: d.ar, lat: d.lat, lng: d.lng, alt: ["Batha border", "Al Bat'ha"] }
        : { type: "City" as const, name: d.name, ar: d.ar, wiki: d.wiki, wikidata: d.wikidata, lat: d.lat, lng: d.lng, alt: d.alt },
      { type: "City" as const, name: "Dubai", ar: "دبي", wiki: "Dubai", wikidata: "Q612", lat: 25.2048, lng: 55.2708 },
      { type: "Place" as const, name: "Ghuwaifat border crossing", ar: "الغويفات", wiki: "Ghuwaifat", wikidata: "Q1521991", lat: 24.0772, lng: 51.7631 },
      { type: "AdministrativeArea" as const, name: d.region },
      { type: "Country" as const, name: "United Arab Emirates", wiki: "United Arab Emirates", wikidata: "Q878" },
      { type: "Country" as const, name: "Saudi Arabia", wiki: "Saudi Arabia", wikidata: "Q851" },
    ],
    children: [],
    simple: true,
    prefill: { pickup: "Dubai", dropoff: d.id === "batha" ? "Al Batha border" : d.name },
    whatsappMessage: `Hello Gulf Elite Transport Group, I would like a private taxi from Dubai to ${d.id === "batha" ? "the Saudi border at Al Batha" : d.name}. My pickup address in Dubai is [address], my address in ${d.id === "batha" ? "Saudi Arabia" : d.name} is [address], the date and time are [date and time], and there are [number] passengers (nationalities: [nationalities]) and [number] bags. Please confirm the car, the border plan and the fare.`,
  };
}

/** The hub: "Dubai to Saudi Arabia Taxi". */
export function dubaiHubPage(ctx: Ctx): PlacePage {
  const sorted = [...DUBAI_DESTS].sort((a, b) => drive(a.id).km - drive(b.id).km);
  const byRegion = new Map<string, DubaiDest[]>();
  for (const d of sorted) byRegion.set(d.region, [...(byRegion.get(d.region) ?? []), d]);
  const label = (d: DubaiDest) => (d.id === "batha" ? "Dubai to the Saudi border (Al Batha)" : `Dubai to ${d.name}`);
  return {
    kind: "hub",
    path: DUBAI_HUB,
    name: "Dubai to Saudi Arabia",
    title: "Dubai to Saudi Arabia Taxi | 35 Routes by Road from UAE",
    description: "Dubai to Saudi Arabia taxi: private cars from Dubai to Dammam, Riyadh, Makkah, Madinah and 31 more Saudi cities via the Al Batha border. Book 24/7 on WhatsApp.",
    h1: "Dubai to Saudi Arabia Taxi",
    lead: "Private cars from your door in Dubai to 35 places in Saudi Arabia, from the Eastern Province to Makkah, Madinah and the far south, all through the Ghuwaifat and Al Batha border.",
    directAnswer: `Gulf Elite Transport takes bookings for private taxi rides from Dubai to ${DUBAI_DESTS.length} places in all 13 regions of Saudi Arabia. Every route crosses the border at Ghuwaifat (UAE) and Al Batha (Saudi Arabia), about 455 km from central Dubai. The nearest large cities are Al Ahsa (about 736 km), Dammam and Al Khobar (about 805 km); Riyadh is about 1,057 km, Madinah about 1,871 km and Makkah about 1,924 km. The fare is per car, agreed on WhatsApp before the trip and paid to the driver in cash. Visas and travel documents are the traveller's responsibility.`,
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Taxi & Cab Services in Saudi Arabia", path: T },
      { name: "International routes", path: DUBAI_BASE },
      { name: "Dubai to Saudi Arabia", path: DUBAI_HUB },
    ],
    facts: [
      { label: "Routes", value: String(DUBAI_DESTS.length) },
      { label: "Saudi regions", value: String(byRegion.size) },
      { label: "Border crossing", value: "Ghuwaifat and Al Batha" },
      { label: "Nearest large city", value: "Al Ahsa, about 736 km" },
    ],
    sections: [
      {
        id: "about",
        h2: "Travelling from Dubai to Saudi Arabia by road",
        kind: "text",
        image: { slot: "routes-map", alt: "Map of the 35 taxi routes from Dubai to Saudi Arabia, all crossing at the Al Batha border", label: "Route map: Dubai to Saudi Arabia" },
        paragraphs: [
          "The road from Dubai to Saudi Arabia runs south-west on the E11 past Abu Dhabi and along the Gulf coast to the only road border between the two countries: Ghuwaifat on the UAE side and Al Batha on the Saudi side, about 455 km from central Dubai. From Al Batha the Saudi highways lead north to Al Ahsa and the Eastern Province, west to Riyadh, and from Riyadh on to every other region.",
          "A private car takes your family or group from your door in Dubai to your address in Saudi Arabia, with your luggage and the same driver plan agreed in advance. It is how many people travel for Umrah, to visit relatives or to move for work, and it is the way to keep travelling when flights from Dubai are delayed or cancelled, as happened with the partial closure of UAE airspace on 2 January 2027.",
        ],
      },
      {
        id: "table",
        h2: "All routes from Dubai, nearest first",
        kind: "table",
        intro: "Road distance and light-traffic driving time from central Dubai, not counting the border or stops. Each row opens the page for that route.",
        head: ["Route", "Region", "Road distance", "Driving time"],
        rows: sorted.map((d) => ({ cells: [label(d), d.region, `about ${kmStr(drive(d.id).km)} km`, hours(drive(d.id).min)], href: pathOf(d) })),
        note: "Estimates from OpenStreetMap routing, reviewed in January 2027. They are not promised journey times.",
      },
      {
        id: "border",
        h2: "The border and your documents",
        kind: "text",
        paragraphs: [
          "You leave the UAE at Ghuwaifat and enter Saudi Arabia at Al Batha. The crossing is reported to be open 24 hours, and waiting times vary, with the longest queues usually on Thursday and Friday evenings and around holidays.",
          "Passports, visas and permits are the traveller's responsibility. GCC citizens usually travel on their national ID or passport; other travellers normally need a valid Saudi visa before they reach the border. Check the official Saudi visa platform before you book, and send us the passengers' nationalities so the border plan can be confirmed with you.",
        ],
      },
      {
        id: "vehicles",
        h2: "Cars for the trip",
        kind: "text",
        image: { slot: "vehicles", alt: "Black GMC Yukon SUV, front view, one of our cars for long trips from Dubai to Saudi Arabia", label: "GMC Yukon" },
        paragraphs: [
          "Sedans take up to 4 passengers (Toyota Camry, Toyota Crown, Ford Taurus, Kia Cerato, Lexus), SUVs up to 6 (GMC Yukon XL, Toyota Fortuner), vans 8 to 11 (Hyundai Staria, Hyundai Starex, Toyota Hiace) and the Toyota Coaster minibus up to 17. For a long trip with a lot of luggage, an SUV or a van gives more room.",
          PAY,
        ],
      },
      ...[...byRegion.entries()].map(([region, ds], k) => ({
        id: `region-${k}`,
        h2: `Dubai to the ${region}`,
        kind: "links" as const,
        items: ds.map((d) => ({ name: `${label(d)} taxi`, href: pathOf(d), note: `about ${kmStr(drive(d.id).km)} km` })),
      })),
      ctx.bookingSteps,
      {
        id: "faq",
        h2: "Dubai to Saudi Arabia taxi: questions",
        kind: "faq",
        items: [
          { q: "Can I take a taxi from Dubai to Saudi Arabia?", a: `Yes. Gulf Elite Transport takes bookings for private taxi rides from Dubai to ${DUBAI_DESTS.length} places in Saudi Arabia. Send your pickup address, destination, date, passengers and bags on WhatsApp, and we confirm the car, border plan and fare before you commit.` },
          { q: "Which border does the taxi use?", a: "Ghuwaifat on the UAE side and Al Batha on the Saudi side. It is the only road crossing between the UAE and Saudi Arabia, about 455 km from central Dubai." },
          { q: "What is the closest Saudi city to Dubai?", a: "Of the large cities, Al Ahsa (Al Hofuf) at about 736 km, then Dhahran, Dammam and Al Khobar at about 790 to 805 km. Salwa, a small town near the Qatar border, is about 590 km." },
          { q: "How long is the drive from Dubai to Riyadh, Makkah or Madinah?", a: "Riyadh is about 1,057 km (around 10 hr 30 min of driving), Madinah about 1,871 km (around 18 hr) and Makkah about 1,924 km (around 20 hr), plus the border. The longer trips are usually planned over two days." },
          { q: "Is the fare per person or per car?", a: "Per car. One fare covers the vehicle and everyone in it, agreed with you on WhatsApp before the trip and paid to the driver in cash." },
          { q: "Do you arrange visas?", a: "No. Visas and travel documents are the traveller's responsibility. Check the official Saudi visa platform before you travel." },
        ],
      },
    ],
    layout: { hero: "ledger", body: "tiles", form: "bottom" },
    entities: [
      { type: "Country" as const, name: "Saudi Arabia", wiki: "Saudi Arabia", wikidata: "Q851" },
      { type: "City" as const, name: "Dubai", ar: "دبي", wiki: "Dubai", wikidata: "Q612", lat: 25.2048, lng: 55.2708 },
      { type: "Place" as const, name: "Ghuwaifat border crossing", ar: "الغويفات", wiki: "Ghuwaifat", wikidata: "Q1521991", lat: 24.0772, lng: 51.7631 },
      { type: "Country" as const, name: "United Arab Emirates", wiki: "United Arab Emirates", wikidata: "Q878" },
    ],
    children: sorted.map((d) => ({ name: `${label(d)} taxi`, path: pathOf(d) })),
    simple: true,
    prefill: { pickup: "Dubai" },
  };
}

export const dubaiPath = pathOf;
export const dubaiDrive = drive;
