/**
 * GeoWatch - Country Data & Statistics
 * Contains geopolitical data, stability indices, and comprehensive conflict information
 * Last Updated: February 2025
 */

const GeoData = {
    // Stability scores: 0 = most unstable (critical), 100 = most stable (peaceful)
    // Based on various factors: active conflicts, political stability, humanitarian situation
    
    // Comprehensive conflict profiles with detailed information
    conflictProfiles: {
        "UKR": {
            overview: "Full-scale international armed conflict following Russia's invasion in February 2022. The largest war in Europe since WWII, involving conventional warfare, drone strikes, and cyber operations.",
            historicalContext: "Tensions began with Russia's annexation of Crimea in 2014 and support for separatists in Donbas. NATO expansion eastward and Ukraine's European aspirations fueled Russian concerns. The 2022 invasion marked a dramatic escalation.",
            keyActors: [
                { name: "Ukrainian Armed Forces", type: "Government", strength: "900,000+" },
                { name: "Russian Armed Forces", type: "Invader", strength: "600,000+" },
                { name: "Wagner Group/Africa Corps", type: "PMC", strength: "Disbanded/Restructured" },
                { name: "International Legion", type: "Foreign Volunteers", strength: "20,000+" }
            ],
            timeline: [
                { date: "2014-02", event: "Euromaidan Revolution, Russia annexes Crimea" },
                { date: "2014-04", event: "War in Donbas begins" },
                { date: "2022-02-24", event: "Full-scale Russian invasion begins" },
                { date: "2022-09", event: "Ukraine counteroffensive recaptures Kharkiv region" },
                { date: "2023-06", event: "Ukrainian summer counteroffensive" },
                { date: "2024-08", event: "Ukraine's Kursk incursion into Russia" },
                { date: "2025-01", event: "Ongoing positional warfare, peace talks stalled" }
            ],
            humanitarianImpact: {
                casualties: "500,000+ (both sides, estimated)",
                displaced: "6,500,000+ refugees, 5,000,000+ internally displaced",
                affected: "40,000,000+ people",
                infrastructure: "30% of infrastructure damaged or destroyed"
            },
            internationalInvolvement: [
                { actor: "NATO", role: "Military aid, training, intelligence" },
                { actor: "European Union", role: "Sanctions on Russia, financial aid" },
                { actor: "United States", role: "$75B+ in military/economic aid" },
                { actor: "China", role: "Diplomatic support for Russia" },
                { actor: "Belarus", role: "Staging ground for Russian forces" }
            ],
            sanctions: "17,000+ individuals and entities sanctioned. Russia faces comprehensive Western sanctions on finance, energy, technology.",
            peaceProcess: "Multiple failed negotiations. Istanbul talks (2022) collapsed. No active peace process as of 2025. Both sides demand territorial concessions.",
            economicImpact: "Ukraine GDP fell 29% in 2022. Russia faces 5% GDP contraction. Global food and energy price spikes. $750B+ estimated reconstruction cost."
        },
        "PSE": {
            overview: "Intense armed conflict in Gaza following Hamas's October 7, 2023 attack on Israel. One of the deadliest periods in Israeli-Palestinian history with massive civilian casualties.",
            historicalContext: "Conflict rooted in 1948 establishment of Israel and Palestinian displacement (Nakba). Multiple wars, two intifadas, and failed peace processes. Gaza under Hamas control since 2007, under blockade since then.",
            keyActors: [
                { name: "Israel Defense Forces (IDF)", type: "State Military", strength: "170,000 active" },
                { name: "Hamas", type: "Militant/Political", strength: "30,000 fighters" },
                { name: "Palestinian Islamic Jihad", type: "Militant", strength: "10,000 fighters" },
                { name: "Hezbollah", type: "Lebanese Militia", strength: "Regional involvement" }
            ],
            timeline: [
                { date: "1948", event: "Israeli independence, Palestinian Nakba" },
                { date: "1967", event: "Six-Day War, Israeli occupation of Gaza and West Bank" },
                { date: "2007", event: "Hamas takes control of Gaza" },
                { date: "2023-10-07", event: "Hamas attack on Israel, 1,200+ killed" },
                { date: "2023-10-08", event: "Israel declares war, begins Gaza operations" },
                { date: "2024-01", event: "ICJ orders Israel to prevent genocide" },
                { date: "2025-01", event: "Ceasefire negotiations ongoing" }
            ],
            humanitarianImpact: {
                casualties: "45,000+ Palestinians killed, 1,200+ Israelis killed",
                displaced: "2,100,000+ displaced (nearly entire Gaza population)",
                affected: "2,300,000 people in Gaza",
                infrastructure: "70% of Gaza buildings damaged/destroyed"
            },
            internationalInvolvement: [
                { actor: "United States", role: "Military aid to Israel, diplomatic efforts" },
                { actor: "Qatar/Egypt", role: "Ceasefire mediation" },
                { actor: "Iran", role: "Support for Hamas, Hezbollah" },
                { actor: "United Nations", role: "Humanitarian aid, UNRWA" },
                { actor: "ICJ", role: "Genocide case proceedings" }
            ],
            sanctions: "Limited sanctions on settler violence. Hamas designated terrorist organization by US, EU.",
            peaceProcess: "Qatar-Egypt mediated ceasefire talks. Hostage negotiations ongoing. Two-state solution remains nominal goal but increasingly unlikely.",
            economicImpact: "Gaza economy collapsed. Israel tourism down 75%. Regional trade disrupted. $50B+ estimated Gaza reconstruction."
        },
        "SDN": {
            overview: "Civil war between Sudanese Armed Forces (SAF) and Rapid Support Forces (RSF) since April 2023. One of world's worst humanitarian crises with ethnic violence in Darfur.",
            historicalContext: "Long history of civil wars (1955-1972, 1983-2005). South Sudan seceded in 2011. 2019 revolution ousted Omar al-Bashir. 2021 military coup. RSF emerged from Janjaweed militias responsible for Darfur genocide.",
            keyActors: [
                { name: "Sudanese Armed Forces (SAF)", type: "Government Military", strength: "100,000+" },
                { name: "Rapid Support Forces (RSF)", type: "Paramilitary", strength: "100,000+" },
                { name: "Gen. Abdel Fattah al-Burhan", type: "SAF Commander", strength: "De facto leader" },
                { name: "Gen. Mohamed Hamdan Dagalo (Hemedti)", type: "RSF Commander", strength: "Paramilitary leader" }
            ],
            timeline: [
                { date: "2019-04", event: "Revolution ousts Omar al-Bashir" },
                { date: "2021-10", event: "Military coup ends civilian transition" },
                { date: "2023-04-15", event: "Fighting erupts between SAF and RSF" },
                { date: "2023-11", event: "RSF takes control of most of Darfur" },
                { date: "2024-05", event: "SAF counteroffensive in Khartoum" },
                { date: "2025-01", event: "War continues, famine declared" }
            ],
            humanitarianImpact: {
                casualties: "150,000+ killed (estimated)",
                displaced: "8,900,000+ internally displaced, 2,000,000+ refugees",
                affected: "25,000,000+ need humanitarian aid",
                infrastructure: "Famine declared in multiple regions"
            },
            internationalInvolvement: [
                { actor: "UAE", role: "RSF support" },
                { actor: "Egypt", role: "SAF support" },
                { actor: "Saudi Arabia", role: "Mediation attempts" },
                { actor: "United Nations", role: "Humanitarian operations" },
                { actor: "African Union", role: "Diplomatic efforts" }
            ],
            sanctions: "Limited targeted sanctions. Arms embargo largely unenforced.",
            peaceProcess: "Jeddah talks collapsed. No active negotiations. Both sides refuse meaningful dialogue.",
            economicImpact: "Economy collapsed. 70% of population in poverty. Agricultural production devastated. Banking system non-functional."
        },
        "SYR": {
            overview: "Civil war since 2011, now in frozen conflict phase. Assad regime controls most territory after Russian/Iranian intervention. Kurdish forces hold northeast. Rebel enclaves remain.",
            historicalContext: "2011 Arab Spring protests met with brutal crackdown. Civil war drew in regional and global powers. ISIS rose and fell. Russian intervention in 2015 turned tide for Assad.",
            keyActors: [
                { name: "Syrian Arab Army", type: "Government", strength: "100,000+" },
                { name: "Syrian Democratic Forces (SDF)", type: "Kurdish-led", strength: "100,000" },
                { name: "Hayat Tahrir al-Sham (HTS)", type: "Islamist Rebel", strength: "30,000" },
                { name: "Turkish-backed SNA", type: "Rebel Coalition", strength: "50,000+" }
            ],
            timeline: [
                { date: "2011-03", event: "Protests begin, violent crackdown" },
                { date: "2014-06", event: "ISIS declares caliphate" },
                { date: "2015-09", event: "Russian military intervention" },
                { date: "2019-03", event: "ISIS territorial defeat" },
                { date: "2020-03", event: "Russia-Turkey ceasefire in Idlib" },
                { date: "2024-12", event: "Assad regime collapses, rebels take Damascus" }
            ],
            humanitarianImpact: {
                casualties: "500,000+ killed",
                displaced: "5,500,000+ refugees, 6,700,000+ internally displaced",
                affected: "15,300,000 need humanitarian aid",
                infrastructure: "60% of healthcare facilities damaged/destroyed"
            },
            internationalInvolvement: [
                { actor: "Russia", role: "Military intervention, Assad ally" },
                { actor: "Iran", role: "Military support, Hezbollah deployment" },
                { actor: "Turkey", role: "Northern Syria operations, rebel support" },
                { actor: "United States", role: "SDF support, anti-ISIS operations" },
                { actor: "Israel", role: "Strikes on Iranian targets" }
            ],
            sanctions: "Comprehensive US/EU sanctions on Assad regime. Caesar Act sanctions.",
            peaceProcess: "UN-led Geneva process stalled. Astana process (Russia-Turkey-Iran) manages de-escalation zones. No political resolution in sight.",
            economicImpact: "GDP 60% below pre-war levels. Currency collapsed. 90% in poverty. Reconstruction needs $400B+."
        },
        "YEM": {
            overview: "Civil war since 2014 between Houthi rebels and Saudi-led coalition backing government. Ongoing humanitarian catastrophe. Houthis now control northwest including Sanaa.",
            historicalContext: "2011 Arab Spring forced out President Saleh. Houthi movement gained strength. 2014 Houthi takeover of Sanaa. 2015 Saudi-led intervention began. Multiple failed ceasefires.",
            keyActors: [
                { name: "Ansar Allah (Houthis)", type: "Rebel Movement", strength: "200,000+" },
                { name: "Yemeni Government Forces", type: "Internationally recognized", strength: "100,000+" },
                { name: "Southern Transitional Council", type: "Separatist", strength: "50,000+" },
                { name: "Saudi-led Coalition", type: "International", strength: "Regional forces" }
            ],
            timeline: [
                { date: "2011", event: "Arab Spring, Saleh forced out" },
                { date: "2014-09", event: "Houthis capture Sanaa" },
                { date: "2015-03", event: "Saudi-led coalition intervention" },
                { date: "2022-04", event: "UN-brokered truce" },
                { date: "2023-10", event: "Houthi Red Sea attacks begin" },
                { date: "2024-01", event: "US/UK strikes on Houthi targets" }
            ],
            humanitarianImpact: {
                casualties: "377,000+ dead (conflict and humanitarian crisis)",
                displaced: "4,500,000+ internally displaced",
                affected: "21,600,000 need humanitarian aid",
                infrastructure: "World's worst humanitarian crisis"
            },
            internationalInvolvement: [
                { actor: "Saudi Arabia", role: "Coalition leader, airstrikes" },
                { actor: "UAE", role: "Coalition member, STC support" },
                { actor: "Iran", role: "Houthi support, weapons supply" },
                { actor: "United States", role: "Anti-Houthi strikes" },
                { actor: "United Nations", role: "Mediation, humanitarian aid" }
            ],
            sanctions: "Arms embargo on Houthis. Some Houthi leaders sanctioned.",
            peaceProcess: "Saudi-Houthi talks ongoing. UN envoy mediating. No comprehensive settlement.",
            economicImpact: "Economy devastated. Currency collapsed. Severe food insecurity. Red Sea attacks disrupt global shipping."
        },
        "AFG": {
            overview: "Taliban control since August 2021 US withdrawal. Humanitarian emergency with women's rights severely restricted. ISIS-K insurgency continues.",
            historicalContext: "Decades of conflict: Soviet invasion (1979-1989), civil war, Taliban rule (1996-2001), US invasion post-9/11. 20-year US/NATO presence ended with chaotic withdrawal.",
            keyActors: [
                { name: "Taliban (Islamic Emirate)", type: "De facto Government", strength: "80,000+" },
                { name: "ISIS-Khorasan (ISIS-K)", type: "Terrorist", strength: "4,000+" },
                { name: "National Resistance Front", type: "Opposition", strength: "Unknown" },
                { name: "Al-Qaeda", type: "Terrorist (Taliban-aligned)", strength: "Present" }
            ],
            timeline: [
                { date: "2001-10", event: "US invasion begins" },
                { date: "2011-05", event: "Osama bin Laden killed in Pakistan" },
                { date: "2020-02", event: "US-Taliban Doha Agreement" },
                { date: "2021-08-15", event: "Taliban capture Kabul" },
                { date: "2021-08-31", event: "US withdrawal complete" },
                { date: "2022-07", event: "Al-Qaeda leader killed in Kabul" }
            ],
            humanitarianImpact: {
                casualties: "170,000+ killed during US war",
                displaced: "2,800,000+ refugees, 3,400,000+ internally displaced",
                affected: "28,300,000 need humanitarian aid",
                infrastructure: "Healthcare and education systems collapsed"
            },
            internationalInvolvement: [
                { actor: "Pakistan", role: "Historical Taliban support, now strained" },
                { actor: "China", role: "Economic engagement, security concerns" },
                { actor: "Russia", role: "Regional security talks" },
                { actor: "United Nations", role: "Humanitarian aid, women's rights advocacy" },
                { actor: "Qatar", role: "Taliban diplomatic host" }
            ],
            sanctions: "Taliban under UN sanctions. Assets frozen. Aid exemptions for humanitarian work.",
            peaceProcess: "No active peace process. International non-recognition of Taliban government.",
            economicImpact: "Economy contracted 20%+ since 2021. Banking system paralyzed. 97% at risk of poverty. Women banned from work."
        },
        "MMR": {
            overview: "Civil war following February 2021 military coup. Resistance forces control significant territory. Ethnic armed organizations allied with democracy movement.",
            historicalContext: "Decades of military rule. 2010s democratic opening. 2017 Rohingya genocide. 2021 coup reversed democratic gains. Broadest armed resistance in Myanmar's history.",
            keyActors: [
                { name: "State Administration Council (Junta)", type: "Military Government", strength: "350,000" },
                { name: "People's Defence Force (PDF)", type: "Resistance", strength: "65,000+" },
                { name: "Ethnic Armed Organizations", type: "Various", strength: "100,000+" },
                { name: "National Unity Government", type: "Shadow Government", strength: "Political" }
            ],
            timeline: [
                { date: "2021-02-01", event: "Military coup, Aung San Suu Kyi detained" },
                { date: "2021-03", event: "Widespread protests, violent crackdown" },
                { date: "2021-05", event: "People's Defence Force formed" },
                { date: "2023-10", event: "Operation 1027, major resistance offensive" },
                { date: "2024-11", event: "Resistance controls 60%+ of territory" }
            ],
            humanitarianImpact: {
                casualties: "5,500+ killed by junta",
                displaced: "1,200,000+ refugees (including Rohingya), 2,700,000+ internally displaced",
                affected: "18,600,000 need humanitarian aid",
                infrastructure: "Junta airstrikes target civilian areas"
            },
            internationalInvolvement: [
                { actor: "ASEAN", role: "Five-point consensus (unenforced)" },
                { actor: "China", role: "Economic ties with junta, concerned about instability" },
                { actor: "Russia", role: "Arms supplier to junta" },
                { actor: "United States", role: "Sanctions, NUG engagement" },
                { actor: "Thailand", role: "Refugee host, border concerns" }
            ],
            sanctions: "Targeted US/EU sanctions on junta leaders and military companies.",
            peaceProcess: "No credible peace process. Junta refuses meaningful dialogue.",
            economicImpact: "Economy contracted 18% in 2021. Currency collapsed. Banking crisis. Foreign investment fled."
        },
        "SOM": {
            overview: "Ongoing conflict with Al-Shabaab insurgency. Federal government controls limited territory. Clan conflicts and humanitarian crises persist.",
            historicalContext: "State collapsed in 1991 civil war. Al-Shabaab emerged from Islamic Courts Union. African Union mission (AMISOM/ATMIS) provides security. Cyclical droughts cause famines.",
            keyActors: [
                { name: "Federal Government Forces", type: "Government", strength: "20,000" },
                { name: "Al-Shabaab", type: "Terrorist/Insurgent", strength: "7,000-12,000" },
                { name: "ATMIS (African Union)", type: "Peacekeeping", strength: "19,000" },
                { name: "Clan Militias", type: "Various", strength: "Unknown" }
            ],
            timeline: [
                { date: "1991", event: "State collapse, civil war begins" },
                { date: "2006", event: "Islamic Courts Union takes Mogadishu" },
                { date: "2007", event: "AMISOM deployed" },
                { date: "2012", event: "Federal government established" },
                { date: "2022-05", event: "President Mohamud elected, anti-Shabaab offensive" },
                { date: "2024", event: "ATMIS drawdown begins" }
            ],
            humanitarianImpact: {
                casualties: "500,000+ since 1991",
                displaced: "2,900,000+ internally displaced, 800,000+ refugees",
                affected: "8,300,000 need humanitarian aid",
                infrastructure: "Recurrent drought and famine"
            },
            internationalInvolvement: [
                { actor: "African Union", role: "ATMIS peacekeeping mission" },
                { actor: "United States", role: "Airstrikes, special operations" },
                { actor: "Turkey", role: "Military training, largest embassy" },
                { actor: "Ethiopia", role: "Military involvement, tensions over port deal" },
                { actor: "UAE/Qatar", role: "Competing regional influence" }
            ],
            sanctions: "Arms embargo (partially lifted). Al-Shabaab sanctioned as terrorist organization.",
            peaceProcess: "No talks with Al-Shabaab. Government pursuing military solution.",
            economicImpact: "GDP per capita among world's lowest. 70% youth unemployment. Remittances crucial."
        },
        "COD": {
            overview: "Multiple active conflicts in eastern DRC. M23 rebellion backed by Rwanda. Dozens of armed groups operate. Vast mineral resources fuel violence.",
            historicalContext: "Belgian colonial exploitation. Mobutu dictatorship (1965-1997). Two Congo Wars killed millions. Eastern instability never resolved. Conflict minerals (cobalt, coltan) attract armed groups.",
            keyActors: [
                { name: "FARDC (Government Army)", type: "Government", strength: "130,000" },
                { name: "M23 Rebels", type: "Rwanda-backed", strength: "5,000+" },
                { name: "ADF (Allied Democratic Forces)", type: "ISIS-linked", strength: "2,000+" },
                { name: "MONUSCO (UN)", type: "Peacekeeping", strength: "14,000" }
            ],
            timeline: [
                { date: "1996-1997", event: "First Congo War" },
                { date: "1998-2003", event: "Second Congo War (5 million dead)" },
                { date: "2012-2013", event: "M23 rebellion, takes Goma" },
                { date: "2022-10", event: "M23 resurgence begins" },
                { date: "2024", event: "M23 controls significant territory" },
                { date: "2024-12", event: "MONUSCO withdrawal accelerates" }
            ],
            humanitarianImpact: {
                casualties: "Tens of thousands annually",
                displaced: "5,800,000+ internally displaced (largest in Africa)",
                affected: "25,400,000 need humanitarian aid",
                infrastructure: "Minimal state presence in east"
            },
            internationalInvolvement: [
                { actor: "Rwanda", role: "M23 support (denied)" },
                { actor: "Uganda", role: "Joint operations against ADF" },
                { actor: "United Nations", role: "MONUSCO peacekeeping (withdrawing)" },
                { actor: "EAC", role: "Regional force deployment" },
                { actor: "SADC", role: "Regional force deployment" }
            ],
            sanctions: "Arms embargo on non-state groups. Some M23 leaders sanctioned.",
            peaceProcess: "Luanda process (Angola-mediated). Nairobi process. Multiple failed ceasefires.",
            economicImpact: "Vast mineral wealth ($24T estimated). Artisanal mining by armed groups. Cobalt crucial for global EV supply chain."
        },
        "ETH": {
            overview: "Multiple regional conflicts after 2020-2022 Tigray War. Ceasefire holding in Tigray but violence in Amhara and Oromia regions intensifying.",
            historicalContext: "Ancient nation, never colonized. Ethnic federalism since 1991. 2018 reforms under PM Abiy. 2020 Tigray conflict shocked international community. Nobel Peace laureate presiding over mass atrocities.",
            keyActors: [
                { name: "Ethiopian National Defense Force", type: "Government", strength: "150,000+" },
                { name: "Tigray People's Liberation Front", type: "Regional Force", strength: "200,000+ (demobilizing)" },
                { name: "Fano (Amhara)", type: "Militia", strength: "Unknown" },
                { name: "Oromo Liberation Army", type: "Rebel", strength: "Unknown" }
            ],
            timeline: [
                { date: "2018", event: "Abiy Ahmed becomes PM, wins Nobel Peace Prize" },
                { date: "2020-11", event: "Tigray War begins" },
                { date: "2021-06", event: "TPLF recaptures Tigray, advances south" },
                { date: "2022-11", event: "Pretoria ceasefire agreement" },
                { date: "2023", event: "Amhara conflict escalates" },
                { date: "2024", event: "Multiple regional insurgencies" }
            ],
            humanitarianImpact: {
                casualties: "600,000+ in Tigray War alone",
                displaced: "4,200,000+ internally displaced",
                affected: "21,400,000 need food aid",
                infrastructure: "Tigray infrastructure devastated"
            },
            internationalInvolvement: [
                { actor: "Eritrea", role: "Allied with Ethiopia in Tigray War" },
                { actor: "African Union", role: "Pretoria talks mediation" },
                { actor: "United States", role: "Sanctions threat, pressure for ceasefire" },
                { actor: "China", role: "Infrastructure investment" },
                { actor: "UAE/Turkey", role: "Drone sales to Ethiopia" }
            ],
            sanctions: "US suspended Ethiopia from AGOA trade benefits during Tigray War.",
            peaceProcess: "Tigray ceasefire holding. No talks with Amhara Fano or OLA.",
            economicImpact: "Second most populous African nation. 10% GDP growth pre-war. Massive debt distress."
        },
        "HTI": {
            overview: "State collapse with armed gangs controlling 80%+ of Port-au-Prince. Transitional government lacks capacity. International intervention repeatedly discussed.",
            historicalContext: "First free Black republic (1804). Centuries of foreign intervention and dictatorship. 2010 earthquake killed 200,000+. 2021 presidential assassination. Gangs filled power vacuum.",
            keyActors: [
                { name: "Haitian National Police", type: "Government", strength: "9,000 (under-equipped)" },
                { name: "G9 Gang Coalition", type: "Criminal", strength: "Unknown" },
                { name: "G-Pèp Gang Coalition", type: "Criminal", strength: "Unknown" },
                { name: "MSS (Kenya-led)", type: "International", strength: "2,500 planned" }
            ],
            timeline: [
                { date: "2010-01", event: "Devastating earthquake" },
                { date: "2021-07", event: "President Moïse assassinated" },
                { date: "2022", event: "Gang violence escalates dramatically" },
                { date: "2024-02", event: "Gangs attack government buildings" },
                { date: "2024-06", event: "Kenya-led MSS begins deployment" },
                { date: "2025", event: "Transitional council struggles" }
            ],
            humanitarianImpact: {
                casualties: "Thousands killed by gang violence",
                displaced: "350,000+ internally displaced",
                affected: "5,500,000 face acute food insecurity",
                infrastructure: "State functions collapsed"
            },
            internationalInvolvement: [
                { actor: "Kenya", role: "MSS mission leadership" },
                { actor: "United States", role: "Funding, logistics support" },
                { actor: "CARICOM", role: "Regional diplomatic lead" },
                { actor: "United Nations", role: "Political support, previous peacekeeping" },
                { actor: "Dominican Republic", role: "Border security, deportations" }
            ],
            sanctions: "Gang leaders sanctioned. Arms embargo poorly enforced.",
            peaceProcess: "No gang negotiations. Focus on security intervention.",
            economicImpact: "Poorest Western Hemisphere nation. GDP contracted. Port operations disrupted. Mass emigration."
        }
    },
    
    countryData: {
        // CRITICAL ZONES (0-20)
        "UKR": { name: "Ukraine", stability: 8, conflicts: 1, refugees: 6500000, region: "Europe", capital: "Kyiv", population: "43.8M", coords: [49.0, 31.0], conflictType: "International Armed Conflict" },
        "SDN": { name: "Sudan", stability: 5, conflicts: 1, refugees: 8900000, region: "Africa", capital: "Khartoum", population: "46.8M", coords: [15.5, 32.5], conflictType: "Civil War" },
        "SYR": { name: "Syria", stability: 12, conflicts: 1, refugees: 5500000, region: "Middle East", capital: "Damascus", population: "22.1M", coords: [35.0, 38.0], conflictType: "Civil War/Frozen Conflict" },
        "YEM": { name: "Yemen", stability: 10, conflicts: 1, refugees: 4500000, region: "Middle East", capital: "Sanaa", population: "33.7M", coords: [15.5, 48.0], conflictType: "Civil War" },
        "AFG": { name: "Afghanistan", stability: 15, conflicts: 1, refugees: 2800000, region: "Asia", capital: "Kabul", population: "41.1M", coords: [33.9, 67.7], conflictType: "Insurgency/State Collapse" },
        "MMR": { name: "Myanmar", stability: 12, conflicts: 1, refugees: 1200000, region: "Asia", capital: "Naypyidaw", population: "54.8M", coords: [21.9, 96.0], conflictType: "Civil War" },
        "SOM": { name: "Somalia", stability: 14, conflicts: 1, refugees: 2900000, region: "Africa", capital: "Mogadishu", population: "18.1M", coords: [5.2, 46.2], conflictType: "Insurgency/Terrorism" },
        "PSE": { name: "Palestine", stability: 4, conflicts: 1, refugees: 2100000, region: "Middle East", capital: "Ramallah", population: "5.4M", coords: [31.9, 35.2], conflictType: "International Armed Conflict" },
        "HTI": { name: "Haiti", stability: 8, conflicts: 1, refugees: 350000, region: "Americas", capital: "Port-au-Prince", population: "11.6M", coords: [19.0, -72.3], conflictType: "State Collapse/Gang Violence" },
        
        // HIGH RISK (21-40)
        "IRQ": { name: "Iraq", stability: 32, conflicts: 0, refugees: 250000, region: "Middle East", capital: "Baghdad", population: "44.5M", coords: [33.2, 43.7], conflictType: "Post-Conflict Instability" },
        "LBY": { name: "Libya", stability: 25, conflicts: 1, refugees: 450000, region: "Africa", capital: "Tripoli", population: "7.0M", coords: [26.3, 17.2], conflictType: "Frozen Conflict/Divided State" },
        "COD": { name: "DR Congo", stability: 20, conflicts: 1, refugees: 5800000, region: "Africa", capital: "Kinshasa", population: "99.0M", coords: [-4.0, 21.8], conflictType: "Multiple Armed Conflicts" },
        "ETH": { name: "Ethiopia", stability: 25, conflicts: 1, refugees: 4200000, region: "Africa", capital: "Addis Ababa", population: "123.4M", coords: [9.1, 40.5], conflictType: "Multiple Regional Conflicts" },
        "NGA": { name: "Nigeria", stability: 32, conflicts: 1, refugees: 3200000, region: "Africa", capital: "Abuja", population: "223.8M", coords: [9.1, 8.7], conflictType: "Insurgency/Communal Violence" },
        "VEN": { name: "Venezuela", stability: 35, conflicts: 0, refugees: 7700000, region: "Americas", capital: "Caracas", population: "28.4M", coords: [6.4, -66.6], conflictType: "Political Crisis" },
        "PAK": { name: "Pakistan", stability: 34, conflicts: 1, refugees: 1500000, region: "Asia", capital: "Islamabad", population: "235.8M", coords: [30.4, 69.3], conflictType: "Terrorism/Insurgency" },
        "MLI": { name: "Mali", stability: 22, conflicts: 1, refugees: 420000, region: "Africa", capital: "Bamako", population: "22.6M", coords: [17.6, -4.0], conflictType: "Insurgency/Terrorism" },
        "BFA": { name: "Burkina Faso", stability: 20, conflicts: 1, refugees: 2100000, region: "Africa", capital: "Ouagadougou", population: "22.5M", coords: [12.2, -1.6], conflictType: "Insurgency/Terrorism" },
        "NER": { name: "Niger", stability: 28, conflicts: 1, refugees: 350000, region: "Africa", capital: "Niamey", population: "26.2M", coords: [17.6, 8.1], conflictType: "Insurgency/Political Instability" },
        "CAF": { name: "Central African Republic", stability: 21, conflicts: 1, refugees: 750000, region: "Africa", capital: "Bangui", population: "5.5M", coords: [6.6, 20.9], conflictType: "Civil War" },
        "SSD": { name: "South Sudan", stability: 19, conflicts: 1, refugees: 2300000, region: "Africa", capital: "Juba", population: "11.4M", coords: [7.9, 29.9], conflictType: "Civil War/Ethnic Violence" },
        "LBN": { name: "Lebanon", stability: 28, conflicts: 1, refugees: 1500000, region: "Middle East", capital: "Beirut", population: "5.3M", coords: [33.9, 35.9], conflictType: "Political Crisis/Border Conflict" },
        "PRK": { name: "North Korea", stability: 40, conflicts: 0, refugees: 1000, region: "Asia", capital: "Pyongyang", population: "26.1M", coords: [40.3, 127.5], conflictType: "Authoritarian State/Frozen Conflict" },
        "TCD": { name: "Chad", stability: 30, conflicts: 1, refugees: 600000, region: "Africa", capital: "N'Djamena", population: "18.3M", coords: [15.4, 18.7], conflictType: "Political Instability/Spillover" },
        "CMR": { name: "Cameroon", stability: 35, conflicts: 1, refugees: 1000000, region: "Africa", capital: "Yaoundé", population: "28.6M", coords: [7.4, 12.4], conflictType: "Separatist Conflict" },
        "MOZ": { name: "Mozambique", stability: 32, conflicts: 1, refugees: 100000, region: "Africa", capital: "Maputo", population: "33.9M", coords: [-18.7, 35.5], conflictType: "Islamist Insurgency" },
        "ECU": { name: "Ecuador", stability: 38, conflicts: 1, refugees: 500000, region: "Americas", capital: "Quito", population: "18.2M", coords: [-1.8, -78.2], conflictType: "Organized Crime/State of Emergency" },
        
        // MODERATE RISK (41-60)
        "RUS": { name: "Russia", stability: 42, conflicts: 1, refugees: 50000, region: "Europe", capital: "Moscow", population: "144.2M", coords: [61.5, 105.3], conflictType: "Authoritarian State/War Initiator" },
        "IRN": { name: "Iran", stability: 42, conflicts: 0, refugees: 150000, region: "Middle East", capital: "Tehran", population: "87.6M", coords: [32.4, 53.7], conflictType: "Regional Tensions/Internal Unrest" },
        "TUR": { name: "Turkey", stability: 52, conflicts: 0, refugees: 3600000, region: "Middle East", capital: "Ankara", population: "85.3M", coords: [39.0, 35.2], conflictType: "Kurdish Conflict/Regional Involvement" },
        "EGY": { name: "Egypt", stability: 50, conflicts: 0, refugees: 450000, region: "Africa", capital: "Cairo", population: "109.3M", coords: [26.8, 30.8], conflictType: "Authoritarian State/Sinai Insurgency" },
        "CHN": { name: "China", stability: 55, conflicts: 0, refugees: 5000, region: "Asia", capital: "Beijing", population: "1.4B", coords: [35.9, 104.2], conflictType: "Authoritarian State/Regional Tensions" },
        "IND": { name: "India", stability: 52, conflicts: 0, refugees: 200000, region: "Asia", capital: "New Delhi", population: "1.4B", coords: [20.6, 79.0], conflictType: "Kashmir Conflict/Communal Tensions" },
        "BGD": { name: "Bangladesh", stability: 45, conflicts: 0, refugees: 920000, region: "Asia", capital: "Dhaka", population: "172.9M", coords: [23.7, 90.4], conflictType: "Political Instability" },
        "PHL": { name: "Philippines", stability: 50, conflicts: 0, refugees: 50000, region: "Asia", capital: "Manila", population: "117.3M", coords: [12.9, 121.8], conflictType: "Low-Level Insurgency" },
        "THA": { name: "Thailand", stability: 55, conflicts: 0, refugees: 90000, region: "Asia", capital: "Bangkok", population: "71.7M", coords: [15.9, 100.9], conflictType: "Southern Insurgency" },
        "COL": { name: "Colombia", stability: 48, conflicts: 0, refugees: 1900000, region: "Americas", capital: "Bogotá", population: "52.2M", coords: [4.6, -74.3], conflictType: "Post-Conflict/Residual Violence" },
        "MEX": { name: "Mexico", stability: 44, conflicts: 0, refugees: 120000, region: "Americas", capital: "Mexico City", population: "128.9M", coords: [23.6, -102.6], conflictType: "Organized Crime/Cartel Violence" },
        "ZAF": { name: "South Africa", stability: 52, conflicts: 0, refugees: 250000, region: "Africa", capital: "Pretoria", population: "60.4M", coords: [-30.6, 22.9], conflictType: "High Crime/Political Tensions" },
        "KEN": { name: "Kenya", stability: 54, conflicts: 0, refugees: 580000, region: "Africa", capital: "Nairobi", population: "54.0M", coords: [0.0, 38.0], conflictType: "Terrorism Threat/Political Tensions" },
        "UGA": { name: "Uganda", stability: 50, conflicts: 0, refugees: 1500000, region: "Africa", capital: "Kampala", population: "47.2M", coords: [1.4, 32.3], conflictType: "Authoritarian Drift/Regional Involvement" },
        "ISR": { name: "Israel", stability: 35, conflicts: 1, refugees: 0, region: "Middle East", capital: "Jerusalem", population: "9.8M", coords: [31.0, 34.9], conflictType: "Active Conflict/Occupation" },
        "SAU": { name: "Saudi Arabia", stability: 56, conflicts: 0, refugees: 300000, region: "Middle East", capital: "Riyadh", population: "36.4M", coords: [23.9, 45.1], conflictType: "Authoritarian State/Regional Power" },
        "ARE": { name: "UAE", stability: 75, conflicts: 0, refugees: 100000, region: "Middle East", capital: "Abu Dhabi", population: "10.0M", coords: [23.4, 53.8] },
        "TWN": { name: "Taiwan", stability: 60, conflicts: 0, refugees: 1000, region: "Asia", capital: "Taipei", population: "23.9M", coords: [23.5, 121.0], conflictType: "China Tensions/Sovereignty Dispute" },
        "GEO": { name: "Georgia", stability: 48, conflicts: 0, refugees: 300000, region: "Europe", capital: "Tbilisi", population: "3.7M", coords: [42.3, 43.4], conflictType: "Frozen Conflicts/Political Crisis" },
        "ARM": { name: "Armenia", stability: 45, conflicts: 0, refugees: 120000, region: "Europe", capital: "Yerevan", population: "2.8M", coords: [40.1, 45.0], conflictType: "Post-War Instability" },
        "AZE": { name: "Azerbaijan", stability: 52, conflicts: 0, refugees: 650000, region: "Europe", capital: "Baku", population: "10.4M", coords: [40.1, 47.6], conflictType: "Post-War/Authoritarian" },
        "BLR": { name: "Belarus", stability: 38, conflicts: 0, refugees: 15000, region: "Europe", capital: "Minsk", population: "9.2M", coords: [53.7, 27.9], conflictType: "Authoritarian State/Russia Ally" },
        "MDA": { name: "Moldova", stability: 50, conflicts: 0, refugees: 100000, region: "Europe", capital: "Chișinău", population: "2.5M", coords: [47.4, 28.4], conflictType: "Frozen Conflict (Transnistria)/Russia Pressure" },
        
        // STABLE (61-80)
        "USA": { name: "United States", stability: 68, conflicts: 0, refugees: 350000, region: "Americas", capital: "Washington D.C.", population: "339.9M", coords: [37.1, -95.7] },
        "GBR": { name: "United Kingdom", stability: 78, conflicts: 0, refugees: 180000, region: "Europe", capital: "London", population: "67.7M", coords: [55.4, -3.4] },
        "FRA": { name: "France", stability: 72, conflicts: 0, refugees: 550000, region: "Europe", capital: "Paris", population: "68.0M", coords: [46.2, 2.2] },
        "DEU": { name: "Germany", stability: 78, conflicts: 0, refugees: 2200000, region: "Europe", capital: "Berlin", population: "84.5M", coords: [51.2, 10.5] },
        "ITA": { name: "Italy", stability: 74, conflicts: 0, refugees: 350000, region: "Europe", capital: "Rome", population: "58.9M", coords: [41.9, 12.6] },
        "ESP": { name: "Spain", stability: 76, conflicts: 0, refugees: 230000, region: "Europe", capital: "Madrid", population: "47.9M", coords: [40.5, -3.7] },
        "POL": { name: "Poland", stability: 72, conflicts: 0, refugees: 1500000, region: "Europe", capital: "Warsaw", population: "36.8M", coords: [51.9, 19.1] },
        "CAN": { name: "Canada", stability: 85, conflicts: 0, refugees: 200000, region: "Americas", capital: "Ottawa", population: "40.5M", coords: [56.1, -106.3] },
        "AUS": { name: "Australia", stability: 86, conflicts: 0, refugees: 70000, region: "Oceania", capital: "Canberra", population: "26.4M", coords: [-25.3, 133.8] },
        "JPN": { name: "Japan", stability: 85, conflicts: 0, refugees: 5000, region: "Asia", capital: "Tokyo", population: "124.5M", coords: [36.2, 138.3] },
        "KOR": { name: "South Korea", stability: 72, conflicts: 0, refugees: 5000, region: "Asia", capital: "Seoul", population: "51.7M", coords: [35.9, 128.0] },
        "BRA": { name: "Brazil", stability: 62, conflicts: 0, refugees: 450000, region: "Americas", capital: "Brasília", population: "216.4M", coords: [-14.2, -51.9] },
        "ARG": { name: "Argentina", stability: 62, conflicts: 0, refugees: 200000, region: "Americas", capital: "Buenos Aires", population: "46.2M", coords: [-38.4, -63.6] },
        "CHL": { name: "Chile", stability: 70, conflicts: 0, refugees: 250000, region: "Americas", capital: "Santiago", population: "19.6M", coords: [-35.7, -71.5] },
        "NLD": { name: "Netherlands", stability: 85, conflicts: 0, refugees: 120000, region: "Europe", capital: "Amsterdam", population: "17.9M", coords: [52.1, 5.3] },
        "BEL": { name: "Belgium", stability: 82, conflicts: 0, refugees: 100000, region: "Europe", capital: "Brussels", population: "11.7M", coords: [50.5, 4.5] },
        "SWE": { name: "Sweden", stability: 80, conflicts: 0, refugees: 250000, region: "Europe", capital: "Stockholm", population: "10.6M", coords: [60.1, 18.6] },
        "NOR": { name: "Norway", stability: 92, conflicts: 0, refugees: 80000, region: "Europe", capital: "Oslo", population: "5.5M", coords: [60.5, 8.5] },
        "DNK": { name: "Denmark", stability: 90, conflicts: 0, refugees: 50000, region: "Europe", capital: "Copenhagen", population: "5.9M", coords: [56.3, 9.5] },
        "FIN": { name: "Finland", stability: 88, conflicts: 0, refugees: 60000, region: "Europe", capital: "Helsinki", population: "5.5M", coords: [61.9, 25.7] },
        "CHE": { name: "Switzerland", stability: 95, conflicts: 0, refugees: 120000, region: "Europe", capital: "Bern", population: "8.8M", coords: [46.8, 8.2] },
        "AUT": { name: "Austria", stability: 86, conflicts: 0, refugees: 150000, region: "Europe", capital: "Vienna", population: "9.1M", coords: [47.5, 14.6] },
        "PRT": { name: "Portugal", stability: 82, conflicts: 0, refugees: 30000, region: "Europe", capital: "Lisbon", population: "10.4M", coords: [39.4, -8.2] },
        "GRC": { name: "Greece", stability: 70, conflicts: 0, refugees: 120000, region: "Europe", capital: "Athens", population: "10.3M", coords: [39.1, 21.8] },
        "CZE": { name: "Czech Republic", stability: 80, conflicts: 0, refugees: 500000, region: "Europe", capital: "Prague", population: "10.5M", coords: [49.8, 15.5] },
        "ROU": { name: "Romania", stability: 72, conflicts: 0, refugees: 150000, region: "Europe", capital: "Bucharest", population: "19.0M", coords: [45.9, 25.0] },
        "HUN": { name: "Hungary", stability: 68, conflicts: 0, refugees: 50000, region: "Europe", capital: "Budapest", population: "9.6M", coords: [47.2, 19.5] },
        "IRL": { name: "Ireland", stability: 88, conflicts: 0, refugees: 25000, region: "Europe", capital: "Dublin", population: "5.1M", coords: [53.1, -8.0] },
        "NZL": { name: "New Zealand", stability: 90, conflicts: 0, refugees: 10000, region: "Oceania", capital: "Wellington", population: "5.2M", coords: [-40.9, 174.9] },
        "SGP": { name: "Singapore", stability: 92, conflicts: 0, refugees: 1000, region: "Asia", capital: "Singapore", population: "6.0M", coords: [1.4, 103.8] },
        "MYS": { name: "Malaysia", stability: 70, conflicts: 0, refugees: 180000, region: "Asia", capital: "Kuala Lumpur", population: "34.3M", coords: [4.2, 101.9] },
        "IDN": { name: "Indonesia", stability: 64, conflicts: 0, refugees: 15000, region: "Asia", capital: "Jakarta", population: "277.5M", coords: [-0.8, 113.9] },
        "VNM": { name: "Vietnam", stability: 68, conflicts: 0, refugees: 5000, region: "Asia", capital: "Hanoi", population: "100.3M", coords: [14.1, 108.3] },
        "QAT": { name: "Qatar", stability: 78, conflicts: 0, refugees: 5000, region: "Middle East", capital: "Doha", population: "2.7M", coords: [25.4, 51.2] },
        "KWT": { name: "Kuwait", stability: 76, conflicts: 0, refugees: 150000, region: "Middle East", capital: "Kuwait City", population: "4.3M", coords: [29.3, 47.5] },
        "OMN": { name: "Oman", stability: 80, conflicts: 0, refugees: 5000, region: "Middle East", capital: "Muscat", population: "4.6M", coords: [21.5, 56.0] },
        "JOR": { name: "Jordan", stability: 58, conflicts: 0, refugees: 750000, region: "Middle East", capital: "Amman", population: "11.3M", coords: [30.6, 36.2] },
        "MAR": { name: "Morocco", stability: 66, conflicts: 0, refugees: 10000, region: "Africa", capital: "Rabat", population: "37.5M", coords: [31.8, -7.1] },
        "TUN": { name: "Tunisia", stability: 55, conflicts: 0, refugees: 80000, region: "Africa", capital: "Tunis", population: "12.4M", coords: [33.9, 9.5] },
        "DZA": { name: "Algeria", stability: 54, conflicts: 0, refugees: 100000, region: "Africa", capital: "Algiers", population: "45.6M", coords: [28.0, 1.7] },
        "GHA": { name: "Ghana", stability: 68, conflicts: 0, refugees: 15000, region: "Africa", capital: "Accra", population: "34.1M", coords: [7.9, -1.0] },
        "SEN": { name: "Senegal", stability: 65, conflicts: 0, refugees: 25000, region: "Africa", capital: "Dakar", population: "17.9M", coords: [14.5, -14.5] },
        "CIV": { name: "Ivory Coast", stability: 58, conflicts: 0, refugees: 30000, region: "Africa", capital: "Yamoussoukro", population: "28.9M", coords: [7.5, -5.5] },
        "TZA": { name: "Tanzania", stability: 62, conflicts: 0, refugees: 250000, region: "Africa", capital: "Dodoma", population: "65.5M", coords: [-6.4, 34.9] },
        "RWA": { name: "Rwanda", stability: 64, conflicts: 0, refugees: 130000, region: "Africa", capital: "Kigali", population: "14.1M", coords: [-1.9, 29.9] },
        "AGO": { name: "Angola", stability: 52, conflicts: 0, refugees: 80000, region: "Africa", capital: "Luanda", population: "36.7M", coords: [-11.2, 17.9] },
        "ZWE": { name: "Zimbabwe", stability: 45, conflicts: 0, refugees: 20000, region: "Africa", capital: "Harare", population: "16.3M", coords: [-19.0, 29.2] },
        "ZMB": { name: "Zambia", stability: 60, conflicts: 0, refugees: 100000, region: "Africa", capital: "Lusaka", population: "20.6M", coords: [-13.1, 27.9] },
        "BWA": { name: "Botswana", stability: 75, conflicts: 0, refugees: 5000, region: "Africa", capital: "Gaborone", population: "2.6M", coords: [-22.3, 24.7] },
        "NAM": { name: "Namibia", stability: 72, conflicts: 0, refugees: 5000, region: "Africa", capital: "Windhoek", population: "2.6M", coords: [-22.6, 17.1] },
        "PER": { name: "Peru", stability: 52, conflicts: 0, refugees: 1500000, region: "Americas", capital: "Lima", population: "34.0M", coords: [-9.2, -75.0] },
        "BOL": { name: "Bolivia", stability: 55, conflicts: 0, refugees: 10000, region: "Americas", capital: "Sucre", population: "12.4M", coords: [-16.3, -63.6] },
        "PRY": { name: "Paraguay", stability: 62, conflicts: 0, refugees: 5000, region: "Americas", capital: "Asunción", population: "6.9M", coords: [-23.4, -58.4] },
        "URY": { name: "Uruguay", stability: 80, conflicts: 0, refugees: 25000, region: "Americas", capital: "Montevideo", population: "3.4M", coords: [-32.5, -55.8] },
        "CRI": { name: "Costa Rica", stability: 78, conflicts: 0, refugees: 250000, region: "Americas", capital: "San José", population: "5.2M", coords: [9.7, -83.8] },
        "PAN": { name: "Panama", stability: 68, conflicts: 0, refugees: 150000, region: "Americas", capital: "Panama City", population: "4.5M", coords: [8.5, -80.8] },
        "NIC": { name: "Nicaragua", stability: 40, conflicts: 0, refugees: 200000, region: "Americas", capital: "Managua", population: "7.0M", coords: [12.9, -85.2] },
        "HND": { name: "Honduras", stability: 45, conflicts: 0, refugees: 250000, region: "Americas", capital: "Tegucigalpa", population: "10.4M", coords: [15.2, -86.2] },
        "GTM": { name: "Guatemala", stability: 48, conflicts: 0, refugees: 100000, region: "Americas", capital: "Guatemala City", population: "18.1M", coords: [15.8, -90.2] },
        "SLV": { name: "El Salvador", stability: 55, conflicts: 0, refugees: 100000, region: "Americas", capital: "San Salvador", population: "6.4M", coords: [13.8, -88.9] },
        "CUB": { name: "Cuba", stability: 48, conflicts: 0, refugees: 250000, region: "Americas", capital: "Havana", population: "11.1M", coords: [21.5, -77.8] },
        "DOM": { name: "Dominican Republic", stability: 65, conflicts: 0, refugees: 500000, region: "Americas", capital: "Santo Domingo", population: "11.3M", coords: [18.7, -70.2] },
        "JAM": { name: "Jamaica", stability: 58, conflicts: 0, refugees: 5000, region: "Americas", capital: "Kingston", population: "2.8M", coords: [18.1, -77.3] },
        "TTO": { name: "Trinidad and Tobago", stability: 68, conflicts: 0, refugees: 25000, region: "Americas", capital: "Port of Spain", population: "1.5M", coords: [10.7, -61.2] },
        "KAZ": { name: "Kazakhstan", stability: 60, conflicts: 0, refugees: 5000, region: "Asia", capital: "Astana", population: "19.8M", coords: [48.0, 68.0] },
        "UZB": { name: "Uzbekistan", stability: 55, conflicts: 0, refugees: 5000, region: "Asia", capital: "Tashkent", population: "35.6M", coords: [41.4, 64.6] },
        "TKM": { name: "Turkmenistan", stability: 52, conflicts: 0, refugees: 5000, region: "Asia", capital: "Ashgabat", population: "6.5M", coords: [38.9, 59.6] },
        "TJK": { name: "Tajikistan", stability: 48, conflicts: 0, refugees: 5000, region: "Asia", capital: "Dushanbe", population: "10.1M", coords: [38.9, 71.3] },
        "KGZ": { name: "Kyrgyzstan", stability: 52, conflicts: 0, refugees: 5000, region: "Asia", capital: "Bishkek", population: "7.0M", coords: [41.2, 74.8] },
        "MNG": { name: "Mongolia", stability: 72, conflicts: 0, refugees: 1000, region: "Asia", capital: "Ulaanbaatar", population: "3.4M", coords: [46.9, 103.8] },
        "NPL": { name: "Nepal", stability: 55, conflicts: 0, refugees: 25000, region: "Asia", capital: "Kathmandu", population: "30.9M", coords: [28.4, 84.1] },
        "LKA": { name: "Sri Lanka", stability: 52, conflicts: 0, refugees: 50000, region: "Asia", capital: "Sri Jayawardenepura Kotte", population: "22.2M", coords: [7.9, 80.8] },
        "LAO": { name: "Laos", stability: 62, conflicts: 0, refugees: 5000, region: "Asia", capital: "Vientiane", population: "7.6M", coords: [19.9, 102.5] },
        "KHM": { name: "Cambodia", stability: 55, conflicts: 0, refugees: 5000, region: "Asia", capital: "Phnom Penh", population: "17.0M", coords: [12.6, 105.0] },
        "BRN": { name: "Brunei", stability: 80, conflicts: 0, refugees: 0, region: "Asia", capital: "Bandar Seri Begawan", population: "0.4M", coords: [4.9, 114.9] },
        "ERI": { name: "Eritrea", stability: 35, conflicts: 0, refugees: 580000, region: "Africa", capital: "Asmara", population: "3.7M", coords: [15.2, 39.8], conflictType: "Authoritarian State/Regional Involvement" },
        
        // Additional European Countries
        "SVK": { name: "Slovakia", stability: 72, conflicts: 0, refugees: 10000, region: "Europe", capital: "Bratislava", population: "5.4M", coords: [48.7, 19.7] },
        "SVN": { name: "Slovenia", stability: 78, conflicts: 0, refugees: 5000, region: "Europe", capital: "Ljubljana", population: "2.1M", coords: [46.2, 14.8] },
        "HRV": { name: "Croatia", stability: 75, conflicts: 0, refugees: 15000, region: "Europe", capital: "Zagreb", population: "3.9M", coords: [45.1, 15.2] },
        "BGR": { name: "Bulgaria", stability: 68, conflicts: 0, refugees: 20000, region: "Europe", capital: "Sofia", population: "6.5M", coords: [42.7, 25.5] },
        "LTU": { name: "Lithuania", stability: 76, conflicts: 0, refugees: 80000, region: "Europe", capital: "Vilnius", population: "2.8M", coords: [55.2, 24.0] },
        "LVA": { name: "Latvia", stability: 74, conflicts: 0, refugees: 45000, region: "Europe", capital: "Riga", population: "1.9M", coords: [56.9, 24.1] },
        "EST": { name: "Estonia", stability: 80, conflicts: 0, refugees: 65000, region: "Europe", capital: "Tallinn", population: "1.4M", coords: [58.6, 25.0] },
        "CYP": { name: "Cyprus", stability: 70, conflicts: 0, refugees: 20000, region: "Europe", capital: "Nicosia", population: "1.3M", coords: [35.1, 33.4] },
        "MLT": { name: "Malta", stability: 85, conflicts: 0, refugees: 5000, region: "Europe", capital: "Valletta", population: "0.5M", coords: [35.9, 14.4] },
        "LUX": { name: "Luxembourg", stability: 92, conflicts: 0, refugees: 5000, region: "Europe", capital: "Luxembourg City", population: "0.7M", coords: [49.8, 6.1] },
        "ISL": { name: "Iceland", stability: 95, conflicts: 0, refugees: 1000, region: "Europe", capital: "Reykjavik", population: "0.4M", coords: [64.1, -18.1] },
        "SRB": { name: "Serbia", stability: 58, conflicts: 0, refugees: 30000, region: "Europe", capital: "Belgrade", population: "6.7M", coords: [44.0, 21.0] },
        "BIH": { name: "Bosnia and Herzegovina", stability: 55, conflicts: 0, refugees: 5000, region: "Europe", capital: "Sarajevo", population: "3.2M", coords: [43.9, 17.7] },
        "ALB": { name: "Albania", stability: 60, conflicts: 0, refugees: 2000, region: "Europe", capital: "Tirana", population: "2.8M", coords: [41.2, 20.2] },
        "MKD": { name: "North Macedonia", stability: 62, conflicts: 0, refugees: 5000, region: "Europe", capital: "Skopje", population: "2.1M", coords: [41.5, 21.7] },
        "MNE": { name: "Montenegro", stability: 65, conflicts: 0, refugees: 2000, region: "Europe", capital: "Podgorica", population: "0.6M", coords: [42.7, 19.4] },
        
        // Additional African Countries  
        "DRC": { name: "DR Congo", stability: 20, conflicts: 1, refugees: 5800000, region: "Africa", capital: "Kinshasa", population: "99.0M", coords: [-4.0, 21.8] },
        
        // Additional Asian Countries
        "HKG": { name: "Hong Kong", stability: 65, conflicts: 0, refugees: 1000, region: "Asia", capital: "Hong Kong", population: "7.5M", coords: [22.3, 114.2] },
        "BHR": { name: "Bahrain", stability: 68, conflicts: 0, refugees: 5000, region: "Middle East", capital: "Manama", population: "1.5M", coords: [26.0, 50.5] },
        
        // Additional Oceania Countries
        "PNG": { name: "Papua New Guinea", stability: 55, conflicts: 0, refugees: 5000, region: "Oceania", capital: "Port Moresby", population: "10.1M", coords: [-6.0, 147.0] },
        "FJI": { name: "Fiji", stability: 70, conflicts: 0, refugees: 500, region: "Oceania", capital: "Suva", population: "0.9M", coords: [-18.0, 179.0] },
    },
    
    // Regions with aggregate data
    regions: {
        "Europe": { 
            countries: 44, 
            avgStability: 70, 
            activeConflicts: 2, 
            criticalZones: 2,
            color: "#3b82f6"
        },
        "Middle East": { 
            countries: 15, 
            avgStability: 38, 
            activeConflicts: 5, 
            criticalZones: 5,
            color: "#ef4444"
        },
        "Africa": { 
            countries: 54, 
            avgStability: 42, 
            activeConflicts: 15, 
            criticalZones: 10,
            color: "#f97316"
        },
        "Asia": { 
            countries: 48, 
            avgStability: 55, 
            activeConflicts: 4, 
            criticalZones: 3,
            color: "#eab308"
        },
        "Americas": { 
            countries: 35, 
            avgStability: 60, 
            activeConflicts: 3, 
            criticalZones: 2,
            color: "#22c55e"
        },
        "Oceania": { 
            countries: 14, 
            avgStability: 85, 
            activeConflicts: 0, 
            criticalZones: 0,
            color: "#10b981"
        }
    },
    
    // Global statistics
    globalStats: {
        activeConflicts: 56,
        crisisZones: 15,
        displacedPeople: "117.3M",
        peaceAgreements: 18,
        eventsToday: 847
    },
    
    // Critical watchlist countries
    watchlist: ["UKR", "PSE", "SDN", "SYR", "YEM", "AFG", "MMR", "SOM", "HTI", "COD", "ETH", "LBY", "BFA", "MLI"],
    
    // Get stability color based on score - Premium refined palette
    getStabilityColor(stability) {
        if (stability <= 20) return '#f43f5e'; // Critical - rose
        if (stability <= 40) return '#fb923c'; // High risk - orange
        if (stability <= 60) return '#fbbf24'; // Moderate - amber
        if (stability <= 80) return '#a3e635'; // Stable - lime
        return '#34d399'; // Very stable - emerald
    },
    
    // Get stability label
    getStabilityLabel(stability) {
        if (stability <= 20) return 'Critical';
        if (stability <= 40) return 'High Risk';
        if (stability <= 60) return 'Moderate';
        if (stability <= 80) return 'Stable';
        return 'Very Stable';
    },
    
    // Get conflict profile for a country
    getConflictProfile(code) {
        return this.conflictProfiles[code] || null;
    },
    
    // Get flag URL from country code
    getFlagUrl(code) {
        return `https://flagcdn.com/w80/${code.toLowerCase().slice(0, 2)}.png`;
    },
    
    // Get ISO2 from ISO3 code for flags (expanded for 130+ countries)
    iso3ToIso2: {
        // Critical/Conflict zones
        "UKR": "ua", "SDN": "sd", "SYR": "sy", "YEM": "ye", "AFG": "af",
        "MMR": "mm", "SOM": "so", "PSE": "ps", "HTI": "ht", "IRQ": "iq",
        "LBY": "ly", "COD": "cd", "ETH": "et", "NGA": "ng", "VEN": "ve",
        "PAK": "pk", "MLI": "ml", "BFA": "bf", "NER": "ne", "CAF": "cf",
        "SSD": "ss", "LBN": "lb", "PRK": "kp",
        
        // Major economies
        "RUS": "ru", "IRN": "ir", "TUR": "tr", "EGY": "eg", "CHN": "cn",
        "IND": "in", "BGD": "bd", "PHL": "ph", "THA": "th", "COL": "co",
        "MEX": "mx", "ZAF": "za", "KEN": "ke", "UGA": "ug", "ISR": "il",
        "SAU": "sa", "ARE": "ae", "USA": "us", "GBR": "gb", "FRA": "fr",
        "DEU": "de", "ITA": "it", "ESP": "es", "POL": "pl", "CAN": "ca",
        "AUS": "au", "JPN": "jp", "KOR": "kr", "BRA": "br", "ARG": "ar",
        "CHL": "cl", "NLD": "nl", "BEL": "be", "SWE": "se", "NOR": "no",
        "DNK": "dk", "FIN": "fi", "CHE": "ch", "AUT": "at", "PRT": "pt",
        "GRC": "gr", "CZE": "cz", "ROU": "ro", "HUN": "hu", "IRL": "ie",
        "NZL": "nz", "SGP": "sg", "MYS": "my", "IDN": "id", "VNM": "vn",
        "TWN": "tw", "QAT": "qa", "KWT": "kw", "OMN": "om", "JOR": "jo",
        "MAR": "ma", "TUN": "tn", "DZA": "dz", "GHA": "gh", "SEN": "sn",
        "CIV": "ci", "CMR": "cm", "TZA": "tz", "RWA": "rw", "AGO": "ao",
        "MOZ": "mz", "ZWE": "zw", "ZMB": "zm", "BWA": "bw", "NAM": "na",
        "PER": "pe", "ECU": "ec", "BOL": "bo", "PRY": "py", "URY": "uy",
        "CRI": "cr", "PAN": "pa", "NIC": "ni", "HND": "hn", "GTM": "gt",
        "SLV": "sv", "CUB": "cu", "DOM": "do", "JAM": "jm", "TTO": "tt",
        
        // Former Soviet & Central Asia
        "BLR": "by", "MDA": "md", "GEO": "ge", "ARM": "am", "AZE": "az",
        "KAZ": "kz", "UZB": "uz", "TKM": "tm", "TJK": "tj", "KGZ": "kg",
        "MNG": "mn",
        
        // South Asia
        "NPL": "np", "LKA": "lk",
        
        // Southeast Asia
        "LAO": "la", "KHM": "kh", "BRN": "bn",
        
        // Africa
        "TCD": "td", "ERI": "er",
        
        // European additions (Balkans, Baltics, etc.)
        "SVK": "sk", "SVN": "si", "HRV": "hr", "BGR": "bg", "LTU": "lt",
        "LVA": "lv", "EST": "ee", "CYP": "cy", "MLT": "mt", "LUX": "lu",
        "ISL": "is", "SRB": "rs", "BIH": "ba", "ALB": "al", "MKD": "mk",
        "MNE": "me",
        
        // Middle East additions
        "BHR": "bh",
        
        // Asia additions
        "HKG": "hk",
        
        // Oceania additions
        "PNG": "pg", "FJI": "fj"
    },
    
    getFlagUrlByISO3(iso3) {
        const iso2 = this.iso3ToIso2[iso3] || iso3.toLowerCase().slice(0, 2);
        return `https://flagcdn.com/w80/${iso2}.png`;
    },
    
    // Format large numbers
    formatNumber(num) {
        if (typeof num === 'string') return num;
        if (num >= 1000000000) return (num / 1000000000).toFixed(1) + 'B';
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    }
};

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GeoData;
}
