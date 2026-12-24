/* ==========================================================
   BRIDGE CATALOGUE
   ----------------------------------------------------------
   Every film here is a real YouTube upload, embedded so each
   play counts as a view on the owner's channel. If an owner asks
   for a film to come off, delete its entry (and the creator if
   they have no other films) and publish.

   HOW TO ADD A FILM
   - youtube:   paste the full YouTube link exactly as you copy
                it (watch?v=..., youtu.be/..., /shorts/..., /live/...).
                Leave "" until you have it; the film still shows,
                with a "coming soon" player.
   - creator:   the `id` of an entry in `creators`.
   - crew:      major crew besides the director, as { role, name },
                e.g. { role: "Writer", name: "Ona Nwankwo" }. Use only
                what the filmmaker or their YouTube page gives.
   - synopsis:  the film's logline. It shows on cards and the film page.
   - genres / cast / languages / collections: free text lists.
                New values automatically become new filters.
   - featured:  true puts the film in the homepage hero rotation.
   - added:     the day the film went on Bridge (YYYY-MM-DD). Orders "Just added", newest first.
   - poster:    optional custom image URL. If empty, Bridge uses
                the YouTube thumbnail.

   HOW TO ADD A CREATOR (filmmaker or studio)
   - youtube:   their channel link, kept for our records only. Bridge
                doesn't link out to it, so viewers stay on Bridge.
   - avatar:    optional image URL.
   ========================================================== */

