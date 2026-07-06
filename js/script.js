// =================== YOUR ORIGINAL script.js ===================

// =================== DATA ===================
const DESTINATIONS = [
  { name:"Chiang Mai", country:"Thailand", emoji:"🏯", budget:"Low", safety:82, eco:74, color:"#FFE5B4", image:"img/Chiang Mai.jpg", tags:["Culture","Food","Nature"],
    safetyFactors:[77,85,82], ecoFactors:[74,70,60,68,85],
    dos:["Use official taxis or ride apps","Stay in well-lit tourist areas","Respect local customs","Keep copies of documents"],
    donts:["Use unlicensed taxis","Leave drinks unattended","Ignore local dress codes","Carry large amounts of cash"] },
  { name:"Lisbon", country:"Portugal", emoji:"🌊", budget:"Medium", safety:88, eco:80, color:"#B4D4FF", image:"img/Lisbon.jpg", tags:["History","Food","Beach"],
    safetyFactors:[83,91,88], ecoFactors:[80,85,75,78,82],
    dos:["Take tram 28 for sightseeing","Carry a reusable water bottle","Watch for pickpockets in Alfama","Book museum tickets ahead"],
    donts:["Leave bags unattended","Trust unofficial tour guides","Ignore tram safety","Drink tap water without asking"] },
  { name:"Medellín", country:"Colombia", emoji:"🌄", budget:"Low", safety:65, eco:70, color:"#F8E6D0", image:"img/Medellin.jpg", tags:["Nightlife","Art","Coffee"],
    safetyFactors:[62,68,65], ecoFactors:[70,72,65,60,75],
    dos:["Use trusted transport apps","Stay in well-rated neighborhoods","Keep valuables hidden","Try local coffee tours"],
    donts:["Walk alone at night in unfamiliar areas","Show expensive gear","Accept drinks from strangers","Ignore local safety advice"] },
  { name:"Tbilisi", country:"Georgia", emoji:"🏛️", budget:"Low", safety:79, eco:62, color:"#E9E5FF", image:"img/Tbilisi.jpg", tags:["Wine","History","Mountains"],
    safetyFactors:[75,80,82], ecoFactors:[62,65,58,60,68],
    dos:["Stay in central neighborhoods","Use licensed taxis","Watch local driving behavior","Enjoy wine tours responsibly"],
    donts:["Leave belongings unattended","Accept drinks from strangers","Hike unprepared in remote areas","Ignore permit requirements"] },
  { name:"Kyoto", country:"Japan", emoji:"⛩️", budget:"High", safety:95, eco:85, color:"#F2E9E4", image:"img/Kyoto.jpg", tags:["Temples","Culture","Nature"],
    safetyFactors:[92,97,96], ecoFactors:[85,90,82,88,80],
    dos:["Use public transit","Respect shrine etiquette","Carry cash for small shops","Stay in quiet neighborhoods"],
    donts:["Speak loudly on trains","Ignore no-photography signs","Litter in sacred areas","Rush through temples"] },
  { name:"London", country:"United Kingdom", emoji:"🎭", budget:"High", safety:89, eco:84, color:"#E3F2FD", image:"img/London.jpg", tags:["History","Theatre","Parks"],
    safetyFactors:[87,92,88], ecoFactors:[84,88,80,85,83],
    dos:["Use the Tube during off-peak hours","Book theatre tickets early","Carry an Oyster card","Stay aware in busy tourist areas"],
    donts:["Use unlicensed cabs","Leave luggage unattended","Ignore weather forecasts","Walk alone after late shows" ] },
  { name:"Bali", country:"Indonesia", emoji:"🏝️", budget:"Medium", safety:78, eco:65, color:"#FFF3CD", image:"img/Bali.jpg", tags:["Beach","Culture","Surfing"],
    safetyFactors:[73,72,80], ecoFactors:[65,60,55,58,78],
    dos:["Respect temple dress codes","Use trusted tour operators","Drink bottled water","Support local conservation projects"],
    donts:["Rent motorbike without experience","Visit Nyepi without planning","Ignore rip current warnings","Litter on beaches"] },
  { name:"Prague", country:"Czech Republic", emoji:"🏰", budget:"Low", safety:92, eco:82, color:"#D1ECF1", image:"img/Prague.jpg", tags:["History","Beer","Architecture"],
    safetyFactors:[87,95,92], ecoFactors:[82,88,78,80,75],
    dos:["Use trams and walk central areas","Watch for pickpockets","Try local cuisine in small cafés","Respect historical sites"],
    donts:["Carry too much cash","Use unofficial guides","Leave belongings unattended","Ignore alleyway safety at night"] },
  { name:"Cape Town", country:"South Africa", emoji:"🌍", budget:"Medium", safety:72, eco:78, color:"#E7F6F2", image:"img/Cape town.webp", tags:["Adventure","Wine","Ocean"],
    safetyFactors:[68,76,72], ecoFactors:[78,80,70,75,82],
    dos:["Use guided tours for hikes","Keep valuables hidden","Stay in well-rated areas","Respect wildlife"],
    donts:["Hike alone in remote terrain","Leave items in visible cars","Ignore ocean warnings","Trust unofficial tour operators"] },
  { name:"Amsterdam", country:"Netherlands", emoji:"🚲", budget:"High", safety:89, eco:88, color:"#D4EDDA", image:"img/Amsterdam.webp", tags:["Canals","Culture","Biking"],
    safetyFactors:[84,92,89], ecoFactors:[88,92,85,88,82],
    dos:["Rent bikes from trusted shops","Carry a public transport pass","Visit museums with timed tickets","Stay alert near canals"],
    donts:["Ignore bike rules","Leave valuables unattended","Use unregulated boats","Litter in parks"] },
  { name:"Rio de Janeiro", country:"Brazil", emoji:"🎉", budget:"Medium", safety:68, eco:70, color:"#FFD7D0", image:"img/Rio de Janeiro.avif", tags:["Carnival","Beach","Christ"],
    safetyFactors:[64,70,68], ecoFactors:[70,72,66,60,78],
    dos:["Use hotel safes","Travel with companions at night","Stick to popular beaches","Book trusted transport"],
    donts:["Wander unfamiliar neighborhoods alone","Display expensive items","Use unofficial taxis","Ignore local advice"] },
  { name:"Marrakech", country:"Morocco", emoji:"🕌", budget:"Low", safety:75, eco:68, color:"#F7E9D7", image:"img/Marrakech.jpg", tags:["Markets","Desert","Spices"],
    safetyFactors:[72,78,75], ecoFactors:[68,70,62,64,76],
    dos:["Hire licensed guides","Stay hydrated in heat","Respect cultural norms","Bargain politely"],
    donts:["Take photos without permission","Walk alone in remote souks","Ignore food hygiene","Carry large amounts of cash" ] },
  { name:"Tokyo", country:"Japan", emoji:"🏙️", budget:"High", safety:93, eco:78, color:"#E9ECEF", image:"img/Tokyo.jpg", tags:["Technology","Food","Culture"],
    safetyFactors:[88,96,94], ecoFactors:[78,90,72,80,70],
    dos:["Use public transit","Follow train etiquette","Carry cash for small shops","Learn basic greetings"],
    donts:["Eat on trains","Tip in restaurants","Ignore earthquake safety","Leave rubbish behind"] },
  { name:"Seoul", country:"South Korea", emoji:"🌸", budget:"Medium", safety:88, eco:72, color:"#FCE4EC", image:"img/Seoul.jpg", tags:["K-pop","Food","Palaces"],
    safetyFactors:[83,91,88], ecoFactors:[72,82,68,75,70],
    dos:["Use subway cards","Visit palaces early","Enjoy street food safely","Follow local etiquette"],
    donts:["Ignore no-smoking signs","Leave belongings unattended","Wander alone at night in some districts","Disrespect elders"] },
  { name:"Bangkok", country:"Thailand", emoji:"🛕", budget:"Low", safety:76, eco:68, color:"#FFF8E1", image:"img/Bangkok.jpg", tags:["Temples","Street Food","Markets"],
    safetyFactors:[71,70,76], ecoFactors:[68,65,55,60,72],
    dos:["Use BTS Skytrain","Dress respectfully at temples","Drink bottled water","Agree fares before rides"],
    donts:["Accept unsolicited tour offers","Disrespect the monarchy","Ride unregulated tuk-tuks","Walk alone late at night"] },
  { name:"Singapore", country:"Singapore", emoji:"🌆", budget:"High", safety:91, eco:85, color:"#E8F5E8", image:"img/Singapore.jpg", tags:["Clean","Gardens","Food"],
    safetyFactors:[86,94,91], ecoFactors:[85,88,80,90,78],
    dos:["Follow local rules","Use gardens and parks","Take public transport","Try hawker centre food"],
    donts:["Litter","Jaywalk","Chew gum illegally","Ignore local regulations"] },
  { name:"Ho Chi Minh City", country:"Vietnam", emoji:"🌿", budget:"Low", safety:80, eco:70, color:"#E0F2F1", image:"img/Ho Chi Minh.jpg", tags:["History","Food","Markets"],
    safetyFactors:[78,83,79], ecoFactors:[70,72,65,64,75],
    dos:["Use ride-hailing apps","Keep belongings secure","Drink bottled water","Explore markets during day"],
    donts:["Haggle aggressively","Leave valuables visible","Walk alone late in unfamiliar alleyways","Ignore traffic when crossing streets"] },
  { name:"Kuala Lumpur", country:"Malaysia", emoji:"🏙️", budget:"Medium", safety:78, eco:75, color:"#E0F2F1", image:"img/Kuala Lumpur.jpg", tags:["Petronas","Food","Culture"],
    safetyFactors:[73,80,78], ecoFactors:[70,78,60,72,80],
    dos:["Use Grab app for safe rides","Keep valuables in hotel safe","Stay in well-lit tourist areas","Carry copies of your passport"],
    donts:["Flash expensive items in markets","Use unlicensed taxis","Walk alone late at night in Chow Kit","Leave drinks unattended"] },
  { name:"Paris", country:"France", emoji:"🗼", budget:"High", safety:90, eco:83, color:"#FCE4EC", image:"img/Paris.jpg", tags:["Romance","Museums","Cuisine"],
    safetyFactors:[85,93,90], ecoFactors:[83,87,80,82,78],
    dos:["Book museum tickets in advance","Use metro passes","Eat at local cafés","Watch out for pickpockets"],
    donts:["Display valuables in tourist areas","Ignore unattended bags","Use unlicensed transport","Leave luggage unattended"] },
  { name:"Washington D.C.", country:"USA", emoji:"🏛️", budget:"High", safety:88, eco:79, color:"#E8EDF1", image:"img/Washington DC.jpeg", tags:["History","Monuments","Museums"],
    safetyFactors:[84,89,87], ecoFactors:[79,83,75,78,80],
    dos:["Use Metro and buses","Visit museums early","Stay in central neighborhoods","Carry water in summer"],
    donts:["Leave bags unattended","Walk alone in quiet areas at night","Ignore weather alerts","Use unlicensed rideshares"] },
];

