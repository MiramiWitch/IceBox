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
      "One class. One Lead Professor, one Lead Researcher, and a volatile hotpot of messy idiots with terrifyingly strong magic, trapped on a perpetually frozen leyline mountain with a village of unfazed locals and beastfolk.",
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
      label: "❄ Herta (Animated)",
      src: "assets/images/hero-animated.webp",
      badge: "LIVE SCENE · HERTA YUFFE",
      caption: "FIG. 01 — Herta Yuffe above the Ice Box valley. Her transfer date was literally 1 day after the Lockout hit.",
      frameClass: ""
    },
    {
      id: "herta-skill",
      label: "✦ Herta (Skill Active)",
      src: "assets/images/characters/herta_skill.webp",
      badge: "ETHER PRECOGNITION · 50/50 COIN FLIP",
      caption: "FIG. 02 — Herta activating her future-sight at night. Fifty percent accurate; fifty percent the exact opposite.",
      frameClass: "is-skill"
    },
    {
      id: "haller-live",
      label: "⚡ Haller Toshi",
      src: "assets/images/characters/haller_neutral.webp",
      badge: "CLASS 1 · HALLER TOSHI",
      caption: "FIG. 03 — Haller Toshi in his natural habitat: freezing mountain air, sunglasses on, looking for trouble.",
      frameClass: "is-crimson"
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
          "Any attempt to approach or escape by air — flight spells, brooms, or airships — triggers an instant, violent localized blizzard blocking the sky.",
        result: "OUTCOME → Zero-visibility whiteout wall"
      }
    ],
    missionLabel: "ACTIVE OBJECTIVE // CLASS 1",
    missionText:
      "Figure out what triggered the Mountain Lockout, trace how the underlying Ether Leylines were hijacked or fractured, and break the phenomenon — while surviving dorm life with the loudest, messiest mages in the university system.",
    missionStat: "CLASS ROSTER: 1 Lead Professor · 1 Lead Researcher · 1 Chaotic Class"
  },

  lore: [
    {
      id: "campus",
      code: "FILE 01",
      name: "The Ice Box Campus",
      title: "Where Difficult Mages Get Sent to Cool Off",
      paragraphs: [
        "Officially, Ice Box is just one satellite campus among many operated by the Mage University. Unofficially, it is the dumping ground for delinquents, disciplinary nightmares, and students with abilities too awkward or volatile for main-campus etiquette.",
        "The entire student body fits into a single chaotic class overseen by just two faculty members: one Lead Professor and one Lead Researcher. Between freezing lecture rooms, rowdy dorm corridors, and oversized egos, peace and quiet is an endangered species."
      ],
      facts: [
        { label: "Structure", value: "1 Class · 1 Professor · 1 Researcher" },
        { label: "Reputation", value: "Messy even by mage-uni standards" },
        { label: "Climate", value: "Perpetually snow-covered peak" }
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
        "From late-night coffee runs and corner-store snacks to frozen blood popsicles stocked for a certain noisy vampire, the village keeps the students fed, grounded, and mildly tolerated."
      ],
      facts: [
        { label: "Residents", value: "Ordinary humans & beastfolk" },
        { label: "Campus Relations", value: "Accepted as part of the village" },
        { label: "Local Economy", value: "Coffee, winter gear, & odd student errands" }
      ]
    }
  ],

  characters: [
    {
      id: "herta",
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
        { label: "Financial Pattern", value: "Wins massive or loses 99% — never quits" }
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
          label: "Joy (Animated)",
          src: "assets/images/hero-animated.webp",
          quote: "\"Either my prediction market just hit 800%, or the snow glare actually looks nice today.\"",
          caption: "Rare genuine smile — animated seamless winter wind & snow loop."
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
          id: "a_10",
          code: "a_10 · SKILL",
          label: "✦ Skill Usage",
          src: "assets/images/characters/herta_skill.webp",
          isSkill: true,
          quote: "\"Fifty percent chance this is exactly what happens. Fifty percent chance reality flips it upside down. Still want to know?\"",
          caption: "Ether Precognition active — iridescent butterflies trace branching futures."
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
          prophecy: "We will find a completely quiet spot to review the leyline charts.",
          trueText: "For twenty blessed minutes, nobody yells in the hallway.",
          flipText: "Haller starts a fistfight outside the library window in 40 seconds."
        },
        {
          prophecy: "My latest prediction-market bet is going to double my savings.",
          trueText: "JACKPOT (+340%). She buys six iced lattes and immediately bets it all again.",
          flipText: "WIPEOUT (-99%). Down to pocket change and one lukewarm convenience-store coffee."
        },
        {
          prophecy: "The weather along the ridge will stay calm until nightfall.",
          trueText: "Crisp blue sky and gentle drifting snow all afternoon.",
          flipText: "Instant horizontal sleet the second anyone steps off the porch."
        },
        {
          prophecy: "Nobody in Class 1 will accidentally freeze a dorm hallway tonight.",
          trueText: "Surprisingly, the floor stays dry and un-glaciated.",
          flipText: "The entire second floor is now an Olympic skating rink. Haller denies involvement."
        }
      ],
      secret:
        "Because her visions carry a clean 50/50 split between exact truth and exact inversion, Herta actually uses her research skills to cross-check her own prophecies — though she refuses to stop gambling on raw instinct anyway."
    },
    {
      id: "haller",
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
      id: "faculty-slots",
      name: "Faculty & Open Roster",
      epithet: "Class 1 Command & Upcoming Students",
      role: "2 Faculty · More Delinquents Incoming",
      accent: "#225c4a",
      defaultExpression: "slot",
      bio:
        "Ice Box runs on a skeleton crew: one Lead Professor trying to keep Class 1 from getting expelled (or blown up), one Lead Researcher obsessed with the mountain's intersecting Ether Leylines, and a growing roster of chaotic delinquent students trapped together until the Lockout breaks.",
      stats: [
        { label: "Lead Professor", value: "Dossier Slot — Ready to Fill" },
        { label: "Lead Researcher", value: "Dossier Slot — Ready to Fill" },
        { label: "Class 1 Students", value: "Herta · Haller · + Upcoming Cast" }
      ],
      expressions: [],
      secret:
        "To add the Lead Professor, Lead Researcher, or more students, drop their sprites into assets/images/characters/ and add an entry in js/story-data.js."
    }
  ],

  locations: [
    {
      title: "Ice Box Campus & Dorms",
      meta: "ANNEX · CLASS 1 QUARTERS",
      image: "assets/images/characters/herta_neutral.webp",
      description:
        "One lecture hall, drafty dorm rooms, overworked coffee machines, and the highest concentration of mage delinquents per square meter."
    },
    {
      title: "Ether Leyline Research Wing",
      meta: "RESTRICTED · HIGH DENSITY",
      image: "assets/images/characters/herta_skill.webp",
      description:
        "Built right over the mountain's leyline crossings. Packed with ether gauges that insisted everything was fine right up until the world locked shut."
    },
    {
      title: "Ice Box Village",
      meta: "MOUNTAIN PEAK · MIXED FOLK",
      image: "assets/images/characters/haller_neutral.webp",
      description:
        "Snow-capped roofs, normal folk and beastfolk shopkeepers who treat chaotic mage students like ordinary neighbors, and stocked freezer cases."
    },
    {
      title: "The Looping Forest & Ridge",
      meta: "PERIMETER · LOCKOUT BOUNDARY",
      image: "assets/images/hero-still.jpg",
      description:
        "Cross the treeline going down and you're back in the village; walk in from outside and the woods spit you straight back out. Try flying, and the sky turns white."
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