window.BRIDGE_DATA = {
  collections: [
    { id: "in-our-languages", title: "In Our Languages", description: "Films in Yoruba and other Nigerian languages." }
  ],

  creators: [
    {
      id: "jesimiel-bello",
      name: "Jesimiel Bello",
      location: "",
      youtube: "https://www.youtube.com/@Jesimiel_bello",
      avatar: "",
      bio: "Lighting and compositing artist who makes animated shorts in Blender."
    },
    {
      id: "nous",
      name: "NOUS",
      location: "Lagos",
      youtube: "https://www.youtube.com/@Nous.stories",
      avatar: "",
      bio: "Short films by writer and director Tomi Falore."
    },
    {
      id: "humans-of-africa-and-diaspora",
      name: "Humans of Africa and Diaspora",
      location: "",
      youtube: "https://www.youtube.com/@Humansofafricaanddiaspor",
      avatar: "",
      bio: "The YouTube home of Country Love."
    },
    {
      id: "keren-uzo-tv",
      name: "Keren Uzo TV",
      location: "Lagos",
      youtube: "https://www.youtube.com/@kerenuzoTV",
      avatar: "",
      bio: "Films from Keren Uzo and students of the Royal Arts Academy."
    },
    {
      id: "ms-e-studios",
      name: "Ms. E Studios",
      location: "Jos",
      youtube: "https://www.youtube.com/@ms-e-studios",
      avatar: "",
      bio: "Independent short films from Ms. E Studios."
    },
    {
      id: "azurian-studios",
      name: "Azurian Studios",
      location: "",
      youtube: "https://www.youtube.com/@azurianstudios3455",
      avatar: "",
      bio: "Home of Peter Oke's short films."
    },
    {
      id: "filmkulture",
      name: "Filmkulture",
      location: "",
      youtube: "https://www.youtube.com/@FeemKulture",
      avatar: "",
      bio: "Short films by writer, producer and director Festus Destiny."
    },
    {
      id: "nelson-concepts",
      name: "Nelson Concepts",
      location: "Lagos",
      youtube: "https://www.youtube.com/@Nelsonconcepts",
      avatar: "",
      bio: "Short films by Isaiah Peter-nelson, many of them shot on a phone."
    },
    {
      id: "alternative-vibe-studio",
      name: "Alternative Vibe Studio",
      location: "",
      youtube: "https://www.youtube.com/@AlternativeVibestudio",
      avatar: "",
      bio: "Independent studio making original Yoruba feature films."
    },
    {
      id: "nolly-plus-tv",
      name: "Nolly Plus TV",
      location: "",
      youtube: "https://www.youtube.com/@NollyPlusTv",
      avatar: "",
      bio: "New Nollywood releases and remastered classics from Ifeanyi Ikpoenyi's Nolly Plus TV."
    },
    {
      id: "castle-crew-tv",
      name: "Castle Crew TV",
      location: "",
      youtube: "https://www.youtube.com/@castlecrewtv",
      avatar: "",
      bio: "Castle Crew Productions makes Nollywood comedies, romances and Yoruba family dramas."
    }
  ],

  films: [
    {
      id: "happy-hour",
      added: "2026-12-13",
      title: "Happy Hour",
      year: 2021,
      runtime: 20,
      rating: "",
      languages: [],
      genres: ["Drama", "Thriller", "Short"],
      cast: ["Koffi Idowu-Nuel", "Georgette Monnou", "Sophia Oboh", "Dotun Johnson", "Benson Onwugbonu", "Paul Oke"],
      director: "Peter Oke",
      crew: [{ role: "Writer", name: "Peter Oke" }],
      creator: "azurian-studios",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=SZwLdfas8SA",
      synopsis: "Written and directed by Peter Oke. Five assassins are hired to kill the governor's son, and each picks the same day to strike: his wedding day. Now an interrogator has to work out who the real killer is."
    },
    {
      id: "country-love",
      added: "2026-12-13",
      title: "Country Love",
      year: 2026,
      runtime: 37,
      rating: "",
      languages: [],
      genres: ["Drama", "Romance", "Short"],
      cast: [],
      director: "",
      creator: "humans-of-africa-and-diaspora",
      collections: [],
      featured: true,
      youtube: "https://www.youtube.com/watch?v=ryUROhxSey8",
      synopsis: "A short film about love."
    },
    {
      id: "ada",
      added: "2026-12-13",
      title: "ADA",
      year: 2026,
      runtime: 15,
      rating: "",
      languages: [],
      genres: ["Drama", "Short"],
      cast: ["Ogemdi Uchegbu", "Cherish Moses", "Happiness Godswill"],
      director: "Eunice Sammy",
      crew: [
        { role: "Writer", name: "Ona Nwankwo" },
        { role: "Producer", name: "Territory Prod." },
        { role: "Cinematographer", name: "Victory Obialor" }
      ],
      creator: "ms-e-studios",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=hAm5CCtTOAk",
      synopsis: "Ada, a freshly graduated and ambitious eldest daughter, comes home one night to check on her dysfunctional family, and ends up paying a terrifying cost for freedom and peace."
    },
    {
      id: "home-with-you",
      added: "2026-12-13",
      title: "Home With You",
      year: 2025,
      runtime: 6,
      rating: "",
      languages: [],
      genres: ["Romance", "Short"],
      cast: ["Shamz Garuba", "Iyimide Ayo-Olumoko"],
      director: "Tomi Falore",
      crew: [{ role: "Writer", name: "Tomi Falore" }],
      creator: "nous",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=uFxYGpCo33s",
      synopsis: "Written and directed by Tomi Falore. When Deji's flight changes, two creatives meet by chance in a Lagos hotel lobby."
    },
    {
      id: "web-of-deceit",
      added: "2026-12-13",
      title: "Web of Deceit",
      year: 2025,
      runtime: 2,
      rating: "",
      languages: [],
      genres: ["Drama", "Short"],
      cast: ["Keren Uzo", "Angel", "James Shammah", "Ediediong", "Ojo"],
      director: "Kunle Akintola",
      crew: [
        { role: "Writer", name: "Kunle Akintola" },
        { role: "Cinematographer", name: "Moreen" }
      ],
      creator: "keren-uzo-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=9sIHqI9l6LY",
      synopsis: "Written and directed by Kunle Akintola. A short written, shot and edited in under five hours for a directing class at Royal Arts Academy, with Keren Uzo as Barrister Idowu."
    },
    {
      id: "a-lagos-story",
      added: "2026-12-13",
      title: "A Lagos Story",
      year: 2021,
      runtime: 5,
      rating: "",
      languages: [],
      genres: ["Comedy", "Short"],
      cast: ["Promise Agbor"],
      director: "Isaiah Peter-nelson",
      creator: "nelson-concepts",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=NWVpnam4lB8",
      synopsis: "An award-winning short, shot on a phone, about the daily wahala of getting by in the hustle and bustle of Lagos."
    },
    {
      id: "the-mouse",
      added: "2026-12-13",
      title: "The Mouse",
      year: 2021,
      runtime: 1,
      rating: "",
      languages: [],
      genres: ["Comedy", "Short"],
      cast: [],
      director: "Isaiah Peter-nelson",
      creator: "nelson-concepts",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=Tnv8gSGXjyQ",
      synopsis: "A girl and a mouse collide. Who shall prevail? A tiny short shot on a phone."
    },
    {
      id: "amina",
      added: "2026-12-12",
      title: "AMINA",
      year: 2022,
      runtime: 4,
      rating: "",
      languages: [],
      genres: ["Animation", "Short", "Sci-Fi"],
      cast: [],
      director: "Jesimiel Bello",
      creator: "jesimiel-bello",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=I82UNDLEpE4",
      synopsis: "A three-minute animated sci-fi short, made in Blender, about the clash between belief systems."
    },
    {
      id: "in-our-dreams-we-fly",
      added: "2026-12-15",
      title: "In Our Dreams We Fly",
      year: 2025,
      runtime: 8,
      rating: "",
      languages: [],
      genres: ["Drama", "Short"],
      cast: [],
      director: "Festus Destiny",
      crew: [{ role: "Writer", name: "Festus Destiny" }, { role: "Producer", name: "Festus Destiny" }],
      creator: "filmkulture",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=RMDZhJWzb5I",
      synopsis: "Written, produced and directed by Festus Destiny. A short film about a young girl and her sick sister."
    },
    {
      id: "if-wishes-were-horses",
      added: "2026-12-15",
      title: "If Wishes Were Horses",
      year: 2025,
      runtime: 3,
      rating: "",
      languages: [],
      genres: ["Drama", "Short"],
      cast: ["Festus Favour", "Mike Emmy", "Miracle Festus", "Olusegun Ifeoluwa"],
      director: "Festus Destiny",
      crew: [{ role: "Producer", name: "Festus Destiny" }],
      creator: "filmkulture",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=sxtMzp9CPiM",
      synopsis: "Produced and directed by Festus Destiny. If dreams had legs, would yours run wild? A story about hope, grief and finding happiness."
    },
    {
      id: "okan-meta",
      added: "2026-12-19",
      title: "Okan Meta",
      year: 2026,
      runtime: 70,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama", "Romance"],
      cast: ["Abiola Adebayo", "Seliat Adebowale", "Adeyemo Bowale Adeyanju"],
      director: "",
      crew: [],
      creator: "alternative-vibe-studio",
      collections: ["in-our-languages"],
      featured: true,
      youtube: "https://www.youtube.com/watch?v=URGL9Lgu1CI",
      synopsis: "Three people caught in a love triangle try to find their way through love's tangled web."
    },
    {
      id: "fatherhood",
      added: "2026-12-19",
      title: "Fatherhood",
      year: 2026,
      runtime: 71,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama"],
      cast: ["Ronke Odusanya", "Rotimi Salami", "Taiwo Ibikunle", "Mimisola Daniel"],
      director: "Afeez Balogun",
      crew: [{ role: "Writer", name: "Bowale Adeyanju" }, { role: "Producer", name: "Bowale Adeyanju" }, { role: "Cinematographer", name: "Happyness" }, { role: "Editor", name: "Goddayedit" }],
      creator: "alternative-vibe-studio",
      collections: ["in-our-languages"],
      featured: true,
      youtube: "https://www.youtube.com/watch?v=fQQpypKUjQ8",
      synopsis: "A mother is buried and a father comes home, but the danger never left."
    },
    {
      id: "life-after-holidays",
      added: "2026-12-23",
      title: "Life After Holidays",
      year: 2026,
      runtime: 114,
      rating: "",
      languages: [],
      genres: ["Drama"],
      cast: [],
      director: "",
      crew: [],
      creator: "nolly-plus-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=su5LqMQ9PhI",
      synopsis: "At a secondary school, an unexpected pregnancy, an online romance gone wrong and a fake illness scam pull students and a teacher into trouble."
    },
    {
      id: "war-in-the-church",
      added: "2026-12-23",
      title: "War in the Church",
      year: "",
      runtime: 109,
      rating: "",
      languages: [],
      genres: ["Drama", "Thriller"],
      cast: ["Kenneth Okonkwo"],
      director: "Ifeanyi Ikpoenyi",
      crew: [{ role: "Producer", name: "Ifeanyi Ikpoenyi" }],
      creator: "nolly-plus-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=ApUGPc-EvTA",
      synopsis: "A remastered Nollywood classic. A powerful mega-church bishop uses his spiritual authority to prey on his own congregation, until a grieving family declares war for justice."
    },
    {
      id: "the-suyis-genesis",
      added: "2026-12-24",
      title: "The Suyis Genesis",
      year: 2025,
      runtime: 133,
      rating: "",
      languages: [],
      genres: ["Comedy", "Family"],
      cast: ["Kanayo O. Kanayo", "Nosa Rex", "Junior Pope", "Jide Kosoko", "Afeez Oyetoro (Saka)"],
      director: "",
      crew: [],
      creator: "castle-crew-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=f95OKbjpvVM",
      synopsis: "Before the children fought over the house, Pa Suyi had already scattered the family tree. A family comedy about inheritance, old secrets and a home nobody will give up. Part 1 of 2."
    },
    {
      id: "the-suyis-genesis-part-2",
      added: "2026-12-24",
      title: "The Suyis Genesis Part 2",
      year: 2025,
      runtime: 127,
      rating: "",
      languages: [],
      genres: ["Comedy", "Family"],
      cast: ["Kanayo O. Kanayo", "Nosa Rex", "Junior Pope", "Jide Kosoko", "Afeez Oyetoro (Saka)"],
      director: "",
      crew: [],
      creator: "castle-crew-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=ldvdiEqccMA",
      synopsis: "The fight over the Suyi family house gets louder, as ultimatums, hidden deals and a threat of eviction push the family to breaking point. Part 2 of 2."
    },
    {
      id: "what-happened-at-greenfield-high-school",
      added: "2026-12-24",
      title: "What Happened at Greenfield High School",
      year: 2025,
      runtime: 115,
      rating: "",
      languages: [],
      genres: ["Drama"],
      cast: [],
      director: "",
      crew: [],
      creator: "castle-crew-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=vVytxjxjeYY",
      synopsis: "A new teacher at Greenfield High stands up to the seniors who bully the other students, and a school year turns into a fight over buried secrets and old wounds."
    },
    {
      id: "letting-you-go",
      added: "2026-12-24",
      title: "Letting You Go",
      year: 2025,
      runtime: 80,
      rating: "",
      languages: [],
      genres: ["Romance", "Drama"],
      cast: ["Bimbo Ademoye", "Blessing Nze-Obasi", "Cosmas Asogwa", "Idris Akinsuyi", "Olufunmi Ojo"],
      director: "",
      crew: [],
      creator: "castle-crew-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=H_89_vl2QOk",
      synopsis: "The perfect gentleman waltzes into Oyin's life, but she soon learns that not all that glitters is gold."
    },
    {
      id: "ibujoko",
      added: "2026-12-24",
      title: "Ibujoko",
      year: 2026,
      runtime: 144,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Comedy", "Drama"],
      cast: ["Odunlade Adekola", "Seilat Adeyemo", "Sanusi Isiaq (Apankufor)", "Tunde Aderinoye", "Tosin Olaniyan"],
      director: "",
      crew: [],
      creator: "castle-crew-tv",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=Mgsh-xTfhZU",
      synopsis: "Five years into a marriage with no child, a wife carries the blame, and her in-laws' well-meant meddling turns one problem into the next."
    },
    {
      id: "until-i-break",
      added: "2026-12-24",
      title: "Until I Break",
      year: 2026,
      runtime: 77,
      rating: "",
      languages: [],
      genres: ["Romance", "Drama"],
      cast: ["Stephen Odimgbe", "Debby Felix", "George Chux", "Olufunmi Ojo", "Maga Michelle"],
      director: "",
      crew: [],
      creator: "castle-crew-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=Ebc90CEKqhU",
      synopsis: "How far is too far to save your marriage? A story of love, marriage and betrayal."
    }
  ]
};