// 4 budget categories matching report scope (Section 1.3)
const CATEGORIES = [
  { name:"✈️ Flights / Transport", color:"#2D6A4F", key:"flight",      default:180, isPerDay:false },
  { name:"🏨 Accommodation",        color:"#52B788", key:"accom",       default:29,  isPerDay:true },
  { name:"🍽️ Food & Meals",         color:"#C9A84C", key:"food",        default:18,  isPerDay:true },
  { name:"🎯 Activities",           color:"#E07A5F", key:"activities",  default:11,  isPerDay:true },
];

// AI suggestion pills — covering all 3 dimensions per Objective 5
const SUGGESTIONS = [
  "Budget breakdown for Kuala Lumpur",
  "Safest destination for solo travel",
  "Most eco-friendly destination?",
  "Is Bali safe on $50/day?",
  "Carbon footprint of flying to Tokyo",
  "Cheap destinations in Southeast Asia",
];

const AI_MODEL = "claude-sonnet-4-20250514";

// Safety: 3 factors per report (Section 3.1) — Crime, Health, Advisory
const SAFETY_FACTOR_LABELS = ["Crime Rate","Health Risks","Travel Advisory"];
const SAFETY_FACTOR_ICONS  = ["🔒","🏥","🏛️"];

// Eco: 3 factors per report — Transport, Accommodation, Activity footprint
const ECO_FACTOR_LABELS = ["Transport Emissions","Accommodation Energy","Activity Carbon Footprint"];
const ECO_FACTOR_ICONS  = ["✈️","🏨","🎯"];

const ITINERARY_STYLE_COST = {
  backpacker: '$25–$40/day',
  budget: '$50–$80/day',
  mid: '$100–$150/day'
};

const ITINERARY_PRIORITY_DETAILS = {
  balanced: {
    label: 'Balanced (Budget + Safety + Eco)',
    note: 'A mixed itinerary with low-impact transport, safe daytime activities, and wallet-friendly experiences.'
  },
  budget: {
    label: 'Budget-Friendly',
    note: 'Prioritizes low-cost local experiences, free attractions, and low-overhead transport.'
  },
  safety: {
    label: 'Safety First',
    note: 'Focuses on reliable tours, well-rated neighborhoods, and daytime sightseeing in safer areas.'
  },
  eco: {
    label: 'Eco-Conscious',
    note: 'Emphasizes walking, public transport, and nature-friendly experiences with minimal carbon impact.'
  }
};

const ITINERARY_TRANSPORT = {
  balanced: 'Metro, local buses, and occasional ride-share.',
  budget: 'Public transit, shared rides, and walking tours.',
  safety: 'Licensed taxis, guided transfers, and daytime walking routes.',
  eco: 'Walking, cycling, and train or bus travel wherever possible.'
};

