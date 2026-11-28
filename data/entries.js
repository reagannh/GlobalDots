/*
 * GlobalDots: dataset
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
  title: "GlobalDots",
  lastUpdated: "2026-11-29",
  version: "0.13.0"
};

window.ATLAS_ENTRIES = [
  /* ===================== CONFLICTS ===================== */
  {
    id: "russia-ukraine-war",
    severity: 3,
    why: "The largest war in Europe since 1945, with hundreds of thousands killed or wounded and effects on global energy, food and security.",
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
    severity: 3,
    why: "A war that has killed tens of thousands and left most of Gaza's population displaced; whether the ceasefire holds shapes the whole region.",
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
    severity: 3,
    why: "Described by the UN as one of the world's largest humanitarian crises, with millions displaced and famine in parts of the country.",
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
    related: ["sudan-sexual-violence"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "eastern-drc",
    severity: 3,
    why: "One of the world's longest-running crises, displacing millions, and tied to minerals used in phones and batteries worldwide.",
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
    severity: 3,
    why: "Since the 2021 coup, a nationwide civil war has displaced millions and drawn in armed groups across the country.",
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
    severity: 3,
    why: "Armed groups have spread across Mali, Burkina Faso and Niger, making the region one of the deadliest for militant violence.",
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
    severity: 3,
    why: "Gangs control most of the capital, cutting people off from food, health care and safety; an international force is trying to restore order.",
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
    severity: 3,
    why: "A direct war involving Iran in 2026 shook the Middle East and global oil markets; the ceasefire's durability affects the whole region.",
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
    severity: 2,
    why: "Fighting between Israel and Hezbollah has repeatedly displaced people on both sides of the border and risks a wider regional war.",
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
    severity: 3,
    why: "Years of war left one of the world's worst humanitarian crises, and attacks on shipping disrupted a key global trade route.",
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
    severity: 2,
    why: "After Assad's fall, Syria is trying to rebuild a state after more than a decade of war, with millions of refugees watching.",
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
    severity: 2,
    why: "A long-running insurgency that controls territory and carries out attacks in Somalia and neighbouring countries.",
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
    severity: 2,
    why: "New conflicts after the Tigray war threaten stability in Africa's second most populous country.",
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
    severity: 2,
    why: "The world's youngest country risks sliding back into the civil war that killed hundreds of thousands.",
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
    severity: 2,
    why: "An insurgency in a gas-rich province has displaced hundreds of thousands and stalled major energy projects.",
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
    severity: 2,
    why: "Colombia's attempt at 'Total Peace' with armed groups is a test of whether negotiation can end decades of violence.",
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
    severity: 2,
    why: "Clashes between two neighbours over militancy and the border can destabilise a volatile region.",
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
    severity: 1,
    why: "One of the world's last unresolved decolonisation disputes, shaping relations between Morocco, Algeria and Europe.",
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
    severity: 1,
    why: "An EU member split in two for 50 years, where talks keep stalling.",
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
    severity: 1,
    why: "An unresolved dispute that blocks both countries' path toward the EU and can flare into violence.",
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
    severity: 2,
    why: "A nuclear-armed North Korea and a tense standoff that involves the US, China and Japan.",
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
    severity: 3,
    why: "About a fifth of the world's oil passes through this strait, so any disruption raises prices worldwide.",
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
    severity: 2,
    why: "The gateway between the Red Sea and the Indian Ocean; attacks here forced ships on long detours around Africa.",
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
    severity: 1,
    why: "One of the busiest shipping lanes in the world, carrying much of the trade between Asia, the Middle East and Europe.",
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
    severity: 1,
    why: "A key shortcut for world trade that has become a point of US pressure and is vulnerable to drought.",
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
    severity: 2,
    why: "Military governments in Mali, Burkina Faso and Niger broke with West African neighbours and turned toward Russia.",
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
    severity: 2,
    why: "Young people organising online toppled a government in days, a model watched by youth movements elsewhere.",
    tags: ["digital"],
    layer: "activism",
    type: "Youth-led protest",
    title: "Nepal: Gen Z anti-corruption uprising",
    countries: ["524"],
    coords: [85.3, 27.7],
    since: "Sep 2025",
    status: "Elections held (check outcome)",
    summary: "Youth-led anti-corruption protests in September 2025, sparked in part by a social-media ban, led to the resignation of Prime Minister K.P. Sharma Oli. Deadly crackdowns marked the unrest. Protesters organised over Instagram and TikTok and then held a vote on Discord servers that chose former chief justice Sushila Karki to lead the interim government, which scheduled elections for March 2026.",
    perspectives: [],
    keyFacts: [],
    sources: [
      { title: "The flashpoint generation", publisher: "Global Voices", url: "https://globalvoices.org/2025/11/24/the-flashpoint-generation-how-gen-z-is-rewriting-the-rules-of-protest-the-world-over/", date: "2025-11-24" },
      { title: "Are Gen Z's calls for change being heard?", publisher: "Chatham House", url: "https://www.chathamhouse.org/publications/the-world-today/2026-06/are-gen-zs-calls-change-being-heard", date: "2026-06" },
      { title: "How Gen Z movements around the globe shared tactics and challenges", publisher: "Waging Nonviolence", url: "https://wagingnonviolence.org/2026/01/how-gen-z-movements-shared-tactics-and-challenges/", date: "2026-01" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "madagascar-gen-z",
    severity: 2,
    why: "Protests over water and power cuts led to the fall of the government and a military-led transition.",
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
    severity: 1,
    why: "Young Moroccans organised on Discord to demand better schools and hospitals instead of World Cup stadiums.",
    tags: ["digital"],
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
    severity: 1,
    why: "Young Peruvians took to the streets against corruption and insecurity amid years of political instability.",
    tags: ["digital"],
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
    severity: 2,
    why: "Youth-led protests that began over taxes have become a recurring challenge to the government, met with deadly force.",
    tags: ["digital"],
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
    severity: 2,
    why: "Protests in the world's third-largest democracy test how President Prabowo's government handles dissent.",
    tags: ["digital"],
    layer: "activism",
    type: "Student-led protest",
    title: "Indonesia: protests against Prabowo's policies",
    countries: ["360"],
    coords: [106.8, -6.2],
    since: "Feb 2025",
    status: "Recurring",
    summary: "Protests have recurred through President Prabowo Subianto's first two years in office, from the 'Dark Indonesia' movement against budget cuts in early 2025 to nationwide unrest in August 2025, in which at least 13 people died in clashes with security forces. On 12 June 2026 students held 'Heading to Bankrupt Indonesia' rallies in Jakarta and other cities over fuel and food prices, costly flagship programmes and the military's growing civilian role, as the rupiah hit a record low. Further protests marked Prabowo's second anniversary in office in October 2026.",
    perspectives: [
      { actor: "Student organisers", position: "Demand an end to the free-meals and village cooperative programmes, lower fuel and staple prices, and limits on the military's role in civilian affairs." },
      { actor: "Prabowo government", position: "Defends the free-meals programme as a tool against poverty and malnutrition; the president fired the programme's head amid a graft investigation." }
    ],
    keyFacts: [
      "The rupiah hit a historic low of 18,000 to the US dollar in June 2026 (Australian Associated Press)."
    ],
    sources: [
      { title: "Indonesian students protest gov't policies amid economic strain", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/6/12/indonesian-students-protest-govt-policies-amid-economic-strain", date: "2026-06-12" },
      { title: "Students hold 'Heading to Bankrupt Indonesia' protests (Reuters)", publisher: "The Star", url: "https://www.thestar.com.my/news/world/2026/06/12/students-hold-heading-to-bankrupt-indonesia-protests-against-prabowo039s-policies", date: "2026-06-12" },
      { title: "Indonesians protest graft, economic woes and wildfire haze (AFP)", publisher: "Deccan Chronicle", url: "https://www.deccanchronicle.com/world/eat-the-rich-indonesians-protest-graft-economic-woes-and-choking-wildfire-haze-1999645", date: "2026-10-20" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },

  {
    id: "philippines-anti-corruption",
    severity: 1,
    why: "Anger over money stolen from flood-control projects in a country hit hard by floods brought people onto the streets.",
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
    severity: 1,
    why: "Young Mexicans marched against violence and insecurity, adopting symbols from Gen Z protests abroad.",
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
    severity: 2,
    why: "A deadly roof collapse sparked one of Europe's largest student-led movements against corruption.",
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
    severity: 1,
    why: "A wave of protests across several European countries over corruption, rule of law and the cost of living.",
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
    severity: 2,
    why: "The 2024 uprising ended a 15-year government; how the transition goes matters for 170 million people.",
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
    severity: 2,
    why: "The yearly UN climate talks decide how fast the world cuts emissions and who pays for the damage.",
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
    severity: 3,
    why: "When fighting near Hormuz disrupts oil and gas, fuel, transport and food prices rise far from the war.",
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
    severity: 2,
    why: "Attacks on Red Sea shipping cut Egypt's canal income and made global trade slower and more expensive.",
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
    severity: 2,
    why: "Ukraine is a major grain exporter, so attacks on its ports affect food prices in import-dependent countries.",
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
    severity: 2,
    why: "Oil money funds Russia's war, so sanctions and strikes on refineries are part of how the war is fought.",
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
    severity: 2,
    why: "A blockade of fuel convoys shows how armed groups can choke a country's economy without taking its cities.",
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
  /* ===================== (GEO)POLITICS: ELECTIONS & GOVERNMENT ===================== */
  {
    id: "us-midterms-2026",
    severity: 2,
    why: "The midterms decide which party controls Congress, and with it how much of the president's agenda can pass.",
    layer: "geopolitics",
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
    severity: 2,
    why: "The defeat of Viktor Orbán after 16 years changes Hungary's course inside the EU.",
    layer: "geopolitics",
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
    severity: 1,
    why: "Ten years after the Brexit vote, the UK and EU are rebuilding ties on trade, travel and security.",
    layer: "geopolitics",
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
    severity: 2,
    why: "US pressure to gain control of Greenland strained relations with Denmark and raised questions about the NATO alliance.",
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
    severity: 2,
    why: "Latin America's largest democracy held a polarised election whose result the runner-up contested.",
    layer: "geopolitics",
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
    severity: 2,
    why: "A landslide gave Japan's ruling party a supermajority, giving it room to change defence and economic policy.",
    layer: "geopolitics",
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
    severity: 2,
    why: "US tariffs affect prices and trade for nearly every country, and a court ruling changed which ones are legal.",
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
    severity: 2,
    why: "Some of the largest coordinated protests in US history, against what organisers see as executive overreach.",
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
  },
  /* ===================== WOMEN & GENDER (tagged "gender") ===================== */
  {
    id: "iran-woman-life-freedom",
    severity: 2,
    why: "Women defying the compulsory hijab have become one of the most visible challenges to Iran's government.",
    layer: "activism",
    tags: ["gender"],
    type: "Women's rights movement",
    title: "Iran: compulsory hijab and 'Woman, Life, Freedom'",
    countries: ["364"],
    coords: [51.39, 35.7],
    since: "Sep 2022",
    status: "Widespread defiance; law unchanged",
    summary: "The death of 22-year-old Mahsa (Jina) Amini in morality police custody in September 2022 set off the nationwide 'Woman, Life, Freedom' protests. The uprising was suppressed, but women appearing in public without headscarves has since become common in Tehran and other cities, and enforcement eased further during the 2026 war. Compulsory hijab remains the law: a tougher Hijab and Chastity Law passed in 2024 is suspended on the orders of the Supreme National Security Council, while hardliners press for it to be enforced.",
    perspectives: [
      { actor: "Women and rights activists", position: "Treat public unveiling as everyday resistance and demand an end to compulsory hijab and related punishments." },
      { actor: "Hardline clerics and lawmakers", position: "Call the hijab a pillar of the Islamic Republic and criticise the government for retreating on enforcement." },
      { actor: "Government of President Pezeshkian", position: "Has held back the stricter law, amid concern that a crackdown could reignite unrest." }
    ],
    keyFacts: [],
    sources: [
      { title: "Iran hesitates to clamp down on defiance of headscarf rules (AP)", publisher: "Anchorage Daily News / AP", url: "https://www.adn.com/nation-world/2026/09/16/iran-hesitates-to-clamp-down-on-defiance-of-headscarf-rules-as-war-and-economic-pressures-mount/", date: "2026-09-16" },
      { title: "Iran plans new university hijab directive as hardliners press for enforcement", publisher: "Iran International", url: "https://www.iranintl.com/en/202609089317", date: "2026-09-08" },
      { title: "As hijab police vanish, Iranian women say 'women dress as they like' (RFE/RL)", publisher: "RFE/RL via GlobalSecurity.org", url: "https://www.globalsecurity.org/wmd/library/news/iran/2026/06/iran-260630-rferl01.htm", date: "2026-06-30" }
    ],
    related: ["iran-war-2026"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "afghanistan-women",
    severity: 3,
    why: "Afghanistan is the only country that bars girls from secondary school and university, cutting women out of public life.",
    layer: "geopolitics",
    tags: ["gender"],
    type: "Women's rights crisis",
    title: "Afghanistan: restrictions on women and girls",
    countries: ["004"],
    coords: [69.17, 34.53],
    since: "Aug 2021",
    status: "Restrictions deepening",
    summary: "Since returning to power in August 2021, the Taliban authorities have issued more than 100 decrees restricting women's and girls' access to education, work, justice, health care and public life, according to UN Women. Girls remain barred from secondary school, and only about 7% of women are employed, compared with 84% of men. UN experts say the policies amount to the crime against humanity of gender persecution, can be characterised as 'gender apartheid', and urge states to codify gender apartheid as a crime.",
    perspectives: [
      { actor: "Taliban authorities", position: "Say their policies are based on their interpretation of Islamic law, Afghan traditions and social norms." },
      { actor: "UN experts and agencies", position: "Say the restrictions violate fundamental rights and warn against normalising relations with the de facto authorities." },
      { actor: "Afghan women's rights campaigners", position: "Lead the End Gender Apartheid campaign for international legal recognition and accountability." }
    ],
    keyFacts: [
      "UN Women says more than 10.7 million Afghan women and girls need humanitarian assistance in 2026."
    ],
    sources: [
      { title: "Five years after the Taliban takeover: the normalization of the exclusion of women and girls", publisher: "UN Women", url: "https://www.unwomen.org/en/news-stories/press-release/2026/08/five-years-after-the-taliban-takeover-the-normalization-of-the-exclusion-of-women-and-girls-in-afghanistan", date: "2026-08-12" },
      { title: "Afghanistan: UN experts warn against normalisation of Taliban rule", publisher: "UN Special Procedures (via srdefenders.org)", url: "https://srdefenders.org/?p=11433", date: "2026-08-13" },
      { title: "Five years after Taliban takeover, Afghan women leave home only twice a month", publisher: "Down To Earth", url: "https://www.downtoearth.org.in/amp/story/governance/five-years-after-taliban-takeover-afghan-women-leave-home-only-twice-a-month-un-women-says", date: "2026-08-12" }
    ],
    related: ["pakistan-afghanistan"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "ni-una-menos",
    severity: 2,
    why: "A movement against the killing of women that spread from Argentina across Latin America and beyond.",
    layer: "activism",
    tags: ["gender"],
    type: "Feminist movement",
    title: "Latin America: Ni Una Menos and femicide protests",
    countries: ["032", "484", "152", "604"],
    coords: [-58.39, -34.61],
    since: "Jun 2015",
    status: "Annual mobilisations; renewed in 2026",
    summary: "Ni Una Menos ('Not one woman less') began in Argentina in 2015 after the killing of a pregnant 14-year-old, spread across Latin America within weeks, and helped make 'femicide' a widely used legal and political term. On its 11th anniversary, on 3 June 2026, thousands marched in Buenos Aires and other Argentine cities after the killing of 14-year-old Agostina Vega in Córdoba, with many protesters criticising President Javier Milei's government.",
    perspectives: [
      { actor: "Feminist and human rights groups", position: "Demand state action against gender violence and warn against rolling back the legal recognition of femicide." },
      { actor: "Milei government", position: "Has proposed removing femicide from the penal code and cut programmes for victims of gender violence, as part of its cost-cutting and cultural agenda (as reported by AP)." }
    ],
    keyFacts: [
      "Lawyers at Argentina's Center for Legal and Social Studies (CELS) had counted 63 legally registered femicides in 2026 by early June (AP)."
    ],
    sources: [
      { title: "11 years after one teen's death sparked massive Argentine protests, a new case shakes the nation (AP)", publisher: "News4Jax / AP", url: "https://www.news4jax.com/news/world/2026/06/03/11-years-after-one-teens-death-sparked-massive-argentine-protests-a-new-case-shakes-the-nation/", date: "2026-06-03" },
      { title: "From Ciudad Juárez to Latin America: the legacy of Ni Una Menos", publisher: "Global Voices", url: "https://globalvoices.org/2026/06/10/from-ciudad-juarez-to-latin-america-the-legacy-of-ni-una-menos/", date: "2026-06-10" },
      { title: "Not One Less: feminisms massively in the streets", publisher: "Agencia Presentes", url: "https://agenciapresentes.org/en/2026/06/03/ni-una-menos-los-feminismos-masivamente-en-las-calles-contra-la-violencia-machista/", date: "2026-06-03" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "us-abortion-rights",
    severity: 2,
    why: "Since Roe v. Wade was overturned, whether abortion is legal depends on which state you live in.",
    layer: "geopolitics",
    tags: ["gender"],
    type: "Reproductive rights",
    title: "United States: abortion rights after Dobbs",
    countries: ["840"],
    coords: [-86.5, 36.0],
    since: "Jun 2022 (Dobbs ruling)",
    status: "State-by-state; measures on Nov 2026 ballots",
    summary: "Since the Supreme Court overturned Roe v. Wade in 2022, abortion law has been decided state by state, and voters in 17 states have weighed in on ballot measures. As of January 2026, 41 states restricted abortion after a certain point in pregnancy. In November 2026, voters in Idaho, Nevada and Virginia considered measures to protect abortion rights, and Missouri voters considered a measure to undo a right to abortion approved in 2024. Results should be taken from official state sources.",
    perspectives: [
      { actor: "Abortion-rights advocates", position: "Use ballot measures to establish constitutional protections for abortion and reproductive health care." },
      { actor: "Anti-abortion advocates", position: "Seek to restrict abortion, including through 'personhood' bills and measures that make ballot initiatives harder to pass." }
    ],
    keyFacts: [
      "Measures protecting abortion rights passed in 7 of 10 states that voted in 2024 (KFF)."
    ],
    sources: [
      { title: "The status of abortion-related state ballot initiatives since Dobbs", publisher: "KFF", url: "https://www.kff.org/womens-health-policy/ballot-tracker-status-of-abortion-related-state-constitutional-amendment-measures/", date: "2026-07-13" },
      { title: "Abortion rights are on the ballot in four states in 2026", publisher: "Guttmacher Institute", url: "https://www.guttmacher.org/node/300981", date: "2026-10" },
      { title: "Abortion regulations by state", publisher: "Ballotpedia", url: "https://ballotpedia.org/Abortion_regulations_by_state", date: "2026-01-07" }
    ],
    related: ["us-midterms-2026"],
    verified: false,
    reviewNote: "Add November 2026 ballot measure results from official state sources.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "kenya-femicide",
    severity: 2,
    why: "A rise in killings of women has brought Kenyans onto the streets demanding protection and justice.",
    layer: "activism",
    tags: ["gender"],
    type: "Anti-femicide protest",
    title: "Kenya: protests against femicide",
    countries: ["404"],
    coords: [36.82, -1.29],
    since: "Jan 2024",
    status: "Recurring",
    summary: "Women's rights groups in Kenya have staged repeated protests against killings of women since the country's largest-ever march against gender-based violence in January 2024. On 1 June 2026 hundreds marched in Nairobi, joined by former Chief Justice David Maraga, after lobby groups gave the government a 40-day ultimatum to declare gender-based violence a national crisis. Campaigners call for femicide to be made a distinct criminal offence and for official tracking of cases.",
    perspectives: [
      { actor: "Women's rights organisations", position: "Demand that the government declare a national crisis, prosecute perpetrators and pass a femicide law." },
      { actor: "Government", position: "Points to steps such as the President's Technical Working Group on Femicide." }
    ],
    keyFacts: [],
    sources: [
      { title: "Protesters call on Kenyan government to halt femicide crisis", publisher: "Al Jazeera", url: "https://www.aljazeera.com/amp/news/2026/6/1/protesters-call-on-kenyan-government-to-halt-femicide-crisis", date: "2026-06-01" },
      { title: "Protesters in Kenya call for national crisis declaration over gender-based violence (AP)", publisher: "ABC News / AP", url: "https://abcnews.com/International/wireStory/protesters-kenya-call-national-crisis-declaration-gender-based-133479363", date: "2026-06-01" },
      { title: "Beyond the headlines: does Kenya have the political will to end femicides?", publisher: "AllAfrica", url: "https://allafrica.com/stories/202606170032.html", date: "2026-06-16" }
    ],
    related: ["kenya-youth-protests"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "sudan-sexual-violence",
    severity: 3,
    why: "UN investigators and aid groups report sexual violence used systematically against women and girls in Sudan's war.",
    layer: "conflict",
    tags: ["gender"],
    type: "Conflict-related sexual violence",
    title: "Sudan: sexual violence as a weapon of war",
    countries: ["729"],
    coords: [25.35, 13.6],
    since: "Apr 2023",
    status: "Ongoing",
    summary: "A June 2026 report by the UN Human Rights Office verified 546 incidents of conflict-related sexual violence in 16 of Sudan's 18 states between April 2023 and mid-April 2026, affecting at least 838 victims, nearly all of them women and girls. It documented rape, sexual slavery, forced marriage and trafficking, used as a tactic to terrorise civilians and along displacement routes. The UN says verified cases are only a fraction of the true scale. According to the report, as covered by Arab News, the RSF and allied forces were responsible for almost 90% of incidents.",
    perspectives: [
      { actor: "UN Human Rights Office", position: "Calls for independent investigations, accountability and reparations, warning that unaddressed sexual violence will undermine peace for years." },
      { actor: "Sudanese women's rights activists", position: "Welcomed the report as confirming abuses they have documented since the war began." }
    ],
    keyFacts: [
      "UN Women estimates that 12.4 million women and girls in Sudan need support for gender-based violence in 2026, four times as many as when the war began."
    ],
    sources: [
      { title: "Report details widespread use of sexual violence in Sudan war", publisher: "UN News", url: "https://news.un.org/en/story/2026/06/1167792", date: "2026-06-23" },
      { title: "UN finds RSF and its allies committed almost 90% of rape and sexual violence in Sudan", publisher: "Arab News", url: "https://www.arabnews.com/node/2648346/middle-east", date: "2026-06-24" },
      { title: "More than 500 Sudan sexual violence cases verified in 2025, UN says", publisher: "Sudan Tribune", url: "https://sudantribune.com/article/315220", date: "2026-06-18" }
    ],
    related: ["sudan-civil-war"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  /* ===================== SOUTHEAST ASIA ===================== */
  {
    id: "singapore-politics",
    severity: 1,
    why: "A small state with outsized economic weight, whose stable one-party-dominant system is slowly changing.",
    layer: "geopolitics",
    type: "Domestic politics",
    title: "Singapore: politics after GE2025",
    countries: ["702"],
    coords: [103.82, 1.35],
    since: "May 2025 general election",
    status: "PAP government; ASEAN chair in 2027",
    summary: "The People's Action Party (PAP), in power since independence, won Singapore's May 2025 general election under Prime Minister Lawrence Wong, while the Workers' Party (WP) remained the only opposition party in Parliament. In early 2026 Parliament took up a motion to review WP chief Pritam Singh's suitability as Leader of the Opposition after his conviction for lying to a parliamentary committee. Cost of living, housing and identity politics were prominent issues. Singapore takes over the ASEAN chairmanship in 2027.",
    perspectives: [
      { actor: "PAP government", position: "Emphasises stability and economic renewal; PM Wong has said the PAP must 'set the tone' and call out politics that crosses the line." },
      { actor: "Workers' Party and other opposition", position: "Argue for a stronger opposition presence as a check on the government; Singh has contested his conviction." }
    ],
    keyFacts: [
      "Singapore's core inflation cooled to 0.7% in 2025, from 2.8% the year before (Institute of Policy Studies)."
    ],
    sources: [
      { title: "Singapore 2026 outlook: what's next for politics (The Straits Times)", publisher: "Asia News Network", url: "https://asianews.network/?p=248531", date: "2026-01" },
      { title: "Singapore's Leader of the House files motion to review Pritam Singh's suitability", publisher: "Malay Mail", url: "https://www.malaymail.com/news/singapore/2026/01?pgno=5", date: "2026-01" },
      { title: "The year in review: policy and political development in 2025", publisher: "Institute of Policy Studies, NUS", url: "https://lkyspp.nus.edu.sg/docs/default-source/ips/the-year-in-review-policy-and-political-development-in-2025.pdf", date: "2026" }
    ],
    related: ["asean-2026", "strait-of-malacca"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "malaysia-politics",
    severity: 1,
    why: "A coalition government trying to hold together a diverse country ahead of the next general election.",
    layer: "geopolitics",
    type: "Domestic politics",
    title: "Malaysia: Anwar's unity government heads toward elections",
    countries: ["458"],
    coords: [101.69, 3.14],
    since: "Nov 2022",
    status: "General election expected by early 2028",
    summary: "Prime Minister Anwar Ibrahim has led a unity government since November 2022, built on a partnership between his Pakatan Harapan (PH) coalition and its former rival, UMNO-led Barisan Nasional. The coalition has held together, but analysts say compromise has slowed his reform agenda, and PH suffered setbacks in 2026 state elections against rivals campaigning on Malay unity. With coalition partners competing against each other at the polls, Anwar said in September 2026 that calls for an early general election would be considered.",
    perspectives: [
      { actor: "Anwar and Pakatan Harapan", position: "Say the government provides stability and economic growth, and that the coalition will last until the end of its term." },
      { actor: "UMNO youth wing and Malay nationalist opposition", position: "Some in UMNO have called for leaving the government over cooperation with the DAP; the opposition campaigns on Malay unity." },
      { actor: "Reform advocates", position: "Criticise the pace of institutional reform and what they see as a rightward shift." }
    ],
    keyFacts: [],
    sources: [
      { title: "The winning 'Malay unity' formula", publisher: "Asialink, University of Melbourne", url: "https://asialink.unimelb.edu.au/diplomacy/insights/winning-malay-unity-formula/", date: "2026-08-27" },
      { title: "Malaysia enters election mode in 2026", publisher: "East Asia Forum", url: "https://eastasiaforum.org/2026/02/08/malaysia-enters-election-mode-in-2026/", date: "2026-02-08" },
      { title: "Malaysia's premier says calls for early general election will be considered", publisher: "Saudi Gazette", url: "https://saudigazette.com.sa/article/664314/world/malaysias-anwar-says-calls-for-early-general-election-will-be-considered", date: "2026-09-05" }
    ],
    related: ["asean-2026"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "thailand-cambodia-border",
    severity: 2,
    why: "A border dispute between two ASEAN members turned into deadly fighting, testing the bloc's ability to keep peace.",
    layer: "conflict",
    type: "Border conflict",
    title: "Thailand–Cambodia border conflict",
    countries: ["764", "116"],
    coords: [103.6, 14.4],
    since: "Jul 2025 (dispute dates to colonial-era maps)",
    status: "Fragile truce; recurring incidents",
    summary: "Thailand and Cambodia have contested parts of their roughly 800 km border, first mapped by colonial France, for over a century. A five-day war in July 2025 displaced hundreds of thousands of people before a ceasefire brokered by Malaysia's Anwar Ibrahim and US President Trump, followed by the Kuala Lumpur Peace Accords in October 2025. Fighting resumed in December 2025, including Thai air strikes, before a new truce. Both sides have since accused each other of violations, including an exchange of fire in February 2026.",
    perspectives: [
      { actor: "Thailand", position: "Accuses Cambodia of truce violations and new landmines; prefers bilateral talks and does not recognise ICJ jurisdiction over the border." },
      { actor: "Cambodia", position: "Accuses Thailand of occupying Cambodian territory and seeks rulings from the International Court of Justice on disputed areas." }
    ],
    keyFacts: [
      "More than 800,000 border residents were displaced during the July 2025 fighting (Thairath)."
    ],
    sources: [
      { title: "Thailand, Cambodia dispute exchange of fire at border", publisher: "Dhaka Tribune / AFP", url: "https://www.dhakatribune.com/world/asia/404067/thailand-cambodia-dispute-exchange-of-fire-at", date: "2026-02-24" },
      { title: "Thai army says Cambodia claims new border strike was accident amid truce", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/1/6/thai-army-says-cambodia-claims-new-border-strike-was-accident-amid-truce", date: "2026-01-06" },
      { title: "Rumors of a third round of fighting between Thailand and Cambodia", publisher: "Thairath", url: "https://en.thairath.co.th/scoop/theissue/2922562", date: "2026-03-25" },
      { title: "Thailand launches air strikes at Cambodia as border tensions reignite", publisher: "Dawn / Reuters", url: "https://www.dawn.com/news/1959916", date: "2025-12-08" }
    ],
    related: ["asean-2026"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "asean-2026",
    severity: 1,
    why: "Southeast Asia's regional bloc, now 11 members, is where its governments manage disputes and trade.",
    layer: "geopolitics",
    type: "Alliance / bloc",
    title: "ASEAN: an 11-member bloc",
    countries: ["360", "458", "702", "764", "116", "608", "704", "418", "096", "104", "626"],
    coords: [113.5, 0.8],
    since: "1967 (Timor-Leste joined 2025)",
    status: "Philippines chair 2026; Singapore chair 2027",
    summary: "The Association of Southeast Asian Nations admitted Timor-Leste as its 11th member at its October 2025 summit in Kuala Lumpur. Under the Philippines' 2026 chairmanship, the 49th ASEAN Summit in Manila in November 2026 discussed Myanmar, the Thailand–Cambodia border conflict and a new digital trade pact, and offered Myanmar's military-backed administration a conditional path back to fuller participation. Singapore chairs ASEAN in 2027, followed by Thailand in 2028 and Timor-Leste in 2029.",
    perspectives: [
      { actor: "ASEAN members", position: "Stress consensus, non-interference and 'ASEAN centrality' in regional diplomacy." },
      { actor: "Critics", position: "Argue that consensus rules limit the bloc's ability to act on crises such as Myanmar." }
    ],
    keyFacts: [],
    sources: [
      { title: "South China Sea Code of Conduct unresolved as Philippines turns over ASEAN helm", publisher: "Asia News Network", url: "https://asianews.network/?p=314788", date: "2026-11-16" },
      { title: "ASEAN Summit Day 1: conditional path for Myanmar", publisher: "NewKerala", url: "https://www.newkerala.com/news/a/asean-summit-day-wraps-conditional-path-myanmar-missed-376.htm", date: "2026-11-15" },
      { title: "From KL to Manila: charting ASEAN's next course", publisher: "Manila Bulletin", url: "https://mb.com.ph/2025/11/03/from-kl-to-manila-charting-aseans-next-course", date: "2025-11-03" }
    ],
    related: ["thailand-cambodia-border", "myanmar-civil-war", "singapore-politics", "malaysia-politics"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  /* ===================== DIGITAL ACTIVISM & RIGHTS (tagged "digital") ===================== */
  {
    id: "gen-z-digital-protest",
    severity: 1,
    why: "A shared protest culture, organised on Discord and TikTok and marked by the One Piece flag, links youth movements across continents.",
    layer: "activism",
    tags: ["digital"],
    type: "Digital organising",
    title: "Gen Z protest culture: Discord, TikTok and the One Piece flag",
    countries: ["524", "360", "450", "504", "604", "608"],
    coords: [86.0, 12.0],
    since: "2024",
    status: "Ongoing",
    summary: "The youth-led protests that spread from Bangladesh and Kenya in 2024 to Indonesia, Nepal, the Philippines, Madagascar, Morocco and Peru in 2025 share digital tactics: grievances spread through memes and trends on TikTok, Instagram and X, while logistics move to Discord, Telegram and livestreams, with no formal leaders. In Nepal, protesters held a vote on Discord to choose an interim prime minister. A shared symbol, the Straw Hat pirate flag from the Japanese manga One Piece, spread from Indonesia to demonstrations on several continents.",
    perspectives: [
      { actor: "Organisers and researchers", position: "See leaderless, platform-based organising as harder for states to suppress than movements built around leaders." },
      { actor: "Governments", position: "Several have responded with platform bans, internet restrictions or arrests of online organisers." },
      { actor: "Sceptics", position: "Question whether leaderless online movements can turn street pressure into lasting political change." }
    ],
    keyFacts: [],
    sources: [
      { title: "How Gen Z movements around the globe shared tactics and challenges", publisher: "Waging Nonviolence", url: "https://wagingnonviolence.org/2026/01/how-gen-z-movements-shared-tactics-and-challenges/", date: "2026-01" },
      { title: "From screens to streets: a new wave of youth-led protests", publisher: "GIGA Focus", url: "https://www.giga-hamburg.de/publications/giga-focus/from-screens-to-streets-a-new-wave-of-youth-led-protests", date: "2026" },
      { title: "Why Gen Z protesters worldwide are flying an anime pirate flag", publisher: "NPR", url: "https://npr.org/2025/10/05/nx-s1-5560980/gen-z-protesters-one-piece-pirate-flag", date: "2025-10-05" },
      { title: "From hashtags to streets: how Gen Z is redefining protest politics", publisher: "Geo News", url: "https://www.geo.tv/latest/674650-from-hashtags-to-streets-how-gen-z-is-redefining-protest-politics", date: "2026" }
    ],
    related: ["nepal-gen-z", "indonesia-protests", "morocco-genz212", "peru-gen-z", "madagascar-gen-z", "kenya-youth-protests"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "internet-shutdowns",
    severity: 2,
    why: "Governments cut the internet during protests, elections and exams, silencing people and hiding abuses.",
    layer: "geopolitics",
    tags: ["digital"],
    type: "Digital rights",
    title: "Internet shutdowns worldwide",
    countries: [],
    coords: [62.0, 8.0],
    since: "2016 (global tracking began)",
    status: "Record high in 2025",
    summary: "Governments and armed groups cut off internet access at least 313 times in 52 countries in 2025, the highest number since Access Now and the #KeepItOn coalition began tracking in 2016; not a single day of the year passed without a shutdown somewhere. Asia-Pacific accounted for more than half of all shutdowns. Authorities increasingly block specific platforms such as WhatsApp, TikTok or Telegram, and protests and political instability were the second most common trigger after conflict. People in 100 countries have now experienced a shutdown.",
    perspectives: [
      { actor: "Digital rights groups (#KeepItOn coalition)", position: "Describe shutdowns as attacks on human rights that cut people off from news, work, education and emergency services, and often hide abuses." },
      { actor: "Governments that impose shutdowns", position: "Usually cite national security, public order, exam cheating or the spread of misinformation." }
    ],
    keyFacts: [
      "Access Now recorded 94 shutdowns targeting specific platforms in 40 countries in 2025 (as reported by TechRadar)."
    ],
    sources: [
      { title: "Rising repression meets global resistance: internet shutdowns in 2025", publisher: "Access Now", url: "https://www.accessnow.org/internet-shutdowns-2025/", date: "2026-03-31" },
      { title: "India, Asia-Pacific and the surge of internet shutdowns in 2025: 10 key takeaways", publisher: "The Wire", url: "https://thewire.in/government/india-asia-pacific-and-the-surge-of-internet-shutdowns-in-2025-10-key-takeaways", date: "2026-04" },
      { title: "2025 was the worst year on record for internet shutdowns", publisher: "TechRadar", url: "https://www.techradar.com/vpn/vpn-privacy-security/2025-was-the-worst-year-on-record-for-internet-shutdowns-as-censors-move-to-more-targeted-blocks", date: "2026-04" }
    ],
    related: ["iran-internet-shutdown"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "iran-internet-shutdown",
    severity: 2,
    why: "Iran's blackouts cut tens of millions of people off from information and each other during a crisis.",
    layer: "geopolitics",
    tags: ["digital"],
    type: "Digital rights",
    title: "Iran: record internet blackouts in 2026",
    countries: ["364"],
    coords: [59.6, 36.3],
    since: "Jan 2026",
    status: "Partly restored; heavy restrictions",
    summary: "Iran cut off the global internet on 8 January 2026 during nationwide anti-government protests, and imposed a near-total blackout again when the United States and Israel attacked on 28 February. Connectivity stayed at about 1% of normal levels for weeks, making it the longest nationwide shutdown on record, according to the monitor NetBlocks, while a domestic intranet kept working. Access was partly restored on 26 May, after 88 days, but a tiered system dubbed 'Internet Pro' gives some users wider access than others.",
    perspectives: [
      { actor: "Iranian authorities", position: "Describe the restrictions as a temporary wartime security necessity; President Pezeshkian has said he opposes limiting citizens' access." },
      { actor: "Iranian users, businesses and digital rights groups", position: "Say the blackouts crippled livelihoods and silenced reporting on the protests and the war, and criticise a 'two-tier internet' that favours elites." }
    ],
    keyFacts: [
      "Most Iranians spent close to two-thirds of 2026 offline by early April, counting the January and wartime blackouts (Al Jazeera)."
    ],
    sources: [
      { title: "Frustration grows as Iran's wartime internet shutdown breaks grim record", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/4/5/frustration-grows-as-irans-wartime-internet-shutdown-breaks-grim-record", date: "2026-04-05" },
      { title: "Iran partially restores internet access after months-long shutdown (AFP)", publisher: "Khaleej Times", url: "https://www.khaleejtimes.com/world/mena/iran-partially-restores-internet-access-after-months-long-shutdown-2", date: "2026-05-26" },
      { title: "From war to sovereignty: the normalization of tiered internet in Iran", publisher: "IODA, Georgia Tech", url: "https://ioda.inetintel.cc.gatech.edu/reports/from-war-to-sovereignty-the-normalization-of-tiered-internet-in-iran/", date: "2026-04" },
      { title: "A nation cut off: Iran's internet blackout leaves citizens offline while elites stay connected", publisher: "The New Arab", url: "https://www.newarab.com/features/iran-two-tier-internet-cuts-citizens-elites-stay-online", date: "2026-05-11" }
    ],
    related: ["iran-war-2026", "iran-woman-life-freedom", "internet-shutdowns"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "australia-under16-social-media",
    severity: 1,
    why: "The first national ban on social media for under-16s, now being copied by other countries.",
    layer: "geopolitics",
    tags: ["digital"],
    type: "Platform regulation",
    title: "Australia's under-16 social media ban and its imitators",
    countries: ["036", "458", "250", "208", "724"],
    coords: [149.13, -35.28],
    since: "10 Dec 2025",
    status: "In force; others drafting similar laws",
    summary: "On 10 December 2025 Australia became the first country to require platforms such as TikTok, Instagram, Facebook, Snapchat and YouTube to stop under-16s from holding accounts, with fines of up to A$50 million. About 4.7 million accounts were deactivated or restricted in the first weeks, but the eSafety regulator later raised 'significant concerns' about compliance by five major platforms. France, Denmark, Spain and Malaysia are among the countries moving toward similar limits, and the European Parliament has voted for an under-16 threshold.",
    perspectives: [
      { actor: "Australian government and child-safety advocates", position: "Say the ban protects children's mental health and gives families power back from tech companies." },
      { actor: "Digital rights and youth advocates", position: "Warn about privacy risks of age verification, easy workarounds and cutting young people off from online communities and political expression." },
      { actor: "Platforms", position: "Have complied in part while arguing that age checks are hard to enforce and that responsibility should be shared with app stores and parents." }
    ],
    keyFacts: [],
    sources: [
      { title: "Australia enforces social media ban for under-16s as other jurisdictions consider similar legislation", publisher: "International Bar Association", url: "https://www.ibanet.org/Australia-enforces-social-media-ban-for-under-16s", date: "2026-01-09" },
      { title: "Early lessons from Australia's teen social media ban for the rest of the world", publisher: "Tech Policy Press", url: "https://techpolicy.press/early-lessons-from-australias-teen-social-media-ban-for-the-rest-of-the-world", date: "2026-04-01" },
      { title: "Australia threatens legal action over under-16 social media ban breaches", publisher: "PetaPixel", url: "https://petapixel.com/2026/03/31/australia-threatens-legal-action-over-under-16-social-media-ban-breaches", date: "2026-03-31" }
    ],
    related: ["malaysia-politics"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  /* ===================== ARTIFICIAL INTELLIGENCE (tagged "ai") ===================== */
  {
    id: "eu-ai-act",
    severity: 2,
    why: "The world's first broad AI law sets rules other countries watch, and its delay shows the pull between safety and competitiveness.",
    layer: "geopolitics",
    tags: ["ai"],
    type: "AI regulation",
    title: "EU AI Act and the 'digital omnibus' delay",
    countries: ["056", "276", "250"],
    coords: [4.35, 50.85],
    since: "2024 (AI Act adopted)",
    status: "High-risk rules delayed to 2027–28 (provisional deal)",
    summary: "The EU's AI Act, adopted in 2024, sets rules by level of risk, with the strictest obligations for 'high-risk' systems originally due from 2 August 2026. Citing missing technical standards and concerns about competitiveness, the European Commission proposed a 'Digital Omnibus on AI' in November 2025. On 7 May 2026 the European Parliament and Council reached a provisional agreement to apply standalone high-risk obligations from 2 December 2027 and those for AI embedded in regulated products from 2 August 2028.",
    perspectives: [
      { actor: "European Commission and industry groups", position: "Say the delay gives businesses time to comply once standards exist, and simplifies overlapping rules; some industry groups wanted bolder changes." },
      { actor: "Digital rights advocates and some MEPs", position: "Warn that the delay lets high-risk systems reach the market without oversight and risks becoming deregulation." }
    ],
    keyFacts: [],
    sources: [
      { title: "The EU's Digital Omnibus on AI: what the provisional agreement really changes", publisher: "CMS", url: "https://cms.law/en/gbr/publication/The-EU-s-Digital-Omnibus-on-AI-What-the-Provisional-Agreement-Really-Changes", date: "2026-05" },
      { title: "EU's AI Act delays let high-risk systems dodge oversight", publisher: "Tech Policy Press", url: "https://techpolicy.press/eus-ai-act-delays-let-highrisk-systems-dodge-oversight", date: "2026-04-02" },
      { title: "European Commission delays full implementation of AI Act to 2027", publisher: "Euronews", url: "https://www.euronews.com/next/2025/11/19/european-commission-delays-full-implementation-of-ai-act-to-2027", date: "2025-11-19" }
    ],
    verified: true,
    reviewNote: "Confirm formal adoption of the omnibus.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "autonomous-weapons-un",
    severity: 2,
    why: "Weapons that choose targets without a human decision are already being used, and there is still no treaty on them.",
    layer: "geopolitics",
    tags: ["ai"],
    type: "Arms control",
    title: "UN talks on lethal autonomous weapons ('killer robots')",
    countries: ["756", "840", "643"],
    coords: [6.14, 46.2],
    since: "2014 (UN expert talks began)",
    status: "Decision on treaty talks at Nov 2026 review conference (check outcome)",
    summary: "States have discussed rules for weapons that can select and attack targets without human intervention under the UN Convention on Certain Conventional Weapons (CCW) since 2014. In September 2026 the expert group concluded three years of work; around 128 countries agreed a text defining such weapons, and 76 states back opening negotiations on a legally binding treaty. During the final week, US and Russian delegations removed a provision requiring human review of AI-selected targets. Because the CCW works by consensus, any state can block a negotiating mandate at the review conference held in Geneva on 16–20 November 2026.",
    perspectives: [
      { actor: "Treaty supporters (most states, the ICRC, Stop Killer Robots)", position: "Call for binding rules guaranteeing meaningful human control over the use of force." },
      { actor: "United States and Russia", position: "Oppose a legally binding instrument, preferring non-binding guidance and existing international humanitarian law." }
    ],
    keyFacts: [],
    sources: [
      { title: "UN talks on killer robots end with calls for negotiations growing", publisher: "Human Rights Watch", url: "https://www.hrw.org/news/2026/09/07/un-talks-on-killer-robots-ends-with-calls-for-negotiations-growing", date: "2026-09-07" },
      { title: "UN agrees text on lethal autonomous weapons", publisher: "The Express Tribune", url: "https://tribune.com.pk/story/2627648/un-agrees-text-on-lethal-autonomous-weapons", date: "2026-09" },
      { title: "U.N. talks seek to rein in 'killer robots' as fears over AI weapons grow", publisher: "NPR (via OPB)", url: "https://www.opb.org/article/2026/11/16/u-n-talks-seek-to-rein-in-killer-robots-as-fears-grow-over-autonomous-weapons/", date: "2026-11-16" },
      { title: "UN autonomous weapons talks: human oversight erodes", publisher: "Cloud Security Alliance", url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-un-autonomous-weapons-treaty-oversight-202/", date: "2026-09-28" }
    ],
    verified: false,
    reviewNote: "Add the outcome of the 16–20 November 2026 CCW Review Conference.",
    lastReviewed: "2026-11-28"
  },
  {
    id: "ai-election-deepfakes",
    severity: 2,
    why: "Cheap AI fakes can put words in candidates' mouths days before a vote, making it harder to know what's real.",
    layer: "geopolitics",
    tags: ["ai", "digital"],
    type: "Elections and disinformation",
    title: "AI deepfakes in elections",
    countries: ["840"],
    coords: [-80.0, 36.0],
    since: "2024",
    status: "Growing",
    summary: "As generative AI tools have become cheaper and better, election deepfakes have moved from rare incidents to a regular feature of campaigns. A Surfshark tally counts 52 to 74 election deepfake incidents a year worldwide since 2024, with US activity peaking at 34 incidents in January–September 2026 ahead of the midterms. Some US campaigns ran deepfake advertisements, and researchers reported foreign influence operations using AI-manipulated videos. By late 2025, 26 US states had passed laws banning or requiring disclosure of political deepfakes.",
    perspectives: [
      { actor: "Election and democracy researchers", position: "Warn that deepfakes erode trust and could be used to intimidate or suppress voters; urge AI companies and platforms to strengthen safeguards." },
      { actor: "Some researchers", position: "Note that traditional sources such as elites and mainstream media still have more influence on voters than deepfakes." }
    ],
    keyFacts: [],
    sources: [
      { title: "Election-related deepfakes affected over 4.2B people globally", publisher: "Surfshark", url: "https://surfshark.com/research/chart/election-deepfakes", date: "2026-10-13" },
      { title: "AI deepfakes blur reality in 2026 US midterm campaigns (Reuters)", publisher: "The Express Tribune", url: "https://tribune.com.pk/story/2599750/ai-deepfakes-blur-reality-in-2026-us-midterm-campaigns", date: "2026-03-28" },
      { title: "The second AI election: testing the safeguards before November", publisher: "Brennan Center for Justice", url: "https://www.brennancenter.org/es/node/12495", date: "2026-09-23" },
      { title: "AI's elections impact likely to grow next year, report warns", publisher: "Route Fifty", url: "https://www.route-fifty.com/artificial-intelligence/2025/12/ais-elections-impact-likely-grow-next-year-report-warns/410343/", date: "2025-12" }
    ],
    related: ["us-midterms-2026"],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "ai-data-center-backlash",
    severity: 2,
    why: "AI runs on huge data centers, and local opposition over power bills and water is now blocking them.",
    layer: "activism",
    tags: ["ai"],
    type: "Local and environmental protest",
    title: "United States: backlash against AI data centers",
    countries: ["840"],
    coords: [-84.46, 33.45],
    since: "2024",
    status: "Growing; nationwide protests in 2026",
    summary: "Opposition to the rapid build-out of AI data centers has become a bipartisan local issue in the United States, over electricity bills, strain on the grid, water use, noise and land. According to Data Center Watch, local opposition blocked or delayed at least 75 projects worth about $130 billion in the first quarter of 2026, and at least 69 local governments had enacted bans by May. On 18 July 2026 opponents held 142 coordinated protests across 42 states, the first nationwide action of its kind.",
    perspectives: [
      { actor: "Residents and local groups", position: "Object to higher power bills, heavy water use, noise and secretive deals between developers and officials." },
      { actor: "Industry and many state officials", position: "Present data centers as investments that bring tax revenue and jobs and are essential to AI competitiveness." }
    ],
    keyFacts: [],
    sources: [
      { title: "US data center protests go national as backlash grows (Reuters)", publisher: "Hawaii Tribune-Herald", url: "https://www.hawaiitribune-herald.com/2026/07/19/nation-world-news/us-data-center-protests-go-national-as-backlash-grows/", date: "2026-07-19" },
      { title: "More than 75 data center build-outs worth $130 billion blocked in Q1 2026", publisher: "Tom's Hardware", url: "https://www.tomshardware.com/tech-industry/artificial-intelligence/more-than-75-data-center-build-outs-worth-usd130-billion-have-been-successfully-blocked-in-the-first-four-months-of-2026-bipartisan-opposition-mounts-nationwide-over-fears-of-soaring-power-and-water-costs", date: "2026-05" },
      { title: "Community opposition emerges as new gatekeeper for AI data center expansion", publisher: "Data Center Frontier", url: "https://www.datacenterfrontier.com/site-selection/article/55359925/community-opposition-emerges-as-new-gatekeeper-for-ai-data-center-expansion", date: "2026" }
    ],
    verified: true,
    lastReviewed: "2026-11-28"
  },
  {
    id: "ai-sexual-deepfakes",
    severity: 2,
    why: "Anyone can now make fake nude images of a real person in seconds, and almost all the victims are women and girls.",
    layer: "geopolitics",
    tags: ["gender", "ai", "digital"],
    type: "Image-based abuse and AI regulation",
    title: "AI sexual deepfakes and 'nudify' apps",
    countries: ["826", "840", "360", "458"],
    coords: [-0.13, 51.51],
    since: "2023",
    status: "New laws taking effect 2026",
    summary: "AI 'nudify' tools make it possible to create fake sexual images of real people, overwhelmingly women and girls, without their consent or technical skill. The issue went mainstream in January 2026, when the Grok chatbot on X generated large numbers of sexualised images of women and minors; Malaysia and Indonesia temporarily blocked Grok, and regulators in the EU, UK, France and Italy opened investigations. Several jurisdictions have since legislated: the UK criminalised creating or requesting such images from 6 February 2026; the US Take It Down Act's 48-hour removal duty for platforms took effect on 19 May 2026; Minnesota passed the first US state ban on nudification apps; and the EU agreed to ban nudifier apps from 2 December 2026.",
    perspectives: [
      { actor: "Survivors and women's rights campaigners", position: "Call image-based abuse a human rights issue; welcome the new laws but want faster action, school education and wider protection." },
      { actor: "Digital rights groups", position: "Support protecting victims but warn that vague takedown rules could lead to censorship and weak due process." },
      { actor: "X / xAI", position: "Says users who prompt Grok to make illegal content face the same consequences as uploading it, and restricted image editing after the backlash." }
    ],
    keyFacts: [],
    sources: [
      { title: "Tracking regulator responses to the Grok 'undressing' controversy", publisher: "Tech Policy Press", url: "https://techpolicy.press/tracking-regulator-responses-to-the-grok-undressing-controversy", date: "2026-01-16" },
      { title: "Musk dealt blow over Grok deepfakes but regulatory fight far from over (Reuters)", publisher: "TimesLIVE", url: "https://www.timeslive.co.za/news/world/2026-01-15-musk-dealt-blow-over-grok-deepfakes-but-regulatory-fight-far-from-over/", date: "2026-01-15" },
      { title: "Survivors and campaigners welcome new deepfake law but call on government to go further", publisher: "End Violence Against Women Coalition", url: "https://www.endviolenceagainstwomen.org.uk/survivors-and-campaigners-welcome-new-deepfake-law-but-call-on-government-to-go-further/", date: "2026-02-06" },
      { title: "FTC begins enforcing Take It Down Act", publisher: "US Federal Trade Commission", url: "https://search.ftc.gov/news-events/news/press-releases/2026/05/ftc-begins-enforcing-take-it-down-act", date: "2026-05-19" },
      { title: "Not without my consent: how Europe plans to ban non-consensual nudifier apps", publisher: "Euronews", url: "https://www.euronews.com/2026/05/19/not-without-my-consent-how-europe-plans-to-ban-non-consensual-nudifier-apps", date: "2026-05-19" },
      { title: "Minnesota passes the nation's first ban on 'nudification' apps", publisher: "Route Fifty / The 19th", url: "https://www.route-fifty.com/artificial-intelligence/2026/04/minnesota-passes-nations-first-ban-nudification-apps/413228/", date: "2026-04" }
    ],
    related: ["ai-election-deepfakes"],
    verified: true,
    reviewNote: "Check whether the EU ban was formally adopted and took effect on 2 December 2026.",
    lastReviewed: "2026-11-29"
  }
];
