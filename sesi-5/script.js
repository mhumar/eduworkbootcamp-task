// Data 50 Album CD (10 album per genre: Hip-Hop, Pop, R&B, Britpop & Alt-Rock, K-Pop)
const albums = [
  // ================= HIP-HOP (10) =================
  {
    id: 1,
    title: "good kid, m.A.A.d city",
    artist: "Kendrick Lamar",
    genre: "Hip-Hop",
    year: 2012,
    price: 265000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Sherane a.k.a Master Splinter's Daughter",
      "Bitch, Don't Kill My Vibe",
      "Backseat Freestyle",
      "Money Trees",
      "m.A.A.d city",
      "Swimming Pools (Drank)",
    ],
  },
  {
    id: 2,
    title: "Utopia",
    artist: "Travis Scott",
    genre: "Hip-Hop",
    year: 2023,
    price: 295000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "HYAENA",
      "THANK GOD",
      "MODERN JAM",
      "MY EYES",
      "FE!N",
      "I KNOW ?",
    ],
  },
  {
    id: 3,
    title: "Whole Lotta Red",
    artist: "Playboi Carti",
    genre: "Hip-Hop",
    year: 2020,
    price: 285000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Rockstar Made",
      "Go2DaMoon",
      "Stop Breathing",
      "Sky",
      "Vamp Anthem",
      "New N3on",
    ],
  },
  {
    id: 4,
    title: "HARDSTONE PSYCHO",
    artist: "Don Toliver",
    genre: "Hip-Hop",
    year: 2024,
    price: 275000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "KRYPTONITE",
      "TORE UP",
      "BROTHER STONE",
      "BANDIT",
      "ATTITUDE",
      "NEW DROP",
    ],
  },
  {
    id: 5,
    title: "ASTROWORLD",
    artist: "Travis Scott",
    genre: "Hip-Hop",
    year: 2018,
    price: 280000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "STARGAZING",
      "SICKO MODE",
      "STOP TRYING TO BE GOD",
      "NO BYSTANDERS",
      "SKELETONS",
      "CAN'T SAY",
    ],
  },
  {
    id: 6,
    title: "GNX",
    artist: "Kendrick Lamar",
    genre: "Hip-Hop",
    year: 2024,
    price: 290000,
    status: "Pre-Order",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "wacced out murals",
      "squabble up",
      "luther",
      "tv off",
      "reincarnated",
      "heart pt. 6",
    ],
  },
  {
    id: 7,
    title: "CHROMAKOPIA",
    artist: "Tyler, The Creator",
    genre: "Hip-Hop",
    year: 2024,
    price: 285000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "St. Chroma",
      "Rah Tah Tah",
      "Noid",
      "Darling, I",
      "Sticky",
      "Like Him",
    ],
  },
  {
    id: 8,
    title: "HEROES & VILLAINS",
    artist: "Metro Boomin",
    genre: "Hip-Hop",
    year: 2022,
    price: 270000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1461784121038-f088ca1e7714?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "On Time",
      "Superhero",
      "Too Many Nights",
      "Raindrops",
      "Creepin'",
      "Niagara Falls",
    ],
  },
  {
    id: 9,
    title: "2014 Forest Hills Drive",
    artist: "J. Cole",
    genre: "Hip-Hop",
    year: 2014,
    price: 255000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Intro",
      "January 28th",
      "Wet Dreamz",
      "No Role Modelz",
      "G.O.M.D.",
      "Love Yourz",
    ],
  },
  {
    id: 10,
    title: "Die Lit",
    artist: "Playboi Carti",
    genre: "Hip-Hop",
    year: 2018,
    price: 275000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Long Time (Intro)",
      "R.I.P.",
      "Lean 4 Real",
      "Shoota",
      "FlatBed Freestyle",
      "No Time",
    ],
  },

  // ================= POP (10) =================
  {
    id: 11,
    title: "1989 (Taylor's Version)",
    artist: "Taylor Swift",
    genre: "Pop",
    year: 2023,
    price: 280000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Welcome To New York",
      "Blank Space",
      "Style",
      "Out Of The Woods",
      "Shake It Off",
      "Wildest Dreams",
    ],
  },
  {
    id: 12,
    title: "HIT ME HARD AND SOFT",
    artist: "Billie Eilish",
    genre: "Pop",
    year: 2024,
    price: 275000,
    status: "Pre-Order",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "SKINNY",
      "LUNCH",
      "CHIHIRO",
      "BIRDS OF A FEATHER",
      "WILDFLOWER",
      "L'AMOUR DE MA VIE",
    ],
  },
  {
    id: 13,
    title: "THE FIRST TIME",
    artist: "The Kid LAROI",
    genre: "Pop",
    year: 2023,
    price: 265000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "SORRY",
      "BLEED",
      "NIGHTS LIKE THIS",
      "TOO MUCH",
      "LOVE AGAIN",
      "WHAT'S THE MOVE?",
    ],
  },
  {
    id: 14,
    title: "Short n' Sweet",
    artist: "Sabrina Carpenter",
    genre: "Pop",
    year: 2024,
    price: 270000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Taste",
      "Please Please Please",
      "Good Graces",
      "Espresso",
      "Bed Chem",
      "Juno",
    ],
  },
  {
    id: 15,
    title: "GUTS",
    artist: "Olivia Rodrigo",
    genre: "Pop",
    year: 2023,
    price: 260000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "all-american bitch",
      "bad idea right?",
      "vampire",
      "get him back!",
      "making the bed",
      "logical",
    ],
  },
  {
    id: 16,
    title: "Future Nostalgia",
    artist: "Dua Lipa",
    genre: "Pop",
    year: 2020,
    price: 245000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Future Nostalgia",
      "Don't Start Now",
      "Physical",
      "Levitating",
      "Break My Heart",
      "Hallucinate",
    ],
  },
  {
    id: 17,
    title: "eternal sunshine",
    artist: "Ariana Grande",
    genre: "Pop",
    year: 2024,
    price: 275000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "intro (end of the world)",
      "bye",
      "eternal sunshine",
      "supernatural",
      "yes, and?",
      "we can't be friends",
    ],
  },
  {
    id: 18,
    title: "Harry's House",
    artist: "Harry Styles",
    genre: "Pop",
    year: 2022,
    price: 260000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Music For a Sushi Restaurant",
      "Late Night Talking",
      "Grapejuice",
      "As It Was",
      "Daylight",
      "Matilda",
    ],
  },
  {
    id: 19,
    title: "BRAT",
    artist: "Charli xcx",
    genre: "Pop",
    year: 2024,
    price: 265000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "360",
      "Sympathy is a knife",
      "Von dutch",
      "Everything is romantic",
      "Apple",
      "365",
    ],
  },
  {
    id: 20,
    title: "Doo-Wops & Hooligans",
    artist: "Bruno Mars",
    genre: "Pop",
    year: 2010,
    price: 235000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1461784121038-f088ca1e7714?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Grenade",
      "Just the Way You Are",
      "Our First Time",
      "Runaway Baby",
      "Marry You",
      "Talking to the Moon",
    ],
  },

  // ================= R&B (10) =================
  {
    id: 21,
    title: "Blonde",
    artist: "Frank Ocean",
    genre: "R&B",
    year: 2016,
    price: 340000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    tracks: ["Nikes", "Ivy", "Pink + White", "Solo", "Self Control", "Nights"],
  },
  {
    id: 22,
    title: "SOS",
    artist: "SZA",
    genre: "R&B",
    year: 2022,
    price: 260000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80",
    tracks: ["SOS", "Kill Bill", "Seek & Destroy", "Low", "Blind", "Snooze"],
  },
  {
    id: 23,
    title: "After Hours",
    artist: "The Weeknd",
    genre: "R&B",
    year: 2020,
    price: 270000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Alone Again",
      "Heartless",
      "Blinding Lights",
      "In Your Eyes",
      "Save Your Tears",
      "After Hours",
    ],
  },
  {
    id: 24,
    title: "Freudian",
    artist: "Daniel Caesar",
    genre: "R&B",
    year: 2017,
    price: 275000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Get You",
      "Best Part",
      "Hold Me Down",
      "We Find Love",
      "Blessed",
      "Japanese Denim",
    ],
  },
  {
    id: 25,
    title: "Wasteland",
    artist: "Brent Faiyaz",
    genre: "R&B",
    year: 2022,
    price: 265000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "VILLAIN'S THEME",
      "LOOSE CHANGE",
      "ALL MINE",
      "PRICE OF FAME",
      "JACKIE BROWN",
      "GRAVITY",
    ],
  },
  {
    id: 26,
    title: "Ctrl",
    artist: "SZA",
    genre: "R&B",
    year: 2017,
    price: 250000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Supermodel",
      "Love Galore",
      "Doves in the Wind",
      "The Weekend",
      "Garden (Say It Like Dat)",
      "Broken Clocks",
    ],
  },
  {
    id: 27,
    title: "Gemini Rights",
    artist: "Steve Lacy",
    genre: "R&B",
    year: 2022,
    price: 255000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Static",
      "Helmet",
      "Mercury",
      "Bad Habit",
      "Sunshine",
      "Give You the World",
    ],
  },
  {
    id: 28,
    title: "Red Moon in Venus",
    artist: "Kali Uchis",
    genre: "R&B",
    year: 2023,
    price: 265000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "I Wish you Roses",
      "Worth the Wait",
      "Moonlight",
      "Fantasy",
      "Endlessly",
      "All Mine",
    ],
  },
  {
    id: 29,
    title: "Still Over It",
    artist: "Summer Walker",
    genre: "R&B",
    year: 2021,
    price: 245000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Bitter",
      "Ex For A Reason",
      "No Love",
      "Throw It Away",
      "Constant Bullshit",
      "Unloyal",
    ],
  },
  {
    id: 30,
    title: "channel ORANGE",
    artist: "Frank Ocean",
    genre: "R&B",
    year: 2012,
    price: 310000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Thinkin Bout You",
      "Sweet Life",
      "Super Rich Kids",
      "Pyramids",
      "Lost",
      "Forrest Gump",
    ],
  },

  // ================= BRITPOP & ALT-ROCK (10) =================
  {
    id: 31,
    title: "(What's the Story) Morning Glory?",
    artist: "Oasis",
    genre: "Britpop & Alt-Rock",
    year: 1995,
    price: 255000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Hello",
      "Roll With It",
      "Wonderwall",
      "Don't Look Back in Anger",
      "Some Might Say",
      "Champagne Supernova",
    ],
  },
  {
    id: 32,
    title: "Definitely Maybe",
    artist: "Oasis",
    genre: "Britpop & Alt-Rock",
    year: 1994,
    price: 250000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Rock 'n' Roll Star",
      "Shakermaker",
      "Live Forever",
      "Supersonic",
      "Cigarettes & Alcohol",
      "Slide Away",
    ],
  },
  {
    id: 33,
    title: "Parklife",
    artist: "Blur",
    genre: "Britpop & Alt-Rock",
    year: 1994,
    price: 250000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1461784121038-f088ca1e7714?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Girls & Boys",
      "Tracy Jacks",
      "End of a Century",
      "Parklife",
      "To the End",
      "This Is a Low",
    ],
  },
  {
    id: 34,
    title: "Blur (Self-Titled)",
    artist: "Blur",
    genre: "Britpop & Alt-Rock",
    year: 1997,
    price: 245000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Beetlebum",
      "Song 2",
      "Country Sad Ballad Man",
      "M.O.R.",
      "On Your Own",
      "Look Inside America",
    ],
  },
  {
    id: 35,
    title: "AM",
    artist: "Arctic Monkeys",
    genre: "Britpop & Alt-Rock",
    year: 2013,
    price: 245000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1461784121038-f088ca1e7714?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Do I Wanna Know?",
      "R U Mine?",
      "One for the Road",
      "Arabella",
      "I Want It All",
      "I Wanna Be Yours",
    ],
  },
  {
    id: 36,
    title: "Different Class",
    artist: "Pulp",
    genre: "Britpop & Alt-Rock",
    year: 1995,
    price: 240000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Mis-Shapes",
      "Common People",
      "Disco 2000",
      "Sorted for E's & Wizz",
      "Underwear",
      "Something Changed",
    ],
  },
  {
    id: 37,
    title: "Urban Hymns",
    artist: "The Verve",
    genre: "Britpop & Alt-Rock",
    year: 1997,
    price: 245000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Bitter Sweet Symphony",
      "Sonnet",
      "The Drugs Don't Work",
      "Lucky Man",
      "One Day",
      "Space and Time",
    ],
  },
  {
    id: 38,
    title: "Dog Man Star",
    artist: "Suede",
    genre: "Britpop & Alt-Rock",
    year: 1994,
    price: 255000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Introducing the Band",
      "We Are the Pigs",
      "Heroine",
      "The Wild Ones",
      "New Generation",
      "The Asphalt World",
    ],
  },
  {
    id: 39,
    title: "The Bends",
    artist: "Radiohead",
    genre: "Britpop & Alt-Rock",
    year: 1995,
    price: 260000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Planet Telex",
      "The Bends",
      "High and Dry",
      "Fake Plastic Trees",
      "Just",
      "Street Spirit (Fade Out)",
    ],
  },
  {
    id: 40,
    title: "Is This It",
    artist: "The Strokes",
    genre: "Britpop & Alt-Rock",
    year: 2001,
    price: 240000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Is This It",
      "The Modern Age",
      "Soma",
      "Someday",
      "Last Nite",
      "Hard to Explain",
    ],
  },

  // ================= K-POP (10) =================
  {
    id: 41,
    title: "Get Up (2nd EP)",
    artist: "NewJeans",
    genre: "K-Pop",
    year: 2023,
    price: 310000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "New Jeans",
      "Super Shy",
      "ETA",
      "Cool With You",
      "Get Up",
      "ASAP",
    ],
  },
  {
    id: 42,
    title: "BORN PINK",
    artist: "BLACKPINK",
    genre: "K-Pop",
    year: 2022,
    price: 330000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Pink Venom",
      "Shut Down",
      "Typa Girl",
      "Yeah Yeah Yeah",
      "Hard to Love",
      "The Happiest Girl",
    ],
  },
  {
    id: 43,
    title: "Proof (Standard Edition)",
    artist: "BTS",
    genre: "K-Pop",
    year: 2022,
    price: 360000,
    status: "Pre-Order",
    image:
      "https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Born Singer",
      "No More Dream",
      "I NEED U",
      "RUN",
      "Blood Sweat & Tears",
      "Yet To Come",
    ],
  },
  {
    id: 44,
    title: "COLOR OUTSIDE THE LINES",
    artist: "CORTIS",
    genre: "K-Pop",
    year: 2025,
    price: 295000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    tracks: ["GO!", "What You Want", "FaSHioN", "JoyRide", "Lullaby"],
  },
  {
    id: 45,
    title: "GREENGREEN",
    artist: "CORTIS",
    genre: "K-Pop",
    year: 2026,
    price: 305000,
    status: "Pre-Order",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "TNT",
      "REDRED",
      "ACAI",
      "YOUNGCREATORCREW",
      "Wassup",
      "Blue Lips",
    ],
  },
  {
    id: 46,
    title: "SHOT CALLERS (1st EP)",
    artist: "LNGSHOT",
    genre: "K-Pop",
    year: 2026,
    price: 285000,
    status: "Pre-Order",
    image:
      "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Moonwalkin'",
      "Saucin'",
      "First Take",
      "Late Night",
      "Outro: Aim",
    ],
  },
  {
    id: 47,
    title: "The Chase",
    artist: "Hearts2Hearts",
    genre: "K-Pop",
    year: 2025,
    price: 290000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80",
    tracks: ["The Chase", "Butterflies", "Focus", "Style", "Echo"],
  },
  {
    id: 48,
    title: "DRIP",
    artist: "BABYMONSTER",
    genre: "K-Pop",
    year: 2024,
    price: 315000,
    status: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "CLIK CLAK",
      "DRIP",
      "Love, Maybe",
      "Really Like You",
      "FOREVER",
      "Love In My Heart",
    ],
  },
  {
    id: 49,
    title: "Whiplash",
    artist: "aespa",
    genre: "K-Pop",
    year: 2024,
    price: 295000,
    status: "In Stock",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Whiplash",
      "Kill It",
      "Flights, Not Feelings",
      "Pink Hoodie",
      "Flowers",
      "Just Another Girl",
    ],
  },
  {
    id: 50,
    title: "SPILL THE FEELS",
    artist: "SEVENTEEN",
    genre: "K-Pop",
    year: 2024,
    price: 325000,
    status: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80",
    tracks: [
      "Eyes on you",
      "LOVE, MONEY, FAME",
      "1 TO 13",
      "Candy",
      "Rain",
      "Water",
    ],
  },
];

