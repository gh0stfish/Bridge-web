/* ==========================================================
   BRIDGE CATALOGUE
   ----------------------------------------------------------
   Everything below is SAMPLE content (made-up films, people
   and studios) so you can see how the site behaves. Replace it
   with real films once each filmmaker has given permission.

   HOW TO ADD A FILM
   - youtube:   paste the full YouTube link exactly as you copy
                it (watch?v=..., youtu.be/..., /shorts/..., /live/...).
                Leave "" until you have it; the film still shows,
                with a "coming soon" player.
   - creator:   the `id` of an entry in `creators`.
   - genres / cast / languages / collections: free text lists.
                New values automatically become new filters.
   - featured:  true puts the film in the homepage hero rotation.
   - poster:    optional custom image URL. If empty, Bridge uses
                the YouTube thumbnail.

   HOW TO ADD A CREATOR (filmmaker or studio)
   - youtube:   their channel link, used for the Subscribe button.
   - avatar:    optional image URL.
   ========================================================== */

window.BRIDGE_DATA = {
  collections: [
    { id: "bridge-picks", title: "Bridge Picks", description: "Hand-picked by the Bridge team this month." },
    { id: "new-voices", title: "New Voices", description: "First and second features from directors to watch." },
    { id: "short-and-sharp", title: "Short & Sharp", description: "Great stories in under 40 minutes." },
    { id: "in-our-languages", title: "In Our Languages", description: "Yoruba, Igbo, Hausa and Pidgin cinema." }
  ],

  creators: [
    {
      id: "lagoon-light",
      name: "Lagoon Light Pictures",
      location: "Lagos",
      youtube: "",
      avatar: "",
      bio: "A Yaba collective making grounded city dramas on micro budgets."
    },
    {
      id: "red-earth",
      name: "Red Earth Films",
      location: "Enugu",
      youtube: "",
      avatar: "",
      bio: "Igbo-language stories rooted in the South East, from folklore to family drama."
    },
    {
      id: "harmattan-house",
      name: "Harmattan House",
      location: "Kano",
      youtube: "",
      avatar: "",
      bio: "Hausa-language thrillers and romances with a northern lens."
    },
    {
      id: "ibadan-reels",
      name: "Ibadan Reels",
      location: "Ibadan",
      youtube: "",
      avatar: "",
      bio: "Yoruba epics, comedies and everything in between."
    }
  ],

  films: [
    {
      id: "the-last-danfo",
      title: "The Last Danfo",
      year: 2025,
      runtime: 104,
      rating: "PG-13",
      languages: ["English", "Pidgin"],
      genres: ["Drama", "Comedy"],
      cast: ["Adaeze Okonkwo", "Tobi Fashola", "Ngozi Eze"],
      director: "Kunle Adeyemi",
      creator: "lagoon-light",
      collections: ["bridge-picks", "new-voices"],
      featured: true,
      youtube: "",
      synopsis: "On the night the state bans yellow buses, a veteran driver and his runaway conductor take one final route across Lagos, and every passenger has somewhere they can't afford to miss."
    },
    {
      id: "mama-chinyere",
      title: "Mama Chinyere's Kitchen",
      year: 2024,
      runtime: 92,
      rating: "PG",
      languages: ["Igbo", "English"],
      genres: ["Family", "Drama"],
      cast: ["Ngozi Eze", "Chidi Nwankwo", "Ifeoma Obi"],
      director: "Uche Okafor",
      creator: "red-earth",
      collections: ["in-our-languages", "bridge-picks"],
      featured: true,
      youtube: "",
      synopsis: "A widow's roadside buka becomes the battleground when her three grown children return home, each with a plan for the family land."
    },
    {
      id: "sahel-wind",
      title: "Sahel Wind",
      year: 2025,
      runtime: 111,
      rating: "16+",
      languages: ["Hausa"],
      genres: ["Thriller", "Crime"],
      cast: ["Abdullahi Musa", "Hauwa Bello", "Sani Garba"],
      director: "Aminu Yusuf",
      creator: "harmattan-house",
      collections: ["in-our-languages"],
      featured: true,
      youtube: "",
      synopsis: "A long-distance trucker discovers what he's really been hauling, and has three days to reach Maiduguri before the people who paid him find out he knows."
    },
    {
      id: "oba-mi",
      title: "Oba Mi",
      year: 2023,
      runtime: 128,
      rating: "PG-13",
      languages: ["Yoruba"],
      genres: ["Epic", "Drama"],
      cast: ["Tobi Fashola", "Funke Ajayi", "Segun Ogunleye"],
      director: "Bisi Adebayo",
      creator: "ibadan-reels",
      collections: ["in-our-languages", "bridge-picks"],
      featured: false,
      youtube: "",
      synopsis: "Two princes, one throne, and an oracle who refuses to speak. A palace epic about the price of being chosen."
    },
    {
      id: "third-mainland",
      title: "Third Mainland",
      year: 2025,
      runtime: 24,
      rating: "PG-13",
      languages: ["English"],
      genres: ["Short", "Romance"],
      cast: ["Adaeze Okonkwo", "Emeka Ude"],
      director: "Kunle Adeyemi",
      creator: "lagoon-light",
      collections: ["short-and-sharp", "new-voices"],
      featured: false,
      youtube: "",
      synopsis: "Two exes stuck side by side in a three-hour traffic jam on the bridge, with nowhere to go but honest."
    },
    {
      id: "ogbanje",
      title: "Ogbanje",
      year: 2024,
      runtime: 98,
      rating: "18+",
      languages: ["Igbo", "English"],
      genres: ["Horror", "Thriller"],
      cast: ["Ifeoma Obi", "Chidi Nwankwo"],
      director: "Uche Okafor",
      creator: "red-earth",
      collections: ["new-voices"],
      featured: false,
      youtube: "",
      synopsis: "A nurse returns to her village to care for a girl the elders say has died and returned four times. This time, she's brought someone back with her."
    },
    {
      id: "kaduna-hearts",
      title: "Kaduna Hearts",
      year: 2024,
      runtime: 101,
      rating: "PG",
      languages: ["Hausa", "English"],
      genres: ["Romance", "Drama"],
      cast: ["Hauwa Bello", "Ibrahim Danladi"],
      director: "Aminu Yusuf",
      creator: "harmattan-house",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "",
      synopsis: "A tailor and a banker's son fall in love across a city and a class divide neither family will forgive."
    },
    {
      id: "aso-ebi",
      title: "Aso Ebi",
      year: 2025,
      runtime: 89,
      rating: "PG",
      languages: ["Yoruba", "English"],
      genres: ["Comedy", "Family"],
      cast: ["Funke Ajayi", "Segun Ogunleye", "Tobi Fashola"],
      director: "Bisi Adebayo",
      creator: "ibadan-reels",
      collections: ["bridge-picks"],
      featured: true,
      youtube: "",
      synopsis: "One wedding, forty yards of fabric, and an aunty who has invited the entire street. Nothing could go wrong."
    },
    {
      id: "area-boys",
      title: "Area Boys",
      year: 2023,
      runtime: 107,
      rating: "16+",
      languages: ["Pidgin", "English"],
      genres: ["Action", "Crime"],
      cast: ["Emeka Ude", "Tobi Fashola"],
      director: "Kunle Adeyemi",
      creator: "lagoon-light",
      collections: [],
      featured: false,
      youtube: "",
      synopsis: "When a developer buys their market, four friends who grew up running its streets plan one last hustle to take it back."
    },
    {
      id: "the-call",
      title: "The Call",
      year: 2025,
      runtime: 15,
      rating: "PG-13",
      languages: ["English"],
      genres: ["Short", "Thriller"],
      cast: ["Ngozi Eze"],
      director: "Ifeoma Obi",
      creator: "red-earth",
      collections: ["short-and-sharp", "new-voices"],
      featured: false,
      youtube: "",
      synopsis: "A customer-care agent in Enugu takes a call from someone who knows exactly where she's sitting."
    },
    {
      id: "harmattan",
      title: "Harmattan",
      year: 2022,
      runtime: 32,
      rating: "PG",
      languages: ["Hausa"],
      genres: ["Short", "Drama"],
      cast: ["Sani Garba", "Hauwa Bello"],
      director: "Aminu Yusuf",
      creator: "harmattan-house",
      collections: ["short-and-sharp", "in-our-languages"],
      featured: false,
      youtube: "",
      synopsis: "An old man and his granddaughter wait out a dust storm, and the stories he's never told come out with the wind."
    },
    {
      id: "baba-landlord",
      title: "Baba Landlord",
      year: 2024,
      runtime: 86,
      rating: "PG",
      languages: ["Yoruba", "Pidgin"],
      genres: ["Comedy"],
      cast: ["Segun Ogunleye", "Funke Ajayi"],
      director: "Bisi Adebayo",
      creator: "ibadan-reels",
      collections: [],
      featured: false,
      youtube: "",
      synopsis: "A miserly landlord's tenants discover he's been living rent-free in their compound's boys' quarters for ten years."
    }
  ]
};