const ITINERARY_ACTIVITIES = {
  "Chiang Mai": {
    balanced: [
      ["Old City temple walk","Lunch at a riverside café","Night bazaar shopping"],
      ["Doi Suthep sunrise visit","Local cooking class","Mae Sa valley garden stroll"],
      ["Chiang Mai Gate market tour","Handicraft village visit","Evening cultural show"]
    ],
    budget: [
      ["Temple hopping in the Old City","Street food tasting","Free market browsing"],
      ["Doi Suthep by local songthaew","Self-guided walking tour","Night market snacks"],
      ["Visit local temples","Explore cheap craft markets","Relax at a public park"]
    ],
    safety: [
      ["Guided Old City tour","River boat market visit","Evening at a popular night market"],
      ["Doi Suthep with a licensed guide","Thai massage in a safe spa","Dinner near Nimmanhaemin"],
      ["Visit the Chiang Mai Zoo or botanical garden","Shopping in well-rated malls","Early evening temple lanterns" ]
    ],
    eco: [
      ["Bike through the Old City","Volunteer at a local garden","Eat at a farm-to-table café"],
      ["Doi Suthep by shared shuttle","Nature tour in Mae Sa","Reusable bottle market visit"],
      ["Walking tour of temples","Local eco-market visit","Sustainability talk or cultural workshop"]
    ]
  },
  "Lisbon": {
    balanced: [
      ["Tram 28 scenic ride","Belém pastry tasting","Sunset at Miradouro"],
      ["Castelo de São Jorge tour","Local seafood lunch","Fado evening in Alfama"],
      ["LX Factory creative walk","Riverfront stroll","Nighttime Praça do Comércio" ]
    ],
    budget: [
      ["Free viewpoints in Alfama","Tram 28 local ride","Pastéis de nata tasting"],
      ["Walking tour of Baixa","Picnic in Eduardo VII park","Explore LX Factory murals"],
      ["Visit Mercado da Ribeira","Ride a shared tram","Relax at a riverside bench" ]
    ],
    safety: [
      ["Guided city tour","Visit historic museums","Dinner in a busy restaurant district"],
      ["Belém cultural visit","Monumental sightseeing","Evening jazz in Chiado"],
      ["Walk the river promenade","Take a licensed tuk-tuk tour","Stop at a well-rated café" ]
    ],
    eco: [
      ["Bike the riverfront paths","Visit Jardim da Estrela","Take a shared tram"],
      ["Explore a local market on foot","Eco-friendly museum visit","Enjoy a pedestrian plaza"],
      ["Walk through Alfama","Dinner at a sustainable restaurant","Sunset from a green rooftop" ]
    ]
  },
  "Medellín": {
    balanced: [
      ["Plaza Botero and museum visit","Ride the Metrocable","Dinner in El Poblado"],
      ["Comuna 13 street art tour","Coffee tasting experience","Relax in Jardín Botánico"],
      ["Pueblito Paisa cultural stop","Ride the cable car","Night market stroll" ]
    ],
    budget: [
      ["Free public art walk","Metro ride around town","Street food at a mercado"],
      ["Parque Arví nature walk","Visit local coffee shops","Explore Laureles on foot"],
      ["Take a city walking route","Sample empanadas","Watch the Medellín skyline" ]
    ],
    safety: [
      ["Guided city tour","Ride only licensed transport","Visit museums during the day"],
      ["Comuna 13 guided walk","Botanical garden visit","Dinner in a safe neighborhood"],
      ["Cable car to Parque Arví","Historic tour of Pueblito Paisa","Early evening at a cafe" ]
    ],
    eco: [
      ["Use Metrocable and metro","Walk through Parque Arví","Visit a coffee farm with eco practices"],
      ["Cycle the river path","Attend a nature conservation talk","Eat at a local farm-to-table spot"],
      ["Stroll botanical gardens","Ride shared transit","Enjoy a green plaza" ]
    ]
  },
  "Tbilisi": {
    balanced: [
      ["Explore Old Town streets","Visit Narikala Fortress","Dinner in a wine bar"],
      ["Bath district relaxation","Walk Rustaveli Avenue","Taste khachapuri"],
      ["Cable car to the Motherland","Visit museums","Evening walk along the river" ]
    ],
    budget: [
      ["Free Old Town walk","Local bakery breakfast","Visit Sioni Cathedral"],
      ["Rustaveli street performance watch","Ride a shared taxi","Explore a bazaar"],
      ["Public transport to Mtatsminda","Picnic in a park","Cheap local dinner" ]
    ],
    safety: [
      ["Guided city walking tour","Visit major landmarks","Dinner in a well-reviewed restaurant"],
      ["Cable car to Kartlis Deda","Museum visit","Evening stroll in a safe district"],
      ["Explore a cultural exhibition","Visit a wine cellar with a tour","Relax in a central park" ]
    ],
    eco: [
      ["Walk Old Town on foot","Use shared transport","Visit a green market"],
      ["Hike Mtatsminda trails","Try local organic foods","Visit a sustainable winery"],
      ["Explore the botanical garden","Ride the cable car","Support local crafts" ]
    ]
  },
  "Kyoto": {
    balanced: [
      ["Fushimi Inari morning visit","Lunch in Gion","Evening lantern-lit walk"],
      ["Kinkaku-ji and Ryoan-ji","Tea ceremony experience","Stroll Philosopher's Path"],
      ["Market tour at Nishiki","Imperial Palace gardens","Dinner near Pontocho" ]
    ],
    budget: [
      ["Free shrine visits","Walk through bamboo forest","Take a local bento lunch"],
      ["Rent a bicycle for city touring","Visit Nijo Castle grounds","Explore small temples"],
      ["Attend a free cultural festival","Shop street food stalls","Relax in a public garden" ]
    ],
    safety: [
      ["Guided temple tour","Visit well-known landmarks","Dinner in a trusted restaurant"],
      ["Train to Arashiyama","Bamboo grove stroll","Visit a serene temple"],
      ["Stay in a central area","Take a safe walking tour","Enjoy calm evening scenery" ]
    ],
    eco: [
      ["Use trains and buses","Walk the Philosopher's Path","Visit a tea house on foot"],
      ["Cycle through Arashiyama","Shop at a local market","Support sustainable ryokan"],
      ["Explore gardens on foot","Attend a nature-focused workshop","Dine at a farm-to-table restaurant" ]
    ]
  },
  "London": {
    balanced: [
      ["Thames riverbank walk","Visit Tate Modern","Dinner in Covent Garden"],
      ["British Museum tour","Picnic in Hyde Park","West End theatre show"],
      ["Ride a classic bus","Explore Camden Market","Sunset at Primrose Hill" ]
    ],
    budget: [
      ["Free museum visits","Walk South Bank","Street food in Borough Market"],
      ["Use the Tube with an Oyster card","Walk through Greenwich","Picnic at St James's Park"],
      ["Visit a free gallery","Ride a red bus for sightseeing","Relax in a neighborhood café" ]
    ],
    safety: [
      ["Guided city tour","Visit secure attractions","Dinner in a popular square"],
      ["Walk the South Bank by day","Museum visit with a time slot","Take licensed boat tours"],
      ["Explore safe neighborhoods","Ride an official bus","Enjoy early evening theatre" ]
    ],
    eco: [
      ["Walk through Kew Gardens","Cycle Hyde Park","Use electric river ferry"],
      ["Take the Tube and buses","Visit sustainable cafes","Shop at local markets"],
      ["Explore a green neighborhood","Ride a shared bike","Enjoy public gardens" ]
    ]
  },
  "Bali": {
    balanced: [
      ["Ubud rice terrace walk","Visit a temple","Beach sunset dinner"],
      ["Seminyak market browsing","Spa afternoon","Sunset at Tanah Lot"],
      ["Morning yoga","Beach surf lesson","Night food market" ]
    ],
    budget: [
      ["Free beach time","Local warung meals","Walk a village path"],
      ["Rent a scooter responsibly","Visit temple grounds","Shop craft markets"],
      ["Hike a natural trail","Swim at a public beach","Enjoy street food" ]
    ],
    safety: [
      ["Guided temple visit","Trusted surf lesson","Eat at a well-rated café"],
      ["Day trip with a licensed driver","Visit Ubud with a guide","Relax at a resort beach"],
      ["Group boat tour","Visit recommended sights","Stay near a safe town center" ]
    ],
    eco: [
      ["Cycle through rice fields","Visit a conservation sanctuary","Eat local organic food"],
      ["Walk temple grounds","Ride a shared shuttle","Support community tourism"],
      ["Beach cleanup volunteer option","Visit a sustainable farm","Dine at eco-friendly eateries" ]
    ]
  },
  "Prague": {
    balanced: [
      ["Charles Bridge sunrise","Prague Castle visit","Dinner in Old Town"],
      ["Jewish Quarter walk","Vltava river cruise","Visit a historic café"],
      ["Explore Letná Park","Beer garden stop","Evening architecture tour" ]
    ],
    budget: [
      ["Free old town walking tour","Picnic by the river","Eat at a local pub"],
      ["Use trams all day","Visit museum free days","Walk across Prague Castle"],
      ["Explore markets on foot","Enjoy inexpensive pastries","Relax in public gardens" ]
    ],
    safety: [
      ["Guided castle tour","Visit popular squares","Dinner in a central restaurant"],
      ["Ride a licensed tram","Visit museums with tickets","Walk in safe neighborhoods"],
      ["Evening riverwalk with company","Visit a landmark cafe","Return to well-lit transport hubs" ]
    ],
    eco: [
      ["Cycle the river paths","Ride a tram or metro","Visit a green market"],
      ["Explore gardens and parks","Take a walking tour","Enjoy local sustainable food"],
      ["Visit a youth hostel eco-event","Walk historic lanes","Support small craft shops" ]
    ]
  },
  "Cape Town": {
    balanced: [
      ["Table Mountain cableway","V&A Waterfront lunch","Sunset at Camps Bay"],
      ["Robben Island tour","Kirstenbosch Gardens","Bo-Kaap walking tour"],
      ["Cape Point drive","Simon's Town penguin visit","Wine tasting in Stellenbosch" ]
    ],
    budget: [
      ["Free hiking trail","Local market lunch","Beach time"],
      ["Ride the MyCiTi bus","Visit a community museum","Explore a street art neighborhood"],
      ["Self-guided coastal walk","Picnic at a nature reserve","Enjoy sunset from Signal Hill" ]
    ],
    safety: [
      ["Guided tour of Table Mountain","Visit major sites in a group","Dinner in a secure area"],
      ["Private transport to Cape Point","Explore safe garden routes","Attend a well-reviewed food market"],
      ["Stay in a trusted accommodation zone","Use licensed tour operators","Avoid remote areas alone at night" ]
    ],
    eco: [
      ["Walk or cycle the waterfront","Visit Kirstenbosch Gardens","Use an electric shuttle"],
      ["Take a small-group nature tour","Support local eco wineries","Eat at farm-to-table eateries"],
      ["Hike a coastal trail","Visit a conservation centre","Choose low-impact beaches" ]
    ]
  },
  "Amsterdam": {
    balanced: [
      ["Canal boat tour","Van Gogh Museum visit","Dinner in Jordaan"],
      ["Bike through Vondelpark","Anne Frank House tour","Explore De Pijp"],
      ["Market lunch at Albert Cuyp","Artisan shopping","Evening canal walk" ]
    ],
    budget: [
      ["Free walking tour","Picnic in Vondelpark","Visit a local market"],
      ["Use a city bike share","Ride a tram line","Explore street art"],
      ["Visit a free exhibition","Try street food","Relax by the canals" ]
    ],
    safety: [
      ["Guided canal walk","Museum visits with tickets","Dinner in a reputable area"],
      ["Bike with rented gear","Visit popular attractions by day","Stay in a central neighborhood"],
      ["Use official transport","Avoid isolated routes at night","Choose a trusted café" ]
    ],
    eco: [
      ["Walk or cycle everywhere","Visit a green museum","Take public transport"],
      ["Explore sustainable shops","Eat plant-based street food","Ride an electric ferry"],
      ["Spend time in city parks","Visit an urban garden","Support local eco-friendly brands" ]
    ]
  },
  "Rio de Janeiro": {
    balanced: [
      ["Christ the Redeemer visit","Copacabana beach walk","Dinner in Ipanema"],
      ["Sugarloaf cable car","Santa Teresa exploration","Sunset at Arpoador"],
      ["Botanical Garden visit","Lapa arches evening","Try local cuisine" ]
    ],
    budget: [
      ["Walk the beach promenade","Visit a free park","Eat at a neighborhood boteco"],
      ["Use public transit safely","Explore a market","Enjoy a panoramic view"],
      ["Relax at a public garden","Take a self-guided city walk","Discover street art" ]
    ],
    safety: [
      ["Guided city tour","Visit major landmarks with a group","Dinner in a safe zone"],
      ["Cable car ride in the daytime","Visit museums and gardens","Return before dusk"],
      ["Use secure transport","Follow local advice","Stay near tourist-friendly areas" ]
    ],
    eco: [
      ["Ride public transit","Visit Tijuca Forest","Enjoy a nature reserve"],
      ["Walk the botanical garden","Visit a local eco café","Bike the beachfront"],
      ["Support conservation efforts","Enjoy outdoor markets","Take a low-carbon city tour" ]
    ]
  },
  "Marrakech": {
    balanced: [
      ["Explore Jemaa el-Fnaa","Visit Bahia Palace","Dinner at a rooftop terrace"],
      ["Majorelle Garden visit","Medina souk walk","Relax in a riad"],
      ["Day trip to the Atlas foothills","Traditional lunch","Evening market stroll" ]
    ],
    budget: [
      ["Navigate the souks on foot","Eat from street stalls","Visit free garden spaces"],
      ["Use shared taxis","Explore local markets","See a prayer hall"],
      ["Spend time in public squares","Discover artisan workshops","Enjoy affordable tea houses" ]
    ],
    safety: [
      ["Guided Medina tour","Visit secured palaces","Eat in well-reviewed riads"],
      ["Hire a trusted driver for a day trip","Stay in a guarded hotel","Avoid isolated alleyways after dark"],
      ["Visit safe cultural centers","Use licensed transport","Take a group cooking class" ]
    ],
    eco: [
      ["Walk within the Medina","Enjoy garden spaces","Choose a riad with green practices"],
      ["Visit a local organic farm","Support handicraft cooperatives","Dine sustainably"],
      ["Cycle through quiet lanes","Take a public bus","Explore botanical gardens" ]
    ]
  },
  "Tokyo": {
    balanced: [
      ["Senso-ji and Asakusa stroll","Lunch at a sushi bar","Evening Shibuya crossing"],
      ["Meiji Shrine visit","Harajuku street walk","Dinner in Shinjuku"],
      ["Ueno Park museums","Akihabara browsing","Nighttime ramen" ]
    ],
    budget: [
      ["Free shrine visits","Cheap sushi train lunch","Walk a city neighborhood"],
      ["Use an IC transit pass","Visit a public park","Shop at a 100-yen store"],
      ["Explore a local market","Drink convenience store coffee","Enjoy a low-cost izakaya" ]
    ],
    safety: [
      ["Morning temple tour","Visit well-rated districts","Dine in a busy restaurant"],
      ["Guided cultural experience","Ride safe trains","Return before late night"],
      ["Relax in a public garden","Visit a packed market","Stick to popular areas" ]
    ],
    eco: [
      ["Walk neighborhoods on foot","Take trains and buses","Visit a local garden"],
      ["Cycle a quiet park path","Choose plant-based ramen","Visit a sustainable café"],
      ["Explore a pedestrian zone","Support a green shop","Enjoy clean city spaces" ]
    ]
  },
  "Seoul": {
    balanced: [
      ["Gyeongbokgung Palace tour","Bukchon Hanok Village","Dinner in Insadong"],
      ["Myeongdong shopping","Hangang River walk","N Seoul Tower views"],
      ["Korean BBQ experience","Visit a palace garden","Evening market stroll" ]
    ],
    budget: [
      ["Free palace entry days","Street food alley tour","Walk a heritage village"],
      ["Ride the subway all day","Visit a public park","Explore local markets"],
      ["Attend a free cultural event","Eat budget Korean dishes","Relax near the river" ]
    ],
    safety: [
      ["Guided palace tour","Visit busy districts","Dine in a well-rated restaurant"],
      ["Take a safe metro ride","Explore museum areas","Stick to daytime activities"],
      ["Walk a park route","Visit a secure tourist center","Return early" ]
    ],
    eco: [
      ["Cycle along the Han River","Visit an eco-friendly café","Walk palace grounds"],
      ["Take the subway and buses","Support sustainable shops","Enjoy a green market"],
      ["Spend time in a city garden","Visit a local farm shop","Use pedestrian streets" ]
    ]
  },
  "Bangkok": {
    balanced: [
      ["Grand Palace and Wat Pho","Lunch by the river","Explore Khao San Road"],
      ["Boat ride on the Chao Phraya","Visit a floating market","Dinner street food tour"],
      ["Relax in Lumphini Park","Visit a mall food court","Evening temple visit" ]
    ],
    budget: [
      ["Street food breakfast","Cheap river ferry","Temple visits"],
      ["Ride the BTS and buses","Explore a local market","Enjoy inexpensive meals"],
      ["Visit a free park","Watch sunset at a riverside spot","Eat at a neighborhood stall" ]
    ],
    safety: [
      ["Guided temple tour","Use official river boats","Visit busy markets"],
      ["Ride in a trusted taxi","Stay in a safe district","Avoid late-night alleyways"],
      ["Visit a reputable mall","Take a day tour","Return before dark" ]
    ],
    eco: [
      ["Walk through park paths","Use public river transport","Choose a green café"],
      ["Ride an electric bus","Visit a community market","Support local eco efforts"],
      ["Explore temple grounds on foot","Attend a sustainability talk","Enjoy walking tours" ]
    ]
  },
  "Singapore": {
    balanced: [
      ["Gardens by the Bay","Chinatown lunch","Marina Bay Sands promenade"],
      ["Botanic Gardens walk","Little India exploration","Evening light show"],
      ["Hawker centre dinner","Raffles Place walk","Singapore Flyer ride" ]
    ],
    budget: [
      ["Free garden entry","Eat at a hawker centre","Walk a heritage district"],
      ["Use the MRT all day","Visit a public park","Explore local markets"],
      ["Enjoy a riverfront stroll","Shop at budget malls","Relax in a green space" ]
    ],
    safety: [
      ["Guided city walk","Visit tourist-friendly spots","Dine in busy food halls"],
      ["Take licensed transport","Visit museums by day","Avoid late-night quiet areas"],
      ["Explore Marina area","Ride a safe shuttle","Return before late evening" ]
    ],
    eco: [
      ["Walk Gardens by the Bay","Ride public transit","Visit an urban farm"],
      ["Cycle a park connector","Eat local sustainable food","Support eco-friendly shops"],
      ["Spend time in Botanic Gardens","Take a river taxi","Learn about green buildings" ]
    ]
  },
  "Paris": {
    balanced: [
      ["Louvre morning visit","Lunch near the Seine","Eiffel Tower evening"],
      ["Montmartre walk","Notre-Dame exterior tour","Dinner in Le Marais"],
      ["Tuileries Garden stroll","Museum or café hop","Sunset cruise on the Seine" ]
    ],
    budget: [
      ["Free museum days","Picnic on the Champ de Mars","Walk the Latin Quarter"],
      ["Ride the metro all day","Visit a market","Enjoy inexpensive pastries"],
      ["Explore a free park","Visit a cathedral exterior","Relax in a local café" ]
    ],
    safety: [
      ["Guided city walk","Visit secure attractions","Eat in a popular brasserie"],
      ["Ride official transport","Stay in central neighborhoods","Avoid isolated streets at night"],
      ["Take a daytime river cruise","Visit museums with tickets","End the day at a well-reviewed restaurant" ]
    ],
    eco: [
      ["Walk Notre-Dame area","Take the metro","Visit a local green market"],
      ["Bike the Seine paths","Choose vegetarian cafés","Support sustainable boutiques"],
      ["Explore a garden on foot","Visit an eco museum","Ride an electric bus" ]
    ]
  },
  "Ho Chi Minh City": {
    balanced: [
      ["War Remnants Museum visit","Lunch at Ben Thanh Market","Walking tour of Dong Khoi"],
      ["Cu Chi tunnels half-day","Street food dinner","Rooftop bar views"],
      ["Cyclo ride to Chinatown","Visit Thien Hau Temple","Relax in a café" ]
    ],
    budget: [
      ["Free city landmarks","Local noodle lunch","Walk a riverside path"],
      ["Use buses and cyclo rides","Visit a cheap market","Explore historic streets"],
      ["Attend a free cultural event","Eat street food","Enjoy a public plaza" ]
    ],
    safety: [
      ["Guided city tour","Visit museums in main districts","Dine in a well-reviewed restaurant"],
      ["Use trusted ride apps","Avoid late-night alleyways","Attend a cooking class"],
      ["Walk with company","Visit a popular park","Return to a safe hotel area" ]
    ],
    eco: [
      ["Walk through a park on foot","Use shared transport","Choose plant-based street dishes"],
      ["Bike a city route","Visit a river market","Support a local eco initiative"],
      ["Attend a green workshop","Explore a neighborhood by foot","Enjoy a low-impact meal" ]
    ]
  },
  "Kuala Lumpur": {
    balanced: [
      ["Petronas Towers visit","Lunch in Bukit Bintang","Walk KLCC Park"],
      ["Batu Caves morning trip","Chinatown market tour","Evening at Jalan Alor"],
      ["Merdeka Square walk","Visit a museum","Dinner at a rooftop bar" ]
    ],
    budget: [
      ["Free city landmarks","Street food at Jalan Alor","Ride the LRT"],
      ["Explore Little India","Visit a local temple","Enjoy a public garden"],
      ["Take a city train","Relax in a mall food court","Shop at a budget market" ]
    ],
    safety: [
      ["Take a guided KL city tour","Visit busy tourist zones","Dine in a well-reviewed food court"],
      ["Travel by official ride service","Visit a well-lit mall","Avoid unregulated areas"],
      ["Explore a popular park","See a cultural show","Return before late night" ]
    ],
    eco: [
      ["Ride the LRT and monorail","Visit KL Forest Eco Park","Eat local organic food"],
      ["Walk through Bukit Bintang","Support a community café","Visit a sustainable market"],
      ["Take a city bike tour","Explore green spaces","Enjoy low-carbon dining" ]
    ]
  },
  "Washington D.C.": {
    balanced: [
      ["National Mall monuments","Visit a Smithsonian museum","Dinner in Penn Quarter"],
      ["Capitol tour","Georgetown stroll","Sunset at the Jefferson Memorial"],
      ["Visit the National Zoo","Explore a botanical garden","Evening riverwalk" ]
    ],
    budget: [
      ["Free museum visits","Picnic on the Mall","Walk around the monuments"],
      ["Use the Metro all day","Visit a free gallery","Explore public gardens"],
      ["Shop a farmers market","Eat a budget-friendly food truck meal","Relax by the river" ]
    ],
    safety: [
      ["Guided tour of major landmarks","Visit museums with timed entry","Dine in a safe neighborhood"],
      ["Ride official transit","Stay in a central area","Avoid isolated parks at night"],
      ["Take a day trip to Arlington","Return before dusk","Choose trusted restaurants" ]
    ],
    eco: [
      ["Walk the National Mall","Ride a bike-share","Visit a green museum"],
      ["Take the Metro","Explore a nature preserve","Eat sustainably sourced food"],
      ["Enjoy the tidal basin on foot","Visit an eco-friendly exhibit","Use low-carbon transport" ]
    ]
  },
  default: {
    balanced: [
      ["Morning landmark visit","Afternoon cultural discovery","Evening local dining"],
      ["Nature or city stroll","Museum or gallery tour","Dinner at a recommended spot"],
      ["Free exploration","Local market visit","Relax at a safe public area" ]
    ],
    budget: [
      ["Free walking tour","Cheap local lunch","Self-guided neighborhood walk"],
      ["Public transit ride","Visit a budget museum","Enjoy street food"],
      ["Relax in a park","Shop at a local market","Dinner at an affordable eatery" ]
    ],
    safety: [
      ["Guided city introduction","Visit popular attractions","Dine in a secure area"],
      ["Travel by trusted transport","Explore well-rated neighborhoods","Attend a daytime event"],
      ["Stay in central locations","Visit major landmarks","Return before nightfall" ]
    ],
    eco: [
      ["Walk or cycle locally","Visit a park or garden","Choose low-impact dining"],
      ["Use public transit","Support local artisans","Opt for a sustainable activity"],
      ["Enjoy a nature-focused morning","Visit a green market","Relax in a pedestrian area" ]
    ]
  }
};