const WHATSAPP_NUMBER = "6281234567890";
let currentGenre = "all";
let currentSort = "featured";
let currentSearch = "";
let activeAlbum = null;
let cart = JSON.parse(localStorage.getItem("music_cd_cart")) || [];

const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const filterPanel = document.getElementById("filterPanel");
const toggleFilterBtn = document.getElementById("toggleFilterBtn");
const filterBtnText = document.getElementById("filterBtnText");
const sortSelect = document.getElementById("sortSelect");
const genrePills = document.querySelectorAll(".genre-pill");
const toggleSearchBtn = document.getElementById("toggleSearchBtn");
const searchBarWrap = document.getElementById("searchBarWrap");
const searchInput = document.getElementById("searchInput");

const modalOverlay = document.getElementById("modalOverlay");
const drawerOverlay = document.getElementById("drawerOverlay");
const cartBadge = document.getElementById("cartBadge");
const cartItemsEl = document.getElementById("cartItems");
const cartEmptyEl = document.getElementById("cartEmpty");
const cartFooterEl = document.getElementById("cartFooter");
const cartTotalEl = document.getElementById("cartTotal");

function formatRupiah(num) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(num);
}

function getBadgeClass(status) {
  if (status === "Pre-Order") return "preorder";
  if (status === "Limited Edition") return "limited";
  if (status === "Best Seller") return "bestseller";
  return "";
}

