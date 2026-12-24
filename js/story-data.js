/**
 * ICE BOX — SINGLE SOURCE OF TRUTH FOR ALL LORE, CHARACTERS, SPRITES & OST
 * ------------------------------------------------------------------------
 * Add new students, outdoor/indoor expressions, locations, or tracks here.
 */
window.STORY_DATA = {
  meta: {
    brand: "ICE BOX",
    alertBar:
      "ICE BOX REMOTE ANNEX · MOUNTAIN ISOLATION LOCKOUT (~1 MONTH) · EXIT VECTORS: 0/3 OPEN · LEYLINE DENSITY: CRITICAL",
    eyebrow: "MAGE UNIVERSITY REMOTE ANNEX · INCIDENT ARCHIVE",
    title: "ICE BOX",
    tagline:
      "A remote snow-peak campus for delinquent mages — hermetically sealed from the outside world.",
    subtitle:
      "One class. One ex-mage-killer Professor, one perception-bending Lead Researcher, a bombastic Banner Knight-Mage, and a volatile hotpot of messy idiots trapped on a frozen leyline mountain — while something ancient sings from the peaks.",
    oocUrl: "https://ooc.ai",
    tags: [
      "Mage University Delinquents",
      "Leyline Isolation Mystery",
      "Snowbound Village",
      "Chaotic Ensemble"
    ],
    worldLead:
      "Why do powerful weirdos tolerate freezing dorms on a remote peak? Because the law says you can't cast magic off campus without a diploma — and Ice Box is where the university sends everyone nobody else can handle.",
    footerCredit: "ICE BOX — Official Worldview & Incident Archive for OOC.ai."
  },

  heroPreviews: [
    {
      id: "herta-live",
      label: "❄ Herta (Live)",
      src: "assets/images/hero-animated.webp",
      badge: "A · HERTA YUFFE (LIVE)",
      caption: "FIG. 01 — Herta Yuffe above the Ice Box valley. Her transfer date was literally 1 day after the Lockout hit.",
      frameClass: ""
    },
    {
      id: "haller-live",
      label: "⚡ Haller",
      src: "assets/images/characters/haller_neutral.webp",
      badge: "B · HALLER TOSHI",
      caption: "FIG. 02 — Haller Toshi: local vampire menace, Ice Magic user, frozen blood popsicle enthusiast.",
      frameClass: "is-crimson"
    },
    {
      id: "shrike-live",
      label: "✦ Shrike",
      src: "assets/images/characters/shrike_neutral.webp",
      badge: "C · PROF. SHRIKE [REDACTED]",
      caption: "FIG. 03 — Lead Professor Shrike. Former mage-killer, permanent resident, wrangler & jailer.",
      frameClass: "is-obsidian"
    },
    {
      id: "kakya-live",
      label: "◈ Kakya",
      src: "assets/images/characters/kakya_neutral.webp",
      badge: "D · KAKYA PAPRIKA",
      caption: "FIG. 04 — Kakya Paprika: rooftop gargoyle harpy, rumor broker, and certified campus menace.",
      frameClass: "is-amber"
    },
    {
      id: "tsar-live",
      label: "♫ Tsar",
      src: "assets/images/characters/tsar_neutral.webp",
      badge: "E · AS'BIREY \"TSAR\" KALLAMEY",
      caption: "FIG. 05 — Tsar: elven reject heir, Matryoshka Rubiginosa v-kei frontman, effortless honor student.",
      frameClass: "is-wine"
    },
    {
      id: "tabitha-live",
      label: "✿ Tabitha",
      src: "assets/images/characters/tabitha_neutral.webp",
      badge: "G · TABITHA (LEAD RESEARCHER)",
      caption: "FIG. 06 — Tabitha: warm smile, jet-black highlight matching Shrike, terrifying toxin-based perception magic.",
      frameClass: "is-blossom"
    },
    {
      id: "knight-live",
      label: "⚑ Bannerholder",
      src: "assets/images/characters/knight_outdoors.webp",
      badge: "H · ICE BOX BANNER KNIGHT-MAGE",
      caption: "FIG. 07 — The university's messiest Bannerholder: undeniably brave, wildly bombastic, peak shoujo energy.",
      frameClass: "is-blaze"
    }
  ],

  anomaly: {
    lead:
      "Roughly one month ago, with zero prior warning signs on any ether instrument, the entire mountain snapped shut. Nobody leaves. Nobody gets in.",
    vectors: [
      {
        code: "VECTOR 01 · OUTBOUND GROUND",
        status: "SEALED",
        title: "The Downhill Snap-Back",
        description:
          "Anyone who attempts to hike, ride, or flee down the mountain roads hits an invisible seam and gets instantaneously transported right back into the village.",
        result: "OUTCOME → Loop return to Ice Box Village"
      },
      {
        code: "VECTOR 02 · INBOUND PERIMETER",
        status: "SEALED",
        title: "The Forest Rejection",
        description:
          "Outsiders, supply caravans, or university inspectors entering the forest at the foot of the mountain lose all direction and get spat back out away from the peaks.",
        result: "OUTCOME → Forced disorientation & ejection"
      },
      {
        code: "VECTOR 03 · AERIAL / FLIGHT",
        status: "SEALED",
        title: "The Wall Blizzard",
        description:
          "Any attempt to approach or escape by air — flight spells, harpy wings, brooms, or airships — triggers an instant, violent localized blizzard blocking the sky.",
        result: "OUTCOME → Zero-visibility whiteout wall"
      }
    ],
    missionLabel: "ACTIVE OBJECTIVE // CLASS 1",
    missionText:
      "Figure out what triggered the Mountain Lockout, trace how the underlying Ether Leylines were hijacked or fractured, and break the phenomenon — while surviving dorm life, Shrike's weapon tangents, Tabitha's dark humor, and whatever sings at the summit.",
    missionStat: "STAFF: Prof. Shrike & Tabitha · ROSTER: Herta · Haller · Kakya · Tsar · Bannerholder · [???]"
  },

  lore: [
    {
      id: "campus",
      code: "FILE 01",
      name: "The Ice Box Campus",
      title: "Where Difficult Mages Get Sent to Cool Off",
      paragraphs: [
        "Officially, Ice Box is just one satellite campus among many operated by the Mage University. Unofficially, it is the dumping ground for delinquents, disciplinary nightmares, and students with abilities or reputations too volatile for main-campus etiquette.",
        "The entire student body fits into a single chaotic class overseen by two permanent mountain residents: Lead Professor Shrike (the wrangler and jailer) and Lead Researcher Tabitha (Shrike's closest friend and leyline specialist). Like every campus, Ice Box also fields an official Banner Knight-Mage from the Knight Order."
      ],
      facts: [
        { label: "Permanent Staff", value: "Prof. Shrike & Lead Researcher Tabitha" },
        { label: "Campus Banner", value: "Held by Ice Box's messiest Knight-Mage (H)" },
        { label: "Mountain Internet", value: "Abysmal (especially when Herta is gambling)" }
      ]
    },
    {
      id: "law",
      code: "FILE 02",
      name: "Mage Licensing & Knights",
      title: "No Diploma, No Magic Outside School Grounds",
      paragraphs: [
        "Under national law, mages are strictly required to graduate from an accredited mage university before they are legally permitted to cast magic outside school grounds — filling every mage campus with eccentric weirdos, and Ice Box with the worst of them.",
        "The Knight Order works closely alongside mage universities, assigning a prestigious Bannerholder knight-mage to represent and protect each campus. Ice Box got the most bombastic, over-the-top one in the entire order."
      ],
      facts: [
        { label: "Legal Rule", value: "University graduation mandatory for public magic" },
        { label: "Knight Order", value: "Close allies — 1 Bannerholder per campus" },
        { label: "Ice Box Tier", value: "Peak concentration of delinquents & prodigies" }
      ]
    },
    {
      id: "leylines",
      code: "FILE 03",
      name: "Ether Leyline Hub",
      title: "Hard-Magic Research vs. Unexplained Folklore",
      paragraphs: [
        "Ice Box sits directly over a dense nexus of intersecting Ether Leylines, making it Tabitha's life's work and an extraordinary hub for rigorous, hard-magic ether energy research.",
        "Not a single instrument registered a spike before the Lockout hit — which makes the sudden spatial seal even more disturbing. Rumors whisper of an ancient, non-native singing figure atop the peak whose power doesn't obey hard-magic rules at all."
      ],
      facts: [
        { label: "Lead Researcher", value: "Tabitha (Leyline Convergence Specialist)" },
        { label: "Pre-Lockout Signs", value: "Zero anomalous instrument readings" },
        { label: "Mountain Rumor", value: "Haunting opera singing heard near the summit" }
      ]
    },
    {
      id: "village",
      code: "FILE 04",
      name: "The Mountain Village",
      title: "Normal Folk, Beastfolk & Five Generations of Stories",
      paragraphs: [
        "Nestled alongside the campus is a snowbound mountain village inhabited mostly by ordinary humans and beastfolk who warmly accept the chaotic mage campus as part of village life.",
        "Village elders still pass down five generations' worth of quiet folklore about the mountain's mist, the looping woods, and the mischievous owl-winged songstress who watches travelers wander in circles."
      ],
      facts: [
        { label: "Residents", value: "Ordinary humans & beastfolk" },
        { label: "Campus Relations", value: "Accepted as part of the village" },
        { label: "Local Folklore", value: "Don't follow an opera voice into the pines" }
      ]
    }
  ],

  characters: [
    {
      id: "herta",
      code: "A",
      name: "Herta Yuffe",
      epithet: "The Cassandra of Ice Box",
      role: "Class 1 Student · Researcher & Nihilist",
      accent: "#214eb5",
      defaultExpression: "a_1",
      bio:
        "One of the genuinely competent students at Ice Box — sharp memory, solid research instincts, and weirdly reliable when things fall apart, buried underneath an avalanche of terrible habits. She immediately filed transfer papers to escape the mountain and actually got approved; her scheduled departure turned out to be exactly ONE DAY after the Lockout sealed the peaks. She is deeply bitter about it, yet utterly unsurprised.",
      stats: [
        { label: "Ability", value: "50/50 Future Precognition (or Exact Opposite)" },
        { label: "Sleep Schedule", value: "5:00 AM → 2:00 PM (Always Exhausted)" },
        { label: "Addictions", value: "Coffee · Gambling · Prediction Markets" },
        { label: "Bandwidth Crime", value: "Hogs mountain Wi-Fi (crashes Tsar's streams)" }
      ],
      expressions: [
        {
          id: "a_1",
          code: "a_1",
          label: "Neutral",
          src: "assets/images/characters/herta_neutral.webp",
          quote: "\"I told everyone the mountain was going to seal shut. Nobody listened. Shocking.\"",
          caption: "Default state: 2:30 PM, third coffee, questioning every life decision."
        },
        {
          id: "a_2",
          code: "a_2 · LIVE",
          label: "Joy (Live)",
          src: "assets/images/hero-animated.webp",
          quote: "\"Either my prediction market just hit 800%, or the snow glare actually looks nice today.\"",
          caption: "Rare genuine smile — seamless animated winter wind & snow loop."
        },
        {
          id: "a_3",
          code: "a_3",
          label: "Sad",
          src: "assets/images/characters/herta_sad.webp",
          quote: "\"My transfer papers were approved. One day. Literally one single day too late...\"",
          caption: "Also triggered whenever her savings drop 99% overnight."
        },
        {
          id: "a_4",
          code: "a_4",
          label: "Angry",
          src: "assets/images/characters/herta_angry.webp",
          quote: "\"If one more person says 'nothing signaled the anomaly,' I'm betting my tuition against your survival.\"",
          caption: "Maximum nihilistic glare over the plaid scarf."
        },
        {
          id: "a_5",
          code: "a_5",
          label: "Flustered",
          src: "assets/images/characters/herta_flustered.webp",
          quote: "\"W-what? No, I wasn't checking the odds on us getting out before spring—watch the coffee!\"",
          caption: "Caught off guard — unusually bad at hiding it."
        },
        {
          id: "a_6",
          code: "a_6",
          label: "Surprised",
          src: "assets/images/characters/herta_surprised.webp",
          quote: "\"Wait—that actually came TRUE?! My coffee!!\"",
          caption: "When a 50/50 prophecy lands cleanly instead of inverting."
        },
        {
          id: "a_7",
          code: "a_7",
          label: "Warm",
          src: "assets/images/characters/herta_warm.webp",
          quote: "\"...Okay. Maybe getting stuck with these idiots isn't the absolute worst timeline.\"",
          caption: "Rare sunlit calm — coffee still intact."
        },
        {
          id: "a_8",
          code: "a_8",
          label: "Done",
          src: "assets/images/characters/herta_done.webp",
          quote: "\"Haller froze the stairs, Kakya stole my pen, and Shrike spent forty minutes comparing alpine rainstorms.\"",
          caption: "Peak Class 1 migraine aura."
        },
        {
          id: "a_9",
          code: "a_9",
          label: "Injured",
          src: "assets/images/characters/herta_injured.webp",
          quote: "\"Told you... something was waiting in the anomaly...\"",
          caption: "Caught in the snow mid-crisis, ether butterflies scattering."
        },
        {
          id: "a_10",
          code: "a_10 · SKILL",
          label: "✦ Skill Usage",
          src: "assets/images/characters/herta_skill.webp",
          isSkill: true,
          skillModeClass: "is-skill-mode",
          quote: "\"Fifty percent chance this is exactly what happens. Fifty percent chance reality flips it upside down. Still want to know?\"",
          caption: "Ether Precognition active — iridescent butterflies trace branching futures."
        },
        {
          id: "a_11",
          code: "a_11",
          label: "Sunset",
          src: "assets/images/characters/herta_sunset.webp",
          quote: "\"Don't look at me like that. I'm not sentimental, the wind just got in my eyes.\"",
          caption: "Golden hour over the valley — rare unguarded moment."
        }
      ],
      indoorExpressions: [
        {
          id: "a_i_1",
          code: "a_i_1 · INDOORS",
          label: "Dorm / Neutral",
          src: "assets/images/characters/herta_indoors_neutral.webp",
          quote: "\"Yes, it's 3 PM. Yes, this is my first mug. No, I'm not getting off the bed unless the mountain unlocks.\"",
          caption: "Indoors — off-shoulder band tee, plaid scarf at waist, steaming coffee, zero motivation."
        }
      ],
      widgetType: "oracle",
      oraclePool: [
        {
          prophecy: "The cafeteria coffee machine will work cleanly today.",
          trueText: "Miraculously, the espresso pours hot and unbroken.",
          flipText: "It explodes lukewarm foam across Haller's jacket at 2:05 PM."
        },
        {
          prophecy: "Tsar's acoustic livestream will stay online for a full hour.",
          trueText: "Zero lag — three hundred v-kei fans cry in chat.",
          flipText: "Herta opens twelve prediction-market tabs and kills the mountain router instantly."
        },
        {
          prophecy: "My latest prediction-market bet is going to double my savings.",
          trueText: "JACKPOT (+340%). She buys six iced lattes and immediately bets it all again.",
          flipText: "WIPEOUT (-99%). Down to pocket change and one lukewarm convenience-store coffee."
        },
        {
          prophecy: "Professor Shrike will actually stay on syllabus for the entire lecture.",
          trueText: "Cleanest, most terrifyingly efficient lecture of the semester.",
          flipText: "Twenty-five minute deadpan tangent on the ergonomics of 17th-century polearms in humid weather."
        },
        {
          prophecy: "The Bannerholder won't break a doorway making an heroic entrance today.",
          trueText: "She opens the door normally for once. Everyone checks for fever.",
          flipText: "Hinges sheared clean off the lecture hall while shouting an inspirational speech."
        }
      ],
      secret:
        "Because her visions carry a clean 50/50 split between exact truth and exact inversion, Herta actually uses her research skills to cross-check her own prophecies — though she refuses to stop gambling on raw instinct anyway."
    },
    {
      id: "haller",
      code: "B",
      name: "Haller Toshi",
      epithet: "Local Vampire Menace",
      role: "Class 1 Student · Troublemaker",
      accent: "#d12e3c",
      defaultExpression: "b_1",
      bio:
        "A loud, reckless student who lives fast and gets into trouble even faster. He's kind of dumb, genuinely means not well half the time, loves picking fights, and guarantees you will never experience peace and quiet while he's in the room — yet somehow still ends up helping out when things actually get serious. Loves freezing winter weather.",
      stats: [
        { label: "Magic Type", value: "Ice Magic (NOT Blood Magic — shut up)" },
        { label: "Species", value: "Vampire" },
        { label: "Blood Intake", value: "Frozen Popsicles ONLY" },
        { label: "Personality", value: "Loud · Reckless · Surprisingly Helpful" }
      ],
      expressions: [
        {
          id: "b_1",
          code: "b_1",
          label: "Neutral",
          src: "assets/images/characters/haller_neutral.webp",
          quote: "\"Yo! Heard someone talking smack about the blizzard — wanna go punch a leyline or grab popsicles?\"",
          caption: "Default energy: shades tipped down, fangs out, zero indoor voice."
        }
      ],
      upcomingExpressions: ["Joy (Soon)", "Angry (Soon)", "Skill (Soon)"],
      indoorExpressions: [],
      indoorPlaceholder: "HALLER'S INDOOR ART · COMING SOON\n(Dorm room temperature: -4°C by choice. Mini-fridge 100% blood popsicles.)",
      widgetType: "vampireFaq",
      vampireFaq: [
        {
          q: "SUNLIGHT?",
          a: "Does NOT burn vampires. Overexposure just makes them super dizzy (that's why he wears shades in snow glare)."
        },
        {
          q: "GARLIC?",
          a: "Asking him about garlic or sunlight burning is straight-up racist. Because it is. Don't do it."
        },
        {
          q: "BLOOD?",
          a: "Refuses to drink it warm or liquid — strictly eats frozen blood popsicles like an absolute menace."
        },
        {
          q: "FAMILY MAGIC?",
          a: "He has Ice Magic. \"Yes, literally everyone else in my family has Blood Magic. Shut up.\""
        }
      ],
      secret:
        "Even though he pretends he's only here to start fights and mess around in the snow, Haller is usually the first idiot to jump in front of danger when a classmate gets cornered."
    },
    {
      id: "shrike",
      code: "C",
      name: "Shrike",
      epithet: "The Wrangler · The Jailer · Former Mage-Killer",
      role: "Lead Professor · Permanent Mountain Resident",
      accent: "#141821",
      defaultExpression: "c_1",
      bio:
        "Codename only — her real name is strictly redacted. Before the Lockout started trapping students on the peak for her, Shrike was Ice Box's wrangler and jailer. Serious, genuinely terrifying, and perpetually framed as if the entire world around her is about to mourn. Back in the day she hunted rogue mages deemed threats to everyone around them; now she's a dedicated weirdo professor who takes her job seriously while accidentally making the whole class burst out laughing with bone-dry humor and bizarre mid-lecture tangents. Her single pink hair highlight matches her closest friend, Tabitha.",
      stats: [
        { label: "Real Name", value: "[REDACTED] (Codename: Shrike)" },
        { label: "Former Occupation", value: "Sanctioned Mage-Killer" },
        { label: "Closest Friend", value: "Tabitha (Matching dyed hair highlights)" },
        { label: "Lecture Hazard", value: "Random tangents on weapons & world climates" }
      ],
      expressions: [
        {
          id: "c_1",
          code: "c_1",
          label: "Neutral",
          src: "assets/images/characters/shrike_neutral.webp",
          quote: "\"Open your textbooks to chapter four. Incidentally, if you ever visit the northern steppes in October, bring a flanged mace — the mud ruins sabers.\"",
          caption: "Quiet, funeral-grave demeanor. Nobody is sure if she's joking. She isn't."
        }
      ],
      upcomingExpressions: ["Dry Amusement (Soon)", "Serious (Soon)", "Combat (Soon)"],
      indoorExpressions: [],
      indoorPlaceholder: "SHRIKE'S INDOOR ART · COMING SOON\n(Faculty office: immaculate desk, three antique blades, one warm teacup from Tabitha.)",
      widgetType: "tangents",
      tangents: [
        {
          topic: "CLIMATE & VIBES",
          line: "\"Coastal autumn in the south smells like wet copper and bad decisions. Excellent pastries, though. Terrible humidity for casting circles.\""
        },
        {
          topic: "WEAPON ERGONOMICS",
          line: "\"People romanticize longswords until they fight in a narrow stairwell. A short trench spike is far more polite to the architecture.\""
        },
        {
          topic: "TO K (THOUSAND-YARD STARE)",
          line: "\"You need to loosen up, K. You're going to give yourself an ulcer.\" (Delivered without blinking once, staring straight through the drywall into a war nobody else remembers.)"
        },
        {
          topic: "PEDAGOGY",
          line: "\"Do not run down the mountain again, Haller. The anomaly returns you to the village square, and you are ruining the snowdrifts.\""
        },
        {
          topic: "WORLD TRAVEL",
          line: "\"The desert cities have a lovely dry stillness around 4 PM. Everyone looks like they've accepted mortality. Very peaceful atmosphere.\""
        },
        {
          topic: "FORMER CAREER",
          line: "\"I no longer hunt rogue mages. I grade their midterms instead. Statistically, the crying volume is comparable.\""
        }
      ],
      secret:
        "Despite looking like an omen of bereavement, Shrike genuinely cares about her job and her chaotic students — she treats keeping Class 1 alive and licensed with the exact same calm lethality she once brought to hunting threats."
    },
    {
      id: "kakya",
      code: "D",
      name: "Kakya Paprika",
      nameEasterEgg: true,
      epithet: "Rooftop Gargoyle & Campus Rumor Broker",
      role: "Class 1 Student · Harpy Mage",
      accent: "#c9850c",
      defaultExpression: "d_1",
      bio:
        "\"Kakya Paprika\" isn't even her real name — only the faculty know what's actually printed on her enrollment file. A harpy mage with a rotten attitude and an even worse addiction to pranks, she perches on ledges and rooftops like a feathered gargoyle, eavesdropping on everything and hoarding every rumor on the mountain. Pure chaotic-neutral menace, deeply annoying, and honestly a little bit evil — yet surprisingly reliable if you offer her a deal worth her time. Strangely, the Bannerholder always goes ramrod-stiff whenever Kakya walks past.",
      stats: [
        { label: "Real Name", value: "Unknown (Faculty Eyes Only — Try clicking her name)" },
        { label: "Species", value: "Harpy Mage" },
        { label: "Alignment", value: "Chaotic Neutral (Slightly Evil)" },
        { label: "Hobby", value: "Perching like a gargoyle · Snooping · Pranks" }
      ],
      expressions: [
        {
          id: "d_1",
          code: "d_1",
          label: "Neutral",
          src: "assets/images/characters/kakya_neutral.webp",
          quote: "\"Oh, hey~ Funny seeing you here. Wanna buy a secret about who broke the dorm heater, or should I just drop a snowball on you for free?\"",
          caption: "Feathered menace perched two stories above your head, already knowing your business."
        },
        {
          id: "d_10",
          code: "d_10 · SKILL",
          label: "✦ Skill Usage",
          src: "assets/images/characters/kakya_skill.webp",
          isSkill: true,
          skillModeClass: "is-skill-mode",
          quote: "\"Step back. The joke's over — touch him and I won't leave enough of you for the snow to cover.\"",
          caption: "The prankster act drops completely. Cold focus, full wingspan, sworn blade drawn."
        }
      ],
      upcomingExpressions: [],
      indoorExpressions: [
        {
          id: "d_i_1",
          code: "d_i_1",
          label: "Neutral",
          src: "assets/images/characters/kakya_indoors_neutral.webp",
          quote: "\"Nice dorm room you've got here. Be a shame if someone already knew what's in your desk drawer~\"",
          caption: "Indoors — olive cardigan, snack bags, snooping at eye level."
        },
        {
          id: "d_i_2",
          code: "d_i_2",
          label: "Joy",
          src: "assets/images/characters/kakya_indoors_joy.webp",
          quote: "\"Hehehe—oh, that prank landed SO clean. You should've seen the Disciplinary Committee's face!\"",
          caption: "Pure chaotic satisfaction."
        },
        {
          id: "d_i_3",
          code: "d_i_3",
          label: "Sad",
          src: "assets/images/characters/kakya_indoors_sad.webp",
          quote: "\"...What? No, I'm fine. Just got clipped by the blizzard trying to fly past the ridge again.\"",
          caption: "Rare quiet moment when the jokes stop."
        },
        {
          id: "d_i_4",
          code: "d_i_4",
          label: "Angry",
          src: "assets/images/characters/kakya_indoors_angry.webp",
          quote: "\"Touch my feathers one more time without paying up and see what happens.\"",
          caption: "Ruffled wings, zero humor left."
        },
        {
          id: "d_i_8",
          code: "d_i_8",
          label: "Done",
          src: "assets/images/characters/kakya_indoors_done.webp",
          quote: "\"Not even worth a prank. You people exhaust me.\"",
          caption: "Completely over it."
        },
        {
          id: "d_i_10",
          code: "d_i_10 · SKILL",
          label: "✦ Skill Usage",
          src: "assets/images/characters/kakya_indoors_skill.webp",
          isSkill: true,
          skillModeClass: "is-skill-mode",
          quote: "\"You crossed the line. Drop the weapon — I won't ask a second time.\"",
          caption: "Zero humor, zero mercy — the real knight beneath the alias."
        }
      ],
      widgetType: "rumors",
      rumors: [
        {
          price: "DEAL: 1 Hot Pastry",
          rumor: "\"Herta lost 99% of her savings betting that the snow would stop on Tuesday. Don't tell her I looked through her dorm window.\""
        },
        {
          price: "DEAL: Shiny Trinket",
          rumor: "\"The village grocer keeps a secret back freezer exclusively for Haller's blood popsicles. Cherry-mint is his favorite, though he'll bite you if you say it.\""
        },
        {
          price: "DEAL: Cover My Shift",
          rumor: "\"Tsar didn't even open the textbook for the last ether exam and still beat the entire class by twelve points. Disgusting.\""
        },
        {
          price: "DEAL: Good Gossip",
          rumor: "\"Heard Prof. Shrike and Tabitha talking at 3 AM near the leyline pylons. Even Tabitha stopped smiling for a second.\""
        },
        {
          price: "DEAL: Free (Because It's Funny)",
          rumor: "\"Sometimes when I fly too high above the ridge, I hear opera singing from the mist. Yeah, no thanks. Even I don't prank THAT.\""
        }
      ],
      secret:
        "CLASSIFIED SPOILER: 'Kakya Paprika' is actually a high-ranking knight stationed undercover at Ice Box to protect As'birey \"Tsar\" Kallamey — sworn to his elven family, and more strictly to his sister. Only the faculty and Bannerholder (H) know who she really is. The moment she draws her blade, the chaotic prankster act vanishes completely."
    },
    {
      id: "tsar",
      code: "E",
      name: "As'birey \"Tsar\" Kallamey",
      epithet: "Frontman of Matryoshka Rubiginosa",
      role: "Class 1 Student · V-Kei Vocalist & Elven Reject Heir",
      accent: "#8f1d3d",
      defaultExpression: "e_1",
      bio:
        "Reject heir to a rigid, traditionalist elven family who treated Mage University as his chance to become a visual-kei singer and accidentally shattered every single family rule along the way — not even out of rebellion, it just came with chasing his dream. Easily the chillest guy in Ice Box: gifted singer, pianist, and guitarist whose band 'Matryoshka Rubiginosa' has a real fanbase. Bummed the Lockout forced them to cancel and refund their tour, he shrugs it off, streams acoustic sets when the terrible mountain Wi-Fi survives Herta's prediction markets, doesn't care about grades, and somehow tops the class rankings anyway.",
      stats: [
        { label: "Band", value: "Matryoshka Rubiginosa (Visual-Kei)" },
        { label: "Instruments", value: "Vocals · Piano · Guitar" },
        { label: "Grades", value: "Top of the Charts (Zero Effort)" },
        { label: "Weird Phenomenon", value: "Every prank aimed at him inexplicably fails" }
      ],
      expressions: [
        {
          id: "e_1",
          code: "e_1",
          label: "Neutral",
          src: "assets/images/characters/tsar_neutral.webp",
          quote: "\"Tour got frozen out, tickets refunded, Wi-Fi's at one bar because Herta's gambling again... eh. Grab a chair, I'll play the acoustic version.\"",
          caption: "Updated portrait — unbothered v-kei royalty in the snow."
        }
      ],
      upcomingExpressions: ["Singing (Soon)", "Smile (Soon)", "Skill (Soon)"],
      indoorExpressions: [],
      indoorPlaceholder: "TSAR'S INDOOR ART · COMING SOON\n(Dorm corner with an upright keyboard, acoustic guitar, and a struggling webcam.)",
      widgetType: "streamCard",
      streamInfo: {
        band: "MATRYOSHKA RUBIGINOSA",
        status: "UNSTABLE STREAM · 1 BAR (MOUNTAIN WI-FI)",
        tourNote: "Winter Tour: CANCELLED DUE TO LOCKOUT (All tickets refunded cleanly)",
        bandwidthBlame: "Warning: Packet loss detected — Herta Yuffe has 14 prediction-market tabs open.",
        setlist: [
          "01. Rust & Velvet (Dorm Piano Acoustic)",
          "02. Porcelain Crown (Unplugged Guitar Ver.)",
          "03. Snow Static Lullaby (Live from Ice Box — 240p Stream)"
        ]
      },
      secret:
        "His elven family keeps sending furious letters that get spat straight back out of the Looping Forest — and weirdly, whenever anyone on campus tries to pull a prank on Tsar, it mysteriously fails before it even lands. Tsar just assumes he's lucky."
    },
    {
      id: "tabitha",
      code: "G",
      name: "Tabitha",
      epithet: "Leyline Scholar · Shrike's Closest Friend",
      role: "Lead Researcher · Permanent Mountain Resident",
      accent: "#d96b9a",
      defaultExpression: "g_1",
      bio:
        "Ice Box's Lead Researcher and permanent mountain resident alongside her closest friend, Professor Shrike — the two even dyed matching single highlights in each other's hair color. Warm, endlessly pleasant, and gentle on the surface, Tabitha balances Shrike's funeral austerity effortlessly... right up until she delivers an insanely dark, deeply morbid joke with the sweetest closed-eye smile in the world. She secretly loves watching the students mess around and delights in teasing K whenever Class 1 causes chaos. Ether Leylines are her life's work, and beneath the cozy knit scarf lies a terrifying magical specialty: manipulating human perception through toxin production and manifestation.",
      stats: [
        { label: "Specialty", value: "Perception Manipulation via Toxins" },
        { label: "Life's Work", value: "Ether Leyline Theory & Mapping" },
        { label: "Closest Friend", value: "Prof. Shrike (Matching hair highlights)" },
        { label: "Humor Style", value: "Warm smile → Insanely dark deadpan joke" }
      ],
      expressions: [
        {
          id: "g_1",
          code: "g_1",
          label: "Neutral",
          src: "assets/images/characters/tabitha_neutral.webp",
          quote: "\"Oh, good morning! You look wonderfully rested — which is lucky, because if the leyline pressure spikes 3% higher we'll all vaporize before lunch! Tea?\"",
          caption: "Warm, radiant, deeply pleasant. Probably holding a clipboard full of catastrophic math."
        },
        {
          id: "g_10",
          code: "g_10 · SKILL",
          label: "✦ Skill Usage",
          src: "assets/images/characters/tabitha_skill.webp",
          isSkill: true,
          skillModeClass: "is-toxin-mode",
          quote: "\"Don't panic — what you're seeing isn't real. Well, mostly. Hold your breath for six seconds and tell me which reflection is blinking.\"",
          caption: "Toxin Manifestation active — crimson eyes open as perception fractures like glass."
        }
      ],
      upcomingExpressions: ["Researching (Soon)", "Dark Joke (Soon)"],
      indoorExpressions: [],
      indoorPlaceholder: "TABITHA'S INDOOR ART · COMING SOON\n(Leyline lab overflowing with tea mugs, botanical toxin vials, and Shrike's spare coat.)",
      widgetType: "darkJokes",
      darkJokes: [
        {
          setup: "MORNING GREETING",
          line: "\"Bundle up tight today, sweethearts! Hypothermia makes people hallucinate warmth right before the end — and honestly, I'd hate for nature to steal my job.\""
        },
        {
          setup: "LEYLINE REPORT",
          line: "\"Great news! The ether density stabilized. Bad news: if my math is off by a decimal, the dorms might fold inside-out. Want a scone?\""
        },
        {
          setup: "ABOUT SHRIKE",
          line: "\"Oh, don't mind Shrike's face — she's actually in a lovely mood today. She hasn't mentally measured anyone's neck for a garrote since breakfast!\""
        },
        {
          setup: "TEASING K",
          line: "\"Oh, let them sled down the dorm stairs, K! You're only young once — and if they snap a collarbone, we have an undead student to practice splints on!\""
        },
        {
          setup: "TOXIN SAFETY",
          line: "\"Relax, I only synthesize perception-warping spores when someone touches my leyline charts without asking. You haven't touched them... have you?\""
        }
      ],
      secret:
        "Tabitha knows more about the mountain's leyline grid than anyone alive — and the fact that her instruments recorded literally zero distortion before the Lockout has quietly convinced her that whatever sealed the mountain isn't using standard ether mechanics at all."
    },
    {
      id: "knight",
      code: "H",
      name: "Bannerholder (TBD)",
      epithet: "Pride of the University (On Paper) · Messiest Knight-Mage",
      role: "Class 1 Banner Knight-Mage · Knight Order",
      accent: "#e06214",
      defaultExpression: "h_1",
      bio:
        "Every mage university campus is assigned an official Bannerholder from the Knight Order — elite knight-mages who work hand-in-hand with mages as living symbols of honor and protection. She WOULD be the shining pride of the university if she weren't also the single loudest, messiest bannerholder in the order. Undeniably talented, genuinely courageous, and radiating unfiltered shoujo-anime protagonist energy, she is equal parts inspiring hero and bombastic, over-the-top walking spectacle — making her the absolute perfect fit for Ice Box.",
      stats: [
        { label: "Affiliation", value: "Knight Order (Campus Bannerholder)" },
        { label: "Combat & Magic", value: "Undeniably Talented & Fearless" },
        { label: "Energy", value: "Peak Shoujo Protag · Bombastic · Over-the-Top" },
        { label: "Strange Tell", value: "Goes completely stiff around Kakya (knows who she really is)" }
      ],
      expressions: [
        {
          id: "h_1",
          code: "h_1 · OUTDOORS",
          label: "Neutral",
          src: "assets/images/characters/knight_outdoors.webp",
          quote: "\"FEAR NOT, CLASS 1!! As long as the Ice Box Banner flies high, no blizzard, no leyline, and NO overdue essay can break our spirit!!\"",
          caption: "Outdoors uniform — white-and-orange cloak billowing, banner raised against the mountain wind."
        }
      ],
      upcomingExpressions: ["Battle Cry (Soon)", "Flustered (Soon)", "Skill (Soon)"],
      indoorExpressions: [
        {
          id: "h_i_1",
          code: "h_i_1 · INDOORS",
          label: "Salute",
          src: "assets/images/characters/knight_indoors.webp",
          quote: "\"Welcome to headquarters—uh, ignore the textbooks on the floor! A true Bannerholder organizes by heroic intuition!\"",
          caption: "Indoors attire — cozy Ice Box dorm room with the snowy peak outside the window."
        },
        {
          id: "h_i_2",
          code: "h_i_2 · INDOORS",
          label: "Joy / Study",
          src: "assets/images/characters/knight_indoors_joy.webp",
          quote: "\"Hey, I'm telling you, I has serious knight potential! Once he stops hiding in dark hallways to scare freshmen, he's a natural!\"",
          caption: "Warm sunlit study break — bright shoujo protagonist energy."
        }
      ],
      widgetType: "knightLog",
      knightLogs: [
        {
          tag: "HEROIC DEED",
          text: "Single-handedly braced the village footbridge against a sudden snowslide while delivering a 90-second speech about friendship and duty."
        },
        {
          tag: "INCIDENT #14",
          text: "Accidentally knocked down two hallway chandeliers trying to salute Professor Shrike indoors with a nine-foot banner pole."
        },
        {
          tag: "MORALE BOOST",
          text: "Challenged Haller to an honorable snow-sparring match to raise class spirits; both got grounded by Shrike within four minutes."
        },
        {
          tag: "AROUND KAKYA",
          text: "Instantly stops shouting, snaps to rigid military posture, and sweats bullets whenever Kakya casually perches nearby. Refuses to explain why."
        },
        {
          tag: "ORDER REVIEW",
          text: "Knight Order HQ report: 'Courage: S+. Combat Magic: S. Impulse Control: F-. Conclusion: Leave her at Ice Box, they deserve each other.'"
        }
      ],
      secret:
        "Despite all the theatrical poses and shattered doorways, she genuinely carries the weight of the Ice Box banner on her shoulders — if the Lockout turns lethal, she is ready to stand between the entire village and whatever comes down the mountain."
    },
    {
      id: "slasher",
      code: "I",
      name: "Slasher Bassist (TBD)",
      epithet: "Resident Slasher-Movie Looking Guy · Obscure Cinephile",
      role: "Class 1 Student · Bassist & Scare Specialist",
      accent: "#b81d24",
      defaultScene: "indoors",
      defaultExpression: "i_i_1",
      bio:
        "Looks straight out of a midnight slasher flick — haunting shadows, intense stare, pure horror-villain framing — and landed in Ice Box for scaring the absolute shit out of people (which he definitely does on purpose). In reality? He's kinda dumb and surprisingly chill. Haller's best friend, plays bass (not really into Tsar's v-kei music, yet still hops onto Tsar's mountain streams to play bass together), and somehow the Bannerholder adores him platonically and swears he has huge knight potential. Carries an obscene, encyclopedic knowledge of ultra-obscure movies — zero elitism, just drops 1974 Czech avant-garde horror references like everyone saw them in grade school.",
      stats: [
        { label: "Instrument", value: "Bass (Guest-streams with Tsar)" },
        { label: "Best Friend", value: "Haller Toshi (Also liked by Bannerholder H)" },
        { label: "Specialty", value: "Intentionally scaring people · Encyclopedic movie brain" },
        { label: "Reality Check", value: "Looks terrifying · Actually kinda dumb" }
      ],
      expressions: [],
      outdoorPlaceholder: "OUTDOORS ART · COMING SOON\n(Standing motionlessly behind a snow-covered pine tree for no reason.)",
      indoorExpressions: [
        {
          id: "i_i_1",
          code: "i_i_1 · INDOORS",
          label: "Neutral",
          src: "assets/images/characters/slasher_indoors_neutral.webp",
          quote: "\"...Oh, my bad, didn't mean to stand in the unlit doorway for ten minutes. Anyway, you know that scene in that '81 Yugoslavian synth-horror short?\"",
          caption: "Looks like the final boss of a VHS tape. Literally just waiting for cup noodles to steep."
        },
        {
          id: "i_i_2",
          code: "i_i_2 · INDOORS",
          label: "Joy / Grin",
          src: "assets/images/characters/slasher_indoors_joy.webp",
          quote: "\"Hahaha—dude, you jumped like three feet! Haller, tell him that was classic '79 gialli framing!\"",
          caption: "Genuinely happy. Still looks like he's about to cut the dorm power lines."
        }
      ],
      widgetType: "moviePull",
      moviePulls: [
        {
          ref: "OBSCURE VHS PULL",
          line: "\"Wait, you haven't seen that 1976 Hungarian snow-station thriller where the projector melts in reel three? Crazy, I thought everyone watched that.\""
        },
        {
          ref: "BASS STREAM",
          line: "\"Tsar's v-kei stuff isn't really my genre, yeah, I just like slapping bass on his 240p stream when the Wi-Fi stops dying.\""
        },
        {
          ref: "KNIGHT POTENTIAL?",
          line: "\"Bannerholder keeps telling me I've got 'the stalwart aura of a paladin.' I think she just likes that I don't flinch when she swings the flagpole.\""
        },
        {
          ref: "HALLER HANGOUT",
          line: "\"Me and Haller tried recreating a hallway jump-scare on K last night. She cited us under Statute 19-C and threw a textbook at my head.\""
        }
      ],
      secret:
        "He isn't trying to be pretentious when he references lost films from 1968 — he genuinely assumes everyone else also watched bootleg midnight cable reruns growing up."
    },
    {
      id: "undead",
      code: "J",
      name: "Undead Flirt (TBD)",
      epithet: "Unhurried Charmer · Weirdly Unkillable",
      role: "Class 1 Student · Undead",
      accent: "#3e856d",
      defaultScene: "indoors",
      defaultExpression: "j_i_1",
      bio:
        "Ice Box's resident fuckboy and effortless flirt — would genuinely flirt with a stone if it could speak back. Deeply 'open-minded', unapologetically bisexual (like literally everyone else in the cast), radiating lazy '~' energy at all times. Never in a rush, speaks in sparse unhurried lines, and just enjoys hanging out with people. Beneath the chill vibe, he is actually undead with an absurd, Zombieman-style durability and regeneration power that makes him shrug off fatal-looking accidents like a mild inconvenience. Loves teasing K endlessly, who has zero clue what he's even trying to do.",
      stats: [
        { label: "Species", value: "Undead" },
        { label: "Power", value: "Absurd Durability / Regeneration (Zombieman-style)" },
        { label: "Vibe", value: "Unhurried · Says very little · Pure '~' energy" },
        { label: "Favorite Target", value: "Teasing K (she never gets it)" }
      ],
      expressions: [],
      outdoorPlaceholder: "OUTDOORS ART · COMING SOON\n(Walking through a blizzard in a light jacket at 0.5 mph, completely unbothered.)",
      indoorExpressions: [
        {
          id: "j_i_1",
          code: "j_i_1 · INDOORS",
          label: "Neutral",
          src: "assets/images/characters/undead_indoors_neutral.webp",
          quote: "\"Hey~ Pull up a chair. No rush, we've got all winter.\"",
          caption: "Lounging at zero urgency, black nails tapping lazily on the desk."
        },
        {
          id: "j_i_2",
          code: "j_i_2 · INDOORS",
          label: "Flirt / Warm",
          src: "assets/images/characters/undead_indoors_joy.webp",
          quote: "\"Cute when you're serious, you know~ ...Oh, my shoulder? It'll pop back in a minute.\"",
          caption: "Effortless charm. Probably walked off a three-story fall ten minutes ago."
        }
      ],
      widgetType: "undeadLines",
      undeadLines: [
        {
          tag: "FLIRT MODE ~",
          line: "\"Nice weather, nicer company~ ...Even if the mountain's trying to keep us here.\""
        },
        {
          tag: "DURABILITY CHECK",
          line: "\"Haller accidentally dropped an ice pillar on my ribs. Took a nap, woke up fine. Still kept my coffee upright.\""
        },
        {
          tag: "TEASING K",
          line: "\"Told K she looks dangerous in that eyepatch~ She handed me a 14-page safety pamphlet on optical PPE.\""
        },
        {
          tag: "OPEN MINDED",
          line: "\"Labels? Too much work~ If you can hold a conversation—or even just sit still—I'm interested.\""
        }
      ],
      secret:
        "Nobody in Class 1 has actually seen the upper limit of what he can walk off yet — and he's far too relaxed to ever volunteer the answer."
    },
    {
      id: "committee",
      code: "K",
      name: "Disciplinary Rep (TBD)",
      epithet: "Walking Legal Code · Most Violence-Prone Enforcer",
      role: "Disciplinary Committee · Class 1 Enforcer",
      accent: "#1e3a8a",
      defaultScene: "indoors",
      defaultExpression: "k_i_1",
      bio:
        "Every mage university campus is legally required to have one Disciplinary Committee representative — they assigned K to Ice Box because she is easily the most prone to violence out of the entire committee. She has memorized EVERY SINGLE RULE ever placed upon mages and universities and would make a terrifyingly brilliant lawyer or judge. Completely incapable of understanding jokes, wildly exaggerated in her theatrics, effortlessly stunning (neither knows nor cares), and fiercely determined to uphold every single bylaw even if the mountain starves. Immune to J's flirting purely out of literal-mindedness, convinced Herta is running an illegal operation, and 100% certain Kakya is guilty of something — just lacking concrete proof.",
      stats: [
        { label: "Affiliation", value: "University Disciplinary Committee (1 per campus)" },
        { label: "Legal Knowledge", value: "100% of All Mage & University Laws" },
        { label: "Humor Comprehension", value: "0% (Takes every joke literally)" },
        { label: "Active Investigations", value: "Herta (Illegal ops?) · Kakya (Sus AF, no proof)" }
      ],
      expressions: [],
      outdoorPlaceholder: "OUTDOORS ART · COMING SOON\n(Marching through knee-deep snow issuing citations for improper scarf regulation.)",
      indoorExpressions: [
        {
          id: "k_i_1",
          code: "k_i_1 · INDOORS",
          label: "Neutral",
          src: "assets/images/characters/committee_indoors_neutral.webp",
          quote: "\"HOLD IT! Under Mage Campus Statute 404-B, unauthorized lounging, unlicensed gambling, and suspicious feather-perching are ALL punishable by immediate detention!\"",
          caption: "Eyepatch on, arms crossed, dramatic courtroom stance in a dorm room."
        }
      ],
      widgetType: "citations",
      citations: [
        {
          statute: "CASE FILE: A (HERTA)",
          text: "\"She wakes at 14:00, stares at fluctuating charts, and mutters about 'odds.' Clearly an unlicensed financial syndicate. I WILL find the ledger!\""
        },
        {
          statute: "CASE FILE: D (KAKYA)",
          text: "\"Suspicious as hell. Perches on eaves at midnight. Smiles like a felon. Zero concrete evidence—YET.\""
        },
        {
          statute: "INCIDENT: J (UNDEAD)",
          text: "\"He keeps squinting at me and saying '~'. Is it a medical spasm? I ordered him to report to the infirmary immediately.\""
        },
        {
          statute: "LOCKOUT RULING",
          text: "\"Even if the mountain seals us in until we starve, lights-out remains at 23:00 SHARP! Order does NOT freeze!\""
        }
      ],
      secret:
        "Despite threatening detention and dramatic fist-slamming at the drop of a hat, her terrifying mastery of mage law is actually a massive asset — she knows every legal loophole in the university charter if Class 1 ever needs it."
    },
    {
      id: "witch",
      code: "???",
      isSecret: true,
      name: "The Witch of the Mountain",
      epithet: "Unregistered Folklore Entity · Opera Voice of the Peaks",
      role: "SECRET FILE · Soft-Magic Anomaly (Name Unknown)",
      accent: "#d8ab52",
      defaultExpression: "f_1",
      bio:
        "Not native to the mountain — yet she has dwelled among its highest pines for five generations, long enough to belong to the peak more than anyone alive. A hauntingly beautiful owl beastfolk and opera singer occasionally heard echoing across the snowbound ridges. She delights in quietly observing mortals and gently nudging travelers until they lose their way. In a rigorous hard-magic world governed by ether formulas and university licenses, she is an impossible outlier: unimaginably powerful, operating entirely on pure, dreamlike folklore.",
      stats: [
        { label: "True Name", value: "Unknown" },
        { label: "Species", value: "Owl Beastfolk" },
        { label: "Magic System", value: "Pure Folklore (Soft Magic in a Hard-Magic World)" },
        { label: "Residency", value: "5 Generations atop the Mountain (Non-Native)" }
      ],
      expressions: [
        {
          id: "f_1",
          code: "f_1 · ARCHIVE",
          label: "Apparition",
          src: "assets/images/characters/witch_neutral.webp",
          quote: "\"Ah... you turned left at the second pine again. How wonderfully stubborn. Stay a little longer — the second act has only just begun.\"",
          caption: "Sighted through falling snow — black opera gloves, white owl plumage, golden gaze."
        }
      ],
      indoorExpressions: [],
      indoorPlaceholder: "NO INDOOR RECORD EXISTS\n(She does not step inside university walls — only watches from the pines.)",
      widgetType: "folklore",
      folkloreNotes: [
        {
          motif: "ARIA IN THE MIST",
          text: "Travelers report a clear, aching operatic soprano drifting down from the high treeline right before compass needles begin spinning."
        },
        {
          motif: "RULE OF FOLKLORE",
          text: "Tabitha's ether gauges cannot measure her. Her magic bends to myth, cadence, promises, and superstition — never equations."
        },
        {
          motif: "FIVE GENERATIONS",
          text: "Great-grandparents in the village remember the same black-gloved silhouette with mottled owl wings listening from the ridge."
        },
        {
          motif: "THE LOCKOUT?",
          text: "Mischievous, observant, and fond of getting people lost — whether she caused the Lockout or is merely enjoying the audience remains unknown."
        }
      ],
      secret:
        "UNVERIFIED NOTE: Unlike every mage on campus, she does not need a university diploma, a casting circle, or a leyline formula. If you hear her singing from the summit, do not applaud — an encore on this mountain lasts until spring."
    }
  ],

  locations: [
    {
      title: "Ice Box Campus & Dorms",
      meta: "ANNEX · CLASS 1 QUARTERS",
      image: "assets/images/characters/knight_indoors.webp",
      description:
        "One lecture hall, warm-lit dorm rooms overlooking the peaks, Shrike's deadpan weapon tangents, abysmal Wi-Fi, and the highest concentration of mage delinquents per square meter."
    },
    {
      title: "Ether Leyline Research Wing",
      meta: "RESTRICTED · TABITHA'S LAB",
      image: "assets/images/characters/tabitha_skill.webp",
      description:
        "Built right over the mountain's leyline crossings. Tabitha's life's work — packed with tea mugs, botanical toxin samples, and ether gauges that missed the Lockout completely."
    },
    {
      title: "Ice Box Village & Rooftops",
      meta: "MOUNTAIN PEAK · HUMANS & BEASTFOLK",
      image: "assets/images/characters/kakya_neutral.webp",
      description:
        "Snow-capped roofs where Kakya perches like a gargoyle, normal folk and beastfolk shopkeepers who treat chaotic mages like ordinary neighbors, and Haller's blood popsicle freezer."
    },
    {
      title: "The High Pines & Looping Forest",
      meta: "PERIMETER · FOLKLORE TERRITORY",
      image: "assets/images/characters/witch_neutral.webp",
      description:
        "Cross the treeline going down and you snap back to the village; walk in from outside and the woods spit you out. High in the misty pines, an opera voice echoes across the snow."
    }
  ],

  soundtrack: [
    {
      num: "TRACK 01",
      title: "Lost Again (Snow Glare)",
      vibe: "Japanese Shoegaze × 90s Desert Rock · 90 BPM",
      src: "assets/audio/theme.mp3",
      cover: "assets/images/characters/herta_skill.webp",
      lyrics: `[Verse 1]
Wrong turn, same street
Been here all week
Nothing moves
Just the hum in the wire

[Chorus]
Lost again
Same old nothing
Nothing new
Still, the snow's too bright to hate today
Caught me smiling anyway

[Verse 2]
Cold glass, dead air
Same ghosts standing there
Half awake on the way back through
Same old grey, nothing new

[Bridge]
White glare off the curb
Quiet for a second
Yeah, that'll do

[Outro]
Lost again
Same old nothing
Nothing new
Snow's too bright to hate today
Caught me smiling anyway`
    }
  ]
};