// =================== STATE ===================
let amounts = { flight:180, accom:29, food:18, activities:11 };
let days = 14;
let chatHistory = [];
const BUDGET_ORDER = { Low: 1, Medium: 2, High: 3 };

// =================== SECTION SWITCHING ===================
function showSection(id, btn, isMobile = false) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('section-' + id).classList.add('active');
  const navSections = ['home','budget','safety','eco','itinerary','account'];
  if (!isMobile) {
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    if(btn) btn.classList.add('active');
    document.querySelectorAll('.mobile-nav-btn').forEach((b,i)=>{
      b.classList.remove('active');
      if(navSections[i]===id) b.classList.add('active');
    });
  } else {
    document.querySelectorAll('.mobile-nav-btn').forEach(t => t.classList.remove('active'));
    if(btn) btn.classList.add('active');
    document.querySelectorAll('.nav-tab').forEach((b,i)=>{
      b.classList.remove('active');
      if(navSections[i]===id) b.classList.add('active');
    });
  }
  window.scrollTo(0,0);
}

// =================== AI MODAL ===================
function toggleAIModal() {
  const modal = document.getElementById('aiModalOverlay');
  modal.classList.toggle('active');
  if (modal.classList.contains('active')) {
    document.getElementById('chatInput').focus();
  }
}