function getFilteredAlbums() {
  let list = albums.filter((album) => {
    const matchGenre = currentGenre === "all" || album.genre === currentGenre;
    const q = currentSearch.toLowerCase();
    const matchSearch =
      album.title.toLowerCase().includes(q) ||
      album.artist.toLowerCase().includes(q) ||
      album.genre.toLowerCase().includes(q);
    return matchGenre && matchSearch;
  });

  if (currentSort === "asc") list.sort((a, b) => a.price - b.price);
  if (currentSort === "desc") list.sort((a, b) => b.price - a.price);
  if (currentSort === "newest") list.sort((a, b) => b.year - a.year);
  return list;
}

function renderProducts() {
  const list = getFilteredAlbums();
  resultCount.textContent = `Menampilkan ${list.length} CD`;
  productGrid.innerHTML = "";

  if (list.length === 0) {
    emptyState.style.display = "block";
    return;
  }
  emptyState.style.display = "none";

  list.forEach((album) => {
    const fallback = `https://placehold.co/600x600/080f1b/329dd2?text=${encodeURIComponent(album.title)}`;
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
                    <div class="img-box">
                        <span class="status-badge ${getBadgeClass(album.status)}">${album.status}</span>
                        <img src="${album.image}" alt="${album.title}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';">
                        <span class="cd-format-tag">CD • ${album.year}</span>
                    </div>
                    <div class="card-artist">${album.artist}</div>
                    <h3 class="card-title">${album.title}</h3>
                    <div class="card-bottom">
                        <span class="card-price">${formatRupiah(album.price)}</span>
                        <button type="button" class="quick-add-btn">+ Cart</button>
                    </div>
                `;
    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("quick-add-btn")) return;
      openModal(album, fallback);
    });
    card.querySelector(".quick-add-btn").addEventListener("click", (e) => {
      addToCart(album);
      const btn = e.currentTarget;
      btn.textContent = "Added";
      setTimeout(() => {
        btn.textContent = "+ Cart";
      }, 700);
    });
    productGrid.appendChild(card);
  });
}

function openModal(album, fallback) {
  activeAlbum = album;
  const img = document.getElementById("modalImg");
  img.src = album.image;
  img.alt = album.title;
  img.onerror = () => {
    img.src = fallback;
  };
  document.getElementById("modalGenre").textContent = album.genre;
  document.getElementById("modalYear").textContent = album.year;
  document.getElementById("modalTitle").textContent = album.title;
  document.getElementById("modalArtist").textContent = album.artist;
  document.getElementById("modalPrice").textContent = formatRupiah(album.price);
  document.getElementById("modalToast").style.display = "none";

  const tracklistEl = document.getElementById("modalTracklist");
  tracklistEl.innerHTML = "";
  album.tracks.forEach((track, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="track-num">${i + 1}.</span><span>${track}</span>`;
    tracklistEl.appendChild(li);
  });

  modalOverlay.classList.add("open");
}

