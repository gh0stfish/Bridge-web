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
      id: "alternative-vibe-studio",
      name: "Alternative Vibe Studio",
      location: "",
      youtube: "https://www.youtube.com/@AlternativeVibestudio",
      avatar: "",
      bio: "Yoruba film channel on YouTube."
    },
    {
      id: "bobby-films",
      name: "Bobby Films Productions",
      location: "",
      youtube: "https://www.youtube.com/@BobbyFilmsProductions",
      avatar: "",
      bio: "Yoruba film production company and YouTube channel."
    },
    {
      id: "nollytouch-studios",
      name: "Nollytouch Studios",
      location: "",
      youtube: "https://www.youtube.com/@nollytouchstudios",
      avatar: "",
      bio: "Nollywood film channel on YouTube."
    },
    {
      id: "love-story-media",
      name: "Love Story Media",
      location: "",
      youtube: "https://www.youtube.com/@LoveStoryMedia247",
      avatar: "",
      bio: "Nollywood romance and drama channel on YouTube."
    },
    {
      id: "ivory-nolly-tv",
      name: "Ivory Nolly TV",
      location: "",
      youtube: "https://www.youtube.com/@ivorynolly_tv",
      avatar: "",
      bio: "Nollywood film channel on YouTube."
    },
    {
      id: "ayoka-ologede-tv",
      name: "Ayoka Ologede TV",
      location: "",
      youtube: "https://www.youtube.com/@AYOKAOLOGEDETV",
      avatar: "",
      bio: "Yoruba film channel on YouTube."
    },
    {
      id: "gbajumo-tv-plus",
      name: "GbajumoTV+",
      location: "",
      youtube: "https://www.youtube.com/@GbajumoTVplus",
      avatar: "",
      bio: "Yoruba film channel on YouTube."
    },
    {
      id: "yoruba-cinema-plus",
      name: "Yoruba Cinema Plus",
      location: "",
      youtube: "https://www.youtube.com/@Yorubac",
      avatar: "",
      bio: "Yoruba film channel on YouTube."
    },
    {
      id: "yoruba-film-station",
      name: "Yoruba Film Station",
      location: "",
      youtube: "https://www.youtube.com/@Yorubafilmstation",
      avatar: "",
      bio: "Yoruba film channel on YouTube."
    },
    {
      id: "yoruba-zone-tv",
      name: "Yoruba Zone Tv",
      location: "",
      youtube: "https://www.youtube.com/@yorubazonetv",
      avatar: "",
      bio: "Yoruba film channel on YouTube."
    },
    {
      id: "yoruba-pictures-tv",
      name: "Yoruba Pictures TV",
      location: "",
      youtube: "https://www.youtube.com/@yorubapicturestv",
      avatar: "",
      bio: "Yoruba film channel on YouTube."
    },
    {
      id: "online-nollywood-movies",
      name: "Online Nollywood Movies",
      location: "",
      youtube: "https://www.youtube.com/@ONLINENOLLYWOODMOVIES",
      avatar: "",
      bio: "Nollywood film channel on YouTube."
    },
    {
      id: "nolly-family-plus",
      name: "Nolly Family+",
      location: "",
      youtube: "https://www.youtube.com/@NOLLYYFAMILYPLUS",
      avatar: "",
      bio: "Nollywood film channel on YouTube."
    },
    {
      id: "showcase-nolly-tv",
      name: "Showcase Nolly TV",
      location: "",
      youtube: "https://www.youtube.com/@ShowcaseNollyTV",
      avatar: "",
      bio: "Nollywood film channel on YouTube."
    },
    {
      id: "rexcity-yoruba",
      name: "Rexcity Yoruba",
      location: "",
      youtube: "https://www.youtube.com/@rexcityyoruba",
      avatar: "",
      bio: "Yoruba film channel on YouTube."
    },
    {
      id: "nollywood-mega-tv",
      name: "Nollywood Mega TV",
      location: "",
      youtube: "https://www.youtube.com/@nollywoodtvee",
      avatar: "",
      bio: "Nollywood film channel on YouTube."
    },
    {
      id: "twilight-quartz-tv",
      name: "Twilight Quartz TV",
      location: "",
      youtube: "https://www.youtube.com/@twilightquartztv",
      avatar: "",
      bio: "Nollywood film channel on YouTube."
    },
    {
      id: "crown-nolly-films-tv",
      name: "Crown Nolly Films Tv",
      location: "",
      youtube: "https://www.youtube.com/@CROWNNOLLYFILMSTv",
      avatar: "",
      bio: "Nollywood film channel on YouTube."
    },
    {
      id: "gbarada-tv-plus",
      name: "GbaradaTv+",
      location: "",
      youtube: "https://www.youtube.com/@Trendingyorubamovies",
      avatar: "",
      bio: "Yoruba film channel on YouTube."
    }
  ],

  films: [
    {
      id: "amina",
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
      id: "capital-bond",
      title: "Capital Bond",
      year: 2026,
      runtime: 116,
      rating: "",
      languages: ["English"],
      genres: ["Drama", "Romance"],
      cast: ["Stan Nze", "Ekama Etim-Inyang"],
      director: "",
      creator: "love-story-media",
      collections: [],
      featured: true,
      youtube: "https://www.youtube.com/watch?v=kaxO7WmCj0I",
      synopsis: "A Nollywood drama starring Stan Nze and Ekama Etim-Inyang."
    },
    {
      id: "a-virgin-at-40",
      title: "A Virgin at 40",
      year: 2026,
      runtime: 84,
      rating: "",
      languages: ["English"],
      genres: ["Drama", "Romance"],
      cast: ["Mercy Johnson", "Fredrick Leonard"],
      director: "",
      creator: "ivory-nolly-tv",
      collections: [],
      featured: true,
      youtube: "https://www.youtube.com/watch?v=G_8mtnN1X_8",
      synopsis: "A Nollywood drama starring Mercy Johnson and Fredrick Leonard."
    },
    {
      id: "blood-and-justice",
      title: "Blood and Justice (Parts 1 to 10)",
      year: 2026,
      runtime: 180,
      rating: "",
      languages: ["English"],
      genres: ["Drama"],
      cast: ["Lizzy Gold", "Kanayo O. Kanayo"],
      director: "",
      creator: "crown-nolly-films-tv",
      collections: [],
      featured: true,
      youtube: "https://www.youtube.com/watch?v=w2QVDoVoeDQ",
      synopsis: "All ten parts in one sitting, starring Lizzy Gold and Kanayo O. Kanayo."
    },
    {
      id: "mrs-johnson",
      title: "Mrs. Johnson",
      year: 2026,
      runtime: 134,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama", "Family"],
      cast: ["Bukky Wright", "Jumoke George", "Antar Laniyan"],
      director: "",
      creator: "yoruba-zone-tv",
      collections: ["in-our-languages"],
      featured: true,
      youtube: "https://www.youtube.com/watch?v=ClM_IEnvB6A",
      synopsis: "A proud, wealthy woman rules her household until her husband and family start to push back."
    },
    {
      id: "omo-iyale-mi",
      title: "Omo Iyale Mi",
      year: 2026,
      runtime: 92,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama"],
      cast: ["Odunlade Adekola", "Dele Odule", "Yinka Quadri"],
      director: "",
      creator: "gbajumo-tv-plus",
      collections: ["in-our-languages"],
      featured: true,
      youtube: "https://www.youtube.com/watch?v=8WbsoLrJovw",
      synopsis: "A Yoruba drama starring Odunlade Adekola, Dele Odule and Yinka Quadri."
    },
    {
      id: "okan-meta",
      title: "Okan Meta",
      year: 2026,
      runtime: 70,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama", "Romance"],
      cast: ["Abiola Adebayo", "Seliat Adebowale", "Adeyemo Bowale Adeyanju"],
      director: "",
      creator: "alternative-vibe-studio",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=URGL9Lgu1CI",
      synopsis: "Three hearts caught in one love triangle."
    },
    {
      id: "fatherhood",
      title: "Fatherhood",
      year: 2026,
      runtime: 71,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama", "Family"],
      cast: ["Ronke Odusanya", "Rotimi Salami", "Taiwo Ibikunle", "Mimisola Daniel"],
      director: "",
      creator: "alternative-vibe-studio",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=fQQpypKUjQ8",
      synopsis: "After a mother is buried and a father comes back, the danger around the family has not gone away."
    },
    {
      id: "ipalara-ife",
      title: "Ipalara Ife",
      year: 2026,
      runtime: 75,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama", "Romance"],
      cast: ["Habeeb Alagbe", "Lola Idije", "Oluwakemi Motunrayo", "Madam Saje"],
      director: "",
      creator: "bobby-films",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=vsWAviR-qcY",
      synopsis: "A Yoruba drama starring Habeeb Alagbe and Lola Idije."
    },
    {
      id: "pastor-olaiya",
      title: "Pastor Olaiya",
      year: 2026,
      runtime: 89,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama", "Comedy"],
      cast: ["Ayo Olaiya", "Abebi", "Bukola Arugba", "Okele", "Jire Ogunleye"],
      director: "",
      creator: "bobby-films",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=dY0-JdTU91o",
      synopsis: "A Yoruba film starring Ayo Olaiya, Abebi and Okele."
    },
    {
      id: "when-love-hurts",
      title: "When Love Hurts",
      year: 2026,
      runtime: 72,
      rating: "",
      languages: ["English"],
      genres: ["Drama", "Romance"],
      cast: ["Victory Michael", "Angel Unigwe"],
      director: "",
      creator: "nollytouch-studios",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=LpP0Jn5-hsM",
      synopsis: "A Nollywood romance starring Victory Michael and Angel Unigwe."
    },
    {
      id: "the-one-left-behind",
      title: "The One Left Behind",
      year: 2026,
      runtime: 97,
      rating: "",
      languages: ["English"],
      genres: ["Drama"],
      cast: ["Maurice Sam", "Teniola Aladese"],
      director: "",
      creator: "ivory-nolly-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=Mt4VgGXmMnk",
      synopsis: "A Nollywood drama starring Maurice Sam and Teniola Aladese."
    },
    {
      id: "ajebi-mamo",
      title: "Ajebi Mamo",
      year: 2026,
      runtime: 105,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama"],
      cast: ["Adunni Ade", "Ibrahim Chatta", "Rukayat Lawal", "Ayoka Ologede", "Kemi Korede"],
      director: "",
      creator: "ayoka-ologede-tv",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=sINKrhK3sDQ",
      synopsis: "A Yoruba drama starring Adunni Ade and Ibrahim Chatta."
    },
    {
      id: "ife-aburo",
      title: "Ife Aburo",
      year: 2026,
      runtime: 138,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama", "Romance"],
      cast: ["Habeeb Alagbe", "Fisayo Amodemaja"],
      director: "",
      creator: "yoruba-cinema-plus",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=4hrkv2yUtEA",
      synopsis: "A Yoruba drama starring Habeeb Alagbe and Fisayo Amodemaja."
    },
    {
      id: "tiyale-tiyawo-oran",
      title: "Tiyale Tiyawo Oran",
      year: 2026,
      runtime: 138,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama", "Family"],
      cast: ["Fausat Balogun", "Akin Lewis", "Fathia Balogun", "Remi Surutu"],
      director: "",
      creator: "yoruba-film-station",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=zwrEwRFd3fI",
      synopsis: "A Yoruba family drama starring Fausat Balogun and Akin Lewis."
    },
    {
      id: "oba-eru",
      title: "Oba Eru",
      year: 2026,
      runtime: 91,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Epic", "Drama"],
      cast: ["Taofeek Digboluja", "Victoria Kolawole", "Yinka Quadri"],
      director: "",
      creator: "yoruba-pictures-tv",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=m-iBZClKElM",
      synopsis: "A Yoruba epic starring Taofeek Digboluja and Yinka Quadri."
    },
    {
      id: "agiliti-jagun-jagun",
      title: "Agiliti Jagun Jagun",
      year: 2026,
      runtime: 304,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Epic", "Action"],
      cast: ["Ibrahim Chatta", "Ronke Odusanya"],
      director: "",
      creator: "yoruba-pictures-tv",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=pOMyv5R_CHs",
      synopsis: "A Yoruba warrior epic starring Ibrahim Chatta and Ronke Odusanya."
    },
    {
      id: "throne-of-war",
      title: "Throne of War",
      year: 2026,
      runtime: 317,
      rating: "",
      languages: ["English"],
      genres: ["Epic", "Drama"],
      cast: ["Oma Nnanna", "Mike Godson"],
      director: "",
      creator: "online-nollywood-movies",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=QJKrpSZ_fko",
      synopsis: "A royal epic: one throne, two powerful sides, and a kingdom close to war."
    },
    {
      id: "bury-this-devils-again",
      title: "Bury This Devils Again",
      year: 2026,
      runtime: 200,
      rating: "",
      languages: ["English"],
      genres: ["Drama"],
      cast: ["Kanayo O. Kanayo", "Pete Edochie"],
      director: "",
      creator: "nolly-family-plus",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=sI9VgsXHcp8",
      synopsis: "A Nollywood drama starring Kanayo O. Kanayo and Pete Edochie."
    },
    {
      id: "false-comfort",
      title: "False Comfort",
      year: 2026,
      runtime: 121,
      rating: "",
      languages: ["English"],
      genres: ["Drama", "Romance"],
      cast: ["Victory Michael", "Prisma James", "Chinenye Ubah"],
      director: "",
      creator: "showcase-nolly-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=9pFmmCroQjE",
      synopsis: "A Nollywood drama starring Victory Michael, Prisma James and Chinenye Ubah."
    },
    {
      id: "oni-lamo",
      title: "Oni Lamo",
      year: 2026,
      runtime: 107,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama", "Romance"],
      cast: ["Ireti Osayemi", "Mo Bimpe", "Rotimi Salami", "Tosin Olaniyan"],
      director: "",
      creator: "rexcity-yoruba",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=UiZ2zacPpGE",
      synopsis: "A love that seems to ask for nothing turns out to hide an agenda."
    },
    {
      id: "fake-wounds-real-trouble",
      title: "Fake Wounds, Real Trouble",
      year: 2026,
      runtime: 94,
      rating: "",
      languages: ["English"],
      genres: ["Drama"],
      cast: ["Daniel Etim Effiong", "Chioma Okafor"],
      director: "",
      creator: "nollywood-mega-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=i0HB-v9CyG4",
      synopsis: "A Nollywood film starring Daniel Etim Effiong and Chioma Okafor."
    },
    {
      id: "love-and-legacy",
      title: "Love and Legacy",
      year: 2026,
      runtime: 88,
      rating: "",
      languages: ["English"],
      genres: ["Romance", "Drama"],
      cast: ["Victory Michael", "Omeche Oko"],
      director: "",
      creator: "twilight-quartz-tv",
      collections: [],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=mqCp1OoG40A",
      synopsis: "A Nollywood romance starring Victory Michael and Omeche Oko."
    },
    {
      id: "atoro",
      title: "Atoro",
      year: 2026,
      runtime: 88,
      rating: "",
      languages: ["Yoruba"],
      genres: ["Drama"],
      cast: ["Yinka Quadri", "Odunlade Adekola", "Sola Kosoko"],
      director: "",
      creator: "gbarada-tv-plus",
      collections: ["in-our-languages"],
      featured: false,
      youtube: "https://www.youtube.com/watch?v=hFGITLVTRDw",
      synopsis: "A Yoruba drama starring Yinka Quadri, Odunlade Adekola and Sola Kosoko."
    }
  ]
};