// Close modal on overlay click
document.getElementById('aiModalOverlay').addEventListener('click', function(e){
  if(e.target === this) toggleAIModal();
});

// ESC key closes modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('aiModalOverlay');
    if (modal.classList.contains('active')) toggleAIModal();
  }
});

// =================== HOME ===================
function initHome() {
  renderDestinations();

  // Populate itinerary destination select
  const itinSel = document.getElementById('itinDestSelect');
  if(itinSel) {
    itinSel.innerHTML = DESTINATIONS.map(d=>`<option value="${d.name}">${d.emoji} ${d.name}, ${d.country}</option>`).join('');
  }
}

function renderDestinations() {
  const grid = document.getElementById('destGrid');
  const resultLabel = document.getElementById('destResults');
  const query = (document.getElementById('destSearch')?.value || '').trim().toLowerCase();
  const budget = document.getElementById('budgetFilter')?.value || 'all';
  const sort = document.getElementById('sortDest')?.value || 'featured';

  let list = DESTINATIONS.filter(d => {
    const text = `${d.name} ${d.country} ${d.budget} ${d.tags.join(' ')}`.toLowerCase();
    return (!query || text.includes(query)) && (budget === 'all' || d.budget === budget);
  });

  list = [...list].sort((a, b) => {
    if (sort === 'safety') return b.safety - a.safety;
    if (sort === 'eco') return b.eco - a.eco;
    if (sort === 'budget') return BUDGET_ORDER[a.budget] - BUDGET_ORDER[b.budget] || b.safety - a.safety;
    return DESTINATIONS.indexOf(a) - DESTINATIONS.indexOf(b);
  });

  resultLabel.textContent = `${list.length} destination${list.length === 1 ? '' : 's'} shown`;
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state">No destinations match that search yet. Try a country, budget level, or interest like food, nature, or museums.</div>`;
    return;
  }

  grid.innerHTML = list.map(d => `
    <button class="dest-card" type="button" onclick="openDestination('${escapeAttr(d.name)}')">
      <div class="dest-img" style="background:${d.color};">
        ${d.image ? `<img src="${encodeURI(d.image)}" alt="${escapeAttr(d.name)}" loading="lazy" />` : d.emoji}
      </div>
      <div class="dest-body">
        <div class="dest-name">${d.name}</div>
        <div class="dest-meta">${d.country} · ${d.budget} budget</div>
        <div class="dest-scores">
          <span class="score-chip ${scoreTag(d.safety)}">🛡️ <span>${d.safety}</span></span>
          <span class="score-chip ${scoreTag(d.eco)}">🌱 <span>${d.eco}</span></span>
        </div>
        <div class="dest-pills">${d.tags.map(t => `<span class="dest-pill">${t}</span>`).join('')}</div>
      </div>
    </button>
  `).join('');
}