function saveCart() {
  localStorage.setItem("music_cd_cart", JSON.stringify(cart));
}

function addToCart(album) {
  const found = cart.find((c) => c.id === album.id);
  if (found) found.qty += 1;
  else cart.push({ ...album, qty: 1 });
  saveCart();
  renderCart();
}

function updateQty(id, delta) {
  const idx = cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter((c) => c.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartBadge.textContent = totalQty;
  cartTotalEl.textContent = formatRupiah(totalPrice);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "";
    cartEmptyEl.style.display = "block";
    cartFooterEl.style.display = "none";
    return;
  }

  cartEmptyEl.style.display = "none";
  cartFooterEl.style.display = "block";
  cartItemsEl.innerHTML = "";

  cart.forEach((item) => {
    const fallback = `https://placehold.co/150x150/080f1b/329dd2?text=${encodeURIComponent(item.title)}`;
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
                    <img src="${item.image}" alt="${item.title}" onerror="this.onerror=null;this.src='${fallback}';">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-meta">${item.artist} • CD (${item.year})</div>
                        <div class="cart-item-price">${formatRupiah(item.price)}</div>
                        <div class="qty-row">
                            <div class="qty-group">
                                <button type="button" class="qty-btn btn-minus">-</button>
                                <span class="qty-num">${item.qty}</span>
                                <button type="button" class="qty-btn btn-plus">+</button>
                            </div>
                            <button type="button" class="remove-btn">Remove</button>
                        </div>
                    </div>
                `;
    el.querySelector(".btn-minus").addEventListener("click", () =>
      updateQty(item.id, -1),
    );
    el.querySelector(".btn-plus").addEventListener("click", () =>
      updateQty(item.id, 1),
    );
    el.querySelector(".remove-btn").addEventListener("click", () =>
      removeItem(item.id),
    );
    cartItemsEl.appendChild(el);
  });
}

// Event Listeners
toggleFilterBtn.addEventListener("click", () => {
  const isOpen = filterPanel.classList.toggle("open");
  filterBtnText.textContent = isOpen ? "Hide Filter" : "Show Filter";
});

toggleSearchBtn.addEventListener("click", () => {
  const isOpen = searchBarWrap.classList.toggle("open");
  if (isOpen) searchInput.focus();
});

searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value.trim();
  renderProducts();
});

sortSelect.addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderProducts();
});

genrePills.forEach((pill) => {
  pill.addEventListener("click", () => {
    currentGenre = pill.dataset.genre;
    genrePills.forEach((p) => p.classList.toggle("active", p === pill));
    renderProducts();
  });
});

document.querySelectorAll("[data-nav-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    const genre = link.dataset.navFilter;
    currentGenre = genre;
    genrePills.forEach((p) =>
      p.classList.toggle("active", p.dataset.genre === genre),
    );
    renderProducts();
  });
});

document
  .getElementById("closeModalBtn")
  .addEventListener("click", () => modalOverlay.classList.remove("open"));
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove("open");
});
document.getElementById("modalAddBtn").addEventListener("click", () => {
  if (activeAlbum) addToCart(activeAlbum);
  document.getElementById("modalToast").style.display = "block";
});

document
  .getElementById("openCartBtn")
  .addEventListener("click", () => drawerOverlay.classList.add("open"));
document
  .getElementById("closeCartBtn")
  .addEventListener("click", () => drawerOverlay.classList.remove("open"));
drawerOverlay.addEventListener("click", (e) => {
  if (e.target === drawerOverlay) drawerOverlay.classList.remove("open");
});
document.getElementById("clearCartBtn").addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return;
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  let msg = `Halo *SideA Archive*, saya ingin memesan album CD:\n\n`;
  cart.forEach((item, idx) => {
    msg += `${idx + 1}. ${item.title} - ${item.artist} (CD, ${item.year}) x${item.qty} - ${formatRupiah(item.price * item.qty)}\n`;
  });
  msg += `\n*Total:* ${formatRupiah(total)}`;
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
    "_blank",
    "noopener,noreferrer",
  );
});

// Init
renderProducts();
renderCart();
