/**
 * ICE BOX — SINGLE SOURCE OF TRUTH FOR ALL LORE, CHARACTERS, SPRITES & OST
 * ------------------------------------------------------------------------
 * Add new students, expressions, locations, or tracks here — no HTML edits needed.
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
      "One class. One ex-mage-killer Professor, one Lead Researcher, and a volatile hotpot of messy idiots with terrifyingly strong magic, trapped on a perpetually frozen leyline mountain with a village of unfazed locals and beastfolk.",
    oocUrl: "https://ooc.ai", // Replace with your direct ICE BOX OOC.ai story URL once published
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
      id: "herta-skill",
      label: "✦ Herta (Skill)",
      src: "assets/images/characters/herta_skill.webp",
      badge: "A · ETHER PRECOGNITION (50/50)",
      caption: "FIG. 02 — Herta activating her future-sight at night. Fifty percent accurate; fifty percent the exact opposite.",
      frameClass: "is-skill"
    },
    {
      id: "haller-live",
      label: "⚡ Haller",
      src: "assets/images/characters/haller_neutral.webp",
      badge: "B · HALLER TOSHI",
      caption: "FIG. 03 — Haller Toshi: local vampire menace, Ice Magic user, frozen blood popsicle enthusiast.",
      frameClass: "is-crimson"
    },
    {
      id: "shrike-live",
      label: "✦ Shrike",
      src: "assets/images/characters/shrike_neutral.webp",
      badge: "C · PROF. SHRIKE [REDACTED]",
      caption: "FIG. 04 — Lead Professor Shrike. Former mage-killer, permanent resident, wrangler & jailer.",
      frameClass: "is-obsidian"
    },
    {
      id: "kakya-live",
      label: "◈ Kakya",
      src: "assets/images/characters/kakya_neutral.webp",
      badge: "D · KAKYA PAPRIKA",
      caption: "FIG. 05 — Kakya Paprika: rooftop gargoyle harpy, rumor broker, and certified campus menace.",
      frameClass: "is-amber"
    },
    {
      id: "tsar-live",
      label: "♫ Tsar",
      src: "assets/images/characters/tsar_neutral.webp",
      badge: "E · AS'BIREY \"TSAR\" KALLAMEY",
      caption: "FIG. 06 — Tsar: elven reject heir, Matryoshka Rubiginosa v-kei frontman, effortless honor student.",
      frameClass: "is-wine"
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
      "Figure out what triggered the Mountain Lockout, trace how the underlying Ether Leylines were hijacked or fractured, and break the phenomenon — while surviving dorm life, Shrike's weapon-tangent lectures, and unstable Wi-Fi.",
    missionStat: "CLASS ROSTER: Prof. Shrike · Lead Researcher · Herta · Haller · Kakya · Tsar · + More"
  },

  lore: [
    {
      id: "campus",
      code: "FILE 01",
      name: "The Ice Box Campus",
      title: "Where Difficult Mages Get Sent to Cool Off",
      paragraphs: [
        "Officially, Ice Box is just one satellite campus among many operated by the Mage University. Unofficially, it is the dumping ground for delinquents, disciplinary nightmares, and students with abilities or reputations too volatile for main-campus etiquette.",
        "The entire student body fits into a single chaotic class overseen by two permanent mountain residents: Lead Professor Shrike — formerly the campus wrangler and jailer before the Lockout started doing that job for her — and the Lead Researcher."
      ],
      facts: [
        { label: "Faculty", value: "Prof. Shrike & Lead Researcher (Permanent Residents)" },
        { label: "Reputation", value: "Messy even by mage-uni standards" },
        { label: "Mountain Internet", value: "Abysmal (especially when Herta is gambling)" }
      ]
    },
    {
      id: "law",
      code: "FILE 02",
      name: "Mage Licensing Law",
      title: "No Diploma, No Magic Outside School Grounds",
      paragraphs: [
        "Under national law, mages are strictly required to graduate from an accredited mage university before they are legally permitted to cast magic outside school grounds.",
        "Because graduation is the only legal path to using your own power in society, mage universities naturally collect a staggering concentration of eccentrics, misfits, and borderline lunatics — and Ice Box collects the ones even those universities couldn't tolerate."
      ],
      facts: [
        { label: "Legal Rule", value: "University graduation mandatory for public magic" },
        { label: "Side Effect", value: "Every mage campus is packed with weirdos" },
        { label: "Ice Box Tier", value: "Peak concentration of delinquents & prodigies" }
      ]
    },
    {
      id: "leylines",
      code: "FILE 03",
      name: "Ether Leyline Hub",
      title: "High-Density Research on Unstable Ground",
      paragraphs: [
        "Ice Box wasn't built on an inhospitable snowy mountain purely out of spite. The peak sits directly over a dense nexus of intersecting Ether Leylines, making it an extraordinary site for cutting-edge ether energy research.",
        "Not a single instrument registered a spike before the Lockout hit — which makes the sudden spatial seal even more disturbing. The only person who saw it coming was Herta Yuffe, and nobody believed her."
      ],
      facts: [
        { label: "Primary Focus", value: "Ether energy & leyline convergence studies" },
        { label: "Pre-Lockout Signs", value: "Zero anomalous readings detected" },
        { label: "Prime Suspect", value: "Leyline resonance / unknown external trigger" }
      ]
    },
    {
      id: "village",
      code: "FILE 04",
      name: "The Mountain Village",
      title: "Normal Folk, Beastfolk & Unfazed Neighbors",
      paragraphs: [
        "Nestled alongside the campus is a snowbound mountain village inhabited mostly by ordinary humans and beastfolk. Rather than fearing the loud mage delinquents up the road, the locals warmly accept the campus as part of village life.",
        "Between vending-machine coffee runs, frozen blood popsicles stocked for Haller, Kakya perching on roofs like a gargoyle eavesdropping on gossip, and Shrike buying groceries like a walking funeral, the village has seen everything."
      ],
      facts: [
        { label: "Residents", value: "Ordinary humans & beastfolk" },
        { label: "Campus Relations", value: "Accepted as part of the village" },
        { label: "Local Hazards", value: "Rooftop harpies, stray ice spells, rumor inflation" }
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
          prophecy: "Kakya won't drop snow on anyone from the dorm roof today.",
          trueText: "She's weirdly polite today — probably planning something worse.",
          flipText: "Direct hit on Haller's cap from three stories up. A fistfight starts in 8 seconds."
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
        "Codename only — her real name is strictly redacted. Before the Lockout started trapping students on the peak for her, Shrike was Ice Box's wrangler and jailer. Serious, genuinely terrifying, and perpetually framed as if the entire world around her is about to mourn. Back in the day she hunted rogue mages deemed threats to everyone around them; now she's a dedicated weirdo professor who takes her job seriously while accidentally making the whole class burst out laughing with bone-dry humor and bizarre mid-lecture tangents.",
      stats: [
        { label: "Real Name", value: "[REDACTED] (Codename: Shrike)" },
        { label: "Former Occupation", value: "Sanctioned Mage-Killer" },
        { label: "Residency", value: "Permanent Mountain Resident" },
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
      epithet: "Rooftop Gargoyle & Campus Rumor Broker",
      role: "Class 1 Student · Harpy Mage",
      accent: "#c9850c",
      defaultExpression: "d_1",
      bio:
        "\"Kakya Paprika\" isn't even her real name — only the faculty know what's actually printed on her enrollment file. A harpy mage with a rotten attitude and an even worse addiction to pranks, she perches on ledges and rooftops like a feathered gargoyle, eavesdropping on everything and hoarding every rumor on the mountain. Pure chaotic-neutral menace, deeply annoying, and honestly a little bit evil — yet surprisingly reliable if you offer her a deal worth her time.",
      stats: [
        { label: "Real Name", value: "Unknown (Faculty Eyes Only)" },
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
        }
      ],
      upcomingExpressions: ["Smug (Soon)", "Prank Mode (Soon)", "Skill (Soon)"],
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
          rumor: "\"Heard Prof. Shrike talking to the Lead Researcher at 3 AM near the leyline pylons. Even she looked weirded out by the readings.\""
        },
        {
          price: "DEAL: Free (Because It's Funny)",
          rumor: "\"I hid Haller's spare sunglasses on the belltower roof. Give it ten minutes.\""
        }
      ],
      secret:
        "Her snooping isn't just petty entertainment — because she flies around the ridge and perches over every corner of the campus and village, Kakya has noticed tiny anomalies around the Lockout perimeter nobody on the ground has spotted yet."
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
        { label: "Lineage", value: "Traditionalist Elven Family (Reject Heir)" },
        { label: "Grades", value: "Top of the Charts (Zero Effort)" }
      ],
      expressions: [
        {
          id: "e_1",
          code: "e_1",
          label: "Neutral",
          src: "assets/images/characters/tsar_neutral.webp",
          quote: "\"Tour got frozen out, tickets refunded, Wi-Fi's at one bar because Herta's gambling again... eh. Grab a chair, I'll play the acoustic version.\"",
          caption: "Unbothered v-kei royalty in the snow — chillest resident on the entire peak."
        }
      ],
      upcomingExpressions: ["Singing (Soon)", "Smile (Soon)", "Skill (Soon)"],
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
        "His elven family keeps sending furious letters that get spat straight back out of the Looping Forest at the foot of the mountain — which, honestly, is the one part of the Lockout Tsar doesn't mind at all."
    },
    {
      id: "researcher-slot",
      code: "F+",
      name: "Lead Researcher & More",
      epithet: "Permanent Staff & Upcoming Class 1 Cast",
      role: "Dossier Slot · Ready to Expand",
      accent: "#225c4a",
      defaultExpression: "slot",
      bio:
        "Alongside Professor Shrike, the Lead Researcher is the other permanent mountain resident dedicated to studying the dense Ether Leyline convergence under Ice Box — now working overtime to figure out why the instruments caught nothing before the Lockout hit.",
      stats: [
        { label: "Lead Researcher", value: "Permanent Resident · Dossier Coming Soon" },
        { label: "Current Cast", value: "Herta (A) · Haller (B) · Shrike (C) · Kakya (D) · Tsar (E)" },
        { label: "Expandable", value: "Drop new sprites into assets/images/characters/" }
      ],
      expressions: [],
      secret:
        "Send over the Lead Researcher's profile or any new student sprites whenever you're ready and they'll slot straight into this roster!"
    }
  ],

  locations: [
    {
      title: "Ice Box Campus & Dorms",
      meta: "ANNEX · CLASS 1 QUARTERS",
      image: "assets/images/characters/shrike_neutral.webp",
      description:
        "One lecture hall, drafty dorm rooms, Shrike's unexpectedly hilarious weapon tangents, abysmal Wi-Fi, and the highest concentration of mage delinquents per square meter."
    },
    {
      title: "Ether Leyline Research Wing",
      meta: "RESTRICTED · HIGH DENSITY",
      image: "assets/images/characters/herta_skill.webp",
      description:
        "Built right over the mountain's leyline crossings. Packed with ether gauges that insisted everything was fine right up until the world locked shut."
    },
    {
      title: "Ice Box Village & Rooftops",
      meta: "MOUNTAIN PEAK · HUMANS & BEASTFOLK",
      image: "assets/images/characters/kakya_neutral.webp",
      description:
        "Snow-capped roofs where Kakya perches like a gargoyle, normal folk and beastfolk shopkeepers who treat chaotic mages like ordinary neighbors, and Haller's blood popsicle freezer."
    },
    {
      title: "The Looping Forest & Ridge",
      meta: "PERIMETER · LOCKOUT BOUNDARY",
      image: "assets/images/characters/tsar_neutral.webp",
      description:
        "Cross the treeline going down and you snap back to the village; walk in from outside and the woods spit you away from the mountain. Try flying, and the sky turns white."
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