function openDestination(name) {
  document.getElementById('safetyDestSelect').value = name;
  document.getElementById('ecoDestSelect').value = name;
  const itinSel = document.getElementById('itinDestSelect');
  if (itinSel) itinSel.value = name;
  updateSafety();
  updateEco();
  showSection('safety', document.querySelectorAll('.nav-tab')[2]);
}

// =================== BUDGET ===================
function initBudget() {
  const sliders = document.getElementById('categorySliders');
  sliders.innerHTML = CATEGORIES.map(cat => `
    <div class="form-group">
      <label class="form-label" style="display:flex;justify-content:space-between">
        <span>${cat.name}</span>
        <span style="color:${cat.color};font-weight:700" id="lbl-${cat.key}">${cat.isPerDay ? '$' + cat.default + '/day' : '$' + cat.default + ' total'}</span>
      </label>
      <input type="range" min="0" max="2000" step="1" value="${cat.default}"
        style="accent-color:${cat.color}" id="range-${cat.key}"
        oninput="updateCategory('${cat.key}', this.value, '${cat.color}', ${cat.isPerDay})">
    </div>
  `).join('');
  updateBudget();
}

function updateCategory(key, val, color, isPerDay) {
  amounts[key] = +val;
  document.getElementById('lbl-' + key).textContent = isPerDay ? '$' + val + '/day' : '$' + val + ' total';
  updateBudget();
}

function updateBudget() {
  days = +document.getElementById('daysRange').value;
  document.getElementById('daysLabel').textContent = days;
  const total = amounts.flight + (amounts.accom * days) + (amounts.food * days) + (amounts.activities * days);
  const perDay = Math.round(total / days);
  document.getElementById('totalAmount').textContent = '$' + total.toLocaleString();
  document.getElementById('totalSub').textContent = `$${perDay}/day · ${days} days`;

  const pct = (2 * Math.PI * 30) * Math.min(total, 3000) / 3000;
  const circ = 2 * Math.PI * 30;
  document.getElementById('budgetRingFill').setAttribute('stroke-dasharray', circ.toFixed(1));
  document.getElementById('budgetRingFill').setAttribute('stroke-dashoffset', (circ - pct).toFixed(1));

  const breakdown = document.getElementById('expenseBreakdown');
  breakdown.innerHTML = CATEGORIES.map(cat => {
    const contrib = cat.isPerDay ? amounts[cat.key] * days : amounts[cat.key];
    const p = total > 0 ? ((contrib / total) * 100).toFixed(0) : 0;
    return `<div class="expense-item">
      <div class="expense-dot" style="background:${cat.color}"></div>
      <span class="expense-name">${cat.name}</span>
      <div class="expense-bar-wrap"><div class="expense-bar" style="width:${p}%;background:${cat.color}"></div></div>
      <span class="expense-amount">$${contrib}</span>
    </div>`;
  }).join('');

  const tip = document.getElementById('budgetTip');
  const suggestion = document.getElementById('budgetSuggestion');
  if (perDay < 50) {
    tip.className = 'alert alert-success';
    tip.textContent = `Great! $${perDay}/day — budget traveler territory. Hostel dorms and local food markets are your best friends.`;
  } else if (perDay < 100) {
    tip.className = 'alert alert-info';
    tip.textContent = `Mid-range at $${perDay}/day. Consider cooking occasionally or staying in guesthouses to save more.`;
  } else {
    tip.className = 'alert alert-warn';
    tip.textContent = `High spend at $${perDay}/day. Look for free walking tours, cook some meals, and compare accommodation prices.`;
  }
  suggestion.className = 'alert alert-info';
  suggestion.textContent = getBudgetPlan(total, perDay, days, amounts);
}

function getBudgetPlan(total, perDay, days, amounts) {
  const flightPct = total > 0 ? Math.round((amounts.flight / total) * 100) : 0;
  const accomPct = total > 0 ? Math.round(((amounts.accom * days) / total) * 100) : 0;
  const foodPct  = total > 0 ? Math.round(((amounts.food * days) / total) * 100) : 0;
  if (perDay < 50) {
    return `Backpacker-friendly plan for ${days} days: choose budget stays, local meals, and public transport. Keep accommodation around ${accomPct}% of your budget and food around ${foodPct}%.`;
  }
  if (perDay < 100) {
    return `Balanced ${days}-day itinerary: comfortable guesthouses, a mix of restaurants and street food. Aim for ${accomPct}% on lodging and ${foodPct}% on food for a relaxed yet affordable trip.`;
  }
  return `Premium ${days}-day getaway: boutique hotels, guided tours, and easy transport. With ${flightPct}% allocated to flights/transport, you can cover multiple regions comfortably.`;
}

// =================== AI MODAL ===================
function initAIModal() {
  const pills = document.getElementById('suggestionPills');
  pills.innerHTML = SUGGESTIONS.map(s =>
    `<button class="pill" onclick="sendSuggestion('${s}')">${s}</button>`
  ).join('');
}

function sendSuggestion(text) {
  document.getElementById('chatInput').value = text;
  sendChat();
}

async function sendChat() {
  const input = document.getElementById('chatInput');
  const btn = document.getElementById('chatSendBtn');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  btn.disabled = true;

  appendMsg('user', text);
  chatHistory.push({ role: 'user', content: text });
  const typingId = appendTyping();

  // Build destination context from data
  const destContext = DESTINATIONS.map(d =>
    `${d.name} (${d.country}): budget=${d.budget}, safety=${d.safety}/100, eco=${d.eco}/100`
  ).join('\n');

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: AI_MODEL,
        max_tokens: 1000,
        system: `You are an AI travel assistant for TravelSmart — a platform that combines budget estimation, safety scoring, and sustainability scoring. Always address all three dimensions (budget, safety, sustainability) when relevant. Be concise, friendly, and practical. Use the following destination data:\n\n${destContext}\n\nKeep responses under 200 words. Use line breaks for readability.`,
        messages: chatHistory
      })
    });
    if (!res.ok) throw new Error('AI service unavailable');
    const data = await res.json();
    const reply = (data.content || []).map(b => b.text || '').join('') || 'Sorry, I could not get a response. Please try again.';
    removeTyping(typingId);
    appendMsg('ai', reply);
    chatHistory.push({ role: 'assistant', content: reply });
  } catch(e) {
    removeTyping(typingId);
    const fallback = getLocalTravelReply(text);
    appendMsg('ai', fallback);
    chatHistory.push({ role: 'assistant', content: fallback });
  }
  btn.disabled = false;
  input.focus();
}

