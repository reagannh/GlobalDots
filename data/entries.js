/*
 * TheGlobalPol: dataset
 * ---------------------------------------------------------------
 * Each entry is one conflict, geopolitical issue or activist movement.
 * See data/SCHEMA.md for the field reference and NEUTRALITY.md for
 * the editorial rules every entry must follow.
 *
 * `countries` uses ISO 3166-1 numeric codes as 3-character strings
 * (these match the ids in the Natural Earth / world-atlas base map).
 * `coords` is [longitude, latitude] for the map marker.
 * `verified: false` means the entry has not yet been checked against
 * current sources by a reviewer; the map shows a "Needs review" badge.
 */
window.ATLAS_META = {
  title: "TheGlobalPol",
  lastUpdated: "2026-11-28",
  version: "0.7.0"
};

window.ATLAS_ENTRIES = [
  /* ===================== CONFLICTS ===================== */
  {
    id: "russia-ukraine-war",
    layer: "conflict",
    type: "Interstate war",
    title: "Russia–Ukraine war",
    countries: ["804", "643"],
    coords: [37.8, 48.0],
    since: "2014 (full-scale invasion since Feb 2022)",
    status: "Active",
    summary: "Russia's full-scale invasion of Ukraine began in February 2022, following its 2014 annexation of Crimea and support for armed groups in Donbas. Russian forces occupy parts of Luhansk, Donetsk, Zaporizhzhia and Kherson oblasts. US-mediated trilateral talks with Ukraine and Russia resumed in Abu Dhabi in November 2026, while long-range strikes on cities and energy infrastructure continued.",
    perspectives: [
      { actor: "Ukraine", position: "Seeks full sovereignty and territorial integrity, credible post-war security guarantees and European participation in talks." },
      { actor: "Russia", position: "Demands the parts of the four oblasts it does not yet control, Ukrainian neutrality outside NATO, and a wider renegotiation of European security arrangements." },
      { actor: "United States / Europe", position: "Mediating talks; European states discuss security guarantees, including a possible post-war presence, which Russia rejects." }
    ],
    keyFacts: [
      "The UN human rights office reported at least 372 civilians killed and 1,981 injured in Ukraine in October 2026 alone.",
      "Russia's 2022 annexation claims over four oblasts are not recognized by the UN General Assembly."
    ],
    sources: [
      { title: "Russian Offensive Campaign Assessment, 12 Nov 2026", publisher: "ISW / Critical Threats", url: "https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-november-12-2026", date: "2026-11-12" },
      { title: "Russian Offensive Campaign Assessment, 18 Nov 2026", publisher: "ISW / Critical Threats", url: "https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-november-18-2026", date: "2026-11-18" },
      { title: "Russia's demands come from 'different reality' as war effort stagnates", publisher: "Al Jazeera", url: "https://aljazeera.com/news/2026/11/13/russias-demands-come-from-different-reality-as-war-efforts-stagnates", date: "2026-11-13" }
    ],
    related: ["econ-black-sea-grain", "econ-russia-oil-revenue"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "gaza-israel-hamas",
    layer: "conflict",
    type: "Ceasefire (fragile)",
    title: "Gaza: Israel–Hamas war and ceasefire",
    countries: ["275", "376"],
    coords: [34.4, 31.4],
    since: "Oct 2023 (ceasefire since 10 Oct 2025)",
    status: "Ceasefire under strain",
    summary: "The war began after the Hamas-led attack on southern Israel on 7 October 2023 and Israel's subsequent military campaign in Gaza. A US-brokered ceasefire under a 20-point plan took effect on 10 October 2025; all living Israeli hostages were released, and the last deceased hostage's remains were recovered in January 2026. Strikes and military operations have continued, and in November 2026 the US-led Board of Peace warned the ceasefire faced imminent collapse. Most of Gaza's population remains displaced and reconstruction has barely begun.",
    perspectives: [
      { actor: "Israel", position: "Says Hamas must disarm before the plan's second phase; frames operations as responses to violations and threats." },
      { actor: "Palestinian authorities and Hamas", position: "Accuse Israel of continued attacks and of blocking the aid and withdrawal terms of the deal." },
      { actor: "UN and humanitarian NGOs", position: "Report that aid deliveries fall short of agreed levels; over 100 NGOs said in Oct 2026 the ceasefire existed 'in name only'." }
    ],
    keyFacts: [
      "Gaza's Health Ministry reported more than 1,400 Palestinians killed by Israeli strikes in the first year after the ceasefire took effect (as of Oct 2026); AP reported five Israeli soldiers killed in Gaza in the same period.",
      "The UN Security Council endorsed the 20-point framework in November 2025."
    ],
    sources: [
      { title: "Board of Peace warns Gaza ceasefire faces imminent collapse", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/11/18/board-of-peace-warns-gaza-ceasefire-faces-imminent-collapse-without-action", date: "2026-11-18" },
      { title: "One year: assessing the status of the Gaza ceasefire", publisher: "J Street", url: "https://jstreet.org/resources/one-year-assessing-status-gaza-ceasefire", date: "2026-10" },
      { title: "Gaza ceasefire anniversary (AP)", publisher: "Philadelphia Inquirer / AP", url: "https://www.inquirer.com/news/nation-world/gaza-ceasefire-anniversary-more-dead-israeli-strikes-continue-rebuilding-hamas-trump-netanyahu-20261010.html", date: "2026-10-10" },
      { title: "Israel warns Gaza ceasefire has a clock", publisher: "The Media Line", url: "https://themedialine.org/?p=174621", date: "2026" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "sudan-civil-war",
    layer: "conflict",
    type: "Civil war",
    title: "Sudan: SAF–RSF war",
    countries: ["729"],
    coords: [29.5, 13.5],
    since: "Apr 2023",
    status: "Active",
    summary: "War between the Sudanese Armed Forces (SAF) and the paramilitary Rapid Support Forces (RSF) erupted in Khartoum in April 2023. The RSF's capture of El Fasher in October 2025, after a long siege marked by reported mass killings of civilians, consolidated its control of Darfur and moved the main front to Kordofan. In November 2026 the SAF and allied groups regained dozens of villages and towns in North and West Kordofan. The war has produced one of the world's largest displacement and hunger crises.",
    perspectives: [
      { actor: "SAF and allies", position: "Present themselves as the state's legitimate army fighting a rebellion." },
      { actor: "RSF", position: "Claims to fight a military-Islamist establishment; has set up parallel governing structures in areas it controls." },
      { actor: "UN and rights monitors", position: "Have documented grave abuses, including against civilians in El Fasher, and warn of drone strikes on civilian sites." }
    ],
    keyFacts: [
      "The IPC confirmed famine in El Fasher and in Kadugli (South Kordofan) in November 2025.",
      "ACLED counted over 17,000 conflict-related deaths in Sudan from 1 Jan to 28 Nov 2025."
    ],
    sources: [
      { title: "How SAF successes in Sudan's Kordofan could turn tide against the RSF", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/11/14/how-saf-successes-in-sudans-kordofan-could-turn-tide-against-the-rsf", date: "2026-11-14" },
      { title: "Fighting moves to Kordofan as Sudan's east-west divide solidifies", publisher: "ACLED", url: "https://acleddata.com/report/fighting-moves-kordofan-sudans-east-west-divide-solidifies", date: "2025-12" },
      { title: "Al-Burhan's forces push towards RSF stronghold", publisher: "The National", url: "https://www.thenationalnews.com/news/mena/2026/11/18/al-burhans-forces-push-towards-rsf-stronghold-as-un-warns-of-sudan-drone-toll/", date: "2026-11-18" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "eastern-drc",
    layer: "conflict",
    type: "Armed conflict",
    title: "Eastern DR Congo: M23/AFC conflict",
    countries: ["180", "646"],
    coords: [28.9, -1.7],
    since: "2021 (resurgence of M23)",
    status: "Active despite peace process",
    summary: "The M23 armed group, part of the Congo River Alliance (AFC), seized the cities of Goma and Bukavu in early 2025 and later Uvira. A DRC–Rwanda peace accord was signed in Washington in December 2025, and the DRC government and AFC/M23 signed a Qatar-brokered framework in Doha in November 2025. A roadmap for talks was agreed in August 2026, but fighting, including drone use, continues in North and South Kivu.",
    perspectives: [
      { actor: "DRC government", position: "Demands M23's withdrawal from occupied areas and the restoration of state authority; accuses Rwanda of backing M23." },
      { actor: "Rwanda", position: "Denies military backing for M23; says armed groups linked to the 1994 genocide against the Tutsi threaten its security." },
      { actor: "AFC/M23", position: "Says its grievances were not addressed by the DRC–Rwanda deal and seeks its own settlement with Kinshasa." }
    ],
    keyFacts: [
      "The region has experienced armed conflict for more than 30 years, linked in part to control of mineral resources.",
      "An Ebola outbreak in the region killed some 2,500 people between May and August 2026."
    ],
    sources: [
      { title: "DR Congo, M23 rebels agree on roadmap for peace talks", publisher: "Al Jazeera", url: "https://aljazeera.com/news/2026/8/23/dr-congo-m23-rebels-agree-on-roadmap-for-peace-talks", date: "2026-08-23" },
      { title: "DR Congo, M23 armed group agree to ease aid, free prisoners", publisher: "The Standard / AFP", url: "https://www.standardmedia.co.ke/business/amp/africa/article/2001545770/dr-congo-m23-armed-group-agree-to-ease-aid-free-prisoners", date: "2026-04-19" },
      { title: "DR Congo, M23 agree on roadmap for comprehensive peace talks", publisher: "Anadolu Agency", url: "https://www.aa.com.tr/en/africa/dr-congo-m23-rebel-group-agree-on-roadmap-for-comprehensive-peace-talks/4034875", date: "2026-08-23" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "myanmar-civil-war",
    layer: "conflict",
    type: "Civil war",
    title: "Myanmar civil war",
    countries: ["104"],
    coords: [96.0, 21.0],
    since: "Feb 2021 coup",
    status: "Active",
    summary: "Armed resistance spread nationwide after the military seized power in February 2021. The military held a three-phase election between December 2025 and January 2026 in parts of the country, which a military-aligned party says it won. Many governments and rights groups rejected the vote as neither free nor fair, and fighting and airstrikes continued during and after it.",
    perspectives: [
      { actor: "Military government", position: "Presents the election as a path to stability and reconciliation." },
      { actor: "Resistance groups and the National Unity Government", position: "Reject the election as illegitimate and continue armed opposition." },
      { actor: "Regional states", position: "Divided: some engage the military government; others, including Japan and Malaysia, criticized the vote." }
    ],
    keyFacts: [
      "Voting was held in 265 of 330 townships; the conflict prevented polls elsewhere.",
      "ACLED ranks Myanmar among the five countries with the most intense political violence."
    ],
    sources: [
      { title: "Myanmar's military elections will not lead to peace", publisher: "ACLED", url: "https://acleddata.com/report/myanmars-military-elections-will-not-lead-peace-or-improvement-political-crisis", date: "2026-01" },
      { title: "Myanmar election shows the military regime is here to stay", publisher: "Chatham House", url: "https://www.chathamhouse.org/2026/01/myanmar-election-shows-military-regime-here-stay-how-should-world-respond", date: "2026-01-27" },
      { title: "Myanmar – February 2026", publisher: "International IDEA Democracy Tracker", url: "https://www.idea.int/democracytracker/report/myanmar/february-2026-0", date: "2026-02" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "central-sahel",
    layer: "conflict",
    type: "Insurgency",
    title: "Central Sahel insurgency (Mali, Burkina Faso, Niger)",
    countries: ["466", "854", "562"],
    coords: [-2.0, 14.5],
    since: "2012",
    status: "Active, expanding",
    summary: "Jihadist groups, chiefly the al-Qaeda-affiliated JNIM and the Islamic State Sahel Province, contest large parts of the central Sahel. Since September 2025 JNIM has targeted fuel convoys on the main supply routes into Mali, creating a blockade of the capital, Bamako. In April 2026 JNIM and the separatist Azawad Liberation Front (FLA) launched coordinated attacks across Mali. Violence is spreading toward coastal West African states.",
    perspectives: [
      { actor: "Military governments of the Alliance of Sahel States", position: "Frame the conflict as counter-terrorism and foreign-backed destabilization; expanded a joint force in 2026." },
      { actor: "JNIM", position: "Seeks to overthrow the governments and impose its rule; uses blockades to pressure the state." },
      { actor: "Humanitarian agencies", position: "Warn of mass displacement and of abuses against civilians by several armed actors." }
    ],
    keyFacts: [
      "Around 6.8 million internally displaced people and 1.3 million refugees were recorded across West Africa and the Sahel as of February 2026 (as reported by The Rio Times)."
    ],
    sources: [
      { title: "JNIM's blockade tactics threaten West Africa's trade corridors", publisher: "ISS Africa", url: "https://issafrica.org/iss-today/jnim-s-blockade-tactics-threaten-west-africa-s-trade-corridors", date: "2026-06" },
      { title: "Sahel security crisis 2026", publisher: "The Rio Times", url: "https://www.riotimesonline.com/sahel-security-crisis-2026/", date: "2026-09-07" },
      { title: "Is Mali's capital really blockaded?", publisher: "Peoples Dispatch", url: "https://peoplesdispatch.org/2026/05/22/is-malis-capital-really-blockaded/", date: "2026-05-22" }
    ],
    related: ["econ-sahel-fuel"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "haiti-gang-violence",
    layer: "conflict",
    type: "Organized criminal violence",
    title: "Haiti: gang violence and the Gang Suppression Force",
    countries: ["332"],
    coords: [-72.3, 18.6],
    since: "2021 (escalation after President Moïse's assassination)",
    status: "Active",
    summary: "Armed gangs control most of the capital, Port-au-Prince, and have expanded into other regions. A UN-authorized Gang Suppression Force (GSF), proposed by the US and Panama, replaced the Kenya-led support mission on 1 April 2026, with a planned strength of 5,500 and a mandate to 'neutralize, isolate and deter' gangs. Gangs still control most of the territory where the force operates.",
    perspectives: [
      { actor: "Haitian transitional authorities", position: "Seek international security support ahead of elections." },
      { actor: "Supporters of the GSF", position: "See a more robust mandate as necessary after earlier missions were under-resourced." },
      { actor: "Rights groups and analysts", position: "Raise concerns about use of force, civilian protection and the lack of a long-term political plan." }
    ],
    keyFacts: [
      "Gangs control an estimated 90 percent of Port-au-Prince.",
      "The GSF is the twelfth peace or stabilization mission in Haiti since 1990 (SWP)."
    ],
    sources: [
      { title: "A model for future peace operations? Lessons from the GSF", publisher: "Global Initiative Against Transnational Organized Crime", url: "https://globalinitiative.net/wp-content/uploads/2026/11/Sophie-Rutenbar-A-model-for-peace-operations-Lessons-from-the-Gang-Suppression-Force-in-Haiti-GI-TOC-November-2026.pdf", date: "2026-11" },
      { title: "First troops from UN-backed Gang Suppression Force arrive in Haiti", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/4/1/first-troops-from-un-backed-gang-suppression-force-arrive-in-haiti", date: "2026-04-01" },
      { title: "Recalibrating US policy toward Haiti", publisher: "Carnegie Endowment", url: "https://carnegieendowment.org/research/2026/07/recalibrating-us-policy-toward-haiti", date: "2026-07" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "iran-war-2026",
    layer: "conflict",
    type: "Interstate war (ceasefire)",
    title: "2026 Iran war and ceasefire",
    countries: ["364", "840", "376"],
    coords: [53.0, 32.5],
    since: "Feb 2026 (ceasefire 8 Apr 2026)",
    status: "Ceasefire / deal implementation",
    summary: "A war between Iran on one side and the United States and Israel on the other began with US and Israeli strikes on Iran in February 2026. Iran struck Israel and Gulf states and restricted shipping through the Strait of Hormuz. A Pakistan-mediated two-week ceasefire began on 8 April 2026, followed by a memorandum on extending the truce and nuclear talks, and an agreement announced in mid-June 2026 to end the war and reopen the strait. Implementation, including the fate of Iran's enriched uranium, remains contested.",
    perspectives: [
      { actor: "United States and Israel", position: "Describe the campaign as removing a military and nuclear threat." },
      { actor: "Iran", position: "Describes the strikes as aggression and claims the agreement as a victory." },
      { actor: "Critics, including some arms-control experts", position: "Argue the initial attack violated international law." }
    ],
    keyFacts: [
      "Israel said the April ceasefire did not cover its fighting with Hezbollah in Lebanon.",
      "The US and Iran traded attacks over the Strait of Hormuz again in July 2026, after the June agreement (Al Jazeera)."
    ],
    related: ["strait-of-hormuz", "econ-hormuz-oil-shock"],
    sources: [
      { title: "Fighting mars US-Iranian pledges to end war, restart nuclear talks", publisher: "Arms Control Association", url: "https://www.armscontrol.org/act/2026-07/news/fighting-mars-us-iranian-pledges-end-war-restart-nuclear-talks", date: "2026-07" },
      { title: "Much remains unclear after US, Israel and Iran agree to a 2-week ceasefire", publisher: "PBS / AP", url: "https://www.pbs.org/newshour/world/much-remains-unclear-after-u-s-israel-and-iran-agree-to-a-2-week-ceasefire", date: "2026-04-08" },
      { title: "US and Iran reach deal to end war, stop naval blockade", publisher: "Christian Science Monitor", url: "https://www.csmonitor.com/World/2026/0614/US-and-Iran-reach-deal-to-end-war-stop-naval-blockade", date: "2026-06-14" }
    ],
    verified: false,
    reviewNote: "Status after June 2026 not yet checked.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "lebanon-israel-hezbollah",
    layer: "conflict",
    type: "Armed conflict",
    title: "Israel–Hezbollah conflict (Lebanon)",
    countries: ["422", "376"],
    coords: [35.6, 33.3],
    since: "Oct 2023",
    status: "Check current status",
    summary: "Cross-border hostilities between Israel and Hezbollah began in October 2023 and escalated into a major Israeli campaign in 2024, followed by a November 2024 ceasefire with continued Israeli strikes. Israel stated that the April 2026 Iran ceasefire did not cover fighting with Hezbollah.",
    perspectives: [
      { actor: "Israel", position: "Seeks to prevent Hezbollah from rearming near its northern border." },
      { actor: "Hezbollah", position: "Frames its actions as resistance to Israeli occupation and attacks." },
      { actor: "Lebanese government", position: "Seeks Israeli withdrawal and a state monopoly on arms." }
    ],
    keyFacts: [],
    sources: [
      { title: "Global Conflict Tracker", publisher: "Council on Foreign Relations", url: "https://www.cfr.org/global-conflict-tracker", date: "" },
      { title: "CrisisWatch", publisher: "International Crisis Group", url: "https://www.crisisgroup.org/crisiswatch", date: "" }
    ],
    verified: false,
    reviewNote: "Needs current (Nov 2026) sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "yemen-red-sea",
    layer: "conflict",
    type: "Civil war / maritime attacks",
    title: "Yemen war and Red Sea attacks",
    countries: ["887"],
    coords: [44.2, 15.4],
    since: "2014",
    status: "Check current status",
    summary: "Yemen's war between the Houthi movement (Ansar Allah) and the internationally recognized government and its backers has been largely frozen since a 2022 truce, but the humanitarian crisis persists. Since late 2023 the Houthis have attacked shipping in the Red Sea and Gulf of Aden, which they link to the Gaza war.",
    perspectives: [
      { actor: "Houthis", position: "Present attacks on shipping as solidarity with Palestinians." },
      { actor: "Internationally recognized government", position: "Considers the Houthis an insurgent movement that seized the capital in 2014." },
      { actor: "Shipping states", position: "Treat the attacks as threats to freedom of navigation." }
    ],
    keyFacts: [],
    sources: [
      { title: "Global Conflict Tracker", publisher: "Council on Foreign Relations", url: "https://www.cfr.org/global-conflict-tracker", date: "" }
    ],
    related: ["econ-suez-red-sea"],
    verified: false,
    reviewNote: "Needs current (Nov 2026) sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "syria-transition",
    layer: "conflict",
    type: "Post-war transition",
    title: "Syria: transition after Assad",
    countries: ["760"],
    coords: [38.5, 35.0],
    since: "Dec 2024 (fall of the Assad government)",
    status: "Check current status",
    summary: "After the Assad government fell in December 2024, a transitional government led by Ahmed al-Sharaa took power. Episodes of sectarian violence, tensions with Kurdish-led forces in the northeast, and Israeli strikes and incursions in the south have complicated the transition.",
    perspectives: [
      { actor: "Transitional government", position: "Seeks to unify armed groups under the state and lift sanctions." },
      { actor: "Minority communities", position: "Several have voiced concern about security and representation." },
      { actor: "Kurdish-led SDF", position: "Negotiating terms of integration with the central state." }
    ],
    keyFacts: [],
    sources: [
      { title: "CrisisWatch", publisher: "International Crisis Group", url: "https://www.crisisgroup.org/crisiswatch", date: "" }
    ],
    verified: false,
    reviewNote: "Needs current (Nov 2026) sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "somalia-al-shabaab",
    layer: "conflict",
    type: "Insurgency",
    title: "Somalia: al-Shabaab insurgency",
    countries: ["706"],
    coords: [45.3, 3.5],
    since: "2006",
    status: "Check current status",
    summary: "The al-Qaeda-linked group al-Shabaab fights Somalia's federal government and an African Union-led mission (AUSSOM since 2025). Federal–state disputes and the status of Somaliland add to instability.",
    perspectives: [
      { actor: "Federal government", position: "Pursues military offensives with AU and international support." },
      { actor: "Al-Shabaab", position: "Seeks to overthrow the government and impose its rule." }
    ],
    keyFacts: [],
    sources: [
      { title: "Global Conflict Tracker", publisher: "Council on Foreign Relations", url: "https://www.cfr.org/global-conflict-tracker", date: "" }
    ],
    verified: false,
    reviewNote: "Needs current (Nov 2026) sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "ethiopia-amhara",
    layer: "conflict",
    type: "Insurgency",
    title: "Ethiopia: conflicts in Amhara and Oromia",
    countries: ["231"],
    coords: [38.5, 11.5],
    since: "2023 (Amhara)",
    status: "Check current status",
    summary: "After the 2022 Pretoria agreement ended the Tigray war, fighting continued between federal forces and Fano militias in Amhara and the Oromo Liberation Army in Oromia. Tensions within Tigray and with Eritrea remain a regional risk.",
    perspectives: [
      { actor: "Federal government", position: "Treats the militias as threats to constitutional order." },
      { actor: "Fano and OLA", position: "Claim to defend their communities against federal policies." }
    ],
    keyFacts: [],
    sources: [
      { title: "CrisisWatch", publisher: "International Crisis Group", url: "https://www.crisisgroup.org/crisiswatch", date: "" }
    ],
    verified: false,
    reviewNote: "Needs current (Nov 2026) sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "south-sudan",
    layer: "conflict",
    type: "Political violence",
    title: "South Sudan: risk of renewed civil war",
    countries: ["728"],
    coords: [31.3, 7.5],
    since: "2013 (civil war); renewed tensions 2025",
    status: "Check current status",
    summary: "The 2018 peace deal that ended South Sudan's civil war has come under severe strain since 2025, including the arrest of First Vice-President Riek Machar and clashes between government forces and opposition-aligned groups. Elections have been repeatedly postponed.",
    perspectives: [
      { actor: "Government", position: "Says it is responding to armed rebellion." },
      { actor: "SPLM-IO opposition", position: "Says the government has abandoned the peace agreement." }
    ],
    keyFacts: [],
    sources: [
      { title: "CrisisWatch", publisher: "International Crisis Group", url: "https://www.crisisgroup.org/crisiswatch", date: "" }
    ],
    verified: false,
    reviewNote: "Needs current (Nov 2026) sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "mozambique-cabo-delgado",
    layer: "conflict",
    type: "Insurgency",
    title: "Mozambique: Cabo Delgado insurgency",
    countries: ["508"],
    coords: [40.0, -12.5],
    since: "2017",
    status: "Check current status",
    summary: "An Islamic State-linked insurgency in the northern province of Cabo Delgado has displaced hundreds of thousands and delayed major gas projects. Rwandan forces support Mozambican troops.",
    perspectives: [
      { actor: "Government", position: "Frames the conflict as terrorism; relies on Rwandan support." },
      { actor: "Local analysts", position: "Point to poverty and exclusion from resource wealth as drivers." }
    ],
    keyFacts: [],
    sources: [
      { title: "ACLED", publisher: "ACLED", url: "https://acleddata.com/", date: "" }
    ],
    verified: false,
    reviewNote: "Needs current (Nov 2026) sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "colombia-armed-groups",
    layer: "conflict",
    type: "Armed conflict",
    title: "Colombia: armed groups and 'Total Peace'",
    countries: ["170"],
    coords: [-73.0, 8.0],
    since: "1960s (current phase since 2016 peace deal)",
    status: "Check current status",
    summary: "Despite the 2016 peace agreement with the FARC, the ELN, FARC dissident factions and criminal groups continue to fight over territory and illicit economies, with major violence in Catatumbo in 2025. Negotiations under the government's 'Total Peace' policy have had mixed results.",
    perspectives: [
      { actor: "Government", position: "Combines negotiations with military pressure." },
      { actor: "Armed groups", position: "Positions vary; some negotiate while fighting continues." }
    ],
    keyFacts: [],
    sources: [
      { title: "Global Conflict Tracker", publisher: "Council on Foreign Relations", url: "https://www.cfr.org/global-conflict-tracker", date: "" }
    ],
    verified: false,
    reviewNote: "Needs current (Nov 2026) sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "pakistan-afghanistan",
    layer: "conflict",
    type: "Border clashes",
    title: "Pakistan–Afghanistan tensions",
    countries: ["586", "004"],
    coords: [70.5, 33.5],
    since: "2021 (Taliban takeover)",
    status: "Check current status",
    summary: "Pakistan accuses the Taliban authorities in Afghanistan of sheltering the Tehrik-i-Taliban Pakistan (TTP); the Taliban deny this. Deadly border clashes in October 2025 were followed by mediated talks.",
    perspectives: [
      { actor: "Pakistan", position: "Demands action against TTP militants operating from Afghanistan." },
      { actor: "Taliban authorities", position: "Deny hosting militants and condemn Pakistani strikes." }
    ],
    keyFacts: [],
    sources: [
      { title: "CrisisWatch", publisher: "International Crisis Group", url: "https://www.crisisgroup.org/crisiswatch", date: "" }
    ],
    verified: false,
    reviewNote: "Needs current (Nov 2026) sources.",
    lastReviewed: "2026-11-28"
  },

  /* ===================== GEOPOLITICS ===================== */
  {
    id: "taiwan-strait",
    hidden: true,   // hidden from the public map; set to false to show
    layer: "geopolitics",
    type: "Sovereignty dispute",
    title: "Cross-Strait relations (Taiwan Strait)",
    countries: ["158", "156"],
    coords: [120.5, 24.0],
    since: "1949",
    status: "Ongoing tension",
    summary: "The People's Republic of China (PRC) considers Taiwan part of its territory and has not ruled out the use of force. Taiwan has been governed separately since 1949 and holds its own elections. Most states, including the United States, do not formally recognize Taiwan diplomatically but maintain unofficial relations; a small number of states recognize the Republic of China (Taiwan). PRC military exercises around Taiwan have grown in scale.",
    perspectives: [
      { actor: "PRC", position: "Regards 'reunification' as a core national interest and opposes foreign involvement." },
      { actor: "Taiwan's government", position: "Says Taiwan's future must be decided by its people; rejects PRC sovereignty claims." },
      { actor: "United States", position: "Follows its 'One China' policy, opposes unilateral changes to the status quo, and sells defensive arms to Taiwan." }
    ],
    keyFacts: [],
    sources: [
      { title: "Global Conflict Tracker", publisher: "Council on Foreign Relations", url: "https://www.cfr.org/global-conflict-tracker", date: "" }
    ],
    verified: false,
    reviewNote: "Background entry; add recent sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "south-china-sea",
    hidden: true,   // hidden from the public map; set to false to show
    layer: "geopolitics",
    type: "Maritime dispute",
    title: "South China Sea disputes",
    countries: ["156", "608", "704", "458", "096", "158"],
    coords: [114.0, 12.5],
    since: "1970s",
    status: "Ongoing tension",
    summary: "China, the Philippines, Vietnam, Malaysia, Brunei and Taiwan have overlapping claims to islands, reefs and waters. A 2016 arbitral tribunal under UNCLOS ruled largely in favour of the Philippines; China rejects the ruling. Confrontations between coast guards and vessels recur, especially around Second Thomas Shoal and Scarborough Shoal.",
    perspectives: [
      { actor: "China", position: "Asserts historic rights within the 'nine-dash line' and rejects the arbitral award." },
      { actor: "Philippines and other claimants", position: "Base claims on UNCLOS and, for the Philippines, the 2016 award." },
      { actor: "Outside powers", position: "Several conduct freedom-of-navigation operations; others urge restraint and an ASEAN–China code of conduct." }
    ],
    keyFacts: [],
    sources: [
      { title: "Global Conflict Tracker", publisher: "Council on Foreign Relations", url: "https://www.cfr.org/global-conflict-tracker", date: "" }
    ],
    verified: false,
    reviewNote: "Background entry; add recent sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "kashmir",
    hidden: true,   // hidden from the public map; set to false to show
    layer: "geopolitics",
    type: "Territorial dispute",
    title: "Kashmir: India–Pakistan dispute",
    countries: ["356", "586", "156"],
    coords: [75.5, 34.5],
    since: "1947",
    status: "Ongoing tension",
    summary: "India and Pakistan both claim the former princely state of Jammu and Kashmir and administer parts of it; China administers Aksai Chin, which India claims. In May 2025, after a deadly attack on tourists at Pahalgam, the two nuclear-armed states exchanged military strikes before agreeing to a ceasefire.",
    perspectives: [
      { actor: "India", position: "Considers the whole region an integral part of India and the issue bilateral." },
      { actor: "Pakistan", position: "Calls for a resolution in line with UN Security Council resolutions and Kashmiri self-determination." }
    ],
    keyFacts: [],
    sources: [
      { title: "Global Conflict Tracker", publisher: "Council on Foreign Relations", url: "https://www.cfr.org/global-conflict-tracker", date: "" }
    ],
    verified: false,
    reviewNote: "Background entry; add recent sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "western-sahara",
    layer: "geopolitics",
    type: "Territorial dispute",
    title: "Western Sahara",
    countries: ["732", "504"],
    coords: [-12.9, 24.2],
    since: "1975",
    status: "Unresolved",
    summary: "Listed by the UN as a Non-Self-Governing Territory. Morocco controls most of the territory and proposes autonomy under Moroccan sovereignty; the Polisario Front, backed by Algeria, seeks independence via a self-determination referendum. A growing number of states back Morocco's autonomy plan.",
    perspectives: [
      { actor: "Morocco", position: "Considers the territory its 'southern provinces'; offers autonomy." },
      { actor: "Polisario Front", position: "Proclaimed the Sahrawi Arab Democratic Republic; demands a referendum including independence." }
    ],
    keyFacts: [],
    sources: [
      { title: "Non-Self-Governing Territories", publisher: "United Nations", url: "https://www.un.org/dppa/decolonization/en/nsgt", date: "" }
    ],
    verified: false,
    reviewNote: "Check latest UN Security Council resolution.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "cyprus",
    layer: "geopolitics",
    type: "Territorial dispute",
    title: "Cyprus division",
    countries: ["196", "792", "300"],
    coords: [33.3, 35.15],
    since: "1974",
    status: "Unresolved",
    summary: "Cyprus has been divided since 1974. The Republic of Cyprus, an EU member, is internationally recognized; the self-declared Turkish Republic of Northern Cyprus in the north is recognized only by Türkiye. A UN buffer zone separates the two sides, and UN-facilitated reunification talks have stalled repeatedly.",
    perspectives: [
      { actor: "Republic of Cyprus", position: "Seeks reunification as a bizonal, bicommunal federation per UN resolutions." },
      { actor: "Turkish Cypriot leadership and Türkiye", position: "Have favoured a two-state solution in recent years." }
    ],
    keyFacts: [],
    sources: [
      { title: "UNFICYP", publisher: "United Nations Peacekeeping", url: "https://peacekeeping.un.org/en/mission/unficyp", date: "" }
    ],
    verified: false,
    reviewNote: "Background entry; add recent sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "kosovo-serbia",
    layer: "geopolitics",
    type: "Sovereignty dispute",
    title: "Kosovo–Serbia relations",
    countries: ["688"],
    extraFeatures: ["Kosovo"],
    coords: [20.9, 42.6],
    since: "2008 (Kosovo's declaration of independence)",
    status: "Unresolved",
    summary: "Kosovo declared independence from Serbia in 2008; it is recognized by around half of UN member states but not by Serbia, Russia, China or several EU members. EU-facilitated normalization talks continue amid periodic tension in the Serb-majority north.",
    perspectives: [
      { actor: "Kosovo", position: "Seeks recognition and full international membership." },
      { actor: "Serbia", position: "Considers Kosovo an autonomous province under UN Security Council Resolution 1244." }
    ],
    keyFacts: [],
    sources: [
      { title: "CrisisWatch", publisher: "International Crisis Group", url: "https://www.crisisgroup.org/crisiswatch", date: "" }
    ],
    verified: false,
    reviewNote: "Background entry; add recent sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "korean-peninsula",
    layer: "geopolitics",
    type: "Armistice / nuclear tension",
    title: "Korean Peninsula",
    countries: ["408", "410"],
    coords: [127.5, 38.3],
    since: "1953 armistice",
    status: "Ongoing tension",
    summary: "The 1950–53 Korean War ended in an armistice, not a peace treaty. North Korea continues to develop nuclear weapons and missiles in defiance of UN Security Council resolutions and has deepened military ties with Russia.",
    perspectives: [
      { actor: "North Korea (DPRK)", position: "Says its nuclear arsenal deters US and allied threats." },
      { actor: "South Korea and allies", position: "Seek denuclearization and deterrence." }
    ],
    keyFacts: [],
    sources: [
      { title: "Global Conflict Tracker", publisher: "Council on Foreign Relations", url: "https://www.cfr.org/global-conflict-tracker", date: "" }
    ],
    verified: false,
    reviewNote: "Background entry; add recent sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "strait-of-hormuz",
    layer: "geopolitics",
    type: "Strategic chokepoint",
    title: "Strait of Hormuz",
    countries: ["364", "512"],
    coords: [56.4, 26.6],
    since: "",
    status: "Contested; renewed clashes after June 2026 deal",
    summary: "A narrow passage between Iran and Oman through which a large share of the world's seaborne oil passes. During the 2026 war Iran restricted traffic and charged fees for passage, and the US imposed a naval blockade on Iranian ports; the mid-June 2026 agreement provided for reopening the strait. The US rejects any Iranian tolling system. In July 2026 the US and Iran again traded attacks over control of the strait, and Iran's newly created Persian Gulf Strait Authority claimed the right to control traffic.",
    perspectives: [
      { actor: "Iran", position: "Has asserted the right to regulate passage." },
      { actor: "United States and shipping states", position: "Insist on unrestricted transit under international law." }
    ],
    keyFacts: [],
    sources: [
      { title: "US and Iran reach tentative deal for 60-day truce extension", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/5/28/us-and-iran-reach-tentative-deal-for-60-day-truce-extension-officials-say", date: "2026-05-28" },
      { title: "US and Iran reach deal to end war, stop naval blockade", publisher: "Christian Science Monitor", url: "https://www.csmonitor.com/World/2026/0614/US-and-Iran-reach-deal-to-end-war-stop-naval-blockade", date: "2026-06-14" },
      { title: "Oil prices jump as US and Iran trade attacks over Strait of Hormuz", publisher: "Al Jazeera", url: "https://www.aljazeera.com/economy/2026/7/13/oil-prices-jump-as-us-and-iran-trade-attacks-over-strait-of-hormuz", date: "2026-07-13" }
    ],
    related: ["iran-war-2026", "econ-hormuz-oil-shock"],
    verified: false,
    reviewNote: "Check shipping status after July 2026.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "bab-el-mandeb",
    layer: "geopolitics",
    type: "Strategic chokepoint",
    title: "Bab el-Mandeb and the Suez route",
    countries: ["887", "262", "818"],
    coords: [43.4, 12.6],
    since: "",
    status: "Check current status",
    summary: "The strait between Yemen and Djibouti links the Red Sea to the Indian Ocean and, via the Suez Canal, to Europe. Attacks on shipping since late 2023 diverted much traffic around the Cape of Good Hope and cut Suez Canal revenues for Egypt.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "Global Conflict Tracker", publisher: "Council on Foreign Relations", url: "https://www.cfr.org/global-conflict-tracker", date: "" }
    ],
    related: ["econ-suez-red-sea"],
    verified: false,
    reviewNote: "Needs current (Nov 2026) sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "strait-of-malacca",
    layer: "geopolitics",
    type: "Strategic chokepoint",
    title: "Strait of Malacca",
    countries: ["458", "360", "702"],
    coords: [100.8, 3.2],
    since: "",
    status: "Open",
    summary: "One of the world's busiest shipping lanes, linking the Indian and Pacific Oceans between Malaysia, Indonesia and Singapore. Much of East Asia's energy imports pass through it, making it central to debates about supply-chain security.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "World Oil Transit Chokepoints", publisher: "US Energy Information Administration", url: "https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints", date: "" }
    ],
    verified: false,
    reviewNote: "Background entry.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "panama-canal",
    layer: "geopolitics",
    type: "Strategic chokepoint",
    title: "Panama Canal",
    countries: ["591"],
    coords: [-79.7, 9.1],
    since: "",
    status: "Open",
    summary: "The canal links the Atlantic and Pacific and has been under Panamanian control since 1999. Drought has periodically limited transits, and since 2025 US statements about influence over the canal and Chinese-linked port operations have raised diplomatic tensions.",
    perspectives: [
      { actor: "Panama", position: "Affirms full sovereignty over the canal." },
      { actor: "United States", position: "Has voiced concern over Chinese influence near the canal." }
    ],
    keyFacts: [],
    sources: [
      { title: "Panama Canal Authority", publisher: "ACP", url: "https://pancanal.com/en/", date: "" }
    ],
    verified: false,
    reviewNote: "Background entry; add recent sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "alliance-of-sahel-states",
    layer: "geopolitics",
    type: "Alliance / bloc",
    title: "Alliance of Sahel States (AES)",
    countries: ["466", "854", "562"],
    coords: [1.5, 17.5],
    since: "2023",
    status: "Active",
    summary: "Formed by the military governments of Mali, Burkina Faso and Niger, which left ECOWAS in January 2025 and moved away from France and toward Russia for security cooperation. Their joint force, set up in December 2025 with 5,000 troops, was increased to 15,000 in April 2026 (per Peoples Dispatch).",
    perspectives: [
      { actor: "AES governments", position: "Present the alliance as a sovereign break from Western and ECOWAS influence." },
      { actor: "ECOWAS and critics", position: "Raise concerns about delayed transitions to civilian rule." }
    ],
    keyFacts: [],
    sources: [
      { title: "Is Mali's capital really blockaded?", publisher: "Peoples Dispatch", url: "https://peoplesdispatch.org/2026/05/22/is-malis-capital-really-blockaded/", date: "2026-05-22" },
      { title: "Mali's fuel blockade tightens the siege on Bamako", publisher: "The Rio Times", url: "https://www.riotimesonline.com/mali-fuel-blockade-bamako-siege-2026/", date: "2026-06-15" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },

  /* ===================== GLOBAL ACTIVISM ===================== */
  {
    id: "nepal-gen-z",
    layer: "activism",
    type: "Youth-led protest",
    title: "Nepal: Gen Z anti-corruption uprising",
    countries: ["524"],
    coords: [85.3, 27.7],
    since: "Sep 2025",
    status: "Elections held (check outcome)",
    summary: "Youth-led anti-corruption protests in September 2025, sparked in part by a social-media ban, led to the resignation of Prime Minister K.P. Sharma Oli. Deadly crackdowns marked the unrest. An interim government scheduled elections for March 2026, and young organizers continue to debate a 'Gen-Z Mandate'.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "The flashpoint generation", publisher: "Global Voices", url: "https://globalvoices.org/2025/11/24/the-flashpoint-generation-how-gen-z-is-rewriting-the-rules-of-protest-the-world-over/", date: "2025-11-24" },
      { title: "Are Gen Z's calls for change being heard?", publisher: "Chatham House", url: "https://www.chathamhouse.org/publications/the-world-today/2026-06/are-gen-zs-calls-change-being-heard", date: "2026-06" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "madagascar-gen-z",
    layer: "activism",
    type: "Youth-led protest",
    title: "Madagascar: Gen Z protests",
    countries: ["450"],
    coords: [47.5, -18.9],
    since: "Sep 2025",
    status: "Government toppled; military-led transition",
    summary: "Protests over water and power cuts grew into a youth-led movement against the government of President Andry Rajoelina. In October 2025 he was removed from power and a military unit took control. Chatham House describes Gen Z movements as instrumental in toppling the governments of Nepal and Madagascar.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "Are Gen Z's calls for change being heard?", publisher: "Chatham House", url: "https://www.chathamhouse.org/publications/the-world-today/2026-06/are-gen-zs-calls-change-being-heard", date: "2026-06" },
      { title: "Gen Z rebellion explained (AFP)", publisher: "Khaleej Times / AFP", url: "https://www.khaleejtimes.com/lifestyle/gen-z-rebellion-explained-how-youth-protests-went-global-in-2025", date: "2025-12-28" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "morocco-genz212",
    layer: "activism",
    type: "Youth-led protest",
    title: "Morocco: GenZ212",
    countries: ["504"],
    coords: [-6.8, 34.0],
    since: "Sep 2025",
    status: "Check current status",
    summary: "A decentralized youth movement, named after Morocco's dialling code and organized largely on Discord, protested in 2025 over the state of public health and education, contrasting them with spending on stadiums for international football tournaments. Some participants received prison sentences. Morocco is due to hold elections in 2026.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "Gen Z protests are sweeping over the globe", publisher: "International Intrigue", url: "https://www.internationalintrigue.io/gen-z-protests-are-sweeping-over-the-globe", date: "2025" },
      { title: "A year of Gen Z protests: Can they bring real change in 2026?", publisher: "Eco-Business", url: "https://www.eco-business.com/news/a-year-of-gen-z-protests-can-they-bring-real-change-in-2026", date: "2025-12" }
    ],
    verified: false,
    reviewNote: "Check 2026 developments.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "peru-gen-z",
    layer: "activism",
    type: "Youth-led protest",
    title: "Peru: Generation Z protests",
    countries: ["604"],
    coords: [-77.0, -12.0],
    since: "Sep 2025",
    status: "Check current status",
    summary: "Youth-led protests against corruption, insecurity and pension reforms contributed to Congress removing President Dina Boluarte in October 2025, and protesters then mobilized against her successor. A coalition, Generation Z Collective, formed out of the protests. Peru held general elections in April 2026.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "How Gen Z movements around the globe shared tactics and challenges", publisher: "Waging Nonviolence", url: "https://wagingnonviolence.org/2026/01/how-gen-z-movements-shared-tactics-and-challenges/", date: "2026-01" }
    ],
    verified: false,
    reviewNote: "Check 2026 election outcome.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "kenya-youth-protests",
    layer: "activism",
    type: "Youth-led protest",
    title: "Kenya: youth-led protests",
    countries: ["404"],
    coords: [36.8, -1.3],
    since: "Jun 2024",
    status: "Recurring",
    summary: "Protests against a 2024 finance bill, organized largely online by young Kenyans, forced the government to withdraw it and became a recurring anti-government movement, met at times with deadly police force. Kenya is often cited as an early model for the global Gen Z protest wave.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "The 2025 surge in global protests is continuing in 2026", publisher: "European Democracy Hub", url: "https://europeandemocracyhub.epd.eu/wp-content/uploads/2026/06/The-2025-Surge-in-Global-Protests-Is-Continuing-in-2026.pdf", date: "2026-06" }
    ],
    verified: false,
    reviewNote: "Add 2026 developments.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "indonesia-protests",
    layer: "activism",
    type: "Youth-led protest",
    title: "Indonesia: protests over lawmakers' perks",
    countries: ["360"],
    coords: [106.8, -6.2],
    since: "Aug 2025",
    status: "Check current status",
    summary: "Protests broke out in August 2025 over allowances for members of parliament and escalated after a delivery rider was killed by a police vehicle. They are among the cases Newlines Institute lists as part of the Gen Z protest wave.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "The transformative potential of the global Gen Z movement", publisher: "Newlines Institute", url: "https://newlinesinstitute.org/intl-law-peace/the-transformative-potential-of-the-global-gen-z-movement/", date: "2025" }
    ],
    verified: false,
    reviewNote: "Check 2026 developments.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "philippines-anti-corruption",
    layer: "activism",
    type: "Anti-corruption protest",
    title: "Philippines: flood-control corruption protests",
    countries: ["608"],
    coords: [121.0, 14.6],
    since: "Sep 2025",
    status: "Check current status",
    summary: "Large protests, including youth-led ones, began in September 2025 over alleged corruption in government flood-control projects.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "The transformative potential of the global Gen Z movement", publisher: "Newlines Institute", url: "https://newlinesinstitute.org/intl-law-peace/the-transformative-potential-of-the-global-gen-z-movement/", date: "2025" }
    ],
    verified: false,
    reviewNote: "Check 2026 developments.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "mexico-gen-z",
    layer: "activism",
    type: "Youth-led protest",
    title: "Mexico: Gen Z marches",
    countries: ["484"],
    coords: [-99.1, 19.4],
    since: "Nov 2025",
    status: "Check current status",
    summary: "Youth organizers linking themselves to the global Gen Z movement held anti-government and anti-organized-crime protests in mid-November 2025, following the assassination of a mayor who had publicly criticized cartels. The government questioned the protests' independence from opposition parties.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "How global Gen Z protests have shocked and transformed governments", publisher: "Council on Foreign Relations", url: "https://cfr.org/article/how-global-gen-z-protests-have-shocked-and-transformed-governments", date: "2025" },
      { title: "Gen-Z revolts against dystopian future", publisher: "Bloomberg", url: "https://www.bloomberg.com/features/2025-gen-z-protest-worldwide", date: "2025" }
    ],
    verified: false,
    reviewNote: "Check 2026 developments.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "serbia-student-movement",
    layer: "activism",
    type: "Student-led protest",
    title: "Serbia: student-led anti-corruption movement",
    countries: ["688"],
    coords: [20.45, 44.8],
    since: "Nov 2024",
    status: "Ongoing",
    summary: "The collapse of a railway station canopy in Novi Sad in November 2024, which killed 16 people, sparked a student-led movement against corruption and for accountability that became one of Europe's largest protest waves. The European Democracy Hub identifies Serbia and Slovakia as the clearest European cases of Gen Z-driven mobilization.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "The 2025 surge in global protests is continuing in 2026", publisher: "European Democracy Hub", url: "https://europeandemocracyhub.epd.eu/wp-content/uploads/2026/06/The-2025-Surge-in-Global-Protests-Is-Continuing-in-2026.pdf", date: "2026-06" }
    ],
    verified: false,
    reviewNote: "Add a second, independent source.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "europe-protests-2026",
    layer: "activism",
    type: "Anti-corruption / anti-austerity protest",
    title: "Europe: protests in Greece, Slovakia, France and Romania",
    countries: ["300", "703", "250", "642"],
    coords: [16.0, 46.5],
    since: "2025",
    status: "Ongoing / recurring",
    summary: "Protest movements that began in 2025 continued into 2026 in Greece (over accountability for the Tempi rail disaster) and Slovakia, and re-emerged in France and Romania, according to the European Democracy Hub.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "The 2025 surge in global protests is continuing in 2026", publisher: "European Democracy Hub", url: "https://europeandemocracyhub.epd.eu/wp-content/uploads/2026/06/The-2025-Surge-in-Global-Protests-Is-Continuing-in-2026.pdf", date: "2026-06" }
    ],
    verified: false,
    reviewNote: "Add a second, independent source.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "bangladesh-july-uprising",
    layer: "activism",
    type: "Student-led uprising",
    title: "Bangladesh: legacy of the July 2024 uprising",
    countries: ["050"],
    coords: [90.4, 23.8],
    since: "Jul 2024",
    status: "Check current status",
    summary: "A student-led uprising in July–August 2024 ended Sheikh Hasina's 15-year premiership and led to an interim government under Muhammad Yunus. It is widely seen as the first of the recent Gen Z protest wave. National elections were scheduled for February 2026.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "Climate protest in the age of unrest", publisher: "Fair Observer", url: "https://www.fairobserver.com/?p=159994", date: "2026" }
    ],
    verified: false,
    reviewNote: "Check 2026 election outcome.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "cop31-climate",
    layer: "activism",
    type: "Climate action",
    title: "COP31 climate talks, Antalya",
    countries: ["792", "036"],
    coords: [30.7, 36.9],
    since: "9–20 Nov 2026",
    status: "Concluded (check outcome)",
    summary: "The UN climate conference COP31 took place in Antalya, Türkiye, from 9 to 20 November 2026, under a shared arrangement in which Türkiye hosted and led the Action Agenda while Australia presided over the formal negotiations. Climate movements and civil society pressed on finance, adaptation, loss and damage, and the transition away from fossil fuels.",
    perspectives: [
      { actor: "Climate movements and vulnerable states", position: "Push for faster fossil-fuel phase-out and more finance." },
      { actor: "Some developing-country blocs", position: "Resisted new mandates or a broad cover decision during the talks." }
    ],
    keyFacts: [],
    sources: [
      { title: "The Road to Antalya", publisher: "UNFCCC", url: "https://www.unfccc.int/node/655397", date: "2026" },
      { title: "Antalya Climate Change Conference daily reports", publisher: "Earth Negotiations Bulletin (IISD)", url: "https://enb.iisd.org/antalya-un-climate-change-conference-cop31", date: "2026-11" },
      { title: "Looking to COP31", publisher: "EESI", url: "https://www.eesi.org/articles/view/looking-to-cop31-heres-where-key-past-cop-announcements-stand", date: "2026" }
    ],
    verified: false,
    reviewNote: "Add the final outcome.",
    lastReviewed: "2026-11-28"
  },
  /* ===================== ECONOMIC IMPACT ===================== */
  {
    id: "econ-hormuz-oil-shock",
    layer: "economy",
    type: "Energy price shock",
    title: "Oil and gas shock from the 2026 Iran war",
    countries: ["364", "682", "784", "368", "414"],
    coords: [55.0, 25.6],
    since: "Feb 2026",
    status: "Prices elevated; supply still disrupted (check)",
    summary: "Before the war, about a fifth of the world's oil and liquefied natural gas passed through the Strait of Hormuz. Its near-closure after the war began halted shipments from major Gulf producers. Brent crude rose from about $70 a barrel before the war to nearly $120 by late March, and briefly touched $126 on 30 April, its highest intraday level since 2022. Renewed US–Iran clashes over the strait in July 2026 pushed prices up again. To ease prices, the US temporarily waived sanctions on Russian oil in March 2026.",
    perspectives: [],
    keyFacts: [
      "Oxford Economics forecast in March 2026 that Brent would average $114 a barrel in the second quarter and raised its European gas price forecast to 61% above its pre-war baseline.",
      "Pakistan raised retail petrol prices in July 2026, citing the rise in global oil prices (Al Jazeera)."
    ],
    sources: [
      { title: "Hormuz: Oil havoc", publisher: "Business Recorder", url: "https://www.brecorder.com/news/amp/40414133", date: "2026-04-01" },
      { title: "Oil temporarily surges above $126 per barrel", publisher: "Euronews", url: "https://www.euronews.com/business/2026/04/30/oil-temporarily-surges-above-126-per-barrel-as-us-iran-conflict-seemingly-intensifies", date: "2026-04-30" },
      { title: "Oil prices jump as US and Iran trade attacks over Strait of Hormuz", publisher: "Al Jazeera", url: "https://www.aljazeera.com/economy/2026/7/13/oil-prices-jump-as-us-and-iran-trade-attacks-over-strait-of-hormuz", date: "2026-07-13" },
      { title: "Iran war will upend energy markets for the rest of the year", publisher: "Oxford Economics", url: "https://www.oxfordeconomics.com/resource/iran-war-will-upend-energy-markets-for-the-rest-of-the-year/", date: "2026-03-24" },
      { title: "Russian oil exports slump as Ukraine hammers ports and refineries", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/4/24/russian-oil-exports-slump-as-ukraine-hammers-ports-and-refineries", date: "2026-04-24" }
    ],
    related: ["iran-war-2026", "strait-of-hormuz"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "econ-suez-red-sea",
    layer: "economy",
    type: "Trade route disruption",
    title: "Suez Canal revenues and Red Sea shipping",
    countries: ["818", "887"],
    coords: [32.5, 30.0],
    since: "Late 2023",
    status: "Partial recovery",
    summary: "Attacks on shipping in the southern Red Sea from late 2023 led many carriers to sail around Africa instead. According to Egypt's prime minister, canal revenue fell from about $10 billion a year before the disruption to $3.3 billion, and had recovered to about $4.4 billion by October 2026. Part of the 2026 recovery came from oil tankers rerouted by the closure of the Strait of Hormuz rather than from a return to normal traffic.",
    perspectives: [],
    keyFacts: [
      "The Suez Canal Authority reported revenue of $4.67 billion in fiscal year 2025/26, up 23% (Ahram Online).",
      "Revenue in July 2026 was 42% higher than a year earlier as more ships used the canal (Transport Topics)."
    ],
    sources: [
      { title: "Suez Canal revenue still far below peak, Egypt says", publisher: "The Rio Times", url: "https://www.riotimesonline.com/egypt-suez-canal-revenue-below-peak-2026/", date: "2026-10-05" },
      { title: "Suez Canal revenue rises 23% to $4.6 billion in FY 2025/26", publisher: "Ahram Online", url: "https://english.ahram.org.eg/News/571808.aspx", date: "2026-06-28" },
      { title: "Suez Canal revenue rises as Hormuz crisis reroutes ships", publisher: "Transport Topics", url: "https://www.ttnews.com/articles/suez-canal-revenue-rises", date: "2026-08" }
    ],
    related: ["yemen-red-sea", "bab-el-mandeb", "strait-of-hormuz"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "econ-black-sea-grain",
    layer: "economy",
    type: "Food supply disruption",
    title: "Black Sea grain exports under attack",
    countries: ["804", "643"],
    coords: [30.7, 46.0],
    since: "2022 (escalation since July 2026)",
    status: "Disrupted",
    summary: "Ukraine ships more than 90% of its agricultural exports through its Black Sea corridor. Ukraine reported 67 attacks on port facilities in July 2026, and Russian strikes on Odesa-region ports removed about a third of Ukraine's grain export capacity, according to S&P Global. Ukraine has also attacked Russian ports, grain terminals and vessels in the Black Sea and Sea of Azov. The disruption has raised concern about global food prices and food security.",
    perspectives: [
      { actor: "Ukraine", position: "Says Russia is trying to make the Black Sea unsafe for civilian shipping; aims to keep exports at last season's level." },
      { actor: "Russian grain industry", position: "The Rusgrain Union warned that attacks on vessels and ports could close export corridors." }
    ],
    keyFacts: [
      "Before the escalation, Ukraine forecast grain exports of about 43 million tonnes in the 2026/27 season, up from just over 37 million the previous season."
    ],
    sources: [
      { title: "Black Sea grain trade strained by escalating Russia–Ukraine conflict", publisher: "S&P Global", url: "https://www.spglobal.com/energy/en/news-research/latest-news/agriculture/082026-factbox-black-sea-grain-trade-strained-by-escalating-russia-ukraine-conflict", date: "2026-08-20" },
      { title: "Grain under fire: Russian, Ukrainian Black Sea attacks threaten food supply", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/11/3/disruptions-of-black-sea-grain-exports-spike-global-prices", date: "2026-11-03" },
      { title: "Russian-Ukrainian attacks in Black Sea disrupt global grain shipments", publisher: "Anadolu Agency", url: "https://www.aa.com.tr/en/world/russian-ukrainian-attacks-in-black-sea-disrupt-global-grain-shipments/4020942", date: "2026-08-07" }
    ],
    related: ["russia-ukraine-war"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "econ-russia-oil-revenue",
    layer: "economy",
    type: "Sanctions and energy revenue",
    title: "Russia's oil revenue: sanctions and refinery strikes",
    countries: ["643"],
    coords: [44.0, 55.5],
    since: "2022",
    status: "Under pressure",
    summary: "Western sanctions since 2022 have pushed Russia to sell oil at discounts to new buyers. In 2025 and 2026 Ukraine expanded long-range drone strikes on Russian refineries and export ports. The IEA says a Russian refinery was hit on average once every three days in the first eight months of 2026, and it lowered its forecast for Russian refinery throughput. These strikes limited how much Russia could gain from the high oil prices caused by the Iran war.",
    perspectives: [
      { actor: "Ukraine", position: "Frames the strikes as cutting the revenue that funds Russia's war." },
      { actor: "Russia", position: "Describes the strikes as attacks on civilian infrastructure." }
    ],
    keyFacts: [
      "The Moscow refinery was so badly damaged in June 2026 that it was reported to be offline until early 2027 (IEA).",
      "Ukraine estimated Russia's oil revenue losses from its long-range strikes at no less than $2.3 billion in March 2026 alone (as reported by Al Jazeera)."
    ],
    sources: [
      { title: "Russian refining sector struggles amid intensifying Ukrainian attacks", publisher: "International Energy Agency", url: "https://www.iea.org/commentaries/russian-refining-sector-struggles-amid-intensifying-ukrainian-attacks", date: "2026" },
      { title: "Sanctions and the Russian Economy: 2026 Mid-Year Assessment", publisher: "KSE Institute", url: "https://sanctions.kse.ua/en/sanctions-and-the-russian-economy-2026-mid-year-assessment/", date: "2026-08-04" },
      { title: "Russian oil exports slump as Ukraine hammers ports and refineries", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/4/24/russian-oil-exports-slump-as-ukraine-hammers-ports-and-refineries", date: "2026-04-24" }
    ],
    related: ["russia-ukraine-war", "econ-hormuz-oil-shock"],
    verified: false,
    reviewNote: "Russia's stated position needs a direct source.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "econ-sahel-fuel",
    layer: "economy",
    type: "Blockade economy",
    title: "Mali: economic impact of the fuel blockade",
    countries: ["466"],
    coords: [-8.0, 12.65],
    since: "Sep 2025",
    status: "Ongoing",
    summary: "Since September 2025 JNIM has attacked fuel tankers on the main import routes into landlocked Mali, especially from Senegal and Côte d'Ivoire. The blockade has brought Mali's economy to a near standstill; schools and universities were suspended in late 2025 because of fuel shortages. Fuel still reaches Bamako through smuggling routes, at several times the normal price.",
    perspectives: [],
    keyFacts: [
      "Modern Diplomacy reported in August 2026 that fuel was getting through at five times the normal price."
    ],
    sources: [
      { title: "Mali's economy near standstill amid JNIM fuel attacks", publisher: "Yahoo News", url: "https://www.yahoo.com/news/articles/mali-economy-near-standstill-amid-104917642.html", date: "2025" },
      { title: "Inside the Sahel's war economy", publisher: "Modern Diplomacy", url: "https://moderndiplomacy.eu/2026/08/31/sahel-war-economy-fuel-smuggling-juntas-jihadists/", date: "2026-08-31" },
      { title: "Bamako under siege (The Conversation)", publisher: "The Standard", url: "https://standardmedia.co.ke/business/amp/africa/article/2001533345/bamako-under-siege-why-malis-army-is-struggling-to-break-jihadist-blockade", date: "2025-11-03" }
    ],
    related: ["central-sahel", "alliance-of-sahel-states"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  /* ===================== POLITICS & ELECTIONS ===================== */
  {
    id: "us-midterms-2026",
    layer: "politics",
    type: "National election",
    title: "United States: 2026 midterm elections",
    countries: ["840"],
    coords: [-77.04, 38.9],
    since: "3 Nov 2026",
    status: "Held; see official results",
    summary: "Americans voted on 3 November 2026 for seats in the House of Representatives and the Senate, the first national vote since the 2026 Iran war and the Supreme Court's ruling on emergency tariffs. Rising fuel prices linked to the war were widely reported as a campaign issue. Final seat counts and control of each chamber should be taken from official results and the Associated Press.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "AP election results", publisher: "Associated Press", url: "https://apnews.com/", date: "2026-11" },
      { title: "US, Iran reach preliminary agreement to end war (on gas prices ahead of the midterms)", publisher: "L'Orient Today", url: "https://today.lorientlejour.com/article/1538197/us-iran-reach-preliminary-agreement-to-end-war-signing-set-for-friday.html", date: "2026-06" }
    ],
    related: ["us-tariffs-2026", "no-kings-protests"],
    verified: false,
    reviewNote: "Add certified results and a summary of outcomes from official sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "hungary-election-2026",
    layer: "politics",
    type: "National election",
    title: "Hungary: Orbán defeated after 16 years",
    countries: ["348"],
    coords: [19.04, 47.5],
    since: "12 Apr 2026",
    status: "New government (Tisza)",
    summary: "In Hungary's 12 April 2026 parliamentary election, Péter Magyar's centre-right Tisza party defeated Prime Minister Viktor Orbán's Fidesz, ending 16 years of Orbán-led government; Orbán conceded on election night. Turnout was close to 80 percent and Tisza won a two-thirds majority, enough to amend the constitution. Magyar, a former Fidesz insider, campaigned on corruption, health care and public services and pledged to repair relations with the EU and NATO.",
    perspectives: [
      { actor: "Tisza / Péter Magyar", position: "Presented the vote as a choice between drifting toward Russia and returning to the European mainstream; pledged to unlock frozen EU funds." },
      { actor: "Fidesz / Viktor Orbán", position: "Warned that Tisza would drag Hungary into a war with Russia, a charge Magyar denied; Orbán called the result 'painful, but clear'." }
    ],
    keyFacts: [
      "With nearly all ballots counted, Tisza had 53.6% of the vote and Fidesz 37.8%, according to Hungary's election committee (as reported by RFE/RL)."
    ],
    sources: [
      { title: "Hungarian opposition leader Magyar scores landslide win to oust Orbán", publisher: "RFE/RL", url: "https://www.rferl.org/a/hungarian-opposition-leader-magyar-landslide-victory-orban/33730633.html", date: "2026-04-12" },
      { title: "Peter Magyar wins Hungary election, unseating Viktor Orbán after 16 years", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/4/12/hungary-election-early-results-show-magyars-tisza-ahead-of-orbans-fidesz", date: "2026-04-12" },
      { title: "Viktor Orbán ousted after 'painful' election result (AP)", publisher: "PBS NewsHour / AP", url: "https://www.pbs.org/newshour/amp/world/hungarian-prime-minister-viktor-orban-ousted-after-painful-election-result-ending-16-years-in-power", date: "2026-04-12" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "uk-eu-reset",
    layer: "politics",
    type: "Post-Brexit relations",
    title: "UK–EU relations ten years after the Brexit vote",
    countries: ["826"],
    coords: [-0.13, 51.5],
    since: "2016 referendum; 'reset' since 2024",
    status: "Gradual rapprochement",
    summary: "The Labour government elected in July 2024 promised to 'reset' relations with the EU while keeping its red lines: no return to the single market, the customs union or free movement. A first EU–UK summit in May 2025 agreed steps on security and defence, food trade rules, youth mobility and energy. Analysts in 2026 described the reset as real but limited. Keir Starmer was replaced as prime minister by Andy Burnham in 2026, Britain's seventh prime minister since the 2016 referendum.",
    perspectives: [
      { actor: "UK government", position: "Seeks closer practical cooperation with the EU without reopening membership of the single market or customs union." },
      { actor: "EU", position: "Open to deeper ties, with some officials and member states still wary of giving the UK benefits without obligations." },
      { actor: "Brexit supporters", position: "Argue the post-Brexit settlement should not be reopened and that concessions to the EU are not worthwhile." }
    ],
    keyFacts: [
      "The UK refused to allow US offensive strikes on Iran from British bases in 2026, straining UK–US relations (Observer Research Foundation)."
    ],
    sources: [
      { title: "EU-UK relations: Will 2026 be the year to reset the reset?", publisher: "Centre for European Reform", url: "https://www.cer.eu/publications/archive/policy-brief/2026/eu-uk-relations-will-2026-be-year-reset-reset", date: "2026-02-03" },
      { title: "Andy Burnham and the next phase of UK–EU relations", publisher: "University of Surrey, Centre for Britain and Europe", url: "https://blogs.surrey.ac.uk/centre-britain-and-europe/2026/08/14/andy-burnham-and-the-next-phase-of-uk-eu-relations/", date: "2026-08-14" },
      { title: "Between necessity and constraint: the limits of a UK-EU reset", publisher: "Observer Research Foundation", url: "https://www.orfonline.org/index.php/expert-speak/between-necessity-and-constraint-the-limits-of-a-uk-eu-reset", date: "2026" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "greenland-us-denmark",
    layer: "geopolitics",
    type: "Sovereignty dispute",
    title: "Greenland: US pressure on Denmark",
    countries: ["304", "208", "840"],
    coords: [-51.7, 64.2],
    since: "2019; crisis in Jan 2026",
    status: "Talks after crisis",
    summary: "In early 2026 US President Donald Trump renewed demands for control of Greenland, a self-governing territory of Denmark, refused to rule out force and threatened tariffs on countries that opposed the plan, prompting a crisis within NATO. Denmark and Greenland's leaders rejected a takeover, and trilateral talks began in Washington in January. The United States has recognized Danish sovereignty over Greenland for over a century and keeps a base there under a 1951 defence agreement.",
    perspectives: [
      { actor: "United States (Trump administration)", position: "Says control of Greenland is vital for US and Arctic security." },
      { actor: "Greenland's government", position: "'If we have to choose between the United States and Denmark here and now, we choose Denmark' (Prime Minister Jens-Frederik Nielsen)." },
      { actor: "Denmark", position: "Rejects any annexation and warns that an attack on a NATO ally would undermine the alliance's collective defence." }
    ],
    keyFacts: [
      "In a January 2025 poll, 85% of Greenlanders said they would not want to leave Denmark to become part of the United States (cited by the US Congressional Research Service)."
    ],
    sources: [
      { title: "Greenland, Denmark, and U.S. Relations", publisher: "Congressional Research Service", url: "https://www.everycrsreport.com/reports/IN12643.html", date: "2026-01-22" },
      { title: "Trump threatens tariffs over Greenland", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/1/16/trump-may-tariff-countries-that-dont-go-along-with-his-greenland-plan", date: "2026-01-16" },
      { title: "US-Denmark-Greenland: current state of play and future scenarios", publisher: "Centre for Eastern Studies (OSW)", url: "https://www.osw.waw.pl/en/publikacje/analyses/2026-01-16/us-denmark-greenland-current-state-play-and-future-scenarios", date: "2026-01-16" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "brazil-election-2026",
    layer: "politics",
    type: "National election",
    title: "Brazil: 2026 general election",
    countries: ["076"],
    coords: [-47.9, -15.8],
    since: "4 and 25 Oct 2026",
    status: "Result contested by runner-up",
    summary: "President Luiz Inácio Lula da Silva won a fourth term in the 25 October 2026 runoff, according to Brazil's electoral authority, after trailing Senator Flávio Bolsonaro in the first round. Bolsonaro refused to accept the result and said he would seek its annulment; a last-minute extension of voting hours had prompted accusations of interference. No presidential election has been annulled since Brazil's return to democracy.",
    perspectives: [
      { actor: "Lula and the Workers' Party (PT)", position: "Present the result as a democratic mandate; leaders across the region congratulated Lula." },
      { actor: "Flávio Bolsonaro and the Liberal Party (PL)", position: "Say the count cannot be accepted and are seeking annulment." }
    ],
    keyFacts: [
      "First round: Flávio Bolsonaro 47.04%, Lula 45.15% of valid votes, per the electoral court (TSE), as reported by The Rio Times."
    ],
    sources: [
      { title: "Brazil election results 2026: key takeaways from Lula's historic win", publisher: "Al Jazeera", url: "https://aljazeera.com/news/2026/10/26/brazil-election-2026-key-takeaways-from-lulas-historic-win", date: "2026-10-26" },
      { title: "Lula re-elected president in Brazil but his opponent refuses to accept result", publisher: "Sky News (via Radio X)", url: "https://www.radiox.co.uk/news/uk-world/lula-re-elected-president-in-brazil-electoral/", date: "2026-10-25" },
      { title: "Flávio led 15 states, Lula 12 in Brazil's first round", publisher: "The Rio Times", url: "https://www.riotimesonline.com/?p=745409", date: "2026-10-04" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "japan-election-2026",
    layer: "politics",
    type: "National election",
    title: "Japan: Takaichi's snap-election landslide",
    countries: ["392"],
    coords: [139.7, 35.7],
    since: "8 Feb 2026",
    status: "LDP supermajority",
    summary: "Prime Minister Sanae Takaichi, Japan's first female prime minister, called a snap election that gave her Liberal Democratic Party 316 of 465 lower-house seats on 8 February 2026, its best result since it was founded in 1955 and a two-thirds supermajority. The LDP now governs with the right-wing Japan Innovation Party after its long-time partner Komeito left the coalition. Takaichi plans higher defence spending, tax cuts and tougher security and immigration policies.",
    perspectives: [
      { actor: "Takaichi government", position: "Promises 'responsible and proactive' fiscal policy, stronger defence and a conservative policy shift." },
      { actor: "Critics and markets", position: "Some worry about public finances, after long-term bond yields hit records, and about relations with China." }
    ],
    keyFacts: [],
    sources: [
      { title: "Japan's prime minister secures historic election victory", publisher: "RTÉ", url: "https://www.rte.ie/news/asia/2026/0209/1557425-japan-election", date: "2026-02-09" },
      { title: "Japan's Takaichi to pursue conservative agenda after election landslide", publisher: "NPR", url: "https://www.npr.org/2026/02/09/nx-s1-5706602/japan-takaichi-conservative-agenda-election-landslide", date: "2026-02-09" },
      { title: "How Takaichi won big in Japan's snap election", publisher: "Bloomberg", url: "https://bloomberg.com/graphics/2026-japan-election-results", date: "2026-02" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "us-tariffs-2026",
    layer: "economy",
    type: "Trade policy",
    title: "US tariffs and the Supreme Court ruling",
    countries: ["840"],
    coords: [-98.0, 39.0],
    since: "2025",
    status: "IEEPA tariffs struck down; new tariffs in place",
    summary: "On 20 February 2026 the US Supreme Court ruled 6–3 that the International Emergency Economic Powers Act does not allow the president to impose tariffs, invalidating the 2025 'reciprocal' tariffs and the fentanyl-related tariffs on China, Canada and Mexico. Importers had paid an estimated $175 billion under these tariffs, and refunds were left to lower courts. The administration replaced them with a 15% global tariff under Section 122 of the Trade Act from 24 February; tariffs under other laws, such as Section 232, were unaffected.",
    perspectives: [
      { actor: "Trump administration", position: "Says trading partners remain committed to the deals negotiated and continues to use other tariff authorities." },
      { actor: "Challengers (businesses and 12 states)", position: "Argued that only Congress has the power to impose broad tariffs." }
    ],
    keyFacts: [
      "A Federal Reserve Bank of New York study found about 90% of the IEEPA tariff revenue was paid by US consumers and businesses (cited by the Levy Institute)."
    ],
    sources: [
      { title: "The Supreme Court clipped Trump's tariff powers and opened new trade battlefronts", publisher: "Council on Foreign Relations", url: "https://www.cfr.org/articles/the-supreme-court-clipped-trumps-tariff-powers-and-opened-new-trade-battle-fronts", date: "2026-02" },
      { title: "IEEPA tariffs held unlawful; Section 122 tariffs commence", publisher: "McCarter & English", url: "https://www.mccarter.com/insights/ieepa-tariffs-held-unlawful-section-122-tariffs-commence-trade-deals-likely-to-falter/", date: "2026-02" },
      { title: "How do the new Section 122 tariffs compare to IEEPA tariffs?", publisher: "United States Studies Centre", url: "https://www.ussc.edu.au/by-the-numbers-how-do-the-new-section-122-tariffs-compare-to-ieepa-tariffs", date: "2026-02" }
    ],
    related: ["us-midterms-2026"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "no-kings-protests",
    layer: "activism",
    type: "Mass protest",
    title: "United States: 'No Kings' protests",
    countries: ["840"],
    coords: [-74.0, 40.7],
    since: "2025",
    status: "Recurring",
    summary: "'No Kings' is a coalition of US groups organizing nationwide protests against what organizers describe as an unprecedented expansion of presidential power under Donald Trump. The third national day of protest, on 28 March 2026, was the first since the Iran war began; organizers registered more than 3,300 events across all 50 states, with solidarity marches in other countries. The previous round, in October 2025, drew more than 7 million people according to organizers.",
    perspectives: [
      { actor: "Organizers (including the ACLU and teachers' unions)", position: "Oppose the administration's immigration enforcement, the Iran war and what they call authoritarian rule." },
      { actor: "White House", position: "A spokeswoman described the protests as the product of 'leftist funding networks' with little real public support." }
    ],
    keyFacts: [],
    sources: [
      { title: "'No Kings' protests erupt across the US", publisher: "Al Jazeera", url: "https://www.aljazeera.com/gallery/2024/11/6/photos-no-kings-protests-erupt-across-the-us-with-a-minnesota-focus", date: "2026-03-28" },
      { title: "No Kings day rallies roll out across the US", publisher: "Maryland Matters / States Newsroom", url: "https://marylandmatters.org/2026/03/28/repub/no-kings-day-rallies-roll-out-across-the-us-with-millions-said-to-attend-anti-trump-protests/", date: "2026-03-28" },
      { title: "No Kings protests sweep NYC, nation for third time", publisher: "The Washington Times", url: "https://m.washingtontimes.com/news/2026/mar/28/no-kings-protests-sweep-nyc-nation-third-time/", date: "2026-03-28" }
    ],
    related: ["us-midterms-2026"],
    verified: true,
    lastReviewed: "2026-11-28"
  }
];
