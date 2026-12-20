/**
 * SINGLE SOURCE OF TRUTH FOR YOUR OOC.AI STORY WORLDVIEW
 * ------------------------------------------------------
 * Edit titles, lore, characters, locations, OOC link, and soundtrack tracks here.
 * No HTML changes needed!
 */
window.STORY_DATA = {
  meta: {
    brand: "WINTER OVERLOOK",
    eyebrow: "OOC.AI ORIGINAL WORLDVIEW ARCHIVE",
    title: "Still, the Snow's Too Bright to Hate Today",
    subtitle:
      "Same street, same winter static, same quiet mountain town down in the valley — until a stray gust of snow catches the light just right.",
    oocUrl: "https://ooc.ai", // Replace with your exact OOC.ai story URL once published
    tags: ["Slice of Life", "Winter Melancholy", "Slow Burn", "Atmospheric"],
    heroAnimated: "assets/images/hero-animated.webp",
    heroStill: "assets/images/hero-still.jpg",
    heroBadge: "LIVE SCENE · OVERLOOK RIDGE",
    heroCaption: "FIG. 01 — Late afternoon above the snowbound valley, holding warm convenience-store coffee.",
    worldLead:
      "Replace these placeholder entries with your story's exact lore, rules, and timeline whenever you're ready.",
    footerCredit: "Winter Overlook — Companion Worldview Archive for OOC.ai."
  },

  lore: [
    {
      id: "atmosphere",
      code: "FILE 01",
      name: "The Winter Loop",
      title: "Nothing Seems New — Until It Does",
      paragraphs: [
        "Set in a quiet snowbound valley town where every weekday feels like a rerun of the last. Buses run on the same frozen timetable, vending machines hum in the dark, and the sky stays a sharp, cloudless winter blue.",
        "This worldview leans into grounded quiet moments: shared convenience-store coffee on the ridge, dry humor, unspoken fatigue, and the small unexpected warmth that breaks through routine."
      ],
      facts: [
        { label: "Season", value: "Deep Winter" },
        { label: "Tone", value: "Bittersweet · Dry · Cozy" },
        { label: "Soundscape", value: "Japanese Shoegaze & Fuzz Rock" }
      ]
    },
    {
      id: "valley",
      code: "FILE 02",
      name: "The Valley Town",
      title: "Roofs Under Fresh Snow",
      paragraphs: [
        "Tucked below the mountain overlook is a small cluster of pitched-roof homes, corner shops, and steep winding paths that ice over after dusk.",
        "From the hillside, you can see almost the entire town at once — close enough to feel familiar, distant enough to catch your breath."
      ],
      facts: [
        { label: "Landmarks", value: "Overlook Ridge · Station · Pine Trail" },
        { label: "Weather", value: "Crisp wind & light drifting snow" },
        { label: "Best Time", value: "Late afternoon golden-blue hour" }
      ]
    },
    {
      id: "play-notes",
      code: "FILE 03",
      name: "OOC Play Guide",
      title: "How to Experience the Story",
      paragraphs: [
        "Take your time. Small observations — offering a spare scarf, noticing the weather, sitting in comfortable silence — carry as much weight as dramatic choices.",
        "Use the soundtrack player in the corner while reading on OOC.ai to set the mood."
      ],
      facts: [
        { label: "Platform", value: "OOC.ai" },
        { label: "Pacing", value: "Unhurried & character-driven" },
        { label: "Status", value: "Worldview in active development" }
      ]
    }
  ],

  characters: [
    {
      id: "protagonist",
      name: "Character Name (TBD)",
      role: "Main Cast · Overlook Regular",
      portrait: "assets/images/hero-animated.webp",
      portraitAlt: "Blue-haired character with round glasses in winter coat and plaid scarf holding coffee",
      quote: "\"Wrong turn, same street... still, the snow's too bright to hate today.\"",
      bio: "Always spotted in a heavy light-grey parka, blue-and-green plaid scarf, and thin round glasses. Carries an understated smile that hides tired eyes — the kind of person who claims nothing surprises them anymore, yet still pauses on the ridge to watch the snow catch the sun.",
      stats: [
        { label: "Signature Item", value: "Warm Iced-Latte / Hot Coffee Cup" },
        { label: "Palette", value: "Cobalt Blue · Pine Plaid · Cream" },
        { label: "Energy", value: "Dry, observant, quietly warm" }
      ],
      secret: "Placeholder secret dossier — replace with their backstory, hidden motive, or relationship hook for OOC players."
    },
    {
      id: "cast-slot-2",
      name: "Second Character (Slot)",
      role: "Coming Soon",
      portrait: "",
      portraitAlt: "",
      quote: "\"Add another cast member anytime inside js/story-data.js.\"",
      bio: "Drop a portrait image into assets/images/ and fill out this entry in js/story-data.js to expand the character roster.",
      stats: [
        { label: "Role", value: "TBD" },
        { label: "Connection", value: "TBD" }
      ],
      secret: "Hidden character notes go here."
    }
  ],

  locations: [
    {
      title: "Overlook Ridge",
      meta: "ELEVATION · NORTH TRAIL",
      image: "assets/images/hero-still.jpg",
      description: "The windy turnout above the valley where the pines frame the snow-covered roofs below. The unofficial meeting spot for late-afternoon coffee."
    },
    {
      title: "Snowbound Valley",
      meta: "RESIDENTIAL · DOWNHILL",
      image: "",
      description: "Narrow winter lanes, steep roofs, and quiet streetlights flickering on around 4:30 PM. Add location art to assets/images/ to display it here."
    },
    {
      title: "Last-Stop Bus Shelter",
      meta: "TRANSIT · EDGE OF TOWN",
      image: "",
      description: "Scratched plexiglass, faint radio static, and headlights cutting through blowing snow dust. A place where people end up when they're lost again."
    }
  ],

  soundtrack: [
    {
      num: "TRACK 01",
      title: "Lost Again (Snow Glare)",
      vibe: "Japanese Shoegaze × 90s Desert Rock · 90 BPM",
      src: "assets/audio/theme.mp3", // Drop your Suno / ACE-Step MP3 here!
      cover: "assets/images/hero-still.jpg",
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