function appendMsg(role, text) {
  const box = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.innerHTML = `<div class="chat-avatar ${role}">${role==='ai'?'AI':'Me'}</div><div class="chat-bubble ${role}">${escapeHtml(text).replace(/\n/g,'<br>')}</div>`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function getLocalTravelReply(prompt) {
  const normalized = prompt.toLowerCase();
  const mentioned = DESTINATIONS.find(d =>
    normalized.includes(d.name.toLowerCase()) || normalized.includes(d.country.toLowerCase())
  );

  if (mentioned) {
    const safetyText = mentioned.safety >= 80
      ? 'Safety is strong for most travelers with normal precautions.'
      : mentioned.safety >= 65
      ? 'Safety is moderate, so use trusted transport and be careful at night.'
      : 'Safety needs extra planning; stick to reviewed areas and avoid solo late-night movement.';
    const ecoText = mentioned.eco >= 80
      ? 'Its sustainability score is high, especially if you use public transport and local stays.'
      : mentioned.eco >= 65
      ? 'Its eco score is workable, but flights and hotel choices can raise the footprint.'
      : 'Its sustainability score is lower, so choose shared transport and low-impact activities.';

    return `${mentioned.name}, ${mentioned.country}\nBudget: ${mentioned.budget}\nSafety: ${mentioned.safety}/100. ${safetyText}\nSustainability: ${mentioned.eco}/100. ${ecoText}\nBest fit: ${mentioned.tags.join(', ')}.\n\nQuick plan: keep daily spending aligned with the ${mentioned.budget.toLowerCase()} budget tier, use ${mentioned.dos[0].toLowerCase()}, and ${mentioned.donts[0].toLowerCase()}.`;
  }

  const budgetMatches = DESTINATIONS
    .filter(d => d.budget === 'Low')
    .sort((a, b) => (b.safety + b.eco) - (a.safety + a.eco))
    .slice(0, 3)
    .map(d => `${d.name} (${d.safety} safety, ${d.eco} eco)`)
    .join(', ');
  const safeMatches = [...DESTINATIONS]
    .sort((a, b) => b.safety - a.safety)
    .slice(0, 3)
    .map(d => `${d.name} (${d.safety}/100)`)
    .join(', ');
  const ecoMatches = [...DESTINATIONS]
    .sort((a, b) => b.eco - a.eco)
    .slice(0, 3)
    .map(d => `${d.name} (${d.eco}/100)`)
    .join(', ');

  if (normalized.includes('safe') || normalized.includes('solo')) {
    return `Top safety picks from this planner: ${safeMatches}.\n\nFor solo travel, choose central accommodation, arrive during daylight, and use official transport or ride apps.`;
  }
  if (normalized.includes('eco') || normalized.includes('carbon') || normalized.includes('sustainable')) {
    return `Most sustainable picks here: ${ecoMatches}.\n\nTo improve your score, prefer trains or buses, stay in guesthouses or eco-lodges, and group activities by neighborhood to reduce transport.`;
  }
  if (normalized.includes('cheap') || normalized.includes('budget') || normalized.includes('$50')) {
    return `Budget-friendly choices with balanced scores: ${budgetMatches}.\n\nA practical target is local transport, guesthouses or hostels, street food or market meals, and one paid activity per day.`;
  }

  return `I can help compare destinations by budget, safety, and sustainability. Try asking about a city like Bali, Tokyo, Lisbon, or Kuala Lumpur, or ask for the safest, cheapest, or most eco-friendly options.`;
}

function appendTyping() {
  const box = document.getElementById('chatMessages');
  const id = 'typing-' + Date.now();
  const div = document.createElement('div');
  div.className = 'chat-msg'; div.id = id;
  div.innerHTML = `<div class="chat-avatar ai">AI</div><div class="chat-bubble ai"><div class="typing"><span></span><span></span><span></span></div></div>`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return id;
}

function removeTyping(id) { const el = document.getElementById(id); if(el) el.remove(); }

// =================== SAFETY ===================
// 3 factors per report Section 3.1: Crime Rate, Health Risks, Travel Advisory
function initSafety() {
  const sel = document.getElementById('safetyDestSelect');
  sel.innerHTML = DESTINATIONS.map(d => `<option value="${d.name}">${d.emoji} ${d.name}, ${d.country}</option>`).join('');
  updateSafety();
}

function updateSafety() {
  const name = document.getElementById('safetyDestSelect').value;
  const d = DESTINATIONS.find(x => x.name === name) || DESTINATIONS[0];
  const score = d.safety;

  document.getElementById('safetyScore').textContent = score;
  document.getElementById('safetyScore').style.color = scoreColor(score);
  document.getElementById('safetyBarFill').style.width = score + '%';
  document.getElementById('safetyBarFill').style.background = scoreColor(score);
  document.getElementById('safetyTag').innerHTML = tagHtml(score);
  document.getElementById('safetyDesc').textContent = score >= 80
    ? `${d.name} is considered a safe destination for most travelers. Normal precautions apply.`
    : score >= 65
    ? `${d.name} is moderately safe. Stay alert in tourist areas and avoid displaying valuables.`
    : `Exercise increased caution in ${d.name}. Research specific areas and avoid traveling alone at night.`;

  // Exactly 3 breakdown factors matching the report
  const factors = SAFETY_FACTOR_LABELS.map((label, i) => ({
    label, icon: SAFETY_FACTOR_ICONS[i], score: d.safetyFactors[i]
  }));
  document.getElementById('safetyBreakdown').innerHTML = factors.map(f => `
    <div class="breakdown-row">
      <div class="breakdown-label">
        <span style="font-size:0.84rem">${f.icon} ${f.label}</span>
        <div class="breakdown-tags"><span style="font-size:0.84rem;font-weight:600">${f.score}</span>${tagHtml(f.score)}</div>
      </div>
      <div class="score-bar"><div class="score-bar-fill" style="width:${f.score}%;background:${scoreColor(f.score)}"></div></div>
    </div>
  `).join('');

  document.getElementById('safetyTipsTitle').textContent = `💡 Safety Tips for ${d.name}`;
  document.getElementById('safetyDo').innerHTML = d.dos.map(t =>
    `<div style="font-size:0.83rem;padding:5px 0;border-bottom:1px solid var(--border);color:var(--ink2)">• ${t}</div>`
  ).join('');
  document.getElementById('safetyDont').innerHTML = d.donts.map(t =>
    `<div style="font-size:0.83rem;padding:5px 0;border-bottom:1px solid var(--border);color:var(--ink2)">• ${t}</div>`
  ).join('');
}

// =================== ECO ===================
// 3 factors per report: Transport Emissions, Accommodation Energy, Activity Carbon Footprint
function initEco() {
  const sel = document.getElementById('ecoDestSelect');
  sel.innerHTML = DESTINATIONS.map(d => `<option value="${d.name}">${d.emoji} ${d.name}, ${d.country}</option>`).join('');
  updateEco();
  document.getElementById('ecoTips').innerHTML = [
    { icon:"🚌", title:"Choose Low-Carbon Transport", tip:"Take trains or buses instead of flying where possible. If flying is necessary, choose direct routes to reduce emissions." },
    { icon:"🏨", title:"Pick Sustainable Stays",       tip:"Choose locally-owned guesthouses, hostels, or eco-lodges over international chains to reduce energy use and support local economies." },
    { icon:"🥗", title:"Eat & Shop Local",             tip:"Visit local markets and family restaurants to reduce food miles, and support local artisans over souvenir shops." },
  ].map(t => `<div class="eco-tip"><div class="eco-tip-icon">${t.icon}</div><div class="eco-tip-title">${t.title}</div><div class="eco-tip-text">${t.tip}</div></div>`).join('');
}

function updateEco() {
  const name = document.getElementById('ecoDestSelect').value;
  const d = DESTINATIONS.find(x => x.name === name) || DESTINATIONS[0];
  const transport = document.getElementById('ecoTransport').value;
  const accom     = document.getElementById('ecoAccom').value;
  const dur = +document.getElementById('ecoDaysRange').value;
  document.getElementById('ecoDaysLabel').textContent = dur;

  // Transport CO2
  const transportCO2 = transport === 'flight' ? 890 : transport === 'train' ? 120 : 340;
  // Accommodation CO2 per night
  const accomPerNight = accom === 'ecolodge' ? 4 : accom === 'camping' ? 2 : accom === 'hostel' ? 8 : 14;
  const accomCO2 = accomPerNight * dur;
  // Activity CO2
  const activityCO2 = dur * 8;
  const totalCO2 = transportCO2 + accomCO2 + activityCO2;

  // Score adjustments
  const transportBonus = transport === 'flight' ? 0 : transport === 'train' ? 15 : 8;
  const accomBonus     = accom === 'ecolodge' ? 12 : accom === 'camping' ? 18 : accom === 'hostel' ? 6 : 0;
  const score = Math.max(20, Math.min(100, d.eco + transportBonus + accomBonus));

  document.getElementById('ecoScore').textContent = score;
  document.getElementById('ecoScore').style.color = score >= 75 ? 'var(--accent)' : score >= 60 ? 'var(--gold)' : 'var(--warn)';
  document.getElementById('ecoBarFill').style.width = score + '%';
  document.getElementById('ecoBarFill').style.background = score >= 75 ? 'var(--accent)' : score >= 60 ? 'var(--gold)' : 'var(--warn)';
  document.getElementById('ecoTag').innerHTML = score >= 75
    ? '<span class="tag tag-green">🌿 Eco-Friendly</span>'
    : score >= 60
    ? '<span class="tag tag-yellow">🌱 Moderate Impact</span>'
    : '<span class="tag tag-red">⚠ High Impact</span>';
  document.getElementById('carbonAmount').textContent = totalCO2.toLocaleString() + ' kg CO₂';
  document.getElementById('carbonTrees').textContent = `≈ ${Math.ceil(totalCO2/21.7)} trees needed to offset`;

  // 3 eco factor breakdown matching the report
  const ecoFactorData = [
    { label: ECO_FACTOR_LABELS[0], icon: ECO_FACTOR_ICONS[0], val: transportCO2, max: 1200,
      note: transport==='flight'?'High — consider train alternatives':transport==='train'?'Low-emission ✓':'Moderate emissions' },
    { label: ECO_FACTOR_LABELS[1], icon: ECO_FACTOR_ICONS[1], val: accomCO2,     max: 300,
      note: accom==='ecolodge'?'Excellent eco choice ✓':accom==='camping'?'Very low footprint ✓':accom==='hostel'?'Good — shared facilities':'Standard hotel energy use' },
    { label: ECO_FACTOR_LABELS[2], icon: ECO_FACTOR_ICONS[2], val: activityCO2,  max: 150,
      note: 'Choose walking tours, cultural sites, and nature activities' },
  ];
  document.getElementById('ecoBreakdown').innerHTML = ecoFactorData.map(f => {
    const pct = Math.min((f.val / f.max) * 100, 100);
    const col = pct < 40 ? 'var(--accent)' : pct < 70 ? 'var(--gold)' : 'var(--warn)';
    return `<div class="breakdown-row">
      <div class="breakdown-label">
        <span style="font-size:0.84rem">${f.icon} ${f.label}<br><span style="font-size:0.75rem;color:var(--ink2);font-weight:400">${f.note}</span></span>
        <span style="font-size:0.84rem;font-weight:600">${f.val} kg</span>
      </div>
      <div class="score-bar"><div class="score-bar-fill" style="width:${pct}%;background:${col}"></div></div>
    </div>`;
  }).join('');
}

// =================== ITINERARY ===================
function initItinerary() {
  const output = document.getElementById('itineraryOutput');
  output.innerHTML = `
    <div class="card" style="text-align:center">
      <div style="font-family:'DM Serif Display',serif;font-size:1.4rem;margin-bottom:10px">AI Itinerary Planner</div>
      <div style="color:var(--ink2);font-size:0.95rem;line-height:1.7;">Select a destination, choose your travel style, and tap Generate to build a daily plan that balances budget, safety, and sustainability.</div>
    </div>`;
}

function generateItinerary() {
  const name = document.getElementById('itinDestSelect').value;
  const dest = DESTINATIONS.find(d => d.name === name) || DESTINATIONS[0];
  const days = parseInt(document.getElementById('itinDaysRange').value, 10);
  const style = document.getElementById('itinBudgetStyle').value;
  const priority = document.getElementById('itinPriority').value;

  const templates = ITINERARY_ACTIVITIES[name] || ITINERARY_ACTIVITIES.default;
  const activitySets = templates[priority] || templates.balanced;
  const budgetLabel = ITINERARY_STYLE_COST[style] || '$50–$80/day';
  const priorityInfo = ITINERARY_PRIORITY_DETAILS[priority] || ITINERARY_PRIORITY_DETAILS.balanced;
  const transportHint = ITINERARY_TRANSPORT[priority] || ITINERARY_TRANSPORT.balanced;

  let html = `
    <div class="card itinerary-card" style="margin-bottom:18px">
      <div class="itinerary-header">
        <div>
          <div class="itinerary-title">${dest.emoji} ${dest.name} · ${days}-Day ${priorityInfo.label}</div>
          <div class="itinerary-meta">${dest.country} · ${dest.budget} budget · ${budgetLabel}</div>
        </div>
        <div class="itinerary-badges">
          <span class="score-chip ${scoreTag(dest.safety)}">🛡️ ${dest.safety}</span>
          <span class="score-chip ${scoreTag(dest.eco)}">🌱 ${dest.eco}</span>
        </div>
      </div>
      <div class="itinerary-summary">
        <div><strong>Focus</strong><p>${priorityInfo.note}</p></div>
        <div><strong>Recommended transport</strong><p>${transportHint}</p></div>
      </div>
    </div>`;

  for (let i = 0; i < days; i++) {
    const row = activitySets[i % activitySets.length] || templates.default[0];
    html += `
      <div class="itin-day">
        <div class="itin-day-header">Day ${i + 1}</div>
        <div class="itin-day-meta">${row.length === 3 ? 'Morning, afternoon and evening recommendations' : 'Daily travel and activity plan'}</div>
        <div class="itin-activity"><div class="itin-time">Morning</div><div>🌅 ${row[0]}</div></div>
        <div class="itin-activity"><div class="itin-time">Afternoon</div><div>☀️ ${row[1]}</div></div>
        <div class="itin-activity"><div class="itin-time">Evening</div><div>🌙 ${row[2]}</div></div>
      </div>`;
  }

  html += `
    <div class="card alert alert-info" style="margin-top:16px">
      <div style="font-weight:700;margin-bottom:6px">Travel planning note</div>
      <div>Adjust your itinerary to match weather, local opening hours, and your pace. For longer stays, repeat the best activities, add a rest day, or explore a nearby destination.</div>
    </div>`;

  document.getElementById('itineraryOutput').innerHTML = html;
}

// =================== ACCOUNT ===================
function toggleAccountMode(mode) {
  const loginBtn    = document.getElementById('accountLoginBtn');
  const registerBtn = document.getElementById('accountRegisterBtn');
  const holder      = document.getElementById('accountFormHolder');
  const message     = document.getElementById('accountMessage');
  loginBtn.classList.toggle('active', mode === 'login');
  registerBtn.classList.toggle('active', mode === 'register');
  message.style.display = 'none'; message.textContent = '';

  if (mode === 'login') {
    holder.innerHTML = `
      <form onsubmit="handleAccountSubmit(event, 'login')">
        <div class="form-group"><label class="form-label">Email</label><input class="form-input" type="email" required placeholder="you@example.com" /></div>
        <div class="form-group"><label class="form-label">Password</label><input class="form-input" type="password" required placeholder="••••••••" /></div>
        <button class="btn btn-primary" type="submit">Login</button>
      </form>`;
  } else {
    holder.innerHTML = `
      <form onsubmit="handleAccountSubmit(event, 'register')">
        <div class="form-group"><label class="form-label">Name</label><input class="form-input" type="text" required placeholder="Your name" /></div>
        <div class="form-group"><label class="form-label">Email</label><input class="form-input" type="email" required placeholder="you@example.com" /></div>
        <div class="form-group"><label class="form-label">Password</label><input class="form-input" type="password" required placeholder="••••••••" /></div>
        <button class="btn btn-primary" type="submit">Create Account</button>
      </form>`;
  }
}

function handleAccountSubmit(e, mode) {
  e.preventDefault();
  const message = document.getElementById('accountMessage');
  message.style.display = 'block';
  message.textContent = mode === 'login'
    ? '✓ Login functionality will be available in the full system (Phase 2 — Node.js/Express + PostgreSQL backend).'
    : '✓ Registration will be available in the full system (Phase 2 — Node.js/Express + PostgreSQL backend).';
  return false;
}

function initAccount() { toggleAccountMode('login'); }

// =================== HELPERS ===================
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }[char]));
}

function escapeAttr(value) {
  return String(value).replace(/['\\]/g, '\\$&');
}

function scoreColor(s) { return s >= 80 ? 'var(--accent)' : s >= 65 ? 'var(--gold)' : 'var(--warn)'; }
function scoreTag(s)   { return s >= 80 ? 'tag-green' : s >= 65 ? 'tag-yellow' : 'tag-red'; }
function tagHtml(s) {
  return s >= 80
    ? '<span class="tag tag-green">✓ Safe</span>'
    : s >= 65
    ? '<span class="tag tag-yellow">⚠ Moderate</span>'
    : '<span class="tag tag-red">⚠ Caution</span>';
}

// =================== INIT ===================
initHome();
initBudget();
initSafety();
initEco();
initItinerary();
initAccount();
initAIModal();

