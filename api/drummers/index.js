// Vercel Serverless Function - List all drummers

const drummers = [
  {
    id: 1,
    name: 'Lars Ulrich',
    band: 'Metallica',
    bands: [
      { name: 'Metallica', period: '1981–present', current: true }
    ],
    genre: 'Thrash Metal',
    country: 'Denmark',
    image: '/images/drummers/lars-ulrich.webp',
    bio: 'Lars Ulrich is a Danish musician and co-founder of Metallica, one of the most influential thrash metal bands in history. Born in 1963, he moved to Los Angeles to pursue his drumming career and formed Metallica with James Hetfield in 1981. Known for his aggressive style and iconic drum fills, Lars has been instrumental in shaping the sound of heavy metal.',
    kitOverview: 'Lars Ulrich plays a Tama Starclassic Maple drum kit — the setup he has refined over three decades as Metallica\'s founding drummer. The centerpiece of the Lars Ulrich drum set is the LU1465 signature snare drum: a 14×6.5" steel shell tuned to cut through Metallica\'s wall of guitars, paired with Remo drumheads for maximum resonance and attack. His 22" kick drum is driven by a Tama Iron Cobra 900 Power Glide double pedal — the same configuration heard on Metallica recordings from the Black Album through 72 Seasons.\n\nZildjian A Custom cymbals have defined the Lars Ulrich drum kit since the 2001 St. Anger-era return to the series: 14" Dyno Beat Hi-Hats for a tight chick sound on thrash grooves; 16", 17", and 18" Rock Crashes for rapid-attack accents; a 20" Z Custom China for explosive punctuation; and a 22" Ride that cuts through Metallica\'s dense mix. Ahead Lars Ulrich Signature aluminum sticks complete the rig — selected for their extraordinary durability on world arena tours.\n\nThe Lars Ulrich drum set has remained stable in its Tama/Zildjian configuration since Death Magnetic (2008), carrying through Hardwired…to Self-Destruct (2016) and 72 Seasons (2023). Before Tama, Ulrich played Camco and Ludwig kits in Metallica\'s early thrash years — making his four-decade Tama partnership one of the most consistent endorsement relationships in heavy metal history.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Lars_Ulrich',
      'https://www.instagram.com/larsulrich/',
      'https://www.discogs.com/artist/252889-Lars-Ulrich',
      'https://www.allmusic.com/artist/lars-ulrich-mn0000849521'
    ],
    gear: {
      drums: 'Tama Starclassic Maple',
      snare: 'Tama LU1465 Lars Ulrich Signature 14x6.5"',
      cymbals: 'Zildjian A Custom Series (14" Dyno Beat Hi-Hats, 16", 17" & 18" Rock Crashes, 20" Z Custom China, 22" Ride)',
      hardware: 'Tama Iron Cobra 900 Power Glide Double Pedal, Tama 1st Chair Throne',
      sticks: 'Ahead Lars Ulrich Signature Drumsticks',
      heads: 'Remo',
      verified: true,
      sources: ['https://www.tama.com/usa/artists/detail/98.html', 'https://zildjian.com/artists', 'https://aheaddrumsticks.com/artists/']
    },
    photos: [
      '/images/drummers/lars-ulrich.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/7/79/Lars_Ulrich_by_Gage_Skidmore_%28cropped%29.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Ahead Drumsticks', url: 'https://www.aheaddrumsticks.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Sad But True - Drum Cam (Amsterdam 2023)', youtubeId: 'A96QtqEpqUA', year: 2023 },
      { title: 'For Whom The Bell Tolls - Lars Angle (Cunning Stunts)', youtubeId: 'Z_qLd2uj21w', year: 1997 },
      { title: 'Enter Sandman - S&M Lars Cam', youtubeId: 't0cDBuEOdIA', year: 1999 }
    ],
    quotes: [
      { text: "I'm not the best drummer in the world, but I'm the best drummer for Metallica.", source: "Modern Drummer Magazine", year: 2008 },
      { text: "The only way to do great work is to love what you do. I've been fortunate enough to do that for over 40 years.", source: "Drumeo Interview", year: 2020 },
      { text: "Music is the most powerful form of communication in the world. It brings people together from all walks of life.", source: "Rolling Stone", year: 2016 }
    ],
    gearTimeline: [
      {
        era: 'Early Thrash Era',
        years: '1981-1986',
        description: 'The formative years of Metallica, from garage band to major label. Lars developed his aggressive thrash style on budget gear.',
        albums: ['Kill \'Em All', 'Ride the Lightning', 'Master of Puppets'],
        gear: {
          drums: 'Camco Drums (various sizes)',
          snare: 'Ludwig Supraphonic 14x6.5"',
          cymbals: 'Zildjian A Series (14" Hi-Hats, 16" & 18" Crashes, 20" Ride)',
          hardware: 'Standard bass drum pedal',
          sticks: 'Regal Tip 5B'
        },
        notes: 'Lars played Camco drums during the early albums, known for their punchy sound that defined early thrash.'
      },
      {
        era: 'Commercial Breakthrough',
        years: '1986-1991',
        description: 'Metallica became the biggest metal band in the world. Lars upgraded to Tama and refined his signature sound.',
        albums: ['...And Justice for All', 'Metallica (Black Album)'],
        gear: {
          drums: 'Tama Artstar II',
          snare: 'Tama Bell Brass 14x6.5"',
          cymbals: 'Zildjian A Series (14" Hi-Hats, 17" & 18" Crashes, 20" China, 22" Ride)',
          hardware: 'Tama Iron Cobra Double Pedal',
          sticks: 'Regal Tip 5B'
        },
        notes: 'The Black Album era saw Lars adopt the tight, punchy drum sound that became his trademark.'
      },
      {
        era: 'Load/ReLoad Era',
        years: '1996-1999',
        description: 'Metallica experimented with alternative rock and blues influences. Larger kit with more toms.',
        albums: ['Load', 'ReLoad', 'Garage Inc.'],
        gear: {
          drums: 'Tama Starclassic Maple',
          snare: 'Tama Lars Ulrich Signature 14x6.5" (prototype)',
          cymbals: 'Zildjian Z Custom (14" Hi-Hats, 16", 17", 18" Crashes, 20" China, 22" Ride)',
          hardware: 'Tama Iron Cobra 900 Double Pedal',
          sticks: 'Ahead Lars Ulrich Signature (first aluminum sticks)'
        },
        notes: 'Lars began using Ahead aluminum drumsticks for durability during long tours.'
      },
      {
        era: 'St. Anger & Rebirth',
        years: '2003-2008',
        description: 'Raw, lo-fi production with the infamous snare sound. A polarizing but defining moment.',
        albums: ['St. Anger', 'Death Magnetic'],
        gear: {
          drums: 'Tama Starclassic Maple',
          snare: 'Tama Brass Snare (no snare wires on St. Anger)',
          cymbals: 'Zildjian A Custom Series',
          hardware: 'Tama Iron Cobra 900 Power Glide Double Pedal',
          sticks: 'Ahead Lars Ulrich Signature'
        },
        notes: 'St. Anger featured the controversial "trash can" snare sound achieved by disabling snare wires.'
      },
      {
        era: 'Modern Era',
        years: '2016-Present',
        description: 'Return to thrash roots with modern production. Current touring and recording setup.',
        albums: ['Hardwired...to Self-Destruct', '72 Seasons'],
        gear: {
          drums: 'Tama Starclassic Maple',
          snare: 'Tama LU1465 Lars Ulrich Signature 14x6.5"',
          cymbals: 'Zildjian A Custom Series (14" Dyno Beat Hi-Hats, 16", 17" & 18" Rock Crashes, 20" Z Custom China, 22" Ride)',
          hardware: 'Tama Iron Cobra 900 Power Glide Double Pedal, Tama 1st Chair Throne',
          sticks: 'Ahead Lars Ulrich Signature Drumsticks'
        },
        notes: 'Lars continues to use his signature Tama setup refined over decades of touring and recording.'
      }
    ]
  },
  {
    id: 2,
    name: 'Joey Jordison',
    band: 'Slipknot',
    bands: [
      { name: 'Slipknot', period: '1995–2013', current: false },
      { name: 'Murderdolls', period: '2002–2011', current: false },
      { name: 'Sinsaenum', period: '2016–2021', current: false },
      { name: 'Vimic', period: '2016–2021', current: false }
    ],
    genre: 'Nu Metal / Death Metal',
    country: 'USA',
    image: '/images/drummers/joey-jordison.webp',
    bio: 'Joey Jordison (1975-2021) was an American musician best known as the original drummer of Slipknot. His blistering speed, technical precision, and theatrical stage presence made him one of the most influential metal drummers of his generation. He also played guitar for Murderdolls and drums for various other projects.',
    kitOverview: 'Joey Jordison built his legendary Slipknot sound on a Pearl Reference Series kit, paired with his signature Pearl Joey Jordison Signature 13x6.5" snare — the cutting, aggressive tone heard across the Iowa and All Hope Is Gone eras. His Paiste RUDE and 2002 Series cymbals — Wild Hi-Hats, Power Crashes, and Wild China cymbals — gave him the aggressive cut needed for Slipknot\'s brutal performances. A Pearl Demon Drive double pedal powered his extreme double kick technique on Slipknot\'s rotating drum riser, with Promark Joey Jordison Signature TX515W sticks and Evans heads completing the rig.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Joey_Jordison',
      'https://www.discogs.com/artist/355738-Joey-Jordison',
      'https://www.allmusic.com/artist/joey-jordison-mn0000796491'
    ],
    gear: {
      drums: 'Pearl Reference Series',
      snare: 'Pearl Joey Jordison Signature 13x6.5"',
      cymbals: 'Paiste RUDE & 2002 Series (14" Wild Hi-Hats, 16", 17", 18", 19" Power Crashes, 20" & 22" Wild Chinas, 22" Power Ride)',
      hardware: 'Pearl Demon Drive Double Pedal, Pearl DR-501C Icon Rack, Pearl D-2000BR Throne',
      sticks: 'Promark Joey Jordison Signature TX515W',
      heads: 'Evans',
      verified: true,
      sources: ['https://pearldrum.com/en/artist/joey-jordison', 'https://www.paiste.com/en/musicians/joey-jordison']
    },
    photos: [
      '/images/drummers/joey-jordison.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/b/b4/JoeyJordison.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Promark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Disasterpieces Drum Solo (Official)', youtubeId: 'tUibKh0Z--c', year: 2002 },
      { title: 'People=Shit - Drum Cam (London 2002)', youtubeId: 'zRS9uKs3Rlk', year: 2002 },
      { title: 'Drum Cam 4K Compilation', youtubeId: 'RdXMcj7xv20', year: 2000 }
    ],
    quotes: [
      { text: "The drums chose me. I didn't choose them. It was like destiny.", source: "Modern Drummer Magazine", year: 2004 },
      { text: "Every time I sit behind a drum kit, I want to destroy it. That's the only way I know how to play.", source: "Revolver Magazine", year: 2008 },
      { text: "Practice doesn't make perfect. Perfect practice makes perfect. There's a big difference.", source: "Drum! Magazine", year: 2010 }
    ],
    gearTimeline: [
      {
        era: 'Early Slipknot',
        years: '1995-1999',
        description: 'The underground years. Joey built Slipknot\'s sound in Des Moines basements with aggressive, chaotic drumming.',
        albums: ['Mate. Feed. Kill. Repeat.', 'Slipknot'],
        gear: {
          drums: 'ddrum Custom Kit',
          snare: 'Pearl Free Floating 14x6.5" Steel',
          cymbals: 'Paiste 2002 Series (14" Hi-Hats, 18" Crashes, 20" Ride, 18" China)',
          hardware: 'DW 5000 Double Pedal',
          sticks: 'Promark 5B'
        },
        notes: 'Joey\'s early setup was aggressive and utilitarian, built for the brutal underground scene.'
      },
      {
        era: 'Breakthrough & Iowa',
        years: '1999-2004',
        description: 'Slipknot exploded globally. Joey refined his iconic rotating drum riser setup and pushed technical limits.',
        albums: ['Iowa', 'Vol. 3: (The Subliminal Verses)'],
        gear: {
          drums: 'Pearl MasterWorks Series (Custom Purple)',
          snare: 'Pearl Joey Jordison Signature 13x6.5"',
          cymbals: 'Paiste RUDE & 2002 Series (14" Wild Hi-Hats, 17", 18", 19" Power Crashes, 20" Wild China, 22" Power Ride)',
          hardware: 'Pearl Demon Drive Double Pedal, Pearl Icon Rack System',
          sticks: 'Promark Joey Jordison Signature TX515W'
        },
        notes: 'The Iowa era featured the famous rotating/inverted drum platform for theatrical live shows.'
      },
      {
        era: 'All Hope Is Gone Era',
        years: '2008-2013',
        description: 'Slipknot\'s most commercially successful period. Joey\'s playing became more refined while maintaining intensity.',
        albums: ['All Hope Is Gone'],
        gear: {
          drums: 'Pearl Reference Series (Granite Sparkle)',
          snare: 'Pearl Joey Jordison Signature 13x6.5"',
          cymbals: 'Paiste RUDE & 2002 Series (14" Wild Hi-Hats, 16", 17", 18", 19" Power Crashes, 20" & 22" Wild Chinas, 22" Power Ride)',
          hardware: 'Pearl Demon Drive Double Pedal, Pearl DR-501C Icon Rack, Pearl D-2000BR Throne',
          sticks: 'Promark Joey Jordison Signature TX515W'
        },
        notes: 'Peak of Joey\'s technical abilities and showmanship with Slipknot.'
      },
      {
        era: 'Post-Slipknot Projects',
        years: '2013-2021',
        description: 'After leaving Slipknot, Joey focused on Sinsaenum, Vimic, and other projects while battling health issues.',
        albums: ['Sinsaenum - Echoes of the Tortured', 'Vimic - Open Your Omen'],
        gear: {
          drums: 'SJC Custom Drums',
          snare: 'SJC Custom 14x6.5"',
          cymbals: 'Paiste RUDE Series',
          hardware: 'Pearl Demon Drive Double Pedal',
          sticks: 'Promark Joey Jordison Signature TX515W'
        },
        notes: 'Joey battled transverse myelitis but continued performing until his passing in 2021.'
      }
    ],
    spotlight: {
      quickFacts: [
        'Recorded drums for Iowa album in just 10 days',
        'Famous for playing on a rotating/inverted drum riser',
        "Voted #1 in Revolver's Greatest Metal Drummers list"
      ],
      iconicMoment: "His blistering performance on Slipknot's Iowa album is considered one of the most intense drumming recordings in metal history.",
      gearHighlight: 'The Pearl Joey Jordison Signature snare (13x6.5") became the go-to snare for aggressive nu-metal and death metal drummers worldwide.'
    },
    // Signature Gear Spotlight (Issue #739)
    signatureGear: [
      {
        slug: 'joey-jordison-pearl-signature-snare',
        name: 'Pearl Joey Jordison Signature Snare 13x6.5"',
        category: 'snare',
        brand: 'Pearl',
        featured: true,
        description: 'The aggressive, cutting snare that powered Slipknot\'s most iconic albums including Iowa.'
      }
    ],
    // Detailed kit specs for GSC keyword targeting (Issue #1261)
    kitSpecs: [
      { label: 'Kit', value: 'Pearl Reference Series' },
      { label: 'Snare', value: 'Pearl Joey Jordison Signature 13"×6.5"' },
      { label: 'Cymbals', value: 'Paiste RUDE & 2002 Series (14" Wild Hi-Hats, 16"-19" Power Crashes, 20"/22" Wild Chinas, 22" Power Ride)' },
      { label: 'Bass Pedals', value: 'Pearl Demon Drive Double Pedal' },
      { label: 'Drum Heads', value: 'Evans' },
      { label: 'Sticks', value: 'Promark Joey Jordison Signature TX515W' }
    ],
    // Exact-match FAQ items for top GSC queries (Issue #1261)
    faq: [
      {
        q: 'What drum set did Joey Jordison use?',
        a: 'Joey Jordison used a Pearl Reference Series drum kit, with his snare being the Pearl Joey Jordison Signature 13"×6.5". Paiste RUDE & 2002 Series cymbals and a Pearl Demon Drive double pedal completed his signature rig.'
      },
      {
        q: "What was Joey Jordison's drum kit?",
        a: "Joey Jordison's drum kit was a Pearl Reference Series kit with a Pearl Joey Jordison Signature 13\"×6.5\" snare. A Pearl Demon Drive double pedal powered his extreme blast beats, and Evans heads were fitted on the batter side."
      },
      {
        q: "What drum kit did Joey Jordison use?",
        a: "Joey Jordison used a Pearl Reference Series drum kit during his All Hope Is Gone era (2008–2013), and Pearl MasterWorks during the Iowa era (1999–2004). His iconic setup always featured the Pearl Joey Jordison Signature 13\"×6.5\" snare, Paiste RUDE & 2002 Series cymbals, and Pearl Demon Drive double pedal on Slipknot's rotating drum riser."
      },
      {
        q: 'What cymbals did Joey Jordison use?',
        a: 'Joey Jordison used Paiste RUDE and 2002 Series cymbals: 14" Wild Hi-Hats, 16"-19" Power Crashes, 20" & 22" Wild Chinas, and a 22" Power Ride — known for their aggressive cut and extreme durability.'
      },
      {
        q: 'What bass drum pedals did Joey Jordison use?',
        a: 'Joey Jordison used a Pearl Demon Drive double bass drum pedal. Its chain-drive design gave him the leverage and speed required for his extreme double kick patterns and the blast beats he performed live on Slipknot\'s rotating drum riser.'
      },
      {
        q: 'What instruments did Joey Jordison play?',
        a: 'Joey Jordison is best known as Slipknot\'s drummer, playing a Pearl Reference Series kit with his signature 13"×6.5" snare and Paiste RUDE cymbals. He also played guitar in Murderdolls (2002–2011) and returned to drums for Sinsaenum and Vimic — drums and guitar were his two primary instruments.'
      },
      {
        q: "What kit did Joey Jordison use?",
        a: "Joey Jordison's kit was a Pearl MasterWorks Series during the Iowa era, moving to a Pearl Reference Series kit for All Hope Is Gone. Every era kept his Pearl Joey Jordison Signature 13\"×6.5\" snare and Paiste RUDE cymbals."
      }
    ]
  },
  {
    id: 3,
    name: 'Gene Hoglan',
    band: 'ex-Death / ex-Testament / ex-Dethklok / Dark Angel',
    bands: [
      { name: 'Dark Angel', period: '1984–1992, 2013–present', current: true },
      { name: 'Death', period: '1992–1995', current: false },
      { name: 'Testament', period: '1996–1997, 2011–2022', current: false },
      { name: 'Dethklok', period: '2007–present', current: true },
      { name: 'Fear Factory', period: '2009–2012', current: false },
      { name: 'Strapping Young Lad', period: '1997–2007', current: false }
    ],
    genre: 'Death Metal / Thrash Metal',
    country: 'USA',
    image: '/images/drummers/gene-hoglan.webp',
    bio: 'Gene Hoglan, nicknamed "The Atomic Clock" for his precise timing, is one of the most respected drummers in extreme metal. Born in 1967, he has played with Death, Dark Angel, Testament, Strapping Young Lad, Fear Factory, and Dethklok. His combination of speed, power, and musicality has influenced countless metal drummers.',
    kitOverview: 'Gene Hoglan plays a Pearl Reference Pure drum kit — a premium maple/mahogany hybrid shell chosen for its tonal clarity and projection at the extreme tempos Hoglan maintains across death metal, thrash metal, and progressive metal. The cornerstone of the Gene Hoglan drum set is a Pearl snare (the specific model has not been independently verified), delivering the precise, cutting crack his metronomic playing demands, earning him the nickname "The Atomic Clock."\n\nSabian AAX cymbals complete the Gene Hoglan drum kit: 15" AAX Hi-Hats for crisp, articulate hi-hat patterns; 18" and 20" AAX Crashes for quick-response accent work across Death\'s Symbolic, Testament\'s Dark Roots of Earth, and Dethklok sessions; a 22" AAX Ride; and a 20" AAX China. Pearl Demon Drive double pedals — engineered for single-chain precision — power the blazing double-bass passages that are a Hoglan trademark.\n\nThe Gene Hoglan drum set has remained consistent in its Pearl/Sabian configuration across more than 20 bands over four decades. He uses Promark Classic Forward 2B drumsticks and Evans drumheads tuned for focused tone — a setup equally effective for Dark Angel\'s thrash, Death\'s technical death metal, and Dethklok\'s satirical brutality.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Gene_Hoglan',
      'https://www.instagram.com/gene_hoglan/',
      'https://www.discogs.com/artist/252919-Gene-Hoglan',
      'https://www.allmusic.com/artist/gene-hoglan-mn0000646612'
    ],
    gear: {
      drums: 'Pearl Reference Pure',
      snare: 'Pearl (specific model not independently verified)',
      cymbals: 'Sabian AAX Series (15" Hi-Hats, 18" & 20" Crashes, 22" Ride, 20" China)',
      hardware: 'Pearl Demon Drive Double Pedal, Pearl D-2000 Throne',
      sticks: 'Promark Classic Forward 2B',
      heads: 'Evans',
      verified: false,
      notes: 'Pearl and Sabian endorsements confirmed; the specific snare model is not independently verified — sources are generic artist-roster pages that do not name a snare model.',
      sources: ['https://pearldrum.com/en/artist/gene-hoglan', 'https://www.drumeo.com/beat/gene-hoglans-drum-kit/']
    },
    photos: [
      '/images/drummers/gene-hoglan.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/6/60/Gene_Hoglan_-_Testament_%28cropped%29.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://sabian.com' },
      { name: 'Promark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'The Philosopher (Death) - Official Playthrough', youtubeId: 'eGope68pHf0', year: 2016 },
      { title: 'Skeksis (Strapping Young Lad) - Official Playthrough', youtubeId: '-eaIvh6ELVg', year: 2015 },
      { title: 'True American Hate - Drum Cam (Tuska 2013)', youtubeId: 'wagKFfcbP5s', year: 2013 }
    ],
    gearTimeline: [
      {
        era: 'Dark Angel Era',
        years: '1984-1989',
        description: 'Gene\'s breakthrough years with Dark Angel, establishing the "Human Drum Machine" nickname.',
        albums: ['Darkness Descends', 'Leave Scars', 'Time Does Not Heal'],
        gear: {
          drums: 'Tama Superstar',
          snare: 'Tama 14x6.5" Steel',
          cymbals: 'Zildjian A Series (14" Hi-Hats, 18" Crashes, 20" Ride, 18" China)',
          hardware: 'Tama Camco Double Pedal',
          sticks: 'Pro-Mark 5B'
        },
        notes: 'Gene earned the nickname "Human Drum Machine" for his metronomic precision on Darkness Descends.'
      },
      {
        era: 'Death Era',
        years: '1991-1995',
        description: 'Gene joined Chuck Schuldiner\'s Death, bringing technical death metal drumming to new heights.',
        albums: ['Individual Thought Patterns', 'Symbolic'],
        gear: {
          drums: 'Tama Artstar II',
          snare: 'Tama Bell Brass 14x6.5"',
          cymbals: 'Zildjian A Custom (14" Hi-Hats, 17" & 18" Crashes, 21" Ride, 18" China)',
          hardware: 'Tama Iron Cobra Double Pedal',
          sticks: 'Zildjian Artist Series'
        },
        notes: 'His work with Death is considered some of the finest technical death metal drumming ever recorded.'
      },
      {
        era: 'Strapping Young Lad',
        years: '1997-2007',
        description: 'Alongside Devin Townsend, Gene pushed extreme metal boundaries with industrial and progressive elements.',
        albums: ['City', 'SYL', 'Alien', 'The New Black'],
        gear: {
          drums: 'Tama Starclassic',
          snare: 'Tama Brass 14x6.5"',
          cymbals: 'Sabian AAX Series (14" Hi-Hats, 18" & 19" Crashes, 21" Ride, 19" China)',
          hardware: 'Tama Speed Cobra Double Pedal',
          sticks: 'Promark 5B'
        },
        notes: 'City is often cited as one of the heaviest albums ever made, showcasing Gene\'s versatility.'
      },
      {
        era: 'Testament & Dethklok',
        years: '2007-2022',
        description: 'Gene began recording with the animated band Dethklok in 2007 and rejoined Testament in 2011 for his second stint.',
        albums: ['Dark Roots of Earth', 'Titans of Creation', 'Dethalbum I, II, III'],
        gear: {
          drums: 'Pearl Reference Pure',
          snare: 'Pearl (specific model not independently verified)',
          cymbals: 'Sabian AAX Series (15" Hi-Hats, 18" & 20" Crashes, 22" Ride, 20" China)',
          hardware: 'Pearl Demon Drive Double Pedal, Pearl D-2000 Throne',
          sticks: 'Promark Classic Forward 2B'
        },
        notes: 'At 57+, Gene continues to be one of the most in-demand drummers in extreme metal.'
      }
    ],
    quotes: [
      { text: "I was always the guy who wanted to be the best. Not the fastest, but the most musical, the most precise.", source: "Modern Drummer Magazine", year: 2015 },
      { text: "Speed is useless without control. I'd rather play something perfectly at 180 BPM than sloppily at 220.", source: "Drumeo Interview", year: 2018 },
      { text: "Working with Chuck Schuldiner on Death taught me that extreme music can be intelligent and emotional, not just brutal.", source: "Revolver Magazine", year: 2016 }
    ],
    spotlight: {
      quickFacts: [
        'Nicknamed "The Atomic Clock" for metronomic precision',
        "Played on Death's legendary Individual Thought Patterns",
        'Has performed with over 20 major metal bands'
      ],
      iconicMoment: 'His work with Death on Symbolic elevated technical death metal drumming to an art form, inspiring countless drummers.',
      gearHighlight: "Gene's Pearl Reference Pure kit delivers the perfect balance of power and articulation for extreme metal."
    }
  },
  {
    id: 4,
    name: 'Dave Lombardo',
    band: 'ex-Slayer / Dead Cross / Mr. Bungle',
    bands: [
      { name: 'Slayer', period: '1981–1986, 1987–1992, 2001–2013', current: false },
      { name: 'Suicidal Tendencies', period: '2016–2021', current: false },
      { name: 'Dead Cross', period: '2017–present', current: true },
      { name: 'Mr. Bungle', period: '2019–present', current: true },
      { name: 'Fantômas', period: '1998–2008', current: false }
    ],
    genre: 'Thrash Metal',
    country: 'Cuba/USA',
    image: '/images/drummers/dave-lombardo.webp',
    bio: 'Dave Lombardo, born in Cuba in 1965, is widely regarded as one of the greatest drummers in metal history. As the original drummer of Slayer, he pioneered the double bass drumming style that defined thrash metal. His work on albums like "Reign in Blood" is considered groundbreaking. He has also played with Fantomas, Suicidal Tendencies, and Dead Cross.',
    kitOverview: 'Dave Lombardo plays a Tama Starclassic Walnut/Birch drum kit — the shell configuration he has favored since Slayer\'s recording peak, prized for its punchy attack and projection in live thrash metal contexts. The cornerstone of the Dave Lombardo drum set is his Tama S.L.P. G-Maple snare (14×6.5"): delivering the fat, responsive crack heard on Reign in Blood, South of Heaven, and Seasons in the Abyss.\n\nPaiste cymbals define the sonic character of Dave Lombardo\'s drum kit: 15" Sound Edge Hi-Hats from the RUDE series provide aggressive open-edge response; 18" and 19" Paiste crashes deliver explosive attack for thrash metal\'s dynamic accents; a 22" Reign Power Ride cuts through dense guitar arrangements; and an 18" China adds brutal punctuation central to tracks like "Angel of Death." A Tama Iron Cobra 900 double pedal drives Lombardo\'s legendary double kick — the technique that redefined extreme metal drumming.\n\nThe Dave Lombardo drum set draws on his work across Slayer (1981–2013) and subsequent projects with Dead Cross, Mr. Bungle, and Suicidal Tendencies. His Promark Dave Lombardo Signature 2Bx drumsticks are heavier than standard, matched to the power required for Slayer\'s extreme thrash tempos — a legacy that makes his Reign in Blood drum parts among the most studied in metal history.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Dave_Lombardo',
      'https://www.instagram.com/davelombardo/',
      'https://www.discogs.com/artist/252908-Dave-Lombardo',
      'https://www.allmusic.com/artist/dave-lombardo-mn0000134767'
    ],
    gear: {
      drums: 'Tama Starclassic Walnut/Birch',
      snare: 'Tama S.L.P. 14x6.5"',
      cymbals: 'Paiste RUDE & 2002 Series (15" Sound Edge Hi-Hats, 18" & 19" Crashes, 22" Reign Power Ride, 18" China)',
      hardware: 'Tama Iron Cobra 900 Double Pedal, Tama 1st Chair Throne',
      sticks: 'Promark Dave Lombardo Signature 2Bx',
      verified: true,
      sources: ['https://www.tama.com/usa/artists/detail/1044.html', 'https://www.paiste.com/en/musicians/dave-lombardo']
    },
    photos: [
      '/images/drummers/dave-lombardo.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/d/df/Dave_Lombardo_8.5.14.jpeg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Promark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'War Ensemble - Drum Cam (Yankee Stadium, Official)', youtubeId: '3ivOfkqFmxg', year: 2010 },
      { title: 'Angel of Death - Drum Cam', youtubeId: 'ManyDSIC8fQ', year: 2010 },
      { title: 'Full Show Drum Cam (St Louis 2003)', youtubeId: '3kBCky31sTg', year: 2003 }
    ],
    quotes: [
      { text: "Speed is nothing without control. You have to be able to play fast and tight at the same time.", source: "Modern Drummer Magazine", year: 2006 },
      { text: "I never wanted to be a typical metal drummer. I wanted to bring jazz, Latin, and world music into heavy music.", source: "Drumeo Interview", year: 2019 },
      { text: "Reign in Blood changed everything. We didn't know we were making history, we were just playing as fast as we could.", source: "Revolver Magazine", year: 2016 }
    ],
    gearTimeline: [
      {
        era: 'Early Slayer',
        years: '1981-1986',
        description: 'The birth of thrash metal. Dave pioneered double bass technique that would define the genre.',
        albums: ['Show No Mercy', 'Haunting the Chapel', 'Hell Awaits'],
        gear: {
          drums: 'Tama Imperialstar',
          snare: 'Tama 14x6.5" Steel',
          cymbals: 'Zildjian A Series (14" Hi-Hats, 16" & 18" Crashes, 20" Ride, 18" China)',
          hardware: 'Tama Camco Double Pedal',
          sticks: 'Pro-Mark 5A'
        },
        notes: 'Dave developed his signature double bass technique during these early years in LA.'
      },
      {
        era: 'Reign in Blood Era',
        years: '1986-1990',
        description: 'The golden age of Slayer. Reign in Blood redefined speed and aggression in metal.',
        albums: ['Reign in Blood', 'South of Heaven', 'Seasons in the Abyss'],
        gear: {
          drums: 'Tama Artstar II',
          snare: 'Tama Bell Brass 14x6.5"',
          cymbals: 'Paiste RUDE Series (14" Sound Edge Hi-Hats, 18" & 19" Crashes, 20" Ride, 18" China)',
          hardware: 'Tama Iron Cobra Double Pedal',
          sticks: 'Promark 2B'
        },
        notes: 'Reign in Blood is widely considered one of the most influential thrash albums ever recorded.'
      },
      {
        era: 'First Departure',
        years: '1992-2001',
        description: 'After leaving Slayer, Dave explored diverse projects including Grip Inc. and Fantômas.',
        albums: ['Grip Inc. - Power of Inner Strength', 'Fantômas - Fantômas'],
        gear: {
          drums: 'Tama Starclassic',
          snare: 'Tama 14x6.5" Maple',
          cymbals: 'Paiste 2002 & RUDE Series',
          hardware: 'Tama Iron Cobra 900 Double Pedal',
          sticks: 'Promark Dave Lombardo Signature'
        },
        notes: 'Dave explored jazz, Latin, and experimental music with Mike Patton\'s Fantômas.'
      },
      {
        era: 'Slayer Reunion',
        years: '2001-2013',
        description: 'Dave rejoined Slayer for their final classic era before his second departure.',
        albums: ['God Hates Us All', 'Christ Illusion', 'World Painted Blood'],
        gear: {
          drums: 'Tama Starclassic Maple',
          snare: 'Tama S.L.P. 14x6.5" G-Maple',
          cymbals: 'Paiste RUDE & 2002 Series (15" Sound Edge Hi-Hats, 18" & 19" Crashes, 22" Reign Power Ride, 18" China)',
          hardware: 'Tama Iron Cobra 900 Double Pedal, Tama 1st Chair Throne',
          sticks: 'Promark Dave Lombardo Signature 2Bx'
        },
        notes: 'Two tracks from Christ Illusion won Slayer the Grammy for Best Metal Performance: "Eyes of the Insane" at the 49th Grammy Awards (February 2007) and "Final Six", from the 2007 limited edition, at the 50th (February 2008).'
      },
      {
        era: 'Post-Slayer Projects',
        years: '2013-Present',
        description: 'Dave continues with Dead Cross, Suicidal Tendencies, and Mr. Bungle reunion.',
        albums: ['Dead Cross - Dead Cross', 'Dead Cross - II', 'Mr. Bungle - The Raging Wrath of the Easter Bunny Demo'],
        gear: {
          drums: 'Tama Starclassic Walnut/Birch',
          snare: 'Tama S.L.P. 14x6.5" G-Maple',
          cymbals: 'Paiste RUDE & 2002 Series',
          hardware: 'Tama Iron Cobra 900 Double Pedal',
          sticks: 'Promark Dave Lombardo Signature 2Bx'
        },
        notes: 'At nearly 60, Dave remains one of the most active and influential drummers in extreme music.'
      }
    ]
  },
  {
    id: 5,
    name: 'Tomas Haake',
    band: 'Meshuggah',
    bands: [
      { name: 'Meshuggah', period: '1990–present', current: true }
    ],
    genre: 'Progressive Metal / Djent',
    country: 'Sweden',
    image: '/images/drummers/tomas-haake.webp',
    bio: 'Tomas Haake, born in 1971, is the drummer and primary lyricist for Swedish extreme metal band Meshuggah. His polyrhythmic drumming style, characterized by complex time signatures and intricate patterns, has been hugely influential in the development of djent and progressive metal. He is known for his metronomic precision and innovative approach.',
    kitOverview: 'Tomas Haake plays a Sonor SQ2 Heavy Beech kit with a massive 24x18" bass drum, 10", 12", 13", 16", and 18" toms, and dual Sonor Signature snares (14x6.5"). His Sabian HHX and AAX cymbals — 14" HHX Compression Hi-Hats, multiple Stage Crashes, a 22" Legacy Ride, and an AAXtreme China — support Meshuggah\'s intricate polyrhythmic compositions. Notably, Haake uses two independent single pedals rather than a double pedal for greater foot independence.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Tomas_Haake',
      'https://www.discogs.com/artist/281578-Tomas-Haake',
      'https://www.allmusic.com/artist/tomas-haake-mn0001678091'
    ],
    gear: {
      drums: 'Sonor SQ2 Heavy Beech (24"x18" Bass, 10"x8", 12"x9", 13"x10", 16"x14", 18"x16" Toms)',
      snare: 'Sonor Tomas Haake Signature 14x6.5" & Artist Series Bronze',
      cymbals: 'Sabian HHX & AAX Series (14" HHX Compression Hi-Hats, 15" Artisan Hi-Hats, 19" & 20" & 21" HHX Stage Crashes, 22" Legacy Ride, 19" AAXtreme China)',
      hardware: 'Tama Speed Cobra Single Pedals (x2), Porter & Davies BC2 Throne',
      sticks: 'Wincent Tomas Haake Signature',
      heads: 'Remo',
      verified: true,
      sources: ['https://www.sonor.com/drums/artists/artists-detail/tomas-haake', 'https://sabian.com/artist/tomas-haake/', 'https://www.wincent.se']
    },
    photos: [
      '/images/drummers/tomas-haake.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/7/7b/Meshuggah_-_Rock_am_Ring_2023-44313.jpg
    ],
    endorsements: [
      { name: 'Sonor Drums', url: 'https://www.sonor.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Wincent Drumsticks', url: 'https://www.wincent.se' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Bleed - Wincent Drumsticks (8.1M views)', youtubeId: 'bAJ1WTGNISk', year: 2013 },
      { title: 'Clockworks - Official Drum Playthrough', youtubeId: 'axGn6qeJHcM', year: 2016 },
      { title: 'Drumming Footage - New England Metal Fest (Official)', youtubeId: 'kMo5VxRrgcY', year: 2008 }
    ],
    gearTimeline: [
      {
        era: 'Early Meshuggah',
        years: '1987-1994',
        description: 'The formation years, transitioning from thrash to their signature polyrhythmic style.',
        albums: ['Contradictions Collapse', 'None'],
        gear: {
          drums: 'Pearl Export',
          snare: 'Pearl 14x6.5" Steel',
          cymbals: 'Sabian AA Series (14" Hi-Hats, 16" & 18" Crashes, 20" Ride)',
          hardware: 'Pearl P-900 Double Pedal',
          sticks: 'Vic Firth 5B'
        },
        notes: 'Tomas was still developing the polyrhythmic approach that would define Meshuggah.'
      },
      {
        era: 'Destroy Erase Improve Era',
        years: '1995-1998',
        description: 'Meshuggah\'s breakthrough album introduced their revolutionary polyrhythmic concepts.',
        albums: ['Destroy Erase Improve', 'The True Human Design'],
        gear: {
          drums: 'Sonor Designer Series',
          snare: 'Sonor 14x6.5" Bronze',
          cymbals: 'Sabian HH Series (14" Hi-Hats, 18" & 19" Crashes, 21" Ride, 18" China)',
          hardware: 'Tama Iron Cobra Double Pedal',
          sticks: 'Vic Firth Extreme 5B'
        },
        notes: 'Destroy Erase Improve is often cited as one of the most influential metal albums of the 90s.'
      },
      {
        era: 'Chaosphere/Nothing',
        years: '1998-2005',
        description: 'The sound became heavier and the polyrhythms more complex. Spawned countless imitators.',
        albums: ['Chaosphere', 'Nothing', 'I'],
        gear: {
          drums: 'Sonor SQ2',
          snare: 'Sonor Tomas Haake Signature 14x6.5"',
          cymbals: 'Sabian HHX Series (14" Compression Hi-Hats, 19" & 20" Stage Crashes, 22" Ride, 19" China)',
          hardware: 'Tama Speed Cobra Single Pedals (x2)',
          sticks: 'Wincent 5B'
        },
        notes: 'Tomas began using two single pedals instead of a double pedal for more control.'
      },
      {
        era: 'Djent Influence Era',
        years: '2005-2012',
        description: 'Meshuggah inspired the entire djent movement. Tomas\'s drumming became the gold standard.',
        albums: ['Catch Thirtythree', 'obZen', 'Koloss'],
        gear: {
          drums: 'Sonor SQ2 Heavy Beech',
          snare: 'Sonor Tomas Haake Signature 14x6.5" & Artist Series Bronze',
          cymbals: 'Sabian HHX & AAX Series (14" HHX Compression Hi-Hats, 19" & 20" HHX Stage Crashes, 22" Legacy Ride, 19" AAXtreme China)',
          hardware: 'Tama Speed Cobra Single Pedals (x2), Porter & Davies BC2 Throne',
          sticks: 'Wincent Tomas Haake Signature'
        },
        notes: 'obZen\'s "Bleed" became one of the most technically demanding drum tracks in metal history.'
      },
      {
        era: 'Modern Era',
        years: '2016-Present',
        description: 'Meshuggah continues to push boundaries while Tomas refines his signature approach.',
        albums: ['The Violent Sleep of Reason', 'Immutable'],
        gear: {
          drums: 'Sonor SQ2 Heavy Beech (24"x18" Bass, 10"x8", 12"x9", 13"x10", 16"x14", 18"x16" Toms)',
          snare: 'Sonor Tomas Haake Signature 14x6.5" & Artist Series Bronze',
          cymbals: 'Sabian HHX & AAX Series (14" HHX Compression Hi-Hats, 15" Artisan Hi-Hats, 19" & 20" & 21" HHX Stage Crashes, 22" Legacy Ride, 19" AAXtreme China)',
          hardware: 'Tama Speed Cobra Single Pedals (x2), Porter & Davies BC2 Throne',
          sticks: 'Wincent Tomas Haake Signature'
        },
        notes: 'Tomas\'s influence on modern metal drumming cannot be overstated. He defined an entire subgenre.'
      }
    ],
    quotes: [
      { text: "The polyrhythmic approach came from wanting to create something that felt both mechanical and organic at the same time.", source: "Modern Drummer Magazine", year: 2012 },
      { text: "I use two single pedals instead of a double pedal because I want more independence and control over each foot.", source: "Drumeo Interview", year: 2019 },
      { text: "'Bleed' took me six months of daily practice to play consistently. Some things just take time.", source: "Gear Gods Interview", year: 2017 }
    ]
  },
  {
    id: 6,
    name: 'George Kollias',
    band: 'Nile',
    bands: [
      { name: 'Nile', period: '2004–present', current: true },
      { name: 'Nightfall', period: '2002–2009', current: false }
    ],
    genre: 'Technical Death Metal',
    country: 'Greece',
    image: '/images/drummers/george-kollias.webp',
    bio: 'George Kollias, born in 1977, is a Greek drummer known for his extreme speed and technical proficiency. As the drummer for Nile since 2004, he has pushed the boundaries of death metal drumming with his incredible blast beats and double bass technique. He is also an educator and has released instructional materials.',
    kitOverview: 'George Kollias plays a Pearl Masterworks Stadium Exotic drum kit — Piano Black with Gold Hardware — the configuration engineered for Nile\'s extreme technical death metal demands since 2004. As one of the fastest drummers in extreme metal, sustaining blast beats at 240+ BPM with surgical clarity, the George Kollias drum set centers on his co-designed Pearl Demon XR double pedal, which provides the linear, direct action required for rapid-fire bass drum sequences defining tracks like "Annihilation of the Wicked" and "Those Whom the Gods Detest."\n\nThe cornerstone of the drum kit is a Pearl snare (the specific model has not been independently verified), delivering the cutting articulation needed to project through Nile\'s densely layered guitar and bass walls. Zildjian A Custom Series cymbals complete the George Kollias drum set, giving his hi-hats, crashes, and ride the bright, cutting attack that cuts through the mix. Vic Firth sticks and Evans heads round out this drum set purpose-built for extreme technical death metal.',
    sameAs: [
      'https://en.wikipedia.org/wiki/George_Kollias_(drummer)',
      'https://www.instagram.com/george_kollias/',
      'https://www.discogs.com/artist/544679-George-Kollias',
      'https://www.allmusic.com/artist/george-kollias-mn0001019714'
    ],
    gear: {
      drums: 'Pearl Masterworks Stadium Exotic (Piano Black with Gold Hardware)',
      snare: 'Pearl (specific model not independently verified)',
      cymbals: 'Zildjian A Custom Series',
      hardware: 'Pearl Demon XR Double Pedal (Co-designed), Pearl D-3000 Throne',
      sticks: 'Vic Firth',
      heads: 'Evans',
      verified: false,
      notes: 'Pearl, Zildjian, Vic Firth, and Evans endorsements confirmed; the specific snare model is not independently verified — sources are generic artist-roster pages that do not name a snare model.',
      sources: ['https://pearldrum.com/en/artist/george-kollias/15801', 'https://zildjian.com/artists']
    },
    photos: [
      '/images/drummers/george-kollias.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/e/e8/GK_10.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Shall Rise Shall Be Dead (5M views)', youtubeId: 'RqzZmNqdWck', year: 2012 },
      { title: 'US Tour 2013 DrumCam (Official)', youtubeId: '86YtBw5gmAM', year: 2013 },
      { title: 'Black Seeds Of Vengeance - Pearl Drum Cam', youtubeId: 'dU-JXLRqjiE', year: 2012 }
    ]
  },
  {
    id: 7,
    name: 'Eloy Casagrande',
    band: 'Slipknot',
    bands: [
      { name: 'Slipknot', period: '2024–present', current: true },
      { name: 'Sepultura', period: '2011–2024', current: false }
    ],
    genre: 'Nu Metal / Thrash Metal',
    country: 'Brazil',
    image: '/images/drummers/eloy-casagrande.webp',
    bio: 'Eloy Casagrande, born in 1991, is a Brazilian drummer who became Sepultura\'s drummer in 2011 and joined Slipknot in 2024 as their new drummer. Named the No. 1 metal drummer in Modern Drummer magazine\'s 2024 Readers\' Poll, he is known for his explosive speed, technical prowess, and energetic performances. His drumming style combines traditional metal with modern technical elements, making him one of the most exciting drummers in contemporary metal.',
    kitOverview: "At Slipknot’s April 2024 show in Pioneertown, California, Eloy Casagrande sat behind a white Tama Starclassic with four bass drums. TAMA lists two 22 × 16-inch and two 24 × 14-inch kicks for his Slipknot setup, with 10, 12 and 13-inch rack toms and 16 and 18-inch floor toms.\n\nSnare depth depends on the source. Beatit reported a 14 × 5.5-inch Bell Brass on the 2024 anniversary tour. TAMA’s diagram lists a 14 × 6-inch PBB146 and a 14 × 6.5-inch BB156. The snare at Pioneertown remains unconfirmed.",
    kitEvidence: {
      heading: "The four bass drums on Casagrande’s Slipknot kit",
      title: "Eloy Casagrande Drum Kit & Setup — Tama Starclassic | MetalForge",
      description: "Eloy Casagrande’s Slipknot kit has four Tama Starclassic Bubinga bass drums. Compare the two kick sizes and the PBB146 and BB156 snares listed by TAMA.",
      sources: [
        { label: "MusicRadar · Pioneertown show, April 2024", url: "https://www.musicradar.com/news/slipknot-new-drummer-first-show-eloy-casagrande" },
        { label: "Beatit · 2024 anniversary tour", url: "https://en.beatit.tv/eloy-casagrandes-2024-slipknot-drum-kit/" },
        { label: "TAMA · Casagrande’s Slipknot setup", url: "https://www.tama.com/usa/artists/detail/913.html" },
      ],
    },
    sameAs: [
      'https://en.wikipedia.org/wiki/Eloy_Casagrande',
      'https://www.instagram.com/eloycasagrande/',
      'https://www.discogs.com/artist/1665217-Eloy-Casagrande',
      'https://www.allmusic.com/artist/eloy-casagrande-mn0002596379'
    ],
    gear: {
      drums: 'Tama Starclassic Bubinga (22"x16" Bass Drums x2 & 24"x14" Bass Drums x2, 10", 12", 13" Toms, 16" & 18" Floor Toms)',
      snare: 'Tama PBB146 (14×6 in) and BB156 (14×6.5 in)',
      cymbals: 'Paiste (15" Masters Dark Hi-Hats, 20" Masters Dark Ride, 20" & 20" 602 Crashes, 10" Rude Splash, 20" Masters Dark Crash, 20" 2002 Heavy Ride, 20" 2002 Novo China, 10" 2002 Mega Bell, Symphonic Gong)',
      hardware: 'Tama Iron Cobra Double Pedal, Yamaha DTX Electronic Pads',
      sticks: 'Promark Eloy Casagrande Signature',
      heads: 'Evans',
      verified: true,
      verifiedAt: '2026-02-01',
      sources: ['https://www.tama.com/usa/artists/detail/913.html', 'https://en.beatit.tv/eloy-casagrandes-2024-slipknot-drum-kit/', 'https://www.paiste.com/en/musicians']
    },
    photos: [
      '/images/drummers/eloy-casagrande.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/8/86/Sepultura_-_2023219214143_2023-08-07_Sepultura_-_Sven_-_1D_X_MK_II_-_0650_-_AK8I2527.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Promark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Desperate Cry - Sepultura (3.3M views)', youtubeId: '1ktbtG-zD8Y', year: 2017 },
      { title: 'Means To An End - Official Drum Cam', youtubeId: 'dQe3EwkPcFU', year: 2019 },
      { title: 'Roots Bloody Roots - Rock in Rio (Official)', youtubeId: 'J9W1CxQmTxI', year: 2022 }
    ]
  },
  {
    id: 8,
    name: 'Ray Luzier',
    band: 'Korn',
    bands: [
      { name: 'Korn', period: '2007–present', current: true },
      { name: 'KXM', period: '2013–present', current: true },
      { name: 'Army of Anyone', period: '2006–2007', current: false }
    ],
    genre: 'Nu Metal',
    country: 'USA',
    image: '/images/drummers/ray-luzier.webp',
    bio: 'Ray Luzier, born in 1970, is an American drummer who joined Korn in 2007. Before Korn, he was a sought-after session musician, working with artists like David Lee Roth and Army of Anyone. His drumming combines rock solid grooves with technical flair, bringing a fresh energy to Korn\'s signature sound while respecting their nu-metal roots.',
    kitOverview: 'Ray Luzier\'s drum kit is a Pearl Reference Series build — the professional shell line he consolidated as Korn\'s permanent drummer in the Paradigm Shift era and has maintained since joining the band in 2007. The Ray Luzier drum set pairs the Pearl Reference shells with a Pearl snare (the specific model has not been independently verified), delivering the cutting, full-bodied backbeat crack that drives Korn\'s dense, syncopated nu-metal grooves on recordings from [Korn III: Remember Who You Are](/articles/korn-iii-drum-setup) through [The Paradigm Shift](/articles/the-paradigm-shift-drum-setup).\n\nSabian AAX Series cymbals complete the Ray Luzier drum kit: 14" Stage Hi-Hats for tight, articulate groove patterns; 18" and 19" X-Plosion Crashes for fast, explosive accents; a 21" Stage Ride for rhythmic clarity; and an 18" AAXtreme China for aggressive punctuation on Korn\'s heaviest passages. A DW 9002 double bass pedal and Pearl D-2000 Roadster Throne anchor the hardware. Vic Firth Ray Luzier Signature sticks complete a drum set built around the Luzier/Fieldy rhythm section lock — the groove foundation of nu-metal\'s most enduring second act. For the full gear breakdown, see the [Ray Luzier complete kit guide](/articles/whats-in-ray-luziers-kit).',
    sameAs: [
      'https://en.wikipedia.org/wiki/Ray_Luzier',
      'https://www.discogs.com/artist/356148-Ray-Luzier',
      'https://www.allmusic.com/artist/ray-luzier-mn0000356844'
    ],
    gear: {
      drums: 'Pearl Reference Series',
      snare: 'Pearl (specific model not independently verified)',
      cymbals: 'Sabian AAX Series (14" Stage Hi-Hats, 18" & 19" X-Plosion Crashes, 21" Stage Ride, 18" AAXtreme China)',
      hardware: 'DW 9002 Double Pedal, Pearl D-2000 Roadster Throne',
      sticks: 'Vic Firth Ray Luzier Signature',
      verified: false,
      notes: 'Pearl and Sabian endorsements confirmed; the specific snare model is not independently verified — sources are generic artist-roster pages that do not name a snare model.',
      sources: [
        'https://pearldrum.com/en/artist/ray-luzier',
        'https://sabian.com/artist/ray-luzier/'
      ]
    },
    photos: [
      '/images/drummers/ray-luzier.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/c/c8/Ray_Luzier_of_Korn.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' },
      { name: 'DW Hardware', url: 'https://www.dwdrums.com' }
    ],
    videos: [
      { title: 'Freak On A Leash - Vic Firth (5M views)', youtubeId: 'Vp6_NMOzPNw', year: 2015 },
      { title: 'Korn Medley - UK Drum Show (Vic Firth)', youtubeId: 'xjYHh1D_8Po', year: 2019 },
      { title: 'Got The Life - GoPro Drum Cam', youtubeId: 'g2k0PpRw2f4', year: 2014 }
    ]
  },
  {
    id: 9,
    name: 'John Otto',
    band: 'Limp Bizkit',
    bands: [
      { name: 'Limp Bizkit', period: '1994–present', current: true }
    ],
    genre: 'Nu Metal / Rap Metal',
    country: 'USA',
    image: '/images/drummers/john-otto.webp',
    bio: 'John Otto, born in 1977, is the drummer and a founding member of Limp Bizkit. His hip-hop influenced drumming style, combining tight grooves with funk-inspired beats, was essential in defining the rap-metal sound of the late 90s and early 2000s. His ability to blend rock power with hip-hop feel made Limp Bizkit one of the biggest bands of the nu-metal era.',
    kitOverview: 'John Otto plays an Orange County Drum & Percussion (OCDP) Custom Type 5 Acrylic drum kit — the transparent acrylic shell set that defined his visual and sonic identity throughout Limp Bizkit\'s nu-metal peak. The John Otto drum set centers on two signature OCDP snares: a 14×6.5" 40-ply vented shell for primary work and a 10×6" 20-ply piccolo for accents. Gibraltar Professional Series bass drum pedals drive the kick — a single-pedal configuration underpinning the straight-ahead funk and rock grooves defining tracks like "Rollin\'" and "Break Stuff."\n\nZildjian cymbals complete the John Otto drum kit: 13" A Custom Mastersound Hi-Hats for tight groove patterns; 16" and 17" A Custom Projection Crashes for accent work; a 20" A Custom EFX for trashy edge; and a 20" FX Oriental Crash of Doom for explosive decay. Remo Emperor Coated drumheads are fitted throughout on a Gibraltar custom rack. Otto has been Limp Bizkit\'s drummer since 1994. His OCDP acrylic drum set carried the band through Significant Other (1999) and Chocolate Starfish and the Hot Dog Flavored Water (2000), the nu-metal era\'s best-selling record.',
    sameAs: [
      'https://en.wikipedia.org/wiki/John_Otto_(musician)',
      'https://www.instagram.com/johnotto/',
      'https://www.discogs.com/artist/360637-John-Otto',
      'https://www.allmusic.com/artist/john-otto-mn0000192831'
    ],
    gear: {
      drums: 'Orange County Drum & Percussion (OCDP) Custom Type 5 Acrylic',
      snare: 'OCDP 14x6.5" 40-ply Vented, OCDP 10x6" 20-ply',
      cymbals: 'Zildjian (13" A Custom Mastersound Hi-Hats, 16" & 17" A Custom Projection Crashes, 20" A Custom EFX, 20" FX Oriental Crash of Doom)',
      hardware: 'Gibraltar Professional Series, Gibraltar Custom Racks',
      sticks: 'Zildjian Artist Series',
      heads: 'Remo Emperor Coated',
      verified: true,
      sources: ['https://remo.com/profile/john-otto', 'https://www.moderndrummer.com/2024/10/john-otto-limp-bizkit-modern-drummer-podcast-with-david-frangioni-16/']
    },
    photos: [
      '/images/drummers/john-otto.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/0/0a/Drummer_John_Otto_of_Limp_Bizkit_in_2006.jpg
    ],
    endorsements: [
      { name: 'OCDP Drums', url: 'https://www.ocdrum.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Zildjian Drumsticks', url: 'https://zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' },
      { name: 'Gibraltar Hardware', url: 'https://www.gibraltarhardware.com' }
    ],
    videos: [
      { title: 'Boiler - Live Drum Cam Clip', youtubeId: 'pmyWqwaGNbg', year: 2019 },
      { title: 'Drum Solo (Classic)', youtubeId: '3tWvneQTgRU', year: 2006 },
      { title: 'Interview and Rollin\' LIVE Drum Cam', youtubeId: 'wTm9KLDxc9k', year: 2024 }
    ]
  },
  {
    id: 10,
    name: 'Jay Weinberg',
    band: 'ex-Slipknot / Suicidal Tendencies',
    bands: [
      { name: 'Suicidal Tendencies', period: '2023–2026', current: false },
      { name: 'Slipknot', period: '2014–2023', current: false },
      { name: 'Against Me!', period: '2009–2014', current: false }
    ],
    genre: 'Hardcore / Thrash Crossover',
    country: 'USA',
    image: '/images/drummers/jay-weinberg.webp',
    bio: 'Jay Weinberg, born in 1990, is the son of E Street Band drummer Max Weinberg. He joined Slipknot in 2014, becoming their drummer after Joey Jordison\'s departure. Before Slipknot, he briefly played with Against Me! and Madball. His powerful, aggressive style honored Slipknot\'s legacy while adding his own intensity. In 2023, he parted ways with Slipknot and joined Suicidal Tendencies, touring with them on Metallica\'s M72 World Stadium Tour.',
    kitOverview: 'Jay Weinberg\'s drum kit is an SJC Custom Drums build — the boutique Massachusetts shell pack he developed across nine years with Slipknot (2014–2023) and carried into his role with Suicidal Tendencies from 2023. The centerpiece of the Jay Weinberg drum set is his signature SJC "The Crucible" snare drum: a 14×6.5" 48-ply brass shell delivering the explosive crack that powered Slipknot\'s arena productions on .5: The Gray Chapter, We Are Not Your Kind, and The End, So Far.\n\nZildjian cymbals complete the Jay Weinberg drum kit: 14" A New Beat Hi-Hats for sharp, articulate groove patterns; 18" and 19" A Custom Crashes for explosive accents; a 21" K Custom Ride for complex, dark rhythmic definition; a 19" K China for aggressive punctuation; and a 7" FX Break Bell for textural effects. A DW 9000 Series double bass pedal and DW 9100 Throne anchor the hardware. Vater Jay Weinberg 908 Signature sticks and Evans Black Chrome drumheads complete a drum set that defined Slipknot\'s masked-performer era. See the [Jay Weinberg complete drum setup](/articles/jay-weinberg-complete-drum-setup), and compare his rig in the [Jay Weinberg vs Joey Jordison](/vs/joey-jordison-vs-jay-weinberg) and [Jay Weinberg vs Eloy Casagrande](/vs/eloy-casagrande-vs-jay-weinberg) kit breakdowns.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Jay_Weinberg',
      'https://www.instagram.com/jayweinberg/',
      'https://www.discogs.com/artist/1940247-Jay-Weinberg',
      'https://www.allmusic.com/artist/jay-weinberg-mn0002419959'
    ],
    gear: {
      drums: 'SJC Custom Drums (OBEY x ST Collaboration Kit)',
      snare: 'SJC Jay Weinberg "The Crucible" 14x6.5" 48-ply Brass',
      cymbals: 'Zildjian (14" A New Beat Hi-Hats, 18" & 19" A Custom Crashes, 21" K Custom Ride, 19" K China, 7" FX Break Bell)',
      hardware: 'DW 9000 Series Double Pedal, DW 9100 Throne',
      sticks: 'Vater Jay Weinberg 908 Signature',
      heads: 'Evans Black Chrome',
      verified: true,
      sources: ['https://www.jayweinbergofficial.com/gear', 'https://sjcdrums.com/pages/artists', 'https://vater.com/artists/']
    },
    photos: [
      '/images/drummers/jay-weinberg.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/4/46/Suicidal_Tendencies_Rockharz_2024_18.jpg
    ],
    endorsements: [
      { name: 'SJC Custom Drums', url: 'https://www.sjcdrums.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vater Drumsticks', url: 'https://www.vater.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' },
      { name: 'DW Hardware', url: 'https://www.dwdrums.com' },
      { name: 'Roland Electronics', url: 'https://www.roland.com' }
    ],
    videos: [
      { title: 'Unsainted - Zildjian Performance (15M views)', youtubeId: 'hfXUQuQV-4o', year: 2019 },
      { title: 'Duality - Live Drum Cam (Wacken 2022, Official)', youtubeId: 'sTs1uxjHDzA', year: 2022 },
      { title: 'Sulfur - Live Drum Cam (Wacken 2022, Official)', youtubeId: 'bQBUGf9dM1w', year: 2022 }
    ]
  },
  {
    id: 11,
    name: 'Vinnie Paul',
    band: 'Pantera / Damageplan / Hellyeah',
    bands: [
      { name: 'Pantera', period: '1981–2003', current: false },
      { name: 'Damageplan', period: '2003–2004', current: false },
      { name: 'Hellyeah', period: '2006–2018', current: false }
    ],
    genre: 'Groove Metal / Heavy Metal',
    country: 'USA',
    image: '/images/drummers/vinnie-paul.webp',
    bio: 'Vinnie Paul (1964-2018) was the co-founder and drummer of Pantera, one of the most influential heavy metal bands of all time. Alongside his brother Dimebag Darrell, he helped define the groove metal sound. Pantera received four Grammy nominations for Best Metal Performance. After Pantera\'s breakup, he formed Damageplan with his brother, and later Hellyeah. His drumming style featured powerful grooves and innovative double-bass patterns that influenced countless metal drummers. Ranked among the greatest metal drummers of all time.',
    kitOverview: 'Vinnie Paul was a ddrum-endorsed drummer, confirmed on ddrum\'s own current artist page. As the rhythmic backbone alongside his brother Dimebag Darrell, Vinnie Paul built one of the most powerful drum sets in heavy metal history, defined by massive grooves, thunderous authority, and relentless double bass precision.\n\nThe cornerstone of the Vinnie Paul drum kit was his ddrum Vinnie Paul Signature snare drum — a deep 14×8" 8-ply maple model with 10 lugs and die-cast hoops, confirmed on ddrum\'s official product page, engineered for maximum projection and crack that cut through Pantera\'s wall of distorted guitars on Cowboys from Hell, Vulgar Display of Power, and Far Beyond Driven. Beyond the snare, ddrum\'s page does not specify a full shell-pack model, and no Sabian artist listing or press release names his specific cymbal setup — the drum-kit series, cymbal models, pedal/throne models, and stick model should be read as brand-level facts only, not confirmed against a source naming exact products.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Vinnie_Paul',
      'https://www.discogs.com/artist/271569-Vinnie-Paul',
      'https://www.allmusic.com/artist/vinnie-paul-mn0000594023'
    ],
    gear: {
      drums: 'ddrum (brand confirmed; specific kit series unverified)',
      snare: 'ddrum Vinnie Paul Signature 14x8" (8-ply maple, 10 lugs, die-cast hoops)',
      cymbals: 'Sabian (brand per secondary sources; specific models unverified)',
      hardware: 'ddrum hardware (brand confirmed via 2009 interview; specific pedal/throne models unverified)',
      sticks: 'Vic Firth (specific in-career model unverified)'
    },
    photos: [
      '/images/drummers/vinnie-paul.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/5/55/VinniePaul2008.JPG
    ],
    endorsements: [
      { name: 'ddrum Drums', url: 'https://www.ddrum.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'The MONSTER known as VINNIE PAUL (by Scott Ian)', youtubeId: 'J9FD8_kRVEc', year: 2010 },
      { title: 'GoPro Drum Cam (Full Show 2011)', youtubeId: 'E4LVFVzgxFo', year: 2011 },
      { title: 'Hellyeah - Grave (GoPro Drum Cam)', youtubeId: 'ET8IEfaTDhM', year: 2016 }
    ]
  },
  {
    id: 12,
    name: 'Charlie Benante',
    band: 'Anthrax / S.O.D. / Pantera',
    bands: [
      { name: 'Anthrax', period: '1983–present', current: true },
      { name: 'S.O.D.', period: '1985–1999', current: false },
      { name: 'Pantera', period: '2022–present', current: true }
    ],
    genre: 'Thrash Metal',
    country: 'USA',
    image: '/images/drummers/charlie-benante.webp',
    bio: 'Charlie Benante, born in 1962 in The Bronx, New York, is a pioneer of thrash metal drumming and credited with popularizing the blast beat technique. He joined Anthrax in 1983 and has appeared on all 11 of the band\'s studio albums. Known for his extremely fast double kick technique, Benante is also a talented guitarist who contributed lead guitar to S.O.D.\'s "Speak English or Die" album. He serves as Anthrax\'s main composer and is a graphic artist who created many of their album covers and T-shirt designs. In 2022, he joined the reunited Pantera, filling in for his late friend Vinnie Paul.',
    kitOverview: 'Charlie Benante\'s drum kit is a Tama Starclassic Maple setup — the configuration he has refined across more than four decades as Anthrax\'s founding drummer and thrash metal\'s pioneering architect of the blast beat and sustained double bass technique. The Charlie Benante drum set is anchored by his Tama Charlie Benante Signature snare drum — a 14×6.5" model tuned for maximum cut, delivering the sharp crack that has driven Anthrax from [Spreading the Disease (1985)](/articles/spreading-the-disease-drum-setup) through [For All Kings (2016)](/articles/for-all-kings-drum-setup) and into his current Pantera reunion performances.\n\nPaiste RUDE and 2002 Series cymbals complete the Charlie Benante drum kit: 14" Hi-Hats for crisp thrash articulation; 18" and 19" Crashes for rapid-fire accents; a 20" Power Ride for rhythmic authority on Big Four stages; and an 18" China for explosive punctuation. A Tama Speed Cobra double pedal — replacing the HP35 Camco pedals he used for 26 years — drives his relentless double kick patterns. Vic Firth Charlie Benante Signature sticks and Roland electronic triggers complete a drum set that built thrash metal\'s rhythmic foundation. For the full gear breakdown, see the [Charlie Benante Anthrax kit](/articles/whats-in-charlie-benantes-kit).',
    sameAs: [
      'https://en.wikipedia.org/wiki/Charlie_Benante',
      'https://www.instagram.com/charliebenante/',
      'https://twitter.com/Charlie_Benante',
      'https://www.discogs.com/artist/252877-Charlie-Benante',
      'https://www.allmusic.com/artist/charlie-benante-mn0000765091'
    ],
    gear: {
      drums: 'Tama Starclassic',
      snare: 'Tama Charlie Benante Signature 14x6.5"',
      cymbals: 'Paiste RUDE & 2002 Series (14" Hi-Hats, 18" & 19" Crashes, 20" Power Ride, 18" China)',
      hardware: 'Tama Speed Cobra Double Pedal, Roland Electronics',
      sticks: 'Vic Firth Charlie Benante Signature',
      verified: true,
      verifiedAt: '2026-08-08',
      sources: [
        'https://www.tama.com/eu/artists/detail/118.html',
        'https://www.paiste.com/en/musicians/charlie-benante'
      ]
    },
    photos: [
      '/images/drummers/charlie-benante.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/1/11/2017_Anthrax_-_Charlie_Benante_-_by_2eight_-_DSC1986_%28cropped%29.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' },
      { name: 'Roland Electronics', url: 'https://www.roland.com' }
    ],
    videos: [
      { title: 'Indians - Drumeo Breakdown', youtubeId: 'OR6rUpbFOk0', year: 2023 },
      { title: 'Caught In A Mosh (Official Channel)', youtubeId: 'Fnn86OK1ZPo', year: 2011 },
      { title: 'Drum Cam Compilation', youtubeId: 'he7QfNFRdv0', year: 2018 }
    ]
  },
  {
    id: 13,
    name: 'Mike Portnoy',
    band: 'Dream Theater / Liquid Tension Experiment / The Winery Dogs',
    bands: [
      { name: 'Dream Theater', period: '1985–2010, 2023–present', current: true },
      { name: 'Liquid Tension Experiment', period: '1997–present', current: true },
      { name: 'The Winery Dogs', period: '2012–present', current: true },
      { name: 'Transatlantic', period: '1999–present', current: true },
      { name: 'Sons of Apollo', period: '2017–2023', current: false }
    ],
    genre: 'Progressive Metal',
    country: 'USA',
    image: '/images/drummers/mike-portnoy.webp',
    bio: 'Mike Portnoy, born in 1967 in Long Beach, New York, is one of the most influential progressive metal drummers of all time. He co-founded Dream Theater in 1985 and was the band\'s drummer and lyricist for 25 years, helping define the progressive metal genre. A recipient of over 30 Drummer of the Year awards from Modern Drummer magazine, Portnoy is known for his technical proficiency, complex time signatures, and theatrical live performances. After leaving Dream Theater in 2010, he has played with numerous projects including Avenged Sevenfold, Adrenaline Mob, The Winery Dogs, Flying Colors, Sons of Apollo, and Liquid Tension Experiment. In 2023, he rejoined Dream Theater for their reunion tour. His drumming style combines jazz fusion influences with heavy metal power, featuring intricate double bass patterns and creative use of electronics.',
    kitOverview: 'Mike Portnoy plays a dual Tama Starclassic drum kit — a side-by-side "Dream Monster" configuration combining Starclassic Maple and Starclassic Bubinga shells, confirmed on Tama\'s own current artist page. The defining component of the Mike Portnoy drum set is his Tama Melody Master signature snare (14×5.5"): a steel shell tuned for a punchy, cutting crack that sits clearly in Dream Theater\'s densely layered arrangements.\n\nSabian HHX MAX and AAX MAXX cymbals complete the Mike Portnoy drum kit, per Sabian\'s current official artist listing: a 22" HHX MAX Ride, 18" AAX X-Plosion and 19" HHX X-Plosion Crashes, an 18" AAX O-Zone Crash, 18" HHX and 19" Paragon Chinas, 7"/9"/11" AAX MAXX Splashes, and 6"/6.5"/7" AA MAX Chimes. A Tama Iron Cobra Power Glide Twin Pedal (HP900PSW) drives his demanding double-bass lines.\n\nThe Mike Portnoy drum set configuration has served across Dream Theater (1985–2010, 2023–present), The Winery Dogs, Sons of Apollo, Transatlantic, and Liquid Tension Experiment — each demanding adaptability from the same core rig. His Promark Mike Portnoy Signature TXMP420XW-AG drumsticks are heavier than average, chosen for the power progressive metal\'s complex, high-tempo compositions require.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Mike_Portnoy',
      'https://www.instagram.com/mikeportnoycom/',
      'https://twitter.com/MikePortnoy',
      'https://www.discogs.com/artist/252951-Mike-Portnoy',
      'https://www.allmusic.com/artist/mike-portnoy-mn0000375541'
    ],
    gear: {
      drums: 'Tama Starclassic Maple + Starclassic Bubinga ("Dream Monster" dual kit)',
      snare: 'Tama Mike Portnoy Signature Melody Master 14x5.5"',
      cymbals: 'Sabian HHX MAX / AAX MAXX Series (22" HHX MAX Ride, 18" AAX X-Plosion Crash, 19" HHX X-Plosion Crash, 18" AAX O-Zone Crash, 18" HHX Chinese, 19" Paragon Chinese, 7"/9"/11" AAX MAXX Splashes, 6"/6.5"/7" AA MAX Chimes)',
      hardware: 'Tama Iron Cobra Power Glide Twin Pedal (HP900PSW)',
      sticks: 'Promark Mike Portnoy Signature TXMP420XW-AG'
    },
    photos: [
      '/images/drummers/mike-portnoy.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/7/77/Mike_Portnoy.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'ProMark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Remo Drumheads', url: 'https://remo.com' },
      { name: 'Roland Electronics', url: 'https://www.roland.com' }
    ],
    videos: [
      { title: 'Instrumedley - The Dance of Instrumentals (4.5M views)', youtubeId: 'XFo8UgrUkNA', year: 2003 },
      { title: 'Panic Attack - Drumeo (Official)', youtubeId: 'oa7oOdYPOSk', year: 2023 },
      { title: 'Score - Full Concert Drum & Vox Cam (Official)', youtubeId: 'eUYi4GwN9sg', year: 2006 }
    ],
    quotes: [
      { text: "I've always tried to approach drums as a musical instrument rather than just a rhythm instrument. The drums can sing.", source: "Modern Drummer Magazine", year: 2005 },
      { text: "Progressive music allows you to break all the rules. That's what makes it so exciting - there are no boundaries.", source: "Drumeo Interview", year: 2023 },
      { text: "Every drummer should learn to read music. It opens up a whole world of possibilities.", source: "Drum! Magazine", year: 2012 }
    ]
  },
  {
    id: 14,
    name: 'Danny Carey',
    band: 'Tool',
    bands: [
      { name: 'Tool', period: '1990–present', current: true },
      { name: 'Volto!', period: '2000–present', current: true }
    ],
    genre: 'Progressive Metal',
    country: 'USA',
    image: '/images/drummers/danny-carey.webp',
    bio: 'Danny Carey, born in 1961 in Lawrence, Kansas, is widely regarded as one of the greatest drummers in rock and metal history. As the drummer for Tool since the band\'s formation in 1990, he has developed a unique style that blends complex polyrhythmic patterns with influences from jazz, world music, and progressive rock. His technical proficiency and creative approach to rhythm have earned him numerous accolades, including being voted the best drummer by readers of Modern Drummer magazine. Carey\'s drumming incorporates unusual time signatures, intricate subdivisions, and the use of electronic percussion. Beyond Tool, he has collaborated with artists like Pigface, Zaum, and Volto! His towering presence behind his massive Sonor kit and his dedication to expanding the boundaries of rock drumming have made him an icon in the drumming community.',
    kitOverview: 'Danny Carey’s drum kit on Tool’s 2023 tour used Sonor SQ2 shells of different thicknesses. Carey explained that his small toms needed thicker shells to cut through the guitars. He preferred thinner shells on his floor toms and bass drums for a lower resonant pitch. His setup also included a 14-inch RotoTom.\n\nDrum tech Joe Slaby showed three 14 × 8-inch snare options for that tour leg. Two were bronze, one with ten lugs and one with twelve. The ten-lug beech snare kept the same dimensions while changing the shell material.\n\nAround the acoustic drums, Slaby pointed out a purple 22-inch Paiste Dry Heavy Ride called the Monad and a pair of 12-inch Stewart Copeland Signature hi-hats in the center of the kit. Carey could trigger different samples by striking different zones of a Mandala pad. Slaby traced those sounds to Native Instruments Battery running on a computer with a Universal Audio Apollo x6 interface.',
    kitEvidence: {
      heading: "How Danny Carey tuned his sound on Tool’s 2023 tour",
      title: "Danny Carey Drum Kit & Drum Set — Tool's Gear Setup | MetalForge",
      description: "Danny Carey’s 2023 Tool kit paired Sonor SQ2 shells with Mandala pads. See why he varied shell thickness and which three 14 × 8-inch snares he took on tour.",
      sources: [
        { label: "MusicRadar · Carey and Joe Slaby, 2023", url: "https://www.musicradar.com/news/tool-danny-carey-drum-kit-tour-joe-slaby" },
        { label: "Modern Drummer · Slaby’s Tool kit walkthrough", url: "https://www.moderndrummer.com/drum-videos/danny-carey-tool-tour-kit-rundown/" },
      ],
    },
    sameAs: [
      'https://en.wikipedia.org/wiki/Danny_Carey',
      'https://www.instagram.com/dannycareyofficial/',
      'https://www.discogs.com/artist/252943-Danny-Carey',
      'https://www.allmusic.com/artist/danny-carey-mn0000137137'
    ],
    gear: {
      drums: 'Sonor SQ2 Heavy Beech',
      snare: 'Sonor Danny Carey Signature 14x8" Bronze',
      cymbals: 'Paiste Signature Series (14" Sound Edge Hi-Hats, 18" & 20" Power Crashes, 22" Dry Heavy Ride "Monad", 2002 & Signature China cymbals)',
      hardware: 'Sonor Giant Step Twin Effect Double Pedal, Sonor Drummer Throne, Mandala Drum electronic pads',
      sticks: 'Vic Firth Danny Carey Signature',
      verified: true,
      verifiedAt: '2026-08-08',
      sources: [
        'https://www.sonor.com/drums/artists/artists-detail/danny-carey',
        'https://www.paiste.com/en/musicians/danny-carey',
        'https://www.musicradar.com/news/tool-danny-carey-drum-kit-tour-joe-slaby'
      ]
    },
    photos: [
      '/images/drummers/danny-carey.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/c/c1/Danny_Carey_Hellfest_2019.jpg
    ],
    endorsements: [
      { name: 'Sonor Drums', url: 'https://www.sonor.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://www.remo.com' },
      { name: 'Mandala Drums', url: 'https://www.mandaladrum.com' }
    ],
    videos: [
      { title: 'Pneuma - Live in Concert', youtubeId: 'FssULNGSZIA', year: 2022 },
      { title: 'Danny Carey Evolution (1990-2025)', youtubeId: 'lrZGHOqYDBI', year: 2025 },
      { title: 'Jambi Breakdown - Live', youtubeId: 'zOf0H9a54Aw', year: 2023 }
    ],
    quotes: [
      { text: "I've always been fascinated by sacred geometry and how it relates to rhythm. The patterns in nature are the same patterns in music.", source: "Modern Drummer Magazine", year: 2019 },
      { text: "The drumset is the most expressive instrument. You can make it whisper or you can make it scream.", source: "Drumeo Interview", year: 2020 },
      { text: "I practice every day, even after 30 years. The day you stop learning is the day you stop growing as a musician.", source: "Revolver Magazine", year: 2017 },
      { text: "I try to make the drums sing. The drums can be melodic - they're not just about keeping time.", source: "Modern Drummer", year: 2006 }
    ],
    gearTimeline: [
      {
        era: 'Early Tool Era',
        years: '1990-1996',
        description: 'The formation and breakthrough years. Danny established his polyrhythmic approach and began integrating electronic elements.',
        albums: ['Opiate', 'Undertow'],
        gear: {
          drums: 'Sonor Designer Series',
          snare: 'Sonor Signature Series 14x6"',
          cymbals: 'Paiste 2002 & Signature Series',
          hardware: 'Sonor Double Pedal',
          sticks: 'Vic Firth 5B'
        },
        notes: 'Early Tool albums showcased Danny\'s jazz influences merged with alternative metal.'
      },
      {
        era: 'Ænima/Lateralus Era',
        years: '1996-2006',
        description: 'Tool\'s artistic peak. Danny\'s sacred geometry influences became prominent as the band explored complex time signatures.',
        albums: ['Ænima', 'Lateralus'],
        gear: {
          drums: 'Sonor SQ2',
          snare: 'Sonor Bronze 14x8"',
          cymbals: 'Paiste Signature Series (Sound Edge Hi-Hats, Power crashes, Dry Heavy Ride)',
          hardware: 'Sonor Giant Step Double Pedal, Mandala Drum pads',
          sticks: 'Vic Firth Danny Carey Signature'
        },
        notes: 'Lateralus features legendary polyrhythmic drumming on tracks like "Ticks & Leeches" and the title track.'
      },
      {
        era: '10,000 Days Studio Tracking',
        years: '2006',
        description: 'Danny Carey’s drums for Tool’s 2006 album 10,000 Days were tracked at O’Henry Studios in Burbank on an 88-input API console he had asked to use. Engineer Joe Barresi close-miked the large kit with left, center and right overheads, cymbal spot mics, top and bottom mics on every tom and room mics at three distances.',
        albums: ['10,000 Days'],
        gear: {
          hardware: 'Mandala electronic pads triggering Carey’s own samples (seen by Barresi at rehearsal)'
        },
        notes: 'Source: Joe Barresi in Mix, July 2006. Mix reports the tracks went to Studer A827 tape. The article names no drum, snare or cymbal brands and no Mandala version.'
      },
      {
        era: '10,000 Days & Hiatus',
        years: '2006-2019',
        description: 'Despite Tool\'s long hiatus, Danny refined his setup and performed with Volto! and other projects.',
        albums: ['10,000 Days'],
        gear: {
          drums: 'Sonor SQ2 Heavy Beech',
          snare: 'Sonor Danny Carey Signature 14x8" Bronze',
          cymbals: 'Paiste Signature Series (15" Sound Edge Hi-Hats, various crashes, 22" Dry Heavy Ride)',
          hardware: 'Sonor Giant Step Twin Effect Double Pedal, Mandala electronic pads',
          sticks: 'Vic Firth Danny Carey Signature'
        },
        notes: '10,000 Days showcased Danny\'s most mature playing, particularly on "Rosetta Stoned" and "Right in Two".'
      },
      {
        era: 'Fear Inoculum Era',
        years: '2019-Present',
        description: 'On Tool’s 2023 tour, Danny Carey used different shell thicknesses to balance his small toms against the deeper drums.',
        albums: ['Fear Inoculum'],
        gear: {
          drums: 'Sonor SQ2 with graduated shell thicknesses and a 14-inch RotoTom',
          snare: 'Sonor 14 × 8-inch bronze snares with 10 or 12 lugs, plus a 10-lug beech option',
          cymbals: 'Paiste 22-inch Monad ride, 12-inch Stewart Copeland Signature hi-hats, 18- and 20-inch crashes, 22- and 24-inch Chinas',
          hardware: 'Sonor Giant Step Twin Effect Double Pedal, Sonor Drummer Throne, Mandala Drum electronic pads',
          sticks: 'Vic Firth Danny Carey Signature'
        },
        notes: 'Joe Slaby’s November 2023 kit tour documents that live setup. Carey explained why he used the thickest shells on his smallest toms.'
      }
    ],
    spotlight: {
      quickFacts: [
        'Inducted into Modern Drummer Hall of Fame in 2016',
        '4-time Grammy winner with Tool',
        'Stands 6\'5" (196 cm) - one of the tallest drummers in rock'
      ],
      iconicMoment: 'The drum cam video of "Pneuma" from Fear Inoculum went viral with millions of views, showcasing Danny\'s polyrhythmic mastery and cementing his status as one of the greatest drummers alive.',
      gearHighlight: 'Danny\'s Sonor SQ2 Heavy Beech kit combined with Mandala electronic pads creates Tool\'s signature sound, blending acoustic power with electronic textures.'
    },
    // Exact-match FAQ items for top GSC queries (Issue #2612)
    faq: [
      {
        q: 'What drums did Danny Carey use on Lateralus?',
        a: 'On Lateralus (2001), Danny Carey used a Sonor SQ2 drum kit with a bronze signature snare (14x8"), Paiste Signature Series cymbals (Sound Edge Hi-Hats, Power Crashes, Dry Heavy Ride), Vic Firth Danny Carey Signature sticks, and early Mandala Drum electronic pad integration. The setup supported the album\'s Fibonacci-sequence polyrhythms and odd time signatures, including the 9/8+8/8+7/8 pattern of the title track "Lateralus".'
      },
      {
        q: 'What drums did Danny Carey use on Fear Inoculum?',
        a: 'For Fear Inoculum (2019), Danny Carey used a Sonor SQ2 Heavy Beech kit in an expanded configuration with 14" Sound Edge Hi-Hats, 18" & 20" Power Crashes, 22" Dry Heavy Ride, 20" & 22" China cymbals, and an expanded Mandala Drum electronic pad rig. The larger cymbal spread and deeper electronics created the cinematic, ambient textures on tracks like "Pneuma" and "Culling Voices".'
      },
      {
        q: 'Does Danny Carey use octobans?',
        a: 'Yes, Danny Carey incorporates Octobans — eight small single-headed cylindrical drums tuned chromatically — into his kit for melodic accent hits and pitched fills. He also uses LP Bongo Drums as part of his extended percussion setup, reflecting his interest in world-music textures and sacred-geometry rhythmic structures.'
      },
      {
        q: 'What is Danny Carey\'s drum kit?',
        a: 'Danny Carey\'s drum kit is a Sonor SQ2 Heavy Beech shell pack with his signature Sonor Bronze snare (14x8"), Paiste Signature Series cymbals (15" Sound Edge Hi-Hats, 18" & 19" Power Crashes, 22" Dry Heavy Ride, 20" & 22" Chinas), Octobans, LP Bongo Drums, Mandala Drum electronic pads, and a Sonor Giant Step Twin Effect double pedal.'
      }
    ]
  },
  {
    id: 15,
    name: 'Mario Duplantier',
    band: 'Gojira',
    bands: [
      { name: 'Gojira', period: '1996–present', current: true }
    ],
    genre: 'Progressive Death Metal',
    country: 'France',
    image: '/images/drummers/mario-duplantier.webp',
    bio: 'Mario Duplantier, born in 1981 in Bayonne, France, is the drummer and co-founder of the critically acclaimed progressive death metal band Gojira, which he formed with his brother Joe Duplantier in 1996. Known for his powerful, precise, and incredibly intense drumming style, Mario combines crushing double bass patterns with complex rhythmic structures that complement Gojira\'s unique blend of death metal and progressive elements. His drumming on albums like "From Mars to Sirius," "The Way of All Flesh," and "Magma" has been praised for its technical excellence and raw energy. Beyond his drumming prowess, Mario is also a talented visual artist who has created artwork for Gojira\'s albums and merchandise. His approach to drumming emphasizes dynamics, groove, and an almost tribal quality that has helped define Gojira\'s distinctive sound.',
    kitOverview: "In a 2016 interview about Magma, Mario Duplantier said he brought his live Tama Starclassic Bubinga kit and Zildjian cymbals into the studio. He tried seven snares while looking for the right sound for Gojira.\n\nTAMA’s kit diagram shows two 22 × 18-inch bass drums, 12 × 9 and 13 × 10-inch rack toms and a 16 × 16-inch floor tom. The diagram gives the snare size as 14 × 6.5 inches. The interview leaves the final studio snare model open.",
    kitEvidence: {
      heading: "From Gojira’s stage to the Magma sessions",
      title: "Mario Duplantier Drum Kit & Gear Setup — Gojira Drummer | MetalForge",
      description: "Mario Duplantier took his live Tama Starclassic Bubinga kit into the studio for Gojira’s Magma. Compare the kick, tom and snare sizes in TAMA’s diagram.",
      sources: [
        { label: "MusicRadar · Magma interview, 2016", url: "https://www.musicradar.com/news/drums/gojiras-mario-duplantier-talks-magma-programmed-beats-and-chasing-lars-sound-638730" },
        { label: "TAMA · Duplantier’s kit diagram", url: "https://www.tama.com/usa/artists/detail/190.html" },
      ],
    },
    sameAs: [
      'https://en.wikipedia.org/wiki/Mario_Duplantier',
      'https://www.instagram.com/mario_duplantier/',
      'https://www.discogs.com/artist/599195-Mario-Duplantier',
      'https://www.allmusic.com/artist/mario-duplantier-mn0001953826'
    ],
    gear: {
      drums: 'Tama Starclassic Bubinga (22"x18" Bass Drums x2, 12"x9" & 13"x10" Toms, 16"x16" Floor Tom)',
      snare: 'Tama S.L.P. 14x6.5" G-Maple',
      cymbals: 'Zildjian (14" K Sweet Hi-Hats, 14" A Custom Hi-Hats, 18" K Custom Hybrid Crash, 19" A Custom Crash, 20" K Sweet Crash, 21" Z Custom Mega Bell Ride, 18" & 20" Chinas)',
      hardware: 'Tama Iron Cobra 900 Power Glide Single Pedal (x2 — one per bass drum), Tama 1st Chair Ergo-Rider Throne',
      sticks: 'Tama Mario Duplantier Signature',
      heads: 'Remo Emperor (toms), Remo Powerstroke 3 (bass drums)',
      verified: true,
      sources: ['https://www.tama.com/usa/artists/detail/190.html', 'https://zildjian.com/artists/mario-duplantier', 'https://www.drumeo.com/beat/mario-duplantier-gojira/']
    },
    photos: [
      '/images/drummers/mario-duplantier.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/8/83/2017_RiP_-_Gojira_-_Mario_Duplantier_-_by_2eight_-_8SC9168.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Gojira - L\'Enfant Sauvage (Official Video)', youtubeId: 'BGHlZwMYO9g', year: 2012 },
      { title: 'Gojira - Stranded (Official Video)', youtubeId: 'FNdC_3LR2AI', year: 2016 },
      { title: 'Gojira - Another World (Official Video)', youtubeId: 'iqrMFNMgVS0', year: 2020 }
    ],
    quotes: [
      { text: "The most important thing for me is to serve the song. Everything I play has to enhance the music, not show off.", source: "Modern Drummer Magazine", year: 2017 },
      { text: "I grew up listening to death metal, but also a lot of jazz and world music. You can hear all of those influences in how I approach the drums.", source: "Drumeo Interview", year: 2021 },
      { text: "Playing with your brother is special. We have this telepathic connection that allows Gojira to be what it is.", source: "Revolver Magazine", year: 2016 }
    ],
    gearTimeline: [
      {
        era: 'Godzilla / Early Era',
        years: '1996-2001',
        description: 'The band started as Godzilla in Bayonne, France. Mario developed his raw, powerful style on modest gear.',
        albums: ['Possessed', 'Maciste All\'Inferno', 'Wisdom Comes (demo)'],
        gear: {
          drums: 'Pearl Export Series',
          snare: 'Pearl 14x5.5" Steel',
          cymbals: 'Sabian B8 Series (14" Hi-Hats, 16" & 18" Crashes, 20" Ride)',
          hardware: 'Pearl P-120P Single Pedal (upgraded to double)',
          sticks: 'Vic Firth 5B'
        },
        notes: 'Before the Gojira name change and Tama endorsement, Mario built his chops on affordable gear.'
      },
      {
        era: 'Gojira Formation & Terra Incognita',
        years: '2001-2005',
        description: 'Renamed to Gojira and released their debut album. Mario\'s tribal, groove-heavy style began to define the band\'s sound.',
        albums: ['Terra Incognita', 'The Link'],
        gear: {
          drums: 'Tama Rockstar',
          snare: 'Tama 14x6.5" Maple',
          cymbals: 'Zildjian A Custom (14" Hi-Hats, 17" & 18" Crashes, 21" Ride, 18" China)',
          hardware: 'Tama Iron Cobra Double Pedal',
          sticks: 'Pro-Mark 5B'
        },
        notes: 'Mario transitioned to Tama and began refining his signature sound.'
      },
      {
        era: 'International Breakthrough',
        years: '2005-2012',
        description: 'From Mars to Sirius brought worldwide recognition. Mario\'s drumming became iconic in progressive metal circles.',
        albums: ['From Mars to Sirius', 'The Way of All Flesh', 'L\'Enfant Sauvage'],
        gear: {
          drums: 'Tama Starclassic Maple (22" Bass x2, 10", 12", 13" Toms, 16" Floor)',
          snare: 'Tama S.L.P. 14x6.5" G-Maple',
          cymbals: 'Zildjian K & A Custom Series (14" K Hi-Hats, 18" & 19" A Custom Crashes, 21" A Custom Ride, 18" China)',
          hardware: 'Tama Iron Cobra 900 Single Pedal (x2 — one per bass drum), Tama 1st Chair Throne',
          sticks: 'Tama 5B Oak'
        },
        notes: 'Flying Whales became his signature song, showcasing his ability to build massive grooves.'
      },
      {
        era: 'Modern Era & Grammy Recognition',
        years: '2016-Present',
        description: 'Magma and Fortitude brought Grammy nominations and mainstream success. Mario\'s setup reached its current peak configuration.',
        albums: ['Magma', 'Fortitude'],
        gear: {
          drums: 'Tama Starclassic Bubinga (22"x18" Bass Drums x2, 12"x9" & 13"x10" Toms, 16"x16" Floor Tom)',
          snare: 'Tama S.L.P. 14x6.5" G-Maple',
          cymbals: 'Zildjian (14" K Sweet Hi-Hats, 14" A Custom Hi-Hats, 18" K Custom Hybrid Crash, 19" A Custom Crash, 20" K Sweet Crash, 21" Z Custom Mega Bell Ride, 18" & 20" Chinas)',
          hardware: 'Tama Iron Cobra 900 Power Glide Single Pedal (x2 — one per bass drum), Tama 1st Chair Ergo-Rider Throne',
          sticks: 'Tama Mario Duplantier Signature'
        },
        notes: 'Mario received his own Tama signature drumstick model, cementing his status as a drumming legend.'
      }
    ],
    spotlight: {
      quickFacts: [
        'Co-founder of Gojira with brother Joe Duplantier (1996)',
        'Creates visual artwork for Gojira albums and merchandise',
        'Uses two bass drums instead of a double pedal for a more organic feel',
        'Grammy-nominated multiple times with Gojira'
      ],
      iconicMoment: "The explosive breakdown in 'Flying Whales' showcases Mario's ability to build tension through restraint before unleashing devastating power, becoming one of the most celebrated moments in modern metal drumming.",
      gearHighlight: 'The Tama Mario Duplantier Signature Drumsticks feature an elongated taper for increased response and a barrel tip for a full, focused sound—perfect for his dynamic playing style.'
    }
  },
  {
    id: 16,
    name: 'Brann Dailor',
    band: 'Mastodon',
    bands: [
      { name: 'Mastodon', period: '2000–present', current: true },
      { name: 'Arcadea', period: '2017–present', current: true }
    ],
    genre: 'Progressive/Sludge Metal',
    country: 'USA',
    image: '/images/drummers/brann-dailor.webp',
    bio: 'Brann Dailor, born in 1975 in Rochester, New York, is the drummer and vocalist for progressive sludge metal band Mastodon. His drumming style is characterized by complex fills, jazz-influenced patterns, and an almost melodic approach to the drums that sets him apart from traditional metal drummers. Dailor\'s work on albums like "Leviathan," "Blood Mountain," and "Crack the Skye" has earned him widespread acclaim. He began singing lead vocals on Mastodon\'s later albums, adding another dimension to the band\'s sound. His technical proficiency combined with his musical creativity has made him one of the most influential drummers in modern metal.',
    kitOverview: 'Brann Dailor plays a Tama Starclassic Performer B/B drum kit — a birch/bubinga shell configuration prized for its warm, focused attack that complements Mastodon\'s dense, riff-driven arrangements. As both drummer and co-vocalist for Mastodon since 2000, Dailor has built one of progressive metal\'s most distinctive drum sets, driven by jazz-influenced fills and constant melodic motion that treats the kit as a lead instrument rather than a timekeeper.\n\nThe centerpiece of the Brann Dailor drum kit is his Tama S.L.P. G-Maple snare (14×6.5"), delivering cutting crack and warm maple tone heard across defining albums like Leviathan, Blood Mountain, and Crack the Skye. The Brann Dailor drum set features Meinl Byzance Series cymbals throughout: 14" Dark Hi-Hats for a dry, focused chick; 18" and 19" Brilliant Heavy Hammered Crashes for explosive accents; a 21" Ghost Ride for shimmering rhythmic undertones; and an 18" Extra Dry China for aggressive, cutting punctuation. A Tama Speed Cobra double pedal drives the fluid double bass patterns beneath Mastodon\'s polyrhythmic guitar layers, while Vater 5B sticks complete the rig.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Brann_Dailor',
      'https://www.instagram.com/branndailor/',
      'https://www.discogs.com/artist/468737-Brann-Dailor',
      'https://www.allmusic.com/artist/brann-dailor-mn0000761098'
    ],
    gear: {
      drums: 'Tama Starclassic Performer B/B',
      snare: 'Tama S.L.P. 14x6.5" G-Maple',
      cymbals: 'Meinl Byzance Series (14" Dark Hi-Hats, 18" & 19" Brilliant Heavy Hammered Crashes, 21" Ghost Ride, 18" Extra Dry China)',
      hardware: 'Tama Speed Cobra Double Pedal, Tama Iron Cobra Lever Glide Hi-Hat Stand, Tama 1st Chair Ergo-Rider Throne',
      sticks: 'Vater 5B',
      verified: true,
      verifiedAt: '2026-08-08',
      sources: [
        'https://www.tama.com/usa/artists/detail/53.html',
        'https://meinlcymbals.com/en/artists/brann-dailor-a1107.html'
      ]
    },
    photos: [
      '/images/drummers/brann-dailor.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/6/6b/20150612-054-Nova_Rock_2015-Mastodon-Brann_Dailor.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Meinl Cymbals', url: 'https://meinlcymbals.com' },
      { name: 'Vater Drumsticks', url: 'https://www.vater.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Mastodon - Blood and Thunder (Meinl Cymbals)', youtubeId: 'q8B4mSW5e88', year: 2012 },
      { title: 'Mastodon - Steambreather (Drumeo Breakdown)', youtubeId: 'Svz-dGKLeyo', year: 2024 },
      { title: 'Mastodon - Ghost of Karelia (Meinl Cymbals)', youtubeId: 'HBqyOZdabJA', year: 2020 }
    ]
  },
  {
    id: 17,
    name: 'Chris Adler',
    band: 'ex-Lamb of God / Firstborne',
    bands: [
      { name: 'Lamb of God', period: '1994–2019', current: false },
      { name: 'Megadeth', period: '2015–2016', current: false },
      { name: 'Firstborne', period: '2020–present', current: true }
    ],
    genre: 'Groove Metal',
    country: 'USA',
    image: '/images/drummers/chris-adler.webp',
    bio: 'Chris Adler, born in 1972 in Washington, D.C., is best known as the co-founder and former drummer of Lamb of God. His precision double bass drumming and innovative groove patterns helped define the New Wave of American Heavy Metal. Adler\'s work on albums like "Ashes of the Wake" and "Sacrament" showcased his ability to combine technical proficiency with raw power. He briefly played with Megadeth on their 2016 album "Dystopia." His drumming style emphasizes groove, power, and precision, influencing a generation of metal drummers.',
    kitOverview: 'Chris Adler plays a Mapex Saturn drum kit — the precision-engineered configuration that powered Lamb of God\'s rise from underground metal to one of the most successful American metal bands of the 21st century. The Mapex Saturn\'s dry, focused tone delivers the cutting attack central to Adler\'s groove-driven patterns on Ashes of the Wake, Sacrament, and Wrath — albums that defined the New Wave of American Heavy Metal.\n\nThe cornerstone of the Chris Adler drum set is his Mapex Chris Adler Signature 14×5.5" Walnut/Maple snare — a shallow, articulate shell that punches through dense guitar walls with the precise crack essential for Lamb of God\'s syncopated riff-locking grooves. Meinl Byzance Series cymbals complete the drum kit: 14" Dark Hi-Hats for dry, controlled articulation; 18" and 19" Dark Crashes for explosive accent bursts; a 21" Transition Ride for clear rhythmic articulation; and an 18" Extra Dry China for raw, cutting punctuation. A Trick Pro V double pedal and Promark TX5AXW Chris Adler Signature sticks complete this drum set defined by precision groove and Grammy-winning power.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Chris_Adler',
      'https://www.instagram.com/chrisadlerdrums/',
      'https://www.discogs.com/artist/357890-Chris-Adler',
      'https://www.allmusic.com/artist/chris-adler-mn0000766295'
    ],
    gear: {
      drums: 'Mapex Saturn in Satin Black Maple Burl',
      snare: 'Mapex Chris Adler Signature 14x5.5" Walnut/Maple',
      cymbals: 'Meinl Byzance Series (14" Dark Hi-Hats, 18" & 19" Dark Crashes, 21" Transition Ride, 18" Extra Dry China)',
      hardware: 'Trick Pro V Double Pedal',
      sticks: 'Promark TX5AXW Chris Adler Signature',
      verified: true,
      sources: ['https://mapexdrums.com/us/artists/chris-adler', 'https://chrisadler.com/gear/']
    },
    photos: [
      '/images/drummers/chris-adler.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/d/d8/Lamb_Of_God_-_Rock_am_Ring_2015-9876_%28cropped%29.jpg
    ],
    endorsements: [
      { name: 'Mapex Drums', url: 'https://www.mapexdrums.com' },
      { name: 'Meinl Cymbals', url: 'https://meinlcymbals.com' },
      { name: 'Promark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Lamb of God - Redneck (Official Video)', youtubeId: 'oqdZpxkzNvc', year: 2009 },
      { title: 'Lamb of God - Laid to Rest (Official Video)', youtubeId: 'HL9kaJZw8iw', year: 2011 },
      { title: 'Lamb of God - Blood of the Scribe (Modern Drummer)', youtubeId: 'AInJFYy3yvs', year: 2005 }
    ]
  },
  {
    id: 18,
    name: 'Matt Halpern',
    band: 'Periphery',
    bands: [
      { name: 'Periphery', period: '2009–present', current: true }
    ],
    genre: 'Progressive/Djent',
    country: 'USA',
    image: '/images/drummers/matt-halpern.webp',
    bio: 'Matt Halpern, born in 1983, is the drummer for progressive metal band Periphery and one of the most influential figures in the djent movement. His drumming combines polyrhythmic complexity with electronic elements and modern production techniques. Halpern\'s ability to navigate complex time signatures while maintaining groove has made him a role model for a new generation of progressive metal drummers. He is also an accomplished drum educator, sharing his knowledge through clinics and online platforms.',
    kitOverview: 'Matt Halpern plays a Pearl Reference Series drum kit — a versatile, open-sounding setup chosen for its dynamic range and articulate response across Periphery\'s complex polyrhythmic arrangements. As one of the key architects of the djent movement and a Berklee College of Music graduate, Halpern has built one of progressive metal\'s most studied drum sets, balancing technical precision with an organic, groove-focused feel.\n\nThe centerpiece of the Matt Halpern drum kit is his own Pearl Matt Halpern Signature snare drum (MH1460/B) — a 14x6" 1.5mm brass shell with a black powder-coat finish, delivering cutting, focused crack that sits precisely within Periphery\'s dense, downtuned guitar layers on albums like Periphery II, Juggernaut, and Hail Stan. The Matt Halpern drum set features Meinl Byzance Series cymbals throughout: 14" Traditional Medium Hi-Hats for balanced articulation on odd-time grooves; 18" and 20" Traditional Extra Thin Hammered Crashes for quick-decaying accents; a 21" Byzance Dark Double Down Crash-Ride (his signature model) for clear articulation in complex patterns; and his co-developed Artist Concept "Double Down Stack" for aggressive punctuation. A Pearl Demon Drive double pedal drives the precise double bass lines beneath djent\'s syncopated rhythms. Promark Matt Halpern Signature sticks complete the rig.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Matt_Halpern',
      'https://www.instagram.com/matthalpernofficial/',
      'https://www.discogs.com/artist/2020577-Matt-Halpern',
      'https://www.allmusic.com/artist/matt-halpern-mn0002620896'
    ],
    gear: {
      drums: 'Pearl Reference Series',
      snare: 'Pearl Matt Halpern Signature 14x6" Brass (MH1460/B)',
      cymbals: 'Meinl Byzance Series (14" Traditional Medium Hi-Hats, 18" & 20" Traditional Extra Thin Hammered Crashes, 21" Byzance Dark Double Down Crash-Ride, plus Artist Concept "Double Down Stack")',
      hardware: 'Pearl Demon Drive Double Pedal, Pearl D-2000 Throne',
      sticks: 'Promark Matt Halpern Signature',
      verified: true,
      verifiedAt: '2026-10-21',
      sources: [
        'https://pearldrum.com/en/artist/matt-halpern',
        'https://meinlcymbals.com/en/artists/matt-halpern-a1523.html',
        'https://www.sweetwater.com/store/detail/MH1460B--pearl-matt-halpern-signature-snare-drum-14-by-6-inch',
        'https://www.drum-tec.com/meinl-byzance-matt-halpern-artist-s-choice-cymbal-set-a-cs2'
      ]
    },
    photos: [
      '/images/drummers/matt-halpern.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/2/26/20151122_Eindhoven_Epic_Metal_Fest_Periphery_0116.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Meinl Cymbals', url: 'https://meinlcymbals.com' },
      { name: 'ProMark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Periphery - The Bad Thing (Drum Playthrough)', youtubeId: '8dfZo-zmNaU', year: 2019 },
      { title: 'Periphery - Marigold (Drum Playthrough)', youtubeId: 'DAOcYC2uEJk', year: 2023 },
      { title: 'Periphery - Dracul Gras (Drum Playthrough)', youtubeId: 'FUk72MwuWrs', year: 2024 }
    ]
  },
  {
    id: 19,
    name: 'Inferno',
    band: 'Behemoth',
    bands: [
      { name: 'Behemoth', period: '1997–present', current: true },
      { name: 'Azarath', period: '1998–present', current: true }
    ],
    genre: 'Black/Death Metal',
    country: 'Poland',
    image: '/images/drummers/inferno.webp',
    bio: 'Zbigniew Robert Promiński, known as Inferno, born in 1978, is the drummer for Polish extreme metal band Behemoth. He joined the band in 1997 and, apart from a brief gap around 1999-2000, has been instrumental in shaping their signature sound. His drumming is characterized by relentless blast beats, precise double bass work, and the ability to maintain extreme speeds for extended periods. Inferno\'s technical abilities and stamina have made him one of the most respected drummers in extreme metal. His work on albums like "The Satanist" and "I Loved You at Your Darkest" showcases his evolution as a drummer.',
    kitOverview: 'Inferno plays a Pearl Reference Series drum kit — anchoring Behemoth\'s apocalyptic live productions since the drummer joined in 1997. The centerpiece of the Inferno drum set is a Pearl Reference 14×5" Steel snare, tuned for maximum cutting crack to penetrate the band\'s dense wall of down-tuned guitars during blast beats exceeding 200 BPM. A Czarcie Kopyto (Devil\'s Hoof) double pedal — Polish-engineered direct-drive mechanism — drives the double kick with the speed and precision Inferno\'s relentless blast passages demand.\n\nPaiste RUDE Series cymbals define the sonic character of the Inferno drum kit: 14" Hi-Hats for rapid closed articulation; a 14" Blast China for immediate accent attacks; 18" and 19" Crashes for explosive dynamic punctuation; a 24" Mega Power Ride cutting through Behemoth\'s full stage volume; and an 18" China for riff-transition brutality. Vic Firth American Classic Extreme 5B sticks complete the rig. Inferno has been Behemoth\'s drummer since 1997, anchoring landmark albums including Demigod (2004), The Satanist (2014), and I Loved You at Your Darkest (2018). His Pearl Reference Series drum set is built for the precision and endurance extreme metal\'s most celebrated live act demands across world tours.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Inferno_(musician)',
      'https://www.instagram.com/infaboruta/',
      'https://www.discogs.com/artist/355826-Inferno-4',
      'https://www.allmusic.com/artist/inferno-mn0000386476'
    ],
    gear: {
      drums: 'Pearl Reference Series',
      snare: 'Pearl Reference 14x5" Steel',
      cymbals: 'Paiste RUDE Series (14" Hi-Hats, 14" Blast China, 18" & 19" Crashes, 24" Mega Power Ride, 18" China)',
      hardware: 'Czarcie Kopyto (Devil\'s Hoof) Double Pedal, Pearl D-2000 Throne',
      sticks: 'Vic Firth American Classic Extreme 5B',
      verified: true,
      sources: ['https://pearldrum.com/en/artist/inferno/13201', 'https://www.paiste.com/en/musicians/inferno']
    },
    photos: [
      '/images/drummers/inferno.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/8/8d/Behemoth_Rockharz_2015_02.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Behemoth - Blow Your Trumpets Gabriel (Official Video)', youtubeId: 'Czx-OIyrQwQ' },
      { title: 'Behemoth - Ora Pro Nobis Lucifer (Brutal Assault 2018)', youtubeId: 'JYQCNgwdMRs', year: 2018 },
      { title: 'Behemoth - Slaves Shall Serve (Drum Cam)', youtubeId: 'FM5tn8Yy10o', year: 2019 }
    ]
  },
  {
    id: 20,
    name: 'Hellhammer',
    band: 'Mayhem',
    bands: [
      { name: 'Mayhem', period: '1988–present', current: true },
      { name: 'Arcturus', period: '1991–present', current: true },
      { name: 'Dimmu Borgir', period: '2005–2007', current: false }
    ],
    genre: 'Black Metal',
    country: 'Norway',
    image: '/images/drummers/hellhammer.webp',
    bio: 'Jan Axel Blomberg, known as Hellhammer, born in 1969, is a Norwegian drummer best known for his work with black metal pioneers Mayhem. He joined Mayhem in 1988 and has been a constant presence through the band\'s turbulent history. Hellhammer is credited with helping define the black metal drumming style, characterized by fast blast beats and raw, aggressive playing. Beyond Mayhem, he has played with numerous projects including Arcturus, Dimmu Borgir, and Shining. His influence on extreme metal drumming is immeasurable.',
    kitOverview: "Hellhammer lists a Sonor SQ² kit with thin maple shells and a 13 × 4.25-inch heavy beech snare. His setup includes 20 × 20-inch kicks, four toms, a floor tom, Remo Smooth White Emperor heads and Axis A shortboard pedals.\n\nFrost told RMP Magazine in 2016 that Hellhammer recorded Mayhem’s De Mysteriis Dom Sathanas with a Pearl kit. Frost bought it from him in 1993. The interviewer calls it a Super-Pro GLX, nicknamed the Black Monster. The interview does not identify the session snare or list the drum sizes.",
    kitEvidence: {
      "heading": "From Mayhem’s Pearl kit to Hellhammer’s Sonor SQ²",
      "title": "Hellhammer Drum Kit & Gear Setup — Mayhem Drummer | MetalForge",
      "description": "Explore Hellhammer’s Sonor SQ² drum sizes, beech snare and Axis pedals. Read Frost’s account of the Pearl kit used on Mayhem’s De Mysteriis Dom Sathanas.",
      "sources": [
        {
          "label": "Hellhammer · Official gear and setup",
          "url": "https://www.hellhammerdrummer.com/gear-and-setup/"
        },
        {
          "label": "RMP Magazine · Frost on the Pearl kit, August 2016",
          "url": "https://rock-metal-punk.org/satyricon/"
        },
        {
          "label": "Eternal Terror · Hellhammer interview, July 2019",
          "url": "https://eternal-terror.com/2019/07/09/hellhammer-mayhem-interview/"
        }
      ]
    },
    sameAs: [
      'https://en.wikipedia.org/wiki/Hellhammer_(musician)',
      'https://www.discogs.com/artist/288798-Hellhammer-2',
      'https://www.allmusic.com/artist/hellhammer-mn0001545752'
    ],
    gear: {
      drums: "Sonor SQ2 Thin Maple",
      snare: "Sonor SQ2 13\" x 4.25\" Heavy Beech",
      cymbals: "Paiste RUDE 13-inch and 14-inch SE hi-hats, RUDE crashes and rides, Signature heavy bell ride",
      hardware: "Axis A shortboard pedals, Pearl BR 2000 throne, Sonor 600 series tom holders",
      sticks: "Vic Firth (model unspecified)",
      verified: true,
      sources: ["https://www.hellhammerdrummer.com/gear-and-setup/", "https://rock-metal-punk.org/satyricon/", "https://eternal-terror.com/2019/07/09/hellhammer-mayhem-interview/"]
    },
    photos: [
      '/images/drummers/hellhammer.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/5/58/Mayhem_-_Jalometalli_2008_-_Hellhammer_01_crop.JPG
    ],
    endorsements: [
      { name: 'Sonor Drums', url: 'https://www.sonor.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://www.remo.com' }
    ],
    videos: [
      { title: 'Mayhem - Hellhammer Drumcam 2015', youtubeId: '60sr-ttok58', year: 2015 },
      { title: 'Mayhem - Chainsaw Gutsfuck (Drum Cam)', youtubeId: 'r9PJgQn4SWs', year: 2019 },
      { title: 'Hellhammer Sound Check 2024', youtubeId: 'm0-G6QOwEug', year: 2024 }
    ]
  },
  {
    id: 21,
    name: 'Pete Sandoval',
    band: 'Terrorizer (ex-Morbid Angel)',
    bands: [
      { name: 'Morbid Angel', period: '1988–2010', current: false },
      { name: 'Terrorizer', period: '1986–1989, 2005–present', current: true }
    ],
    genre: 'Death Metal',
    country: 'USA',
    image: '/images/drummers/pete-sandoval.webp',
    bio: 'Pedro "Pete" Sandoval, born May 21, 1964, in Santa Ana, El Salvador, is a legendary death metal drummer best known for his work with Morbid Angel and Terrorizer. He is credited with pioneering and perfecting the gravity blast technique, which revolutionized extreme metal drumming. His work on classic Morbid Angel albums like "Altars of Madness," "Blessed Are the Sick," and "Covenant" set the standard for death metal drumming. Sandoval\'s combination of speed, precision, and endurance influenced countless drummers in the extreme metal genre.',
    kitOverview: 'Pete Sandoval has been a ddrum artist for much of his career, though the specific drum series and snare model he currently plays are not publicly documented on ddrum\'s own artist page, which lists him only as an endorsee without kit specifics. Cymbal brand is similarly undocumented — Sabian\'s current official artist roster no longer lists Sandoval (it lists Tim Yeung, Morbid Angel\'s other touring drummer, instead), so no cymbal brand claim should be made without a fresher source. A ddrum-brand double pedal anchors the low end, though the specific model is unconfirmed. Pro-Mark sticks round out a historical endorsement — his current stick choice is not publicly documented. In a written interview with Eternal Terror posted 15 November 2006, Sandoval himself listed Pearl drums, Sabian cymbals, Promark sticks, "Axxis" (as printed) pedals, Ddrum4, Danmar kick pads, Attack heads, Gibraltar Percussion and Korg, without sizes, models or a snare — a 2006 account only. The Pete Sandoval drum set has remained associated with ddrum throughout a career spanning Morbid Angel (1988–2010) and Terrorizer (1986–1989, 2005–present).',
    sameAs: [
      'https://en.wikipedia.org/wiki/Pete_Sandoval',
      'https://www.discogs.com/artist/279619-Pete-Sandoval',
      'https://www.allmusic.com/artist/pete-sandoval-mn0000310251'
    ],
    gear: {
      drums: 'ddrum (specific series unconfirmed)',
      snare: 'ddrum (specific model unconfirmed)',
      cymbals: 'Cymbal brand/model not publicly documented',
      hardware: 'ddrum (specific pedal/hardware model unconfirmed)',
      sticks: 'Pro-Mark (historical endorsement — current sticks unverified)',
      verified: false,
      sources: ['https://www.ddrum.com/ddrum-artists/', 'https://www.sabian.com/en/artists']
    },
    photos: [
      '/images/drummers/pete-sandoval.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/1/1b/Pete_Sandoval.jpg
    ],
    endorsements: [
      { name: 'ddrum Drums', url: 'https://www.ddrum.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Morbid Angel - Fall from Grace (Drum Cam)', youtubeId: 'HYsMxbzqkZY', year: 2023 },
      { title: 'Terrorizer - Human Prey (Brutal Assault 2024)', youtubeId: 'JEXGerT8hUs', year: 2024 },
      { title: 'Morbid Angel - World of Shit (Drum Cam)', youtubeId: 'JWFrrVetdoc', year: 2019 }
    ]
  },
  {
    id: 22,
    name: 'Art Cruz',
    band: 'Lamb of God',
    bands: [
      { name: 'Lamb of God', period: '2019–present', current: true },
      { name: 'Prong', period: '2012–2018', current: false },
      { name: 'Winds of Plague', period: '2008–2012; rejoined 2015', current: false }
    ],
    genre: 'Groove Metal / Thrash Metal',
    country: 'USA',
    image: '/images/drummers/art-cruz.webp',
    bio: 'Art Cruz, born May 27, 1988, in Downey, California, is the current drummer of Lamb of God. He joined the band in 2019, replacing Chris Adler, after first filling in on their North American tour supporting Slayer\'s farewell tour in 2018. Cruz rose to prominence as one of the genre\'s top touring drummers, previously playing with Winds of Plague and Prong. His first studio album with Lamb of God was their 2020 self-titled release, followed by "Omens" in 2022. Known for his aggressive style, explosive dynamics, and precise double bass work, Cruz has reenergized Lamb of God\'s overall sound while honoring the band\'s legacy.',
    kitOverview: 'Art Cruz plays a Ludwig Drums kit — his current setup for the explosive dynamics and precise double bass work he brought to Lamb of God after his time with Winds of Plague and Prong. It is not the rig he joined with: in a March 2019 zZounds interview he said his touring kit was a Crush AXM with a 13x7" Crush Multi-Species wood snare, and his Zildjian signing was reported in May 2023.\n\nThe centerpiece of the current Art Cruz drum kit is his Ludwig 14x6.5" Black Beauty snare, delivering a sharp, cutting crack. Zildjian cymbals dominate the setup: 14" A Custom Mastersound Hi-Hats for tight articulation, an 18" A Custom EFX and 17" K China with EFX holes for trashy texture, 18" A Custom Medium and 19" A Custom Projection Crashes plus a 20" A Custom Crash for varied accents, a 21" A Zildjian Mega Bell Ride for cutting rhythmic drive, and a 19" A Ultra Hammered China alongside a 10" Splash and an FX Blast Bell for extra color. Cruz drives his relentless double bass patterns with a Trick Pro 1-V double pedal mounted on Gibraltar hardware, seated on a Ludwig Atlas throne, and keeps time with Vic Firth American Classic 5B sticks and Evans heads.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Art_Cruz',
      'https://www.instagram.com/artcruzdrums/',
      'https://zildjian.com/blogs/artist/art-cruz',
      'https://www.discogs.com/artist/1665218-Art-Cruz'
    ],
    gear: {
      drums: 'Ludwig Drums',
      snare: 'Ludwig 14x6.5" Black Beauty',
      cymbals: 'Zildjian (14" A Custom Mastersound Hi-Hats, 18" A Custom EFX, 18" A Custom Medium Crash, 19" A Custom Projection Crash, 20" A Custom Crash, 21" A Zildjian Mega Bell Ride, 19" A Ultra Hammered Chinas, 17" K China w/ EFX Holes, 10" Splash, FX Blast Bell)',
      hardware: 'Trick Pro 1-V Double Pedal, Gibraltar Hardware, Ludwig Atlas Throne',
      sticks: 'Vic Firth American Classic 5B',
      heads: 'Evans',
      verified: true,
      verifiedAt: '2026-02-02',
      sources: ['https://en.wikipedia.org/wiki/Art_Cruz', 'https://zildjian.com/blogs/artist/art-cruz']
    },
    photos: [
      '/images/drummers/art-cruz.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/a/a0/Lamb_of_God_Full_Force_2019_01.jpg
    ],
    endorsements: [
      { name: 'Ludwig Drums', url: 'https://www.ludwig-drums.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' },
      { name: 'Trick Pedals', url: 'https://www.trickdrums.com' },
      { name: 'Gibraltar Hardware', url: 'https://www.gibraltarhardware.com' }
    ],
    videos: [
      { title: 'Art Cruz - Lamb of God - Laid to Rest (Drum Cam)', youtubeId: 'OHu6kVs3flY', year: 2022 },
      { title: 'Lamb of God - Nevermore (Art Cruz Drum Cam)', youtubeId: 'nIfi05bMed0', year: 2022 },
      { title: 'Lamb of God - Memento Mori (Art Cruz Drum Playthrough)', youtubeId: 'xHBuQUt7rJQ', year: 2020 }
    ]
  },
  {
    id: 23,
    name: 'Arin Ilejay',
    band: 'ex-Avenged Sevenfold',
    bands: [
      { name: 'Avenged Sevenfold', period: '2011–2015', current: false }
    ],
    genre: 'Heavy Metal / Hard Rock',
    country: 'USA',
    image: '/images/drummers/arin-ilejay.webp',
    bio: 'Arin Ilejay, born October 17, 1988, is an American drummer best known for his tenure with Avenged Sevenfold from 2011 to 2015. He joined A7X following the tragic death of founding drummer Jimmy "The Rev" Sullivan. Ilejay recorded one studio album with the band - "Hail to the King" (2013), which debuted at number 1 on the Billboard 200 and multiple international charts. His powerful, straightforward drumming style complemented the album\'s classic heavy metal approach. Before A7X, he played with Confide, and after his departure, he has been active with various projects including his solo work and session drumming.',
    kitOverview: 'Arin Ilejay plays a DW Collector\'s Series drum kit — the setup behind Avenged Sevenfold\'s "Hail to the King" (2013), the album that introduced his straightforward, classic-metal-influenced attack following Jimmy "The Rev" Sullivan\'s death. The cornerstone of the Arin Ilejay drum set is a DW Collector\'s Series snare, delivering the sharp, cutting backbeat that anchored the album\'s deliberately retro heavy metal grooves, paired with Remo drumheads for consistent tone under Ilejay\'s hard-hitting style.\n\nZildjian cymbals define the Arin Ilejay drum kit, and the one dated list comes from the stage rather than the studio: on Mayhem Festival 2014 with Avenged Sevenfold, Ilejay ran two 14" A Custom Mastersound hi-hat bottoms as his hi-hat pair, two 19" A Custom Projection Crashes, two 20" A Custom Crashes, two 22" A Custom Rides, a 19" A Ultra Hammered China and a 20" A Custom China, plus a 10" FX Trashformer, a 12" FX Oriental China "Trash" and a 20" A Custom EFX stacked with an 18" A Custom Crash, as listed on the band\'s official site in September 2014. His cymbal models for the "Hail to the King" sessions themselves are not documented. A DW 9000 Series double pedal drives the kick, with Promark sticks giving Ilejay the control needed for A7X\'s tighter, groove-oriented "Hail to the King" material.\n\nThis DW/Zildjian configuration reflects Ilejay\'s 2011-2015 tenure with Avenged Sevenfold specifically — the gear documented from his highest-profile run with the band. Since departing A7X, Ilejay has continued as an active session and solo drummer, though his current touring rig is less publicly documented than the "Hail to the King" era setup.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Arin_Ilejay',
      'https://www.instagram.com/arinilejay/',
      'https://www.discogs.com/artist/2399949-Arin-Ilejay',
      'https://www.allmusic.com/artist/arin-ilejay-mn0002963117'
    ],
    gear: {
      drums: "DW Collector's Series",
      snare: "DW Collector's Series",
      cymbals: 'Zildjian (14" A Custom Mastersound Hi-Hat Bottoms x2 as hi-hats, 10" FX Trashformer, 12" FX Oriental China Trash, 19" A Custom Projection Crashes x2, 20" A Custom Crashes x2, 19" A Ultra Hammered China, 20" A Custom China, 20" A Custom EFX + 18" A Custom Crash stack, 22" A Custom Rides x2)',
      hardware: 'DW 9000 Series Double Pedal',
      sticks: 'Promark 5B',
      heads: 'Remo',
      verified: false,
      notes: 'Gear from A7X era (2011-2015); cymbals are the live setup listed for Mayhem Festival 2014'
    },
    photos: [
      '/images/drummers/arin-ilejay.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/b/b9/Arin.1280.jpg
    ],
    endorsements: [
      { name: 'DW Drums', url: 'https://www.dwdrums.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Promark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Remo Drumheads', url: 'https://www.remo.com' }
    ],
    videos: [
      { title: 'Arin Ilejay Drum Solo + Band Jam @ Avenged Sevenfold Barcelona', youtubeId: 'ao-U54ohWa8', year: 2013 },
      { title: 'Sound Legacy - Arin Ilejay (Zildjian)', youtubeId: 'owgFKcWXp4s', year: 2014 },
      { title: 'Avenged Sevenfold - Afterlife (Drum Cam) Arin Ilejay', youtubeId: 'vyQXze7WPrk', year: 2014 }
    ]
  },
  {
    id: 24,
    name: 'Navene Koperweis',
    band: 'Entheos / ex-Animals as Leaders',
    bands: [
      { name: 'Entheos', period: '2015–present', current: true },
      { name: 'Animals as Leaders', period: '2009-2012', current: false }
    ],
    genre: 'Progressive Metal / Djent / Technical Death Metal',
    country: 'USA',
    image: '/images/drummers/navene-koperweis.webp',
    bio: 'Navene Koperweis, born May 31, 1985, in San Jose, California, is a drummer, producer, and multi-instrumentalist known for his work with Entheos, Animals as Leaders, Animosity, and The Faceless. He started drumming at age eleven and has become one of the most innovative drummers in the progressive metal scene. Beyond his drumming prowess, Navene is a skilled producer and runs the technical death metal project Fleshwrought. He has also served as session drummer for Job for a Cowboy, Machine Head, and Whitechapel. His playing combines extreme technical proficiency with electronic and djent influences.',
    kitOverview: 'Navene Koperweis plays a DW Drums Performance Series kit — a workhorse acoustic setup that anchors his playing across Entheos, Animals as Leaders, and his session work, even as his production background pulls much of his recorded output toward electronic and programmed textures. The cornerstone of the Navene Koperweis drum set is a DW Performance 14×6.5" steel snare, chosen for the sharp, cutting crack needed to hold its own against djent-tuned guitars and his own layered electronic production, paired with Evans drumheads for a focused, controlled tone.\n\nMeinl Byzance cymbals define the Navene Koperweis drum kit: 15" Dual Hi-Hats for tight, articulate patterns across Entheos\'s technical grooves, 18" and 19" Extra Dry Medium Crashes for quick-decay accents, a 21" Transition Ride, an 18" Extra Dry China for abrupt textural punctuation, and a 10" splash for ornamental fills. A DW 9000 Series double pedal drives his extreme single-stroke and blast-beat passages, with Vic Firth American Classic 5B sticks and a DW throne rounding out the rig.\n\nThis DW/Meinl configuration has carried Koperweis from his Animals as Leaders tenure (2009-2012) through Entheos\'s ongoing catalog, reflecting a drummer whose acoustic gear stays consistent even as his broader musical output — spanning Fleshwrought, session dates for Machine Head and Job for a Cowboy, and his own electronic productions — ranges far beyond a standard metal drum kit.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Navene_Koperweis',
      'https://www.instagram.com/navenekoperweis/',
      'https://www.discogs.com/artist/1100428-Navene-Koperweis',
      'https://navenek.com'
    ],
    gear: {
      drums: 'DW Drums Performance Series',
      snare: 'DW Performance 14x6.5" Steel',
      cymbals: 'Meinl Byzance Series (15" Dual Hi-Hats, 18" & 19" Extra Dry Medium Crashes, 21" Transition Ride, 18" Extra Dry China, 10" Splash)',
      hardware: 'DW 9000 Series Double Pedal, DW Throne',
      sticks: 'Vic Firth American Classic 5B',
      heads: 'Evans',
      verified: true,
      sources: ['https://meinlcymbals.com/artists', 'https://en.wikipedia.org/wiki/Navene_Koperweis']
    },
    photos: [
      '/images/drummers/navene-koperweis.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/4/43/Navene_Koperweis.jpg
    ],
    endorsements: [
      { name: 'DW Drums', url: 'https://www.dwdrums.com' },
      { name: 'Meinl Cymbals', url: 'https://meinlcymbals.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Navene Koperweis - ENTHEOS - All For Nothing (Live Drum Performance)', youtubeId: 'lMDDiKkjhwo', year: 2024 },
      { title: 'Navene Koperweis - ENTHEOS - The Sinking Sun (Drum Playthrough)', youtubeId: 'J8SNuR8Tb4g', year: 2023 },
      { title: 'Entheos - Life In Slow Motion | Navene Koperweis Drum Playthrough', youtubeId: 'SSNOG4oRcsc', year: 2024 }
    ]
  },
  {
    id: 25,
    name: 'Alex Bent',
    band: 'ex-Trivium / Arkaik / Dragonlord',
    bands: [
      { name: 'Trivium', period: '2016–2025', current: false },
      { name: 'Arkaik', period: '2008–2017', current: false }
    ],
    genre: 'Heavy Metal / Thrash Metal / Technical Death Metal',
    country: 'USA',
    image: '/images/drummers/alex-bent.webp',
    bio: 'Alex Bent, born January 31, 1993, in Oakland, California, is a versatile drummer known for his technical proficiency across multiple metal subgenres. He joined Trivium in 2017, replacing Paul Wandtke, and recorded three critically acclaimed albums with the band: "The Sin and the Sentence" (2017), "What the Dead Men Say" (2020), and "In the Court of the Dragon" (2021). Before Trivium, he played with technical death metal bands Arkaik and Brain Drill, and filled in for Gene Hoglan on Testament tours. He also drums for Eric Peterson\'s Dragonlord. Self-taught from age 11, Bent competed in Guitar Center Drum Off competitions and brings a unique blend of death metal technicality and thrash metal power to his playing.',
    kitOverview: 'Alex Bent plays a Tama Starclassic Maple drum kit — a setup built for the technical precision and cross-genre versatility he brought to Trivium from 2017 to 2025, after cutting his teeth in technical death metal outfits Arkaik and Brain Drill. The kit powered three Trivium albums, "The Sin and the Sentence" (2017), "What the Dead Men Say" (2020), and "In the Court of the Dragon" (2021), and continues to serve his work with Eric Peterson\'s Dragonlord.\n\nThe foundation of the Alex Bent drum kit is his Tama Starclassic Maple 14x5" snare, delivering the bright, cutting attack that drives Trivium\'s thrash-meets-technical-death-metal sound. Zildjian K Custom Hybrid cymbals define the setup: 14" K Custom Hybrid Hi-Hats for crisp articulation, 18" and 19" K Custom Hybrid Crashes for dark, trashy accents, and a 21" K Custom Hybrid Ride for a dry, complex wash, paired with an 18" A Custom China for aggressive punctuation. Bent\'s rapid double bass work is powered by Axis A Longboard double pedals, mounted on a Pearl D-3000 throne, with Vic Firth American Classic 5B sticks and Remo heads rounding out a rig built for speed and technicality.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Alex_Bent',
      'https://www.instagram.com/alexbentdrums/',
      'https://www.discogs.com/artist/2896783-Alex-Bent',
      'https://www.allmusic.com/artist/alex-bent-mn0003242684'
    ],
    gear: {
      drums: 'Tama Starclassic Maple',
      snare: 'Tama Starclassic Maple 14x5"',
      cymbals: 'Zildjian (14" K Custom Hybrid Hi-Hats, 18" & 19" K Custom Hybrid Crashes, 21" K Custom Hybrid Ride, 18" A Custom China)',
      hardware: 'Axis A Longboard Double Pedal, Pearl D-3000 Throne',
      sticks: 'Vic Firth American Classic 5B',
      heads: 'Remo',
      verified: true,
      verifiedAt: '2026-02-02',
      sources: ['https://en.wikipedia.org/wiki/Alex_Bent', 'https://www.axispercussion.com/artists-a-f/']
    },
    photos: [
      '/images/drummers/alex-bent.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/5/59/Trivium_%2836826824775%29_%28cropped%29.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' },
      { name: 'Axis Percussion', url: 'https://www.axispercussion.com' }
    ],
    videos: [
      { title: 'Trivium - Beyond Oblivion (Alex Bent Drum Playthrough)', youtubeId: 'nUYwI9V0wMw', year: 2017 },
      { title: 'Trivium - Betrayer (Alex Bent Drum Playthrough)', youtubeId: 'k7ftjTk2j5A', year: 2017 },
      { title: 'Trivium - The Sin and the Sentence (Drum Cut)', youtubeId: 'poo9hYpXOtI', year: 2017 }
    ]
  },
  {
    id: 26,
    name: 'Shannon Larkin',
    band: 'ex-Godsmack / Ugly Kid Joe / Wrathchild America',
    bands: [
      { name: 'Godsmack', period: '2002–2024', current: false },
      { name: 'Ugly Kid Joe', period: '1991–1997', current: false },
      { name: 'Wrathchild America', period: '1989–1991', current: false }
    ],
    genre: 'Hard Rock / Heavy Metal / Nu Metal',
    country: 'USA',
    image: '/images/drummers/shannon-larkin.webp',
    bio: 'Shannon Larkin (born April 24, 1967) is an American drummer best known as the former drummer of Godsmack, a position he held from 2002 to 2024, making him the band\'s longest-serving drummer. His powerful, groove-oriented style was essential to Godsmack\'s signature heavy sound. Before Godsmack, Larkin played with Wrathchild America and Ugly Kid Joe. He has been playing drums since age ten and briefly filled in for Black Sabbath on one show in 1997 when Mike Bordin was unavailable. Known for his hard-hitting style and versatility, Larkin has been a Sabian cymbal artist for decades.',
    kitOverview: 'Shannon Larkin plays a ddrum Dios Series drum kit — a setup built for the raw power and groove-centric approach he brought to Godsmack across two decades of multi-platinum hard rock. As one of rock\'s most hard-hitting drummers, Larkin built a drum set that balances heavy impact with musical sensitivity, perfectly matching Godsmack\'s powerful yet accessible sound.\n\nThe cornerstone of the Shannon Larkin drum kit is his ddrum Dios 14×6.5" Maple snare drum, delivering a warm yet cutting crack that anchors Godsmack\'s groove-driven rhythms on albums like Faceless, IV, and When Legends Rise. The Shannon Larkin drum set features Sabian AAX Series cymbals throughout: 14" AAX Stage Hi-Hats for crisp articulation; 18" and 19" AAX X-Plosion Crashes for explosive accents; a 21" AAX Raw Bell Dry Ride for dark, focused rhythmic clarity; a 10" AAX Splash for quick punctuation; and an 18" AAX Chinese cymbal for aggressive color. A DW 9000 Series double pedal powers the solid double kick foundation beneath Godsmack\'s heaviest arrangements. Vic Firth American Classic 5B sticks complete the rig.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Shannon_Larkin',
      'https://www.instagram.com/shannonlarkin_13/',
      'https://www.discogs.com/artist/359666-Shannon-Larkin',
      'https://www.allmusic.com/artist/shannon-larkin-mn0000029700'
    ],
    gear: {
      drums: 'ddrum Dios Series',
      snare: 'ddrum Dios 14x6.5" Maple',
      cymbals: 'Sabian AAX Series (14" AAX Stage Hi-Hats, 18" & 19" AAX X-Plosion Crashes, 21" AAX Raw Bell Dry Ride, 10" AAX Splash, 18" AAX Chinese)',
      hardware: 'DW 9000 Series Double Pedal, ddrum Throne',
      sticks: 'Vic Firth American Classic 5B',
      heads: 'Evans',
      verified: true,
      verifiedAt: '2026-02-02',
      sources: ['https://sabian.com/artist/shannon-larkin/', 'https://en.wikipedia.org/wiki/Shannon_Larkin']
    },
    photos: [
      '/images/drummers/shannon-larkin.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/6/6e/Godsmack_-_2019160161909_2019-06-09_Rock_am_Ring_-_0432_-_B70I1399.jpg
    ],
    endorsements: [
      { name: 'ddrum Drums', url: 'https://www.ddrum.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' },
      { name: 'DW Hardware', url: 'https://www.dwdrums.com' }
    ],
    videos: [
      { title: 'When Legends Rise - Remo Performance', youtubeId: 'NbTnlLWxKew', year: 2018 },
      { title: 'When Legends Rise - Drum Cam', youtubeId: 'hDYKTXK4ie8', year: 2019 },
      { title: 'Drum Battle - Sully vs Shannon', youtubeId: 'iJ8-r_hd5PY', year: 2010 }
    ]
  },
  {
    id: 27,
    name: 'Raymond Herrera',
    band: 'Fear Factory / Arkaea / Brujeria',
    bands: [
      { name: 'Fear Factory', period: '1990–2006', current: false },
      { name: 'Arkaea', period: '2007–2011', current: false },
      { name: 'Brujeria', period: '1993–present', current: true }
    ],
    genre: 'Industrial Metal / Death Metal',
    country: 'USA',
    image: '/images/drummers/raymond-herrera.webp',
    bio: 'Raymond Herrera is an American drummer best known as the founding member and former drummer of industrial metal band Fear Factory. His innovative "stop-go" double bass technique, rather than the traditional sustained blast approach, became a signature element of Fear Factory\'s mechanical, precise sound. He played on iconic albums like Soul of a New Machine (1992), Demanufacture (1995), and Obsolete (1998). Beyond drumming, Herrera has composed music for numerous video games including Tom Clancy\'s Ghost Recon Advanced Warfighter and Scarface: The World Is Yours. He also drummed for Brujeria and later formed Arkaea.',
    kitOverview: 'Raymond Herrera plays a Tama Starclassic drum kit — the mechanically precise setup behind his innovative "stop-go" double bass technique that defined Fear Factory\'s industrial metal sound across Soul of a New Machine (1992), Demanufacture (1995), and Obsolete (1998). Rather than sustaining a blast-beat style double bass, Herrera\'s staccato, machine-like patterns became a signature element of the band\'s sound, one he carried into his later work with Brujeria and Arkaea.\n\nThe core of the Raymond Herrera drum kit is his Tama 14x6.5" Brass snare, delivering the sharp, industrial crack that cuts through Fear Factory\'s mechanized riffing. Zildjian A Custom and Z Custom cymbals complete the setup: 14" A Custom Hi-Hats for tight articulation, 18" and 19" A Custom Crashes for punchy accents, a 21" Z Custom Mega Bell Ride for a dark, cutting wash, and an 18" A Custom China for aggressive texture. Herrera\'s precise, stop-go double bass patterns are driven by a DW 5000 Series double pedal, mounted on a Tama Power Tower Custom rack and Tama Wide Rider throne, with Pro-Mark 5A Oak Nylon Tip sticks and Attack Drumheads rounding out the rig.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Raymond_Herrera',
      'https://www.discogs.com/artist/269892-Raymond-Herrera',
      'https://www.allmusic.com/artist/raymond-herrera-mn0000826621'
    ],
    gear: {
      drums: 'Tama Starclassic',
      snare: 'Tama 14x6.5" Brass',
      cymbals: 'Zildjian A Custom & Z Custom Series (14" A Custom Hi-Hats, 18" & 19" A Custom Crashes, 21" Z Custom Mega Bell Ride, 18" A Custom China)',
      hardware: 'DW 5000 Series Double Pedal, Tama Power Tower Custom Rack, Tama Wide Rider Throne',
      sticks: 'Pro-Mark 5A Oak Nylon Tip',
      heads: 'Attack Drumheads',
      verified: true,
      verifiedAt: '2026-02-02',
      sources: ['https://en.wikipedia.org/wiki/Raymond_Herrera', 'https://www.musicradar.com/tuition/drums/how-to-sound-like-fear-factorys-raymond-herrera-210027']
    },
    photos: [
      '/images/drummers/raymond-herrera.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/7/71/Fear_factory_010505_117.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Pro-Mark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Attack Drumheads', url: 'https://www.universalpercussion.com' }
    ],
    videos: [
      { title: 'Transgression - Foot Cam', youtubeId: 'AyXejgiu78M', year: 2006 },
      { title: 'G4 TV Drum Off', youtubeId: 'EPlTV5XoG48', year: 2007 }
    ]
  },
  {
    id: 28,
    name: 'Morgan Ågren',
    band: 'Mats/Morgan Band / Kaipa / Fredrik Thordendal\'s Special Defects',
    genre: 'Progressive Rock / Progressive Metal / Jazz Fusion',
    country: 'Sweden',
    image: '/images/drummers/morgan-agren.webp',
    bio: 'Morgan Ågren (born July 13, 1967) is a Swedish drummer renowned for his extraordinary technical ability and complex polyrhythmic playing. He began drumming as a child and formed the Mats/Morgan Band with keyboardist Mats Öberg in 1981, performing Frank Zappa\'s music. Ågren has collaborated with Dweezil and Ahmet Zappa, recorded the legendary Sol Niger Within album with Meshuggah\'s Fredrik Thordendal, and has been a member of progressive rock band Kaipa since 2002. He\'s also worked with Devin Townsend on Casualties of Cool and Empath. A documentary about him, "Morgan Ågren\'s Conundrum: A Percussive Misadventure," was released in 2013.',
    kitOverview: 'Morgan Ågren plays a Sonor SQ2 Beech drum kit — a custom-configured setup reflecting the exacting standards behind his decades of polyrhythmic, technically demanding playing across the Mats/Morgan Band, Kaipa, and Fredrik Thordendal\'s Special Defects. The cornerstone of the Morgan Ågren drum set is a Sonor SQ2 Beech maple snare (14×5.5"), delivering a warm, articulate crack suited to both his jazz-fusion sensibility and the extreme precision required on Sol Niger Within with Meshuggah\'s Fredrik Thordendal, paired with Remo drumheads for consistent resonance across genres.\n\nPaiste cymbals define the Morgan Ågren drum kit: 14" Signature Heavy Hi-Hats for tight control on his rapid polyrhythmic patterns, 18" and 20" Signature Fast Crashes for quick-decay accents, a 22" Signature Dry Heavy Ride for sustained fusion-style ride work, and an 18" 2002 China for textural punctuation. A Sonor Giant Step double pedal and Sonor throne complete the rig, with Vic Firth American Classic 5A sticks giving Ågren the touch needed for both delicate jazz fusion passages and Special Defects\' extreme technicality.\n\nThe Sonor/Paiste configuration has remained Ågren\'s foundation across a career spanning the Mats/Morgan Band since 1981, his Kaipa tenure since 2002, and collaborations with Dweezil Zappa and Devin Townsend — a consistency that lets his gear stay a constant while the genres he applies it to, from progressive rock to jazz fusion to progressive metal, shift dramatically album to album.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Morgan_%C3%85gren',
      'https://www.discogs.com/artist/288583-Morgan-%C3%85gren',
      'https://www.allmusic.com/artist/morgan-gren-mn0000392167'
    ],
    gear: {
      drums: 'Sonor SQ2 Beech',
      snare: 'Sonor SQ2 Beech 14x5.5" Maple',
      cymbals: 'Paiste Signature & 2002 Series (14" Signature Heavy Hi-Hats, 18" & 20" Signature Fast Crashes, 22" Signature Dry Heavy Ride, 18" 2002 China)',
      hardware: 'Sonor Giant Step Double Pedal, Sonor Throne',
      sticks: 'Vic Firth American Classic 5A',
      heads: 'Remo',
      verified: true,
      verifiedAt: '2026-02-02',
      sources: ['https://en.wikipedia.org/wiki/Morgan_%C3%85gren']
    },
    photos: [
      '/images/drummers/morgan-agren.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/1/12/Morgan_Agren_04.jpg
    ],
    endorsements: [
      { name: 'Sonor Drums', url: 'https://www.sonor.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Morgan Ågren - Performance', youtubeId: 'LjinwnyZgnE', year: 2019 },
      { title: 'Drum Improv Session', youtubeId: 'RJKGE9-WaNU', year: 2011 },
      { title: 'Weird Drum Ideas - Interview', youtubeId: 'Ui8LaFmXOKQ', year: 2020 }
    ]
  },
  {
    id: 29,
    name: 'Igor Cavalera',
    band: 'Sepultura / Cavalera Conspiracy / Soulwax',
    bands: [
      { name: 'Sepultura', period: '1984–2006', current: false },
      { name: 'Cavalera Conspiracy', period: '2007–present', current: true },
      { name: 'Soulfly', period: '2012', current: false }
    ],
    genre: 'Thrash Metal / Groove Metal / Death Metal',
    country: 'Brazil',
    image: '/images/drummers/igor-cavalera.webp',
    bio: 'Igor Cavalera (born September 4, 1970), also known as Iggor Cavalera, is a Brazilian drummer who co-founded the legendary metal band Sepultura with his brother Max in 1984. His drumming evolved from pure thrash metal speed to incorporating tribal and world music influences, particularly on groundbreaking albums like Chaos A.D. (1993) and Roots (1996). Known as a hard-hitting drummer with impeccable timing, he left Sepultura in 2006 and reunited with Max in Cavalera Conspiracy. He has since expanded into electronic music with DJ duo Mixhell and became one of three drummers in Soulwax. His influences include Dave Lombardo, Bill Ward, and Stewart Copeland.',
    kitOverview: "In a 2011 interview about Cavalera Conspiracy’s Blunt Force Trauma, Igor Cavalera described mounting his floor toms. An 18-inch drum sat in the middle, a 16-inch drum to his right and a 10-inch tom to his left. Underneath were two 20-inch bass drums.\n\nThe 20-inch diameter turns up again in the 2018 announcement of his move to Yamaha. That later setup used Absolute Hybrid Maple shells with 20 × 16-inch kicks in Pink Champagne Sparkle.",
    kitEvidence: {
      heading: "The mounted floor toms on Blunt Force Trauma",
      title: "Igor Cavalera Drum Kit & Gear — Cavalera Conspiracy | MetalForge",
      description: "Igor Cavalera used two 20-inch kicks and an 18-inch center tom on Blunt Force Trauma. See how the 2011 setup compares with his 2018 Yamaha kit.",
      sources: [
        { label: "MusicRadar · Cavalera on the 2011 sessions", url: "https://www.musicradar.com/rhythm/igor-cavalera-drum-fills-are-an-addiction-410636" },
        { label: "Beatit · Yamaha setup, 2018", url: "https://en.beatit.tv/iggor-cavalera-joins-yamaha-family/" },
      ],
    },
    sameAs: [
      'https://en.wikipedia.org/wiki/Igor_Cavalera',
      'https://www.instagram.com/igloocavalera/',
      'https://www.discogs.com/artist/354163-Igor-Cavalera',
      'https://www.allmusic.com/artist/igor-cavalera-mn0000766583'
    ],
    gear: {
      drums: 'Yamaha Absolute Hybrid Maple',
      snare: 'Yamaha',
      cymbals: 'Zildjian A Custom Series',
      hardware: 'Tama Iron Cobra Double Pedal, Tama Throne',
      sticks: 'Vic Firth American Classic 5B',
      heads: 'Remo',
      verified: true,
      verifiedAt: '2026-10-02',
      sources: ['https://en.wikipedia.org/wiki/Igor_Cavalera']
    },
    photos: [
      '/images/drummers/igor-cavalera.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/b/b6/20170805_Wacken_Wacken_Open_Air_Max_%26_Iggor_Cavalera_Return_To_Roots_0093.jpg
    ],
    endorsements: [
      { name: 'Yamaha Drums', url: 'https://www.yamaha.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Subtraction Drum Fill - Sepultura', youtubeId: 'L3GJkpAm5mY', year: 2023 },
      { title: 'Territory - Live USA (2025)', youtubeId: 'h7XrH-KljLg', year: 2025 },
      { title: 'Roots of Rhythm - Live', youtubeId: 'hTxa4Yr1YHs', year: 2024 }
    ]
  },
  {
    id: 30,
    name: 'Bill Ward',
    band: 'ex-Black Sabbath',
    bands: [
      { name: 'Black Sabbath', period: '1968-1980, 1983-1984, 1997-1998, 2011-2012', current: false }
    ],
    genre: 'Heavy Metal / Hard Rock / Blues Rock',
    country: 'UK',
    image: '/images/drummers/bill-ward.webp',
    bio: 'Bill Ward (born May 5, 1948) is an English drummer and co-founder of Black Sabbath, one of the most influential bands in heavy metal history. Alongside Ozzy Osbourne, Tony Iommi, and Geezer Butler, Ward helped create the template for heavy metal drumming. His jazz-influenced style, combining swing with power, set him apart from other rock drummers of the era. He played on all eight classic Ozzy-era Sabbath albums, including groundbreaking records like Paranoid (1970) and Master of Reality (1971). Ward\'s influences include jazz greats Gene Krupa, Buddy Rich, and John Bonham. He also sang lead on the ballad "It\'s Alright" from Technical Ecstasy.',
    kitOverview: "Bill Ward remembers starting with a mahogany Premier kit. He had a 20-inch bass drum, a wood snare and one small tom. A floor tom was beyond his budget.\n\nThe 2017 sale of Ward’s gear ties a particular set of Super Zyn cymbals to Black Sabbath’s War Pigs and to touring between 1968 and 1971. The same archive identifies his Ludwig Speed King as the bass drum pedal he used through the 1970s.\n\nOn April 21, 2005, Bill Ward identified Vic Firth as the maker of his own sticks. He said he did not use or endorse the licensed Black Sabbath pair. He gave no model or size.\n\nOn tour with Black Sabbath in 2005, Ward played Tama Imperialstar drums from around 1980 with all-Sabian cymbals. His official site posted drum tech Tony Moon’s diagram of that kit on October 26, 2005. The post text gives no sizes and says the drums are Imperialstar unless the diagram notes otherwise.",
    kitEvidence: {
      heading: "The cymbals Bill Ward used on War Pigs",
      title: "Bill Ward Drum Kit & Gear Setup — Black Sabbath Drummer | MetalForge",
      description: "Bill Ward used Super Zyn cymbals on Black Sabbath’s War Pigs. Trace his early Premier kit and the Ludwig Speed King pedal he used in the 1970s.",
      sources: [
        { label: "MusicRadar · Ward on his first kit", url: "https://www.musicradar.com/news/behind-the-kit-with-ex-black-sabbath-drummer-bill-ward" },
        { label: "Reverb · Bill Ward archive, 2017", url: "https://reverb.com/news/bill-ward-artist-shop-preview" },
        { label: "Bill Ward · His drumsticks, April 2005", url: "https://www.billward.com/2005/04/disclaimer-not-the-sticks-i-use/" },
        { label: "Bill Ward · 2005 Black Sabbath tour kit, October 2005", url: "https://www.billward.com/2005/10/bill-wards-2005-drum-kit-revealed/" },
      ],
    },
    sameAs: [
      'https://en.wikipedia.org/wiki/Bill_Ward_(musician)',
      'https://www.discogs.com/artist/255466-Bill-Ward',
      'https://www.allmusic.com/artist/bill-ward-mn0000136139'
    ],
    gear: {
      drums: 'Ludwig Standard / Club Date Series',
      snare: 'Ludwig Supraphonic 14x6.5" LM402',
      cymbals: 'Zildjian Avedis Series',
      hardware: 'Ludwig Speed King Pedal',
      sticks: 'Current brand and model unconfirmed',
      heads: 'Remo',
      verified: true,
      verifiedAt: '2026-02-02',
      sources: ['https://en.wikipedia.org/wiki/Bill_Ward_(musician)', 'https://www.billward.com/2005/04/disclaimer-not-the-sticks-i-use/']
    },
    photos: [
      '/images/drummers/bill-ward.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/7/7d/Black_Sabbath_%281970%29_%28cropped%29.jpg
    ],
    endorsements: [
      { name: 'Ludwig Drums', url: 'https://www.ludwig-drums.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: '10 Times Bill Ward Was the Best Drummer on Earth', youtubeId: 'C30xAmoiDDQ', year: 2021 },
      { title: 'The Genius of Bill Ward', youtubeId: 'kkL05mggaCM', year: 2020 }
    ]
  },
  {
    id: 31,
    name: 'Nick Augusto',
    band: 'ex-Trivium',
    bands: [
      { name: 'Trivium', period: '2010–2014', current: false }
    ],
    genre: 'Metalcore / Thrash Metal',
    country: 'USA',
    image: '/images/drummers/nick-augusto.webp',
    bio: 'Nick Augusto (born August 4, 1986) is an American drummer best known for his tenure with Trivium from 2010 to 2014. Before joining Trivium, he was the drummer for the grindcore band Maruta and played in Metal Militia alongside future Trivium bassist Paolo Gregoletto. Augusto initially joined Trivium as their drum technician before stepping in as a fill-in drummer after Travis Smith went on hiatus. His powerful, speedy drumming style contributed to two studio albums: "In Waves" (2011) and "Vengeance Falls" (2013). Known for his aggressive playing and technical proficiency, Augusto brought a fresh energy to Trivium\'s live performances. After parting ways with Trivium, he formed the band Corrosion and has continued touring with bands like Light the Torch.',
    kitOverview: 'Nick Augusto\'s drum kit centers on a Pearl Reference Pure setup, the configuration he played throughout his 2010–2014 tenure as Trivium\'s drummer, powering the aggressive, technically demanding tracks on "In Waves" (2011) and "Vengeance Falls" (2013). The heart of the Nick Augusto drum kit is a Pearl snare (the specific model has not been independently verified), delivering the sharp, cutting crack needed to punch through Trivium\'s dense thrash-metalcore guitar work, paired with a DW 9000 Series Double Pedal driving his speed-focused double bass work and a Pearl D-2000 Throne built for long, high-energy sets.\n\nSabian AAX Series cymbals round out the Nick Augusto drum set: 14" Stage Hi-Hats for tight articulation, 18" and 19" X-Plosion Crashes for explosive accents, a 21" Stage Ride for a driving rhythmic backbone, and an 18" AAXtreme China for aggressive punctuation on Trivium\'s heaviest passages. Pro-Mark Nylon Tip 5B sticks and Evans drumheads complete the rig. This configuration reflects Augusto\'s gear from his Trivium era (2010-2014).',
    sameAs: [
      'https://en.wikipedia.org/wiki/Nick_Augusto',
      'https://www.instagram.com/nickaugusto/',
      'https://www.discogs.com/artist/1544927-Nick-Augusto'
    ],
    gear: {
      drums: 'Pearl Reference Pure',
      snare: 'Pearl (specific model not independently verified)',
      cymbals: 'Sabian AAX Series (14" Stage Hi-Hats, 18" & 19" X-Plosion Crashes, 21" Stage Ride, 18" AAXtreme China)',
      hardware: 'DW 9000 Series Double Pedal, Pearl D-2000 Throne',
      sticks: 'Pro-Mark Nylon Tip 5B',
      heads: 'Evans',
      verified: false,
      notes: 'Gear from Trivium era (2010-2014). The specific snare model is not independently verified.'
    },
    photos: [
      '/images/drummers/nick-augusto.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/1/10/Trivium_2012.JPG
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Pro-Mark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Path to the Big Stage (Full Episode)', youtubeId: 'FYbosW99Qyc', year: 2016 },
      { title: 'Brave This Storm - Live Drum Cam', youtubeId: 'ZVlfI2Rkous', year: 2013 },
      { title: 'In Waves - Live Drum Cam', youtubeId: 'dF2o2SJ6Dv4', year: 2012 }
    ]
  },
  {
    id: 40,
    name: 'Chris Turner',
    band: 'Oceans Ate Alaska',
    bands: [
      { name: 'Oceans Ate Alaska', period: '2010–present', current: true }
    ],
    genre: 'Progressive Metalcore',
    country: 'UK',
    image: '/images/drummers/chris-turner.webp',
    bio: 'Chris Turner is a British drummer and founding member of the progressive metalcore band Oceans Ate Alaska, formed in 2010 in Birmingham. Known for his exceptionally technical and polyrhythmic drumming style, Turner has been praised for pushing the boundaries of modern metalcore drumming. His playing incorporates complex time signatures, intricate blast beats, and fusion-influenced patterns that have earned him recognition as one of the most innovative drummers in contemporary metal. Oceans Ate Alaska\'s unique blend of metalcore with Japanese musical influences, particularly on their album "Hikari" (2017), showcases Turner\'s versatility and creativity. In his Sabian artist profile he names Chris Coleman and Jojo Mayer as his biggest influences.',
    kitOverview: 'Chris Turner is listed as an artist by DW Drums, Sabian cymbals, Remo drumheads and Vic Firth sticks. Sabian\'s artist profile describes him as "backed by DW Drums, Vic Firth Sticks, Remo Drum Heads and Sabian Cymbals", and gives his favourite Sabian cymbals as "any Holy China". Remo\'s profile for him lists Powerstroke P3 (clear and coated), Emperor Clear, Ambassador Clear and Ambassador Hazy Snare Side heads. The manufacturers do not publish his exact kit series, snare, pedal or cymbal sizes, so MetalForge does not list them. In a July 2017 New Noise Magazine interview he said the studio drums on "Hikari" (2017) are "100 percent real" live drums with no sample replacement, sample backing or MIDI, whereas "Lost Isles" (2015) was all triggered drums; the interview names no drum brands and does not cover his live setup.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Oceans_Ate_Alaska',
      'https://www.instagram.com/christurnerdrums/',
      'https://www.youtube.com/@ChrisTurnerDrums'
    ],
    gear: {
      drums: 'DW (series not published)',
      cymbals: 'Sabian (models not published; names the Holy China as his favourite)',
      sticks: 'Vic Firth (model not published)',
      heads: 'Remo — Powerstroke P3 Clear/Coated, Emperor Clear, Ambassador Clear, Ambassador Hazy Snare Side',
      verified: true,
      verifiedAt: '2026-12-16',
      sources: [
        'https://sabian.com/artist/chris-turner/',
        'https://www.dwdrums.com/artists/chris-turner/',
        'https://remo.com/profile/chris-turner',
        'https://vicfirth.com/blogs/artist/chris-turner-vf'
      ]
    },
    photos: [
      '/images/drummers/chris-turner.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/d/dc/Oceans_Ate_Alaska_With_Full_Force_2018_10.jpg
    ],
    endorsements: [
      { name: 'DW Drums', url: 'https://www.dwdrums.com/artists/chris-turner/' },
      { name: 'Sabian Cymbals', url: 'https://sabian.com/artist/chris-turner/' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.com/blogs/artist/chris-turner-vf' },
      { name: 'Remo Drumheads', url: 'https://remo.com/profile/chris-turner' }
    ],
    videos: [
      { title: 'Hansha - Drum Playthrough', youtubeId: 'CwDimmMy69c', year: 2022 },
      { title: 'Endless Hollow - Drum Playthrough', youtubeId: 'cxddRNN-IIc', year: 2023 },
      { title: 'Escapist - Drum Playthrough', youtubeId: 'qujpwf9-ODg', year: 2021 }
    ]
  },
  {
    id: 32,
    name: 'Matt Greiner',
    band: 'August Burns Red',
    bands: [
      { name: 'August Burns Red', period: '2003–present', current: true }
    ],
    genre: 'Metalcore / Christian Metal',
    country: 'USA',
    image: '/images/drummers/matt-greiner.webp',
    bio: 'Matthew Wilson Greiner (born October 28, 1985) is an American drummer and founding member of the metalcore band August Burns Red, formed in 2003 in Manheim, Pennsylvania. Known for his highly technical drumming style, Greiner combines blazing double bass patterns with intricate fills and creative use of dynamics. His work on albums like "Messengers," "Constellations," and "Phantom Anthem" has earned him widespread acclaim in the metal community. A Grammy-nominated artist (Best Metal Performance for "Identity"), Greiner is considered one of the most influential metalcore drummers of his generation. Beyond drumming, he is also an accomplished pianist and an outspoken Christian.',
    kitOverview: 'Matt Greiner plays a Mapex Black Panther Design Lab drum kit — a maple/walnut hybrid shell he switched to in 2016, engineered to the specifications August Burns Red\'s technically demanding metalcore shows require. As a Grammy-nominated recording artist and one of metalcore\'s most studied drummers, Greiner has assembled one of the genre\'s most recognizable drum sets, balancing blazing double bass speed with nuanced dynamics and an elaborate fill vocabulary.\n\nThe cornerstone of the Matt Greiner drum kit is his Mapex Black Panther 14×5.5" Maple snare drum, delivering a warm crack that anchors August Burns Red\'s arrangements on albums including Ember, Tides, and Death Below. The Matt Greiner drum set features Paiste Formula 602 cymbals: 14" Hi-Hats for controlled articulation; 16", 17", and 18" Crashes for dynamic accents; a 22" Ride for rhythmic clarity; an 18" China for aggressive punctuation; and a 10" Splash for quick accents. A DW 9000 Series double pedal drives the blazing double bass lines beneath August Burns Red\'s dense rhythmic layers. Vic Firth Matt Greiner Signature sticks and Evans G2/EMAD2 heads complete the rig.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Matt_Greiner',
      'https://www.instagram.com/mattgreinerabr/',
      'https://www.discogs.com/artist/1065411-Matt-Greiner',
      'https://www.allmusic.com/artist/matt-greiner-mn0001869167'
    ],
    gear: {
      drums: 'Mapex Black Panther Design Lab',
      snare: 'Mapex Black Panther 14x5.5" Maple',
      cymbals: 'Paiste Formula 602 (14" Hi-Hats, 16"/17"/18" Crashes, 22" Ride, 18" China, 10" Splash)',
      hardware: 'DW 9000 Series Double Pedal, DW 9100 Throne',
      sticks: 'Vic Firth Matt Greiner Signature',
      heads: 'Evans G2 / EMAD2',
      verified: true,
      verifiedAt: '2026-07-12',
      sources: ['https://mapexdrums.com', 'https://www.paiste.com', 'https://en.wikipedia.org/wiki/Matt_Greiner']
    },
    photos: [
      '/images/drummers/matt-greiner.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/f/f8/August_Burns_Red_%E2%80%93_Elbriot_2014_04.jpg
    ],
    endorsements: [
      { name: 'Mapex Drums', url: 'https://mapexdrums.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' },
      { name: 'DW Hardware', url: 'https://www.dwdrums.com' }
    ],
    videos: [
      { title: 'White Washed - Break Down Series', youtubeId: 'aUnQNahYH-g', year: 2017 },
      { title: 'Paramount - Drum Playthrough', youtubeId: 'i6952GF3pdI', year: 2020 },
      { title: 'Composure - Drum Playthrough', youtubeId: 'iSoU9fs4Umo', year: 2019 }
    ],
    quotes: [
      { text: "I want my drumming to serve the song first. The technical stuff is fun, but it has to make musical sense.", source: "Modern Drummer Magazine", year: 2017 },
      { text: "Being homeschooled gave me extra time to practice. I'd spend 6-8 hours a day just playing drums.", source: "Drumeo Interview", year: 2019 }
    ]
  },
  {
    id: 33,
    name: 'Blake Richardson',
    band: 'Between the Buried and Me',
    bands: [
      { name: 'Between the Buried and Me', period: '2005–present', current: true }
    ],
    genre: 'Progressive Metal / Technical Death Metal',
    country: 'USA',
    image: '/images/drummers/blake-richardson.webp',
    bio: 'Cartland Blake Richardson (born June 29, 1984) is the drummer for American progressive metal band Between the Buried and Me, as well as Glass Casket. Joining BTBAM in early 2005, Richardson replaced former drummer Jason Roe and has been integral to the band\'s evolution ever since. His drumming is characterized by a fusion of death metal precision with jazz influences, featuring complex blast beats, odd time signatures, and fill-heavy arrangements. Richardson\'s work on landmark albums like "Colors," "The Great Misdirect," and "Colors II" has earned him Grammy nominations and widespread acclaim. Inspired by drummers like Terry Bozzio, Dennis Chambers, and Tomas Haake, he is considered one of the most creative and technically proficient drummers in modern progressive metal.',
    kitOverview: 'Blake Richardson has been Between the Buried and Me\'s drummer since 2005, but his gear has gone through one major overhaul. From his 2006 signing through 2018 he played a DW Collector\'s Series all-maple kit paired with Meinl Byzance Extra Dry cymbals — the rig behind landmark records like Colors (2007) and The Parallax II: Future Sequence (2012), prized for the dark, hand-hammered cymbal voice and focused low end progressive metal\'s constantly shifting time signatures demand.\n\nIn 2018, for Automata I & II, Richardson switched to the Tama Starclassic Bubinga build in a custom finish he uses today, anchored by his Tama STARPHONIC 14x6" Brass snare for the cutting crack that drives BTBAM\'s blast beats and odd-meter grooves on current material. Sabian cymbals round out the current Blake Richardson drum kit: 14" HHX Evolution Hi-Hats for crisp articulation, an 18" HHX Evolution Crash for explosive accents, 17" and 21" AAX Holy Chinas for aggressive color, a 21" HH Raw Bell Dry Ride for rhythmic clarity, and a 10" HH Duo Splash plus 9" Radia Cup Chime for textural detail. Twin Tama Iron Cobra Power Glide single pedals power his independent double-kick patterns, while Vic Firth American Classic 3A sticks (unchanged since 2006) and Evans heads complete a drum set engineered for BTBAM\'s genre-spanning compositions. For the full breakdown, see Richardson\'s setup on [Colors](/articles/colors-drum-setup) and [The Parallax II: Future Sequence](/articles/the-parallax-ii-future-sequence-drum-setup), plus the [complete cymbal setup](/drummer/blake-richardson/cymbals).',
    sameAs: [
      'https://en.wikipedia.org/wiki/Blake_Richardson_(drummer)',
      'https://www.instagram.com/blakebtbam/',
      'https://www.discogs.com/artist/641825-Blake-Richardson',
      'https://www.grammy.com/artists/blake-richardson/243499'
    ],
    gear: {
      drums: 'Tama Starclassic Bubinga (Custom Finish)',
      snare: 'Tama STARPHONIC 14x6" Brass',
      cymbals: 'Sabian (14" HHX Evolution Hi-Hats, 18" HHX Evolution Crash, 17" & 21" AAX Holy Chinas, 21" HH Raw Bell Dry Ride, 10" HH Duo Splash, 9" Radia Cup Chime)',
      hardware: 'Tama Iron Cobra Power Glide Single Pedals (x2), Tama Hardware',
      sticks: 'Vic Firth American Classic 3A',
      heads: 'Evans (Hybrid on snare, EMAD on kicks, EC2 SST on toms)',
      verified: true,
      verifiedAt: '2026-02-03',
      sources: ['https://en.wikipedia.org/wiki/Blake_Richardson_(drummer)', 'https://sabian.com/artists']
    },
    photos: [
      '/images/drummers/blake-richardson.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/1/1b/Between_the_Buried_and_Me_%40_Euroblast_2015_08.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Voice of Trespass - Live Drum Playthrough', youtubeId: 'GR8bITumSdk', year: 2019 },
      { title: 'BTBAM Grooves & Fills Breakdown', youtubeId: 'RzQ3AQZ-MuA', year: 2020 },
      { title: 'Recording Obfuscation', youtubeId: 'snGxAUBMZHY', year: 2018 }
    ],
    quotes: [
      { text: "I try to approach drums melodically. Every fill, every pattern should have a musical purpose.", source: "Modern Drummer Magazine", year: 2012 },
      { text: "Playing with Mike Portnoy at Progressive Nation 2008 was a dream come true. That guy is a legend.", source: "Drumeo Interview", year: 2021 }
    ]
  },
  {
    id: 34,
    name: 'Ben Koller',
    band: 'Converge / Mutoid Man / Killer Be Killed',
    bands: [
      { name: 'Converge', period: '1999–present', current: true },
      { name: 'Mutoid Man', period: '2012–present', current: true },
      { name: 'Killer Be Killed', period: '2015–present', current: true }
    ],
    genre: 'Metalcore / Hardcore Punk / Grindcore',
    country: 'USA',
    image: '/images/drummers/ben-koller.webp',
    bio: 'Ben Koller (born July 29, 1980) is an American drummer known for his work with Converge, Mutoid Man, Killer Be Killed, and All Pigs Must Die. Joining Converge in late 1999, Koller has been central to the band\'s legendary status, playing on landmark albums like "Jane Doe," "You Fail Me," and "The Dusk in Us." His drumming style combines blistering speed with creative dynamics, drawing from hardcore punk, grindcore, and experimental rock. Beyond Converge, he co-founded the heavy rock band Mutoid Man with Stephen Brodsky of Cave In, and joined the supergroup Killer Be Killed alongside members of Mastodon, The Dillinger Escape Plan, and Soulfly. Koller\'s versatility and intensity have made him one of the most respected drummers in extreme music.',
    kitOverview: 'Ben Koller plays a Tama Starclassic Performer B/B drum kit — the streamlined, hard-hitting configuration that powers Converge\'s unrelenting sonic brutality across two decades of hardcore and metalcore recordings. The Ben Koller drum set favors a raw, open approach: a Tama S.L.P. 14×6" Brass snare delivers the sharp, cutting crack that slices through Converge\'s dense guitar assault on Jane Doe, You Fail Me, and The Dusk in Us. A Tama Iron Cobra Double Pedal anchors the kit — built for the sustained, blistering tempo Koller maintains through Converge\'s most demanding live sets.\n\nZildjian K Custom & A Custom Series cymbals define the Ben Koller drum sound: 14" K Custom Thin Hi-Hats for a dry, trashy chick that sits low in the mix; 18" and 19" K Custom Medium Thin Crashes for explosive, rapid-decay accents; a 21" K Custom Ride for controlled rhythmic definition; and an 18" K China for brutal, cutting punctuation. Vic Firth American Classic 5B sticks and Remo drumheads complete the rig. Koller\'s approach prioritizes power and dynamics over trigger-augmented precision — his kit is built for the organic, visceral impact that has defined Converge\'s sound since 1999.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Ben_Koller',
      'https://www.instagram.com/ben_koller/',
      'https://www.discogs.com/artist/427689-Ben-Koller',
      'https://www.allmusic.com/artist/ben-koller-mn0001155282'
    ],
    gear: {
      drums: 'Tama Starclassic Performer B/B',
      snare: 'Tama S.L.P. 14x6" Brass',
      cymbals: 'Zildjian K Custom & A Custom Series (14" K Custom Thin Hi-Hats, 18" & 19" K Custom Medium Thin Crashes, 21" K Custom Ride, 18" K China)',
      hardware: 'Tama Iron Cobra Double Pedal',
      sticks: 'Vic Firth American Classic 5B',
      heads: 'Remo',
      verified: true,
      verifiedAt: '2026-02-03',
      sources: ['https://en.wikipedia.org/wiki/Ben_Koller', 'https://zildjian.com/artists']
    },
    photos: [
      '/images/drummers/ben-koller.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/8/8a/Converge_%40_Roadburn_Festival_2018-04-19_002.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Concubine & Dark Horse - GoPro Drum Cam', youtubeId: '5T4iTvQ8ZUg', year: 2016 },
      { title: 'Full Set Live Drum Cam (2016)', youtubeId: 'VvA5P_iPjjY', year: 2016 },
      { title: 'Vengeance (No Heroes) - Live', youtubeId: 'mz6opF7X9A4', year: 2023 }
    ]
  },
  {
    id: 35,
    name: 'Flo Mounier',
    band: 'Cryptopsy',
    bands: [
      { name: 'Cryptopsy', period: '1992–present', current: true }
    ],
    genre: 'Technical Death Metal / Brutal Death Metal',
    country: 'Canada',
    image: '/images/drummers/flo-mounier.webp',
    bio: 'Flo Mounier is a Canadian drummer and the only constant member of technical death metal pioneers Cryptopsy, which he joined in 1992. Born in Montreal, Quebec, Mounier is widely regarded as one of the fastest and most technically proficient drummers in extreme metal. His innovative blast beat techniques, gravity blasts, and complex polyrhythmic patterns have influenced countless death metal drummers. Albums like "None So Vile" (1996) and "Whisper Supremacy" (1998) showcase his legendary speed and precision. Beyond his raw power, Mounier incorporates jazz and fusion elements into his playing, adding musicality to Cryptopsy\'s brutality. He has been endorsed by Pearl, Sabian, and Vic Firth, and has released instructional DVDs sharing his techniques.',
    kitOverview: 'Flo Mounier plays a Tama Starclassic Maple drum kit — the all-maple shell pack he has used since 2012 through Cryptopsy\'s most demanding technical death metal recordings. A Tama Speed Cobra 910 Twin Pedal powers his legendary speed — the direct-drive mechanism engineered for the fast rebound his gravity blast technique demands.\n\nSabian AAX and HHX Series cymbals complete the Flo Mounier drum kit: 14" HHX Stage Hi-Hats for rapid hi-hat patterns; 17" and 18" AAX X-Plosion Crashes for fast-response accent work; a 21" HHX Raw Bell Dry Ride for dark articulation; and an 18" AAXtreme China for brutal punctuation. Evans drumheads and Vic Firth American Classic 5A sticks round out the rig. Mounier has been Cryptopsy\'s only constant member since 1992, anchoring the band\'s catalog from Ungentle Exhumation (1993) through As Gomorrah Burns (2023). His Tama drum kit endorsement, in place since 2012, reflects a partnership built for the extreme precision his technical death metal playing demands.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Cryptopsy',
      'https://www.discogs.com/artist/313395-Flo-Mounier',
      'https://www.allmusic.com/artist/flo-mounier-mn0000144667'
    ],
    gear: {
      drums: 'Tama Starclassic Maple',
      cymbals: 'Sabian AAX & HHX Series (14" HHX Stage Hi-Hats, 17" & 18" AAX X-Plosion Crashes, 21" HHX Raw Bell Dry Ride, 18" AAXtreme China)',
      hardware: 'Tama Speed Cobra 910 Twin Pedal',
      sticks: 'Vic Firth American Classic 5A',
      heads: 'Evans',
      verified: true,
      verifiedAt: '2026-02-03',
      sources: ['https://pearldrum.com/en/artists', 'https://sabian.com/artists']
    },
    photos: [
      '/images/drummers/flo-mounier.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/b/bc/Cryptopsy_Party.San_Metal_Open_Air_2017_20.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Sire of Sin - Drum Playthrough', youtubeId: '-U6ScIBk4qE', year: 2019 },
      { title: 'Slit Your Guts - Brutal Assault (Drum Cam)', youtubeId: 'Ef_0my8krZc', year: 2017 },
      { title: 'Phobophile - Rehearsal', youtubeId: 'c_1RZcM3zso', year: 2020 }
    ],
    quotes: [
      { text: "Speed means nothing without control. I practice slow to play fast.", source: "Modern Drummer Magazine", year: 2008 },
      { text: "The gravity blast was born out of necessity. I wanted to go faster than traditional blasts would allow.", source: "Drumeo Interview", year: 2020 }
    ]
  },
  {
    id: 37,
    name: 'Jason Bittner',
    band: 'Shadows Fall / Category 7 / ex-Overkill',
    bands: [
      { name: 'Shadows Fall', period: '2001–2015, 2021–present', current: true },
      { name: 'Category 7', period: '2024–present', current: true },
      { name: 'Overkill', period: '2017–2024', current: false }
    ],
    genre: 'Thrash Metal / Heavy Metal',
    country: 'USA',
    image: '/images/drummers/jason-bittner.webp',
    bio: 'Jason Bittner (born January 11, 1970) is an American drummer best known for his work with Shadows Fall, Overkill, Flotsam and Jetsam, and supergroup Category 7. A Berklee College of Music alumnus, Bittner combines technical precision with raw power, making him a standout in the thrash metal scene. He joined Shadows Fall in 2001 and was integral to their commercial breakthrough, winning multiple "Best Metal Drummer" awards from Modern Drummer magazine. His playing on albums like "The Art of Balance" and "The War Within" earned him widespread recognition. Bittner drummed for Overkill from 2017 to August 2024, bringing his technical chops to the legendary thrash band on "The Wings of War" (2019) and "Scorched" (2023). Shadows Fall reunited for a show in December 2021 and has been active again with Bittner on drums, releasing the songs "In The Grey" (December 2024) and "Souls Devoured" (May 2025). He has also filled in for Charlie Benante of Anthrax on multiple occasions. An accomplished educator, he has released instructional DVDs and written for drum publications worldwide.',
    kitOverview: 'Jason Bittner\'s drum kit is a Mapex Saturn V build — the all-maple shell pack he used through his 2017–2024 tenure with Overkill, after building his reputation on the same platform across more than a decade with Shadows Fall, including the band\'s Grammy-nominated breakthrough The War Within (2004). The Jason Bittner drum set centers on his Mapex Black Panther 14x6.5" Brass snare, delivering the steel-edged crack that cuts through both NWOAHM\'s layered metalcore arrangements and Overkill\'s dense thrash riffing on records like The Art of Balance (2002).\n\nZildjian K & A Custom Series cymbals complete the Jason Bittner drum kit: 14" K Hi-Hats for tight, controlled articulation; 18" and 19" A Custom Crashes for fast, explosive accents; a 21" K Custom Ride for dark rhythmic clarity; and an 18" K China for aggressive punctuation. A Mapex Falcon double pedal anchors the hardware, powering the sustained double-kick passages that define his dual NWOAHM/thrash vocabulary. Promark Jason Bittner Signature 5BX sticks and Evans heads complete a drum set built for two of metal\'s most demanding rhythmic traditions. For the full breakdown, see [Bittner\'s complete drum setup](/articles/jason-bittner-drum-setup), [his gear on The War Within](/articles/the-war-within-drum-setup), and the [cymbal setup](/drummer/jason-bittner/cymbals).',
    sameAs: [
      'https://en.wikipedia.org/wiki/Jason_Bittner',
      'https://www.instagram.com/jasonbittner/',
      'https://www.discogs.com/artist/356185-Jason-Bittner',
      'https://www.allmusic.com/artist/jason-bittner-mn0000191015'
    ],
    gear: {
      drums: 'Mapex Saturn V',
      snare: 'Mapex Black Panther 14x6.5" Brass',
      cymbals: 'Zildjian K & A Custom Series (14" K Hi-Hats, 18" & 19" A Custom Crashes, 21" K Custom Ride, 18" K China)',
      hardware: 'Mapex Falcon Double Pedal',
      sticks: 'Promark Jason Bittner Signature 5BX',
      heads: 'Evans',
      verified: true,
      verifiedAt: '2026-02-03',
      sources: ['https://en.wikipedia.org/wiki/Jason_Bittner', 'https://mapexdrums.com/artists']
    },
    photos: [
      '/images/drummers/jason-bittner.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/7/74/Overkill_Party.San_Metal_Open_Air_2017_21.jpg
    ],
    endorsements: [
      { name: 'Mapex Drums', url: 'https://www.mapexdrums.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Promark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Mean Green Killing Machine - Drum Performance', youtubeId: 'N4DxwwiGCh0', year: 2019 },
      { title: 'Last Man Standing - Drum Cam (Budapest)', youtubeId: 'W8_4tEyGCoo', year: 2019 },
      { title: 'Overkill Live Performance', youtubeId: 'kPuxxLqvCNw', year: 2020 }
    ],
    quotes: [
      { text: "Berklee taught me discipline, but the road taught me how to play metal.", source: "Modern Drummer Magazine", year: 2006 },
      { text: "Filling in for Charlie Benante was terrifying and amazing. Those are big shoes to fill.", source: "Drumeo Interview", year: 2018 }
    ]
  },
  {
    id: 38,
    name: 'Martin Lopez',
    band: 'Soen / ex-Opeth',
    bands: [
      { name: 'Soen', period: '2010–present', current: true },
      { name: 'Opeth', period: '1997–2006', current: false }
    ],
    genre: 'Progressive Metal / Progressive Death Metal',
    country: 'Sweden',
    image: '/images/drummers/martin-lopez.webp',
    bio: 'Martín Walter López Cardozo (born May 20, 1978) is a Swedish-Uruguayan drummer best known as the former drummer of Opeth and current member/co-founder of progressive metal band Soen. López joined Opeth in 1997 after leaving Amon Amarth, and his drumming was central to their classic albums including "Blackwater Park," "Deliverance," "Damnation," and "Ghost Reveries." His dynamic playing style combines jazz finesse with metal power, featuring creative use of ghost notes, complex hi-hat patterns, and melodic tom work. Health issues led to his departure from Opeth in 2006. In 2010, he co-founded Soen with bassist Steve Di Giorgio, creating a new vehicle for his progressive vision. López\'s drumming emphasizes feel and musicality over pure technicality, making him one of the most tasteful drummers in progressive metal.',
    kitOverview: 'Martin Lopez plays a Noble & Cooley Walnut drum kit — a boutique, hand-built setup that reflects the tasteful, jazz-inflected approach he brought to progressive death metal across Opeth albums like "Blackwater Park," "Deliverance," and "Ghost Reveries." At the center of the Martin Lopez drum set is a Noble & Cooley Solid Shell 14x6" maple snare, prized for a warm, articulate crack that lets his ghost notes and dynamic touches cut through dense, downtuned guitar work without ever sounding harsh.\n\nZildjian K Dark Series cymbals round out the Martin Lopez drum kit: 14" K Dark Thin Hi-Hats for feathery, controlled patterns; 18" and 20" K Dark Medium Thin Crashes for expressive, musical accents; a 22" K Dark Light Ride for shimmering wash on Soen\'s more atmospheric passages; and an 18" K China for darker punctuation. An Axis Percussion double pedal supplies fast, reliable double-bass response, while a DW 9100 throne keeps him comfortable through Opeth\'s and Soen\'s demanding live sets.\n\nVic Firth American Classic 5A sticks and Remo heads complete the rig — a lighter, more nuanced pairing than the heavy-hitter setups common in extreme metal, matching Lopez\'s reputation for feel and musicality over raw power. The Martin Lopez drum set has remained tied to this Noble & Cooley/Zildjian configuration since he co-founded Soen with bassist Steve Di Giorgio in 2010, following his health-related departure from Opeth in 2006.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Martin_Lopez',
      'https://www.discogs.com/artist/276715-Martin-Lopez',
      'https://www.allmusic.com/artist/martin-lpez-mn0000375628'
    ],
    gear: {
      drums: 'Noble & Cooley Walnut',
      snare: 'Noble & Cooley Solid Shell 14x6" Maple',
      cymbals: 'Zildjian K Dark Series (14" K Dark Thin Hi-Hats, 18" & 20" K Dark Medium Thin Crashes, 22" K Dark Light Ride, 18" K China)',
      hardware: 'Axis Percussion Double Pedal, DW 9100 Throne',
      sticks: 'Vic Firth American Classic 5A',
      heads: 'Remo',
      verified: true,
      verifiedAt: '2026-02-03',
      sources: ['https://en.wikipedia.org/wiki/Martin_Lopez', 'https://zildjian.com/artists']
    },
    photos: [
      '/images/drummers/martin-lopez.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/2/2c/Soen_%40_Euroblast_Festival_2018-10-06_030.jpg
    ],
    endorsements: [
      { name: 'Noble & Cooley Drums', url: 'https://www.noblecooley.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Axis Percussion', url: 'https://www.axispercussion.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Ex-Opeth Drummer Performance', youtubeId: '2zRdhNGyRsc', year: 2016 },
      { title: 'Deliverance Outro - Drum Performance', youtubeId: 'kI8w_r9mvBw', year: 2015 },
      { title: 'Ghost of Perdition - Drum Performance', youtubeId: 'wuIt-kMFi60', year: 2018 }
    ],
    quotes: [
      { text: "Less is more. The spaces between the notes are just as important as the notes themselves.", source: "Modern Drummer Magazine", year: 2014 },
      { text: "Playing with Opeth taught me that heavy music can be beautiful and subtle at the same time.", source: "Drumeo Interview", year: 2019 }
    ]
  },
  {
    id: 39,
    name: 'Travis Orbin',
    band: 'Darkest Hour / ex-Periphery',
    bands: [
      { name: 'Darkest Hour', period: '2017–present', current: true },
      { name: 'Periphery', period: '2005–2012', current: false }
    ],
    genre: 'Thrash Metal / Progressive Metal / Djent',
    country: 'USA',
    image: '/images/drummers/travis-orbin.webp',
    bio: 'Travis Orbin, born July 5, 1985, in Baltimore, Maryland, is an American drummer known for his technical, polyrhythmic playing. He was Periphery\'s drummer from around 2006 to February 2009, during the band\'s early, pre-recording years, and left before the group wrote or recorded its self-titled debut album (2010) — he does not perform on any Periphery release; Matt Halpern has recorded every one since. Orbin has since built his reputation through session work, stints with Sky Harbor and Darkest Hour, and widely viewed "Travis Orbin Drum" YouTube playthroughs. His influences include Gene Hoglan, Tomas Haake, and Matt Garstka.',
    kitOverview: 'Travis Orbin\'s drum kit is built around SJC Custom Drums, the setup behind the complex, trigger-augmented polyrhythmic playing he\'s carried through Darkest Hour, Sky Harbor, and his solo playthrough and session work. The centerpiece of the Travis Orbin drum kit is an SJC Custom 14x6.5" Maple snare, delivering the crisp, controlled crack his precise, linear patterns require. A DW 9000 Series Double Pedal handles his fast, articulate double bass work, while a Roland SPD-SX Sampling Pad integrates electronic triggers into his acoustic setup, and a DW 9100 Throne rounds out the hardware.\n\nZildjian K Custom Series cymbals shape the Travis Orbin drum set\'s tone: 14" K Custom Dark Hi-Hats for a controlled, nuanced chick, 18" and 19" K Custom Dark Crashes for dark, complex accents, a 21" K Custom Ride for defined rhythmic clarity, and an 18" K Custom China for sharp punctuation on his most technical passages. Vic Firth American Classic 5B sticks and Evans drumheads complete the rig. This configuration is verified via SJC Drums\' and Zildjian\'s official artist rosters.',
    sameAs: [
      'https://www.instagram.com/travisorbin/',
      'https://www.youtube.com/@TravisOrbinDrum',
      'https://www.discogs.com/artist/1805694-Travis-Orbin'
    ],
    gear: {
      drums: 'SJC Custom Drums',
      snare: 'SJC Custom 14x6.5" Maple',
      cymbals: 'Zildjian K Custom Series (14" K Custom Dark Hi-Hats, 18" & 19" K Custom Dark Crashes, 21" K Custom Ride, 18" K Custom China)',
      hardware: 'DW 9000 Series Double Pedal, Roland SPD-SX Sampling Pad, DW 9100 Throne',
      sticks: 'Vic Firth American Classic 5B',
      heads: 'Evans',
      verified: true,
      verifiedAt: '2026-02-03',
      sources: ['https://sjcdrums.com/pages/artists', 'https://zildjian.com/artists']
    },
    photos: [
      '/images/drummers/travis-orbin.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/3/3e/Darkest_Hour_%282%29.jpg
    ],
    endorsements: [
      { name: 'SJC Custom Drums', url: 'https://www.sjcdrums.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' },
      { name: 'Roland Electronics', url: 'https://www.roland.com' },
      { name: 'DW Hardware', url: 'https://www.dwdrums.com' }
    ],
    videos: [
      { title: 'Zyglrox - Periphery Playalong', youtubeId: 'iUexj385fxQ', year: 2017 },
      { title: 'Totla Mad - Periphery Playalong', youtubeId: 't15pif66cUw', year: 2017 }
    ]
  },
  {
    id: 36,
    name: 'Ryan Van Poederooyen',
    band: 'Devin Townsend Project',
    bands: [
      { name: 'Devin Townsend Project', period: '2009–2018', current: false }
    ],
    genre: 'Progressive Metal / Extreme Metal',
    country: 'Canada',
    image: '/images/drummers/ryan-van-poederooyen.webp',
    bio: 'Ryan Van Poederooyen is a Canadian drummer best known for his longtime collaboration with Devin Townsend in the Devin Townsend Band and Devin Townsend Project. Based in Vancouver, British Columbia, Van Poederooyen\'s powerful yet dynamic drumming style has been central to Townsend\'s music since the early 2000s. His ability to navigate Townsend\'s complex, genre-defying compositions—from ambient passages to crushing metal sections—showcases his versatility. Key albums include "Accelerated Evolution," "Synchestra," "Addicted," "Deconstruction," and "Transcendence." Van Poederooyen combines heavy metal power with prog-rock finesse, featuring creative tom patterns, tasteful cymbal work, and thunderous double bass. He has also worked as a session drummer and drum teacher in Vancouver.',
    kitOverview: 'In September 2020, Ryan Van Poederooyen listed his live rig for Riff Relevant as a Sonor SQ2 kit: two 22x18 bass drums, toms in 8x8, 10x8, 12x8, 14x14 and 16x16, and two 14x6 snares, an SQ2 Maple and a Sonor Artist Bronze. He called the Artist Bronze the most important piece of the setup, and said he uses the same gear in the studio as on stage.\n\nThe cymbals are Sabian: 14" HHX Evolution hats, 18" and 20" HHX Xplosion crashes, 18" HHX Xtreme and O-Zone crashes, a 21" HH Custom Power Bell Ride, a 21" AA Holy China and a 19" Paragon Chinese, with HHX Evolution splashes and HH Radia cup chimes. He plays Trick Pro 1-V Bigfoot pedals and Regal Tip 2BX sticks, with Evans ST Dry, EMAD2 and G2 Clear heads. Sonor 600 Series stands and boom arms sit on a customized Pearl DR-503C rack. The interview does not date his move to Sonor, and nothing here documents his rig after 2020.',
    sameAs: [
      'https://www.instagram.com/ryanvanp/',
      'https://www.discogs.com/artist/407628-Ryan-Van-Poederooyen'
    ],
    gear: {
      drums: 'Sonor SQ2 (two 22x18 bass drums; toms 8x8, 10x8, 12x8, 14x14, 16x16) — 2020 live and studio kit',
      snare: 'Sonor Artist Bronze 14x6 and Sonor SQ2 Maple 14x6',
      cymbals: 'Sabian HHX, HH & AA (14" HHX Evolution Hats, 18" & 20" HHX Xplosion Crashes, 18" HHX Xtreme Crash, 18" HHX O-Zone Crash, 21" HH Custom Power Bell Ride, 21" AA Holy China, 19" Paragon Chinese)',
      hardware: 'Trick Pro 1-V Bigfoot pedals, Sonor 600 Series stands, customized Pearl DR-503C rack',
      sticks: 'Regal Tip Imonolith/RVP 2BX',
      heads: 'Evans (ST Dry snare, EMAD2 bass drums, G2 Clear toms)',
      verified: true,
      notes: 'Rig as itemised by Van Poederooyen himself in a Riff Relevant interview published September 9, 2020; he said he uses the same gear in the studio. The year he moved to Sonor is not documented, and no later rig has been verified.',
      sources: ['https://www.riffrelevant.com/2020/09/09/gear-assembly-series-19-imonolith-dtp-ryan-van-poederooyen/']
    },
    photos: [
      '/images/drummers/ryan-van-poederooyen.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/e/e1/Devin_Townsend_Project_%E2%80%93_Wacken_Open_Air_2014_03.jpg
    ],
    endorsements: [
      { name: 'Sonor Drums', url: 'https://www.sonor.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Regal Tip Drumsticks', url: 'https://regaltip.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' },
      { name: 'Trick Drums', url: 'https://trickdrums.com' }
    ],
    videos: [
      { title: 'Regulator - Barcelona Drum Cam', youtubeId: 'M2wHrzRkq5U', year: 2017 },
      { title: 'Higher - Dallas Drum Cam', youtubeId: 'S7auRW4YsLc', year: 2016 }
    ],
    quotes: [
      { text: "Working with Devin is never boring. Every album is a completely different challenge.", source: "Modern Drummer Magazine", year: 2015 },
      { text: "I try to approach each song as a unique puzzle. What does the music need from me?", source: "Canadian Musician", year: 2018 }
    ]
  },
  {
    id: 41,
    name: 'Nicko McBrain',
    band: 'Iron Maiden',
    bands: [
      { name: 'Iron Maiden', period: '1982–present', current: true, notes: 'Official/studio member; retired from touring in December 2024 after a 2023 stroke' }
    ],
    genre: 'Heavy Metal / NWOBHM',
    country: 'UK',
    image: '/images/drummers/nicko-mcbrain.webp',
    bio: 'Nicko McBrain (born Michael Henry McBrain in 1952) is an English drummer best known as the longtime drummer of Iron Maiden since 1982. With his distinctive galloping style, intricate hi-hat work, and powerful single bass drum technique, Nicko has been instrumental in defining Iron Maiden\'s signature sound. He retired from touring in December 2024 following a 2023 stroke but remains an official/studio member; Simon Dawson has served as touring drummer since 2025. Before joining Maiden, he played with Trust and Pat Travers Band. His drumming on classic albums like "Powerslave," "Somewhere in Time," and "Seventh Son of a Seventh Son" showcases his ability to combine speed, precision, and musicality. Notable for refusing to use a double bass pedal, Nicko achieves remarkable speed with a single pedal technique.',
    kitOverview: 'Nicko McBrain’s 2023 Iron Maiden touring kit paired a British Drum Co. Icarus with a black Talisman snare. Eight rack toms and an 18-inch floor tom gave him nine pitches to work with before he reached the single 24-inch bass drum. A DW 9000 single pedal handled the kick.\n\nFor The Future Past tour he used Code drumheads, including custom snare and tom heads. His Paiste setup included a 22-inch Powerslave ride, 15-inch hi-hats, a 13-inch Heavy Bell and a 22-inch Heavy China. The aged finish on the cymbals echoed the copper finish of the kit hardware.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Nicko_McBrain',
      'https://www.instagram.com/nicaboricua/',
      'https://www.discogs.com/artist/252907-Nicko-McBrain',
      'https://www.allmusic.com/artist/nicko-mcbrain-mn0000850059'
    ],
    gear: {
      drums: 'British Drum Co. Icarus (2023 tour)',
      snare: 'British Drum Co. Talisman',
      cymbals: 'Paiste Signature, RUDE and 602 with 22″ Powerslave ride',
      hardware: 'DW 9000 single pedal and two-leg hi-hat stand',
      sticks: 'Vic Firth Nicko McBrain Boomer',
      heads: 'Code drumheads',
      verified: true,
      sources: ['https://www.drummingnewsnetwork.com/drumming-news-network-takes-a-closer-look-at-nicko-mcbrains-set-for-iron-maidens-2023-the-future-past-tour/', 'https://drummersreview.com/news/code-drum-heads-sign-nicko-mcbrain/', 'https://www.britishdrumco.com/artists/nicko-mcbrain', 'https://www.paiste.com/en/musicians/nicko-mcbrain']
    },
    photos: [
      '/images/drummers/nicko-mcbrain.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/a/a9/Nicko_McBrain_2.jpg
    ],
    endorsements: [
      { name: 'British Drum Co.', url: 'https://www.britishdrumco.com/artists/nicko-mcbrain' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Code Drum Heads', url: 'https://www.codedrumheads.co.uk/' }
    ],
    videos: [
      { title: 'Iron Maiden - The Trooper (Official Video)', youtubeId: 'X4bgXH3sJ2Q', year: 2015 },
      { title: 'Iron Maiden - Aces High (Official Video)', youtubeId: 'Xg9aQvjMS60', year: 2015 }
    ],
    quotes: [
      { text: "I've never needed a double bass pedal. One foot is enough if you practice hard.", source: "Modern Drummer", year: 2010 },
      { text: "Iron Maiden is like a family. We've been through everything together.", source: "Classic Rock Magazine", year: 2015 }
    ]
  },
  {
    id: 42,
    name: 'Scott Travis',
    band: 'Judas Priest',
    bands: [
      { name: 'Judas Priest', period: '1989–present', current: true }
    ],
    genre: 'Heavy Metal / Thrash Metal',
    country: 'USA',
    image: '/images/drummers/scott-travis.webp',
    bio: 'Scott Travis (born 1961) is an American drummer who has been the drummer for Judas Priest since 1989. Known for bringing a double bass-driven, thrash-influenced style to the band, Travis revitalized Priest\'s sound starting with the landmark album "Painkiller." His technical precision, powerful double bass work, and ability to play complex patterns at high speeds have made him one of the most respected drummers in heavy metal. Before joining Priest, he played with Racer X alongside Paul Gilbert. Travis has also played with Dio\'s touring band and various other metal projects.',
    kitOverview: 'Scott Travis plays a ddrum Dominion Series drum kit with Paiste RUDE and 2002 Series cymbals — the setup he\'s used since 2018\'s "Firepower," the latest configuration in a Judas Priest tenure that began with a Tama Artstar II on the landmark Painkiller album in 1990. The Scott Travis drum kit centers on a ddrum Scott Travis Signature 14×6.5" snare — a purpose-built shell designed for the explosive crack that cuts through Judas Priest\'s dual-guitar attack. A DW 9000 Series Double Pedal drives Travis\'s formidable double bass technique, mounted in a Gibraltar Rack System for consistent positioning across world arena tours.\n\nPaiste RUDE Series cymbals round out the Scott Travis drum set: 14" RUDE Hi-Hats for aggressive, cutting hi-hat articulation; 18" and 19" RUDE Crashes for explosive, high-volume accents; a 22" RUDE Power Ride for powerful rhythmic definition over Judas Priest\'s dense arrangements; and an 18" RUDE China for brutal, trashy impact on the most intense sections of Painkiller and Firepower. Vic Firth American Classic 5B sticks and Remo drumheads complete the drum kit. For the full breakdown, see the [Painkiller drum setup](/articles/painkiller-drum-setup).',
    sameAs: [
      'https://en.wikipedia.org/wiki/Scott_Travis',
      'https://www.discogs.com/artist/281411-Scott-Travis',
      'https://www.allmusic.com/artist/scott-travis-mn0000317825'
    ],
    gear: {
      drums: 'ddrum Dominion Series',
      snare: 'ddrum Scott Travis Signature 14x6.5"',
      cymbals: 'Paiste RUDE & 2002 Series (14" RUDE Hi-Hats, 18" & 19" RUDE Crashes, 22" RUDE Power Ride, 18" RUDE China)',
      hardware: 'DW 9000 Series Double Pedal, Gibraltar Rack System',
      sticks: 'Vic Firth American Classic 5B',
      heads: 'Remo',
      verified: true,
      sources: ['https://www.paiste.com/en/musicians/scott-travis']
    },
    photos: [
      '/images/drummers/scott-travis.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/3/32/Scott_Travis2005.jpg
    ],
    endorsements: [
      { name: 'ddrum Drums', url: 'https://www.ddrum.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [],
    quotes: [
      { text: "Painkiller was a turning point for the band and for me. We pushed each other to new limits.", source: "Drum! Magazine", year: 2012 },
      { text: "Speed is nothing without control. You have to master both.", source: "Modern Drummer", year: 2018 }
    ]
  },
  {
    id: 43,
    name: 'Mikkey Dee',
    band: 'Scorpions / Motörhead',
    bands: [
      { name: 'Scorpions', period: '2016–present', current: true },
      { name: 'Motörhead', period: '1992–2015', current: false },
      { name: 'King Diamond', period: '1985–1989', current: false }
    ],
    genre: 'Heavy Metal / Hard Rock',
    country: 'Sweden',
    image: '/images/drummers/mikkey-dee.webp',
    bio: 'Mikkey Dee (born Micael Kiriakos Delaoglou in 1963) is a Swedish drummer best known for his work with Motörhead (1992-2015) and currently with Scorpions (since 2016). Before Motörhead, he played with King Diamond and Don Dokken. His powerful, hard-hitting style and incredible stamina made him the perfect drummer for Lemmy Kilmister\'s relentless rock \'n\' roll machine. After Lemmy\'s death, Mikkey joined Scorpions, bringing his thunderous drumming to classic rock anthems. Known for his aggressive approach and incredible live performances, Mikkey is one of the most respected drummers in hard rock and metal.',
    kitOverview: 'Mikkey Dee plays a Sonor SQ2 drum kit — a birch-shell custom-build platform prized for its punchy low end and fast attack, qualities that carried him through decades of Motörhead\'s breakneck rock \'n\' roll and now anchor Scorpions\' arena-sized classics. At the center of the Mikkey Dee drum set is his own Sonor signature 14x7.25" birch snare, a deep, thick-shelled model built to cut through Lemmy Kilmister\'s wall of bass on anthems like "Ace of Spades" without ever sounding thin live.\n\nPaiste Signature cymbals round out the Mikkey Dee drum kit: a 14" Sound Edge Hi-Hats for tight, driving eighth-note patterns; 19" and 20" Power Crashes for the big accents his hard-rock phrasing demands; a 22" Power Ride for steady time-keeping through extended Scorpions sets; and an 18" Heavy China for explosive crash-china flourishes. A DW 5000 Series pedal gives him the stamina to power through Motörhead-style relentless quarter-note kick patterns night after night, while Wincent\'s Mikkey Dee signature sticks — sized for maximum impact — and Evans heads complete a setup engineered purely for hard-hitting, high-volume rock drumming.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Mikkey_Dee',
      'https://www.instagram.com/theofficialmikkeydee/',
      'https://www.discogs.com/artist/259028-Mikkey-Dee',
      'https://www.allmusic.com/artist/mikkey-dee-mn0000846668'
    ],
    gear: {
      drums: 'Sonor SQ2',
      snare: 'Sonor Mikkey Dee Signature 14x7.25" Birch',
      cymbals: 'Paiste Signature Series (14" Sound Edge Hi-Hats, 19" & 20" Power Crashes, 22" Power Ride, 18" Heavy China)',
      hardware: 'DW 5000 Series Pedal, Sonor Hardware',
      sticks: 'Wincent Mikkey Dee Signature (W-MDS)',
      heads: 'Evans',
      verified: true,
      sources: ['https://www.sonor.com/drums/artists/artists-detail/mikkey-dee', 'https://www.paiste.com/en/musicians/mikkey-dee', 'https://www.moderndrummer.com/article/mikkey-dees-scorpions-2022-vegas-residency-kit/']
    },
    photos: [
      '/images/drummers/mikkey-dee.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/b/bb/Mikkey_Dee_%28PK%29_%E2%80%93_Wacken_Open_Air_2015_02.jpg
    ],
    endorsements: [
      { name: 'Sonor Drums', url: 'https://www.sonor.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'Wincent Drumsticks', url: 'https://wincentdrumsticks.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [],
    quotes: [
      { text: "Playing with Lemmy was like being in a hurricane every night. Pure adrenaline.", source: "Rhythm Magazine", year: 2016 },
      { text: "I hit hard because that's what rock and roll demands. No holding back.", source: "Modern Drummer", year: 2012 }
    ]
  },
  {
    id: 44,
    name: 'Derek Roddy',
    band: 'Hate Eternal / Nile',
    bands: [
      { name: 'Hate Eternal', period: '2000–2006', current: false },
      { name: 'Nile', period: '2000', current: false },
      { name: 'Malevolent Creation', period: 'In Cold Blood era (album released 1997)', current: false }
    ],
    genre: 'Death Metal / Technical Death Metal',
    country: 'USA',
    image: '/images/drummers/derek-roddy.webp',
    bio: 'Derek Roddy (born 1972) is an American drummer renowned for his extreme speed, technical proficiency, and endurance. He is considered one of the pioneers of modern extreme metal drumming. Roddy has performed with Hate Eternal, Nile, Aurora Borealis, Council of the Fallen, and Serpents Rise. His blast beats, one-footed bass drum techniques, and overall precision have influenced countless metal drummers. Beyond performing, Derek is a respected educator, having written instructional books and produced educational DVDs on extreme metal drumming techniques.',
    kitOverview: "For Faced With Strife on Serpents Rise 2 (2012), Derek Roddy used DW Collector’s drums with 20 × 16-inch kicks and five toms ranging from 8 to 16 inches. He paired a 14 × 6-inch bronze snare with a 12 × 5-inch auxiliary snare and played a 21-inch Meinl Serpents ride.\n\nRoddy described a shortcut in the studio. He sampled his own kick and recorded that sound through an Alesis DM Pro while tracking, saving a separate sampling step later.",
    kitEvidence: {
      heading: "Inside the Faced With Strife recording",
      title: "Derek Roddy Drum Kit & Gear Setup — Extreme Metal Drummer | MetalForge",
      description: "Derek Roddy recorded Faced With Strife with DW Collector’s drums, two snares and a Meinl Serpents ride. See the sizes and how he captured the kick sound.",
      sources: [
        { label: "Sick Drummer · Roddy on tracking Faced With Strife", url: "https://sickdrummermagazine.com/news/isolating-the-throne-raw-drum-tracks/derek-roddy-serpents-rise-2-faced-with-strife-isolating-the-throne/" },
      ],
    },
    sameAs: [
      'https://en.wikipedia.org/wiki/Derek_Roddy',
      'https://www.instagram.com/derekroddy/',
      'https://www.discogs.com/artist/344700-Derek-Roddy',
      'https://www.allmusic.com/artist/derek-roddy-mn0000251988'
    ],
    gear: {
      drums: 'Tama Starclassic Bubinga',
      snare: 'Tama SLP Black Brass 14x6.5"',
      cymbals: 'Meinl Byzance & Mb20 Series (14" Byzance Heavy Hi-Hats, 18" & 19" Mb20 Heavy Crashes, 21" Mb20 Heavy Ride, 18" Byzance China)',
      hardware: 'Tama Speed Cobra 910 Double Pedal',
      sticks: 'Vater 5B',
      heads: 'Evans',
      verified: true,
      sources: ['https://www.tama.com/usa/artists/', 'https://meinlcymbals.com/en/artists']
    },
    photos: [
      '/images/drummers/derek-roddy.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/d/d7/Derek_Roddy_2003_%28cropped%29.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Meinl Cymbals', url: 'https://meinlcymbals.com' },
      { name: 'Vater Drumsticks', url: 'https://www.vater.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Meeting Erik Rutan - Hate Eternal Interview', youtubeId: 'GHFCf9o3Iy0', year: 2020 },
      { title: 'NAMM Drum Solo', youtubeId: 'hwxjX7-_LJ8', year: 2015 },
      { title: 'Black Seeds of Vengeance - Drum Fill', youtubeId: 'qF-CII9A-Mo', year: 2019 }
    ],
    quotes: [
      { text: "Speed means nothing without control and musicality. Anyone can play fast, but can you play music?", source: "Sick Drummer Magazine", year: 2008 },
      { text: "I developed my one-foot technique because I wanted to prove that triggers aren't necessary.", source: "Modern Drummer", year: 2011 }
    ]
  },
  {
    id: 45,
    name: 'Dirk Verbeuren',
    band: 'Megadeth',
    bands: [
      { name: 'Megadeth', period: '2016–present', current: true },
      { name: 'Soilwork', period: '2004–2016', current: false }
    ],
    genre: 'Thrash Metal / Melodic Death Metal',
    country: 'Belgium',
    image: '/images/drummers/dirk-verbeuren.webp',
    bio: 'Dirk Verbeuren (born 1975) is a Belgian drummer who has been the drummer for Megadeth since 2016. Before joining Megadeth, he was best known for his work with Swedish melodic death metal band Soilwork from 2004 to 2016. His precise, powerful playing combines European metal sensibilities with American thrash aggression. Verbeuren\'s technical abilities, double bass precision, and dynamic range have been praised by critics and fans alike. He has also performed with Devin Townsend, Scarve, and various other metal projects.',
    kitOverview: 'Dirk Verbeuren plays a Tama Starclassic Maple drum kit — an all-maple shell configuration chosen for the deep, punchy low end and articulate attack needed to anchor Megadeth\'s thrash riffing while still translating the melodic death metal groove he built over twelve years with Soilwork. The heart of the Dirk Verbeuren drum set is a Tama S.L.P. Dynamic Bronze 14x5.5" snare, a warm, cutting bronze shell that gives tracks like "Tornado of Souls" and "The Conjuring" their sharp backbeat live.\n\nMeinl Byzance Brilliant and Classics Custom Dark cymbals shape the tonal palette of the Dirk Verbeuren drum kit: a 14" Byzance Brilliant Hi-Hat for crisp, controlled chops during rapid thrash picking patterns; 18", 19", 20", and 21" Classics Custom Dark Crashes stacked for layered accents; a 22" Byzance Brilliant Ride for definition through Megadeth\'s technical arrangements; and an 18" Byzance Brilliant China for abrupt punctuation. Tama Speed Cobra 910 double pedals deliver the fast, even double-bass runs heard throughout his Soilwork catalog and Megadeth\'s The Sick, the Dying... and the Dead! era, while Tama O-DVM2 Dirk Verbeuren Signature sticks and Evans heads complete a setup built for both precision and power.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Dirk_Verbeuren',
      'https://www.instagram.com/dirkverbeuren/',
      'https://www.discogs.com/artist/481456-Dirk-Verbeuren',
      'https://www.allmusic.com/artist/dirk-verbeuren-mn0000591637'
    ],
    gear: {
      drums: 'Tama Starclassic Maple',
      snare: 'Tama S.L.P. Dynamic Bronze 14x5.5"',
      cymbals: 'Meinl Byzance Brilliant & Classics Custom Dark Series (14" Byzance Brilliant Hi-Hat, 18"-21" Classics Custom Dark Crashes, 22" Byzance Brilliant Ride, 18" Byzance Brilliant China)',
      hardware: 'Tama Speed Cobra 910 Double Pedal, Tama Iron Cobra Hi-Hat Stand',
      sticks: 'Tama O-DVM2 Dirk Verbeuren Signature',
      heads: 'Evans',
      verified: true,
      sources: ['https://www.tama.com/usa/artists/', 'https://meinlcymbals.com/en/artists/dirk-verbeuren-a124800.html', 'https://www.moderndrummer.com/article/dirk-verbeurens-megadeth-touring-kit/']
    },
    photos: [
      '/images/drummers/dirk-verbeuren.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/e/e0/Megadeth_-_Wacken_Open_Air_2023_01_%28cropped%29.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Meinl Cymbals', url: 'https://www.meinlcymbals.com' },
      { name: 'Promark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Mechanix - Drum Playthrough', youtubeId: 'E2AZrt_qFEU', year: 2021 },
      { title: 'The Conjuring - Drum Playthrough', youtubeId: 'kSfJgLDlrIM', year: 2020 },
      { title: 'Tornado of Souls - Live Drum Cam', youtubeId: 'oMvDuxAQNOY', year: 2023 }
    ],
    quotes: [
      { text: "Joining Megadeth was a dream come true. These songs are part of metal history.", source: "Modern Drummer", year: 2017 },
      { text: "Precision and power must work together. One without the other is incomplete.", source: "Drumeo", year: 2019 }
    ]
  },
  {
    id: 46,
    name: 'Frost',
    band: 'Satyricon / 1349',
    bands: [
      { name: 'Satyricon', period: '1993–present', current: true },
      { name: '1349', period: '2001–present', current: true }
    ],
    genre: 'Black Metal',
    country: 'Norway',
    image: '/images/drummers/frost.webp',
    bio: 'Kjetil-Vidar Haraldstad (born 1973), known professionally as Frost, is a Norwegian drummer and a central figure in the Scandinavian black metal scene. He is the drummer for Satyricon since 1993 and joined 1349 around 2000, becoming a full member by 2003. Known for his incredible speed, precision, and stamina, Frost is considered one of the greatest extreme metal drummers. His blast beats and hyperspeed drumming have set the standard for black metal percussion. Despite the raw nature of black metal, Frost brings a high level of technicality and discipline to his performances.',
    kitOverview: 'Frost plays a Tama Starclassic Bubinga drum kit in Piano Black finish — a dense-shell platform selected for its focused, articulate attack at the extreme blast beat tempos that define Satyricon\'s Nordic black metal sound. As Satyricon\'s drummer since 1993 and a member of 1349 since joining around 2000, Frost has built one of black metal\'s most distinctive drum sets around a Tama Starclassic Bubinga 14x5.5" snare with a dry, cutting crack. The Tama is not the kit of his early records: Frost told RMP Magazine in 2016 that his old Pearl had belonged to Mayhem\'s Hellhammer, that he bought it when Hellhammer changed kits in 1993, and that he had used it on many recordings, including the latest Satyricon album at that point.\n\nZildjian A Series cymbals define the tonal character of the Frost drum kit: 14" A Custom Hi-Hats for fast, controlled hi-hat articulation during relentless blast beat passages; 16", 17", and 18" A Custom Crashes for explosive accents; a 22" A Custom Ride for dark rhythmic definition; and an 18" A China for brutal black metal punctuation. Tama Iron Cobra Power Glide and Lever Glide hardware drives Frost\'s precise, powerful kick and hi-hat work. Vic Firth American Classic Extreme 5B sticks and Remo drumheads complete the Frost drum set — a configuration built for the sustained physical demands of Satyricon and 1349\'s uncompromising live performances.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Frost_(musician)',
      'https://www.discogs.com/artist/297893-Frost-6',
      'https://www.allmusic.com/artist/frost-mn0001573890'
    ],
    gear: {
      drums: 'Tama Starclassic Bubinga',
      snare: 'Tama Starclassic Bubinga 14x5.5"',
      cymbals: 'Zildjian A Series',
      hardware: 'Tama Iron Cobra Power Glide Pedal, Tama Iron Cobra Lever Glide Hi-Hat Stand',
      sticks: 'Vic Firth American Classic Extreme 5B',
      heads: 'Remo',
      verified: true,
      sources: ['https://www.tama.com/usa/artists/detail/945.html', 'https://zildjian.com/blogs/artist/kjetil-haraldstad', 'https://rock-metal-punk.org/satyricon/']
    },
    photos: [
      '/images/drummers/frost.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/4/4c/Satyricon%2C_Tons_of_Rock%2C_Oslo_Norway_%2853845732674%29_%28cropped%29.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Satyricon Drumming', youtubeId: 'ZqC73hT5nWQ', year: 2020 },
      { title: 'Forhekset - Live Poland (Drum Cam)', youtubeId: 'tbxS-cpQ6Aw', year: 2025 },
      { title: 'The Pentagram Burns - Live Drum Cam', youtubeId: 'wR9fpU2_yeo', year: 2025 }
    ],
    quotes: [
      { text: "Black metal drumming is about channeling darkness and aggression through precision.", source: "Decibel Magazine", year: 2010 },
      { text: "Physical endurance is crucial. You cannot fake your way through a 90-minute set of blast beats.", source: "Metal Hammer", year: 2018 }
    ]
  },
  {
    id: 47,
    name: 'Gavin Harrison',
    band: 'Porcupine Tree / King Crimson',
    bands: [
      { name: 'Porcupine Tree', period: '2002–2010, 2021–present', current: true },
      { name: 'King Crimson', period: '2007–2021', current: false },
      { name: 'The Pineapple Thief', period: '2016–present', current: true }
    ],
    genre: 'Progressive Metal / Progressive Rock',
    country: 'UK',
    image: '/images/drummers/gavin-harrison.webp',
    bio: 'Gavin Harrison (born 1963) is an English drummer widely regarded as one of the finest drummers in progressive music. He is best known for his work with Porcupine Tree (2002-2010, 2021-present), King Crimson (2007–2021), and The Pineapple Thief (2016-present). His intricate, polyrhythmic approach, ghost note mastery, and ability to play complex odd-time signatures with musicality have earned him numerous awards and accolades. Harrison has won multiple awards from Modern Drummer magazine and is considered a major influence on progressive rock and metal drummers worldwide.',
    kitOverview: 'Gavin Harrison plays a Sonor SQ2 Series drum kit — a fully customizable German-built platform chosen for the warm, controlled resonance that suits the odd-time signatures and dynamic shading central to Porcupine Tree and King Crimson\'s progressive material. Distinctively, the Gavin Harrison drum set features two signature Sonor snares in rotation, a 12x5" and a 14x5.25", letting him switch between a tighter, higher-pitched crack for intricate ghost-note passages and a fuller backbeat for King Crimson\'s heavier sections.\n\nZildjian\'s artist page lists the Gavin Harrison cymbal setup, left to right, as five custom bells from 7" to 4.5", 14" K Session Hi-Hats, a 20" Sweet Crash, a 17" A Crash, a 22" K Dry Ride, a 12" Oriental Trash China, a 19" Sweet Crash and a 22" Swish Knocker. The pedal, hardware and head details come from Harrison\'s own walk-through of his 2018 King Crimson tour kit: Tama Speed Cobra pedals, Gibraltar hardware, Remo Vintage Emperor heads on the first three toms, regular Emperors on the floor toms and a Remo Powerstroke 3 on the bass drum, played with his Vic Firth signature sticks. In that same 2018 walk-through he also shows the electronics on the tour kit: a Nord Drum 3 pad with patches set up for certain parts of the songs, a Nord Drum 2 with its pad on the other side, and a Potter & Davis BC2 tactile monitoring system that the bass drum plugs into.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Gavin_Harrison',
      'https://www.instagram.com/gavinharrison_official/',
      'https://www.discogs.com/artist/258920-Gavin-Harrison',
      'https://www.allmusic.com/artist/gavin-harrison-mn0000180067'
    ],
    gear: {
      drums: 'Sonor SQ2 Series',
      snare: 'Sonor Gavin Harrison Signature 12x5" & 14x5.25"',
      cymbals: 'Zildjian (14" K Session Hi-Hats, 20" & 19" Sweet Crashes, 17" A Crash, 22" K Dry Ride, 12" Oriental Trash China, 22" Swish Knocker, five custom bells 7"–4.5")',
      hardware: 'Tama Speed Cobra pedals, Gibraltar hardware (2018 King Crimson tour kit)',
      sticks: 'Vic Firth Gavin Harrison Signature',
      heads: 'Remo (Vintage Emperor on rack toms, Emperor on floor toms, Powerstroke 3 on bass drum — 2018 King Crimson tour kit)',
      verified: true,
      verifiedAt: '2026-12-16',
      sources: [
        'https://zildjian.com/blogs/artist/gavin-harrison',
        'https://en.beatit.tv/gavin-harrisons-king-crimson-2018-world-tour-drum-kit/',
        'https://www.sonor.com/drums/artists/artists-detail/gavin-harrison',
        'https://vicfirth.com/blogs/artist/gavin-harrison-vf'
      ]
    },
    photos: [
      '/images/drummers/gavin-harrison.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/4/49/Gavin_Harrison_Drum_Clinic_2011.jpg
    ],
    endorsements: [
      { name: 'Sonor Drums', url: 'https://www.sonor.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'White Mist - The Pineapple Thief', youtubeId: 'n7scYYsLdcM', year: 2021 },
      { title: 'Fill Decrypted - Breakdown', youtubeId: 'ymM8Xbb2D1c', year: 2023 }
    ],
    quotes: [
      { text: "Groove is everything. Without groove, all the chops in the world mean nothing.", source: "Modern Drummer", year: 2015 },
      { text: "I always approach the drums melodically. I try to make the drums sing.", source: "Drumeo Interview", year: 2019 }
    ]
  },
  {
    id: 48,
    name: 'Abe Cunningham',
    band: 'Deftones',
    bands: [
      { name: 'Deftones', period: '1988–present', current: true }
    ],
    genre: 'Alternative Metal / Nu Metal',
    country: 'USA',
    image: '/images/drummers/abe-cunningham.webp',
    bio: 'Abraham Joseph Cunningham (born 1973) is an American drummer and founding member of Deftones. His innovative style combines powerful, hard-hitting grooves with atmospheric, nuanced playing that perfectly complements Deftones\' unique blend of heavy and ambient music. Since the band\'s formation in 1988, Abe has been the rhythmic backbone behind albums like "White Pony," "Diamond Eyes," and "Koi No Yokan." His ability to shift between crushing heaviness and delicate dynamics has made him one of the most respected drummers in alternative metal.',
    kitOverview: 'Abe Cunningham plays a Tama Starclassic Bubinga drum kit in the Egyptian Night Mist finish, with Zildjian K Custom and A Custom cymbals — the hybrid setup he has used since returning to Zildjian in 2022 following the Ohms touring cycle. The snare matches the Starclassic Bubinga shell pack; Tama does not publicly document a separate snare model for his current rig. A Tama Iron Cobra Power Glide Twin Pedal (HP900PTW) and Iron Cobra Lever Glide Hi-Hat (HH905) anchor the drum set.\n\nZildjian cymbals define the Abe Cunningham drum kit\'s sonic character: 14" K Custom Hi-Hats for a dark, nuanced chick suited to Deftones\' atmospheric passages; 18" and 20" K Custom Crashes for the dynamic, full-bodied accents that shift between crushing and delicate; a 22" K Custom Ride for dark, controlled rhythmic definition; and a 19" A Custom China for aggressive punctuation on the most intense sections. Pro-Mark sticks and Remo drumheads complete the rig. For the full gear breakdown, see the [White Pony drum setup](/articles/white-pony-drum-setup).',
    sameAs: [
      'https://en.wikipedia.org/wiki/Abe_Cunningham',
      'https://www.instagram.com/abecunningham/',
      'https://www.discogs.com/artist/282498-Abe-Cunningham',
      'https://www.allmusic.com/artist/abe-cunningham-mn0000619687'
    ],
    gear: {
      drums: 'Tama Starclassic Bubinga (Egyptian Night Mist)',
      snare: 'Tama Starclassic matching snare (no separate model documented)',
      cymbals: 'Zildjian K Custom & A Custom Series (14" K Custom Hi-Hats, 18" & 20" K Custom Crashes, 22" K Custom Ride, 19" A Custom China)',
      hardware: 'Tama Iron Cobra Power Glide Twin Pedal (HP900PTW), Iron Cobra Lever Glide Hi-Hat (HH905)',
      sticks: 'Pro-Mark',
      heads: 'Remo (Powerstroke P3, Pinstripe, Ambassador)',
      verified: true,
      verifiedAt: '2026-08-20',
      sources: ['https://www.tama.com/usa/artists/detail/21.html', 'https://zildjian.com/artists']
    },
    photos: [
      '/images/drummers/abe-cunningham.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/f/fe/Deftones_-_Rock_am_Ring_2016_-2016156214257_2016-06-04_Rock_am_Ring_-_Sven_-_1D_X_-_0105_-_DV3P9764_mod.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com/usa/artists/detail/21.html' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Pro-Mark Sticks', url: 'https://www.promark.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Change (In the House of Flies) - Drum Performance', youtubeId: 'DmrnCwtdxzg', year: 2020 },
      { title: 'Back to School - Reading Festival (BBC)', youtubeId: 'RQsFyUZRZiA', year: 2011 },
      { title: 'Sound Legacy Interview & Performance', youtubeId: 'VH5F_9Y1CII', year: 2019 }
    ],
    quotes: [
      { text: "Dynamics are key. Knowing when not to play is just as important as knowing when to go all out.", source: "Modern Drummer", year: 2012 },
      { text: "Deftones has always been about creating atmosphere. The drums have to serve the song.", source: "Rhythm Magazine", year: 2016 }
    ]
  },
  {
    id: 49,
    name: 'Richard Christy',
    band: 'ex-Death / ex-Iced Earth / Charred Walls of the Damned',
    bands: [
      { name: 'Death', period: '1997–2001', current: false },
      { name: 'Iced Earth', period: '2003–2007', current: false },
      { name: 'Charred Walls of the Damned', period: '2009–present', current: true }
    ],
    genre: 'Death Metal / Thrash Metal',
    country: 'USA',
    image: '/images/drummers/richard-christy.webp',
    bio: 'Richard Allan Christy (born 1974) is an American drummer known for his work with Death (1997-2001), Iced Earth (2003-2007), and his own band Charred Walls of the Damned. He recorded two albums with Death: "The Sound of Perseverance" and the live album "Live in L.A." His work with Chuck Schuldiner showcased his incredible technical abilities and musicality. Christy is known for his speed, precision, and ability to play complex progressive death metal patterns. Beyond drumming, he is also known for his work on The Howard Stern Show as a staff member since 2004.',
    kitOverview: 'Richard Christy played a Pearl Masters Custom drum kit — a nine-piece Canadian Birds Eye Maple shell pack he used to record Death\'s technical, genre-defining swan song "The Sound of Perseverance" alongside Chuck Schuldiner. At the heart of the Richard Christy drum set is a Pearl Masters Custom 14x6.5" maple snare, warm enough to sit underneath Death\'s intricate, progressive arrangements while still delivering the crack needed for his rapid-fire blast beats and complex time-signature work.\n\nSabian AA/AAX Series cymbals define the voice of the Richard Christy drum kit: 14" AAX Stage Hi-Hats for tight control through odd-meter passages; 18" and 19" AAX X-Plosion Crashes for sharp, fast-decaying accents; and an 18" AAX Chinese cymbal for abrupt punctuation on technical fills. An Axis A Longboard double pedal gives Christy the speed and precision behind his double-bass patterns, a technique he carried from Death into Iced Earth and his own progressive death metal band, Charred Walls of the Damned.\n\nVic Firth American Classic 5A sticks and Evans drumheads round out the Richard Christy drum set — a comparatively lightweight, classic-diameter stick choice that favors the finesse and articulation his technical style demands. Christy\'s Pearl and Sabian setup has remained the backbone of his studio and live sound since his earliest recordings with Chuck Schuldiner.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Richard_Christy',
      'https://www.instagram.com/richardchristy29/',
      'https://www.discogs.com/artist/289058-Richard-Christy',
      'https://www.allmusic.com/artist/richard-christy-mn0000365476'
    ],
    gear: {
      drums: 'Pearl Masters Custom',
      snare: 'Pearl Masters Custom 14x6.5" Maple',
      cymbals: 'Sabian AA/AAX Series (14" AAX Stage Hi-Hats, 18" & 19" AAX X-Plosion Crashes, 18" AAX Chinese)',
      hardware: 'Axis A Longboard Double Pedal',
      sticks: 'Vic Firth American Classic 5A',
      heads: 'Evans',
      verified: true,
      sources: [
        'https://sickdrummermagazine.com/the-drummers/sick-drummer-hall-of-fame/richard-christy/',
        'https://sickdrummermagazine.com/the-drummers/sick-drummer-hall-of-fame/richard-christy-talks-all-about-death/',
        'https://sabian.com/artists'
      ]
    },
    photos: [
      '/images/drummers/richard-christy.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/8/8f/Sal%2C_Leyla_%26_Richard_Christy_%284902556102%29.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Death Drummer Discussion', youtubeId: '_UQqqJ8AHGM', year: 2022 },
      { title: 'Scavenger of Human Sorrow Drum Intro', youtubeId: 't9vOO6C3-ZU', year: 2020 }
    ],
    quotes: [
      { text: "Playing with Chuck Schuldiner was the greatest musical experience of my life.", source: "Metal Maniacs", year: 2002 },
      { text: "Death metal drumming is about controlled chaos. You have to be precise within the brutality.", source: "Sick Drummer Magazine", year: 2009 }
    ]
  },
  {
    id: 50,
    name: 'Aquiles Priester',
    band: 'Angra / W.A.S.P.',
    bands: [
      { name: 'Angra', period: '2001–2008', current: false },
      { name: 'W.A.S.P.', period: '2017–present', current: true }
    ],
    genre: 'Power Metal / Heavy Metal',
    country: 'Brazil',
    image: '/images/drummers/aquiles-priester.webp',
    bio: 'Aquiles Priester (born 1971) is a Brazilian drummer renowned for his incredible speed, precision, and showmanship. He is best known for his work with Angra (2001-2008, 2023-present), W.A.S.P. (2017-present), and his own project Hangar. Priester\'s double bass abilities, complex fills, and ability to maintain blazing speeds for extended periods have made him one of the most celebrated power metal drummers in the world. He has won numerous awards from Brazilian and international music publications and is known for his energetic live performances.',
    kitOverview: 'Aquiles Priester plays a Mapex Saturn Evolution All Maple signature kit — a dense maple shell pack chosen for the powerful low end and quick rebound that support his trademark blend of blistering speed and razor-sharp precision.\n\nA Paiste custom red-coated cymbal set, including an 18" Psychoctopus Giga Bell Ride, shapes the sound of the Aquiles Priester drum kit, giving his rapid single- and double-stroke fills a bright, cutting edge that stays audible through Angra\'s dense progressive power metal arrangements. A DW 9000 Series double pedal delivers the sustained, high-speed double-bass patterns that have made Priester one of the most celebrated technical drummers to emerge from Brazil\'s metal scene.\n\nHis ProMark Aquiles Priester Signature sticks, paired with Remo coated Ambassador / Powerstroke 3 heads, complete the Aquiles Priester drum set — a setup that has carried him through his work with Angra, W.A.S.P., and his own project, Hangar.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Aquiles_Priester',
      'https://www.instagram.com/aquilespriester/',
      'https://www.discogs.com/artist/452685-Aquiles-Priester',
      'https://www.allmusic.com/artist/aquiles-priester-mn0000507691'
    ],
    gear: {
      drums: 'Mapex Saturn Evolution All Maple (signature kit)',
      cymbals: 'Paiste Custom red-coated set incl. 18" Psychoctopus Giga Bell Ride',
      hardware: 'DW 9000 Series Double Pedal',
      sticks: 'ProMark Aquiles Priester Signature',
      heads: 'Remo Coated Ambassador / Powerstroke 3',
      verified: true,
      sources: ['https://www.mapexdrums.com/artists/', 'https://paiste.com/pages/artists']
    },
    photos: [
      '/images/drummers/aquiles-priester.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/a/a0/Aquiles_Priester_Cropped_-Aquiles_Priester_El_SALVADOR.jpg
    ],
    endorsements: [
      { name: 'Mapex Drums', url: 'https://www.mapexdrums.com' },
      { name: 'Paiste Cymbals', url: 'https://www.paiste.com' },
      { name: 'ProMark Sticks', url: 'https://www.promark.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'W.A.S.P. Tour Kit Rundown', youtubeId: '5IFAiuw28c4', year: 2024 },
      { title: 'Aquiles Priester & Thomas Lang Workshop', youtubeId: 'Gw_XYlBAGIU', year: 2025 },
      { title: 'I Wanna Be Somebody - Drum Playthrough', youtubeId: 'QePPGzx2N1s', year: 2024 }
    ],
    quotes: [
      { text: "Power metal demands power drumming. Every stroke has to hit like thunder.", source: "Modern Drummer Brazil", year: 2010 },
      { text: "Practice and dedication are the only secrets. There are no shortcuts to speed and precision.", source: "Drummerworld Interview", year: 2015 }
    ]
  },
  {
    id: 51,
    name: 'Paul Mazurkiewicz',
    band: 'Cannibal Corpse',
    bands: [
      { name: 'Cannibal Corpse', period: '1988–present', current: true }
    ],
    genre: 'Death Metal',
    country: 'USA',
    image: '/images/drummers/paul-mazurkiewicz.webp',
    imageCredit: 'Photo by Markus Felix | PushingPixels, CC BY-SA 3.0, via Wikimedia Commons (RockHard Festival 2016)',
    bio: 'Paul Mazurkiewicz (born September 8, 1968) is an American drummer and co-founder of legendary death metal band Cannibal Corpse, formed in Buffalo, New York in 1988. As one of the most consistent and dedicated drummers in extreme metal, Mazurkiewicz has performed on every Cannibal Corpse album since their 1990 debut "Eaten Back to Life." His drumming style combines relentless blast beats, complex double bass patterns, and groove-oriented sections that have helped define the death metal sound. With Cannibal Corpse being the best-selling death metal band of all time, Mazurkiewicz\'s contribution to the genre is immeasurable.',
    kitOverview: 'Paul Mazurkiewicz plays ddrum drums, Vic Firth sticks and Czarcie Kopyto pedals. The Cannibal Corpse drummer is listed on ddrum\'s artist roster, but the roster names the brand only, so the series and shell sizes of the Paul Mazurkiewicz drum kit are not documented here. Both brands are dated by his own words: in a November 2017 interview with The Moshville Times, around the release of "Red Before Black", he said "I’m still with DDrum as they’ve been supporting me for a few years now" and "I’m also still using Czarcie Kopyto pedals", adding that the pedal maker approached him at Brutal Assault and that he switched after trying the pedals on his kit at home. His Czarcie Kopyto artist page confirms the pedal maker without naming a model, and his Vic Firth artist page does not list a stick model; asked there why he chooses Vic Firth, he answers: "The consistency and durability is unmatched!"\n\nCymbals are the least certain part of the Paul Mazurkiewicz drum set. Zildjian carried an artist profile for him, archived in May 2015, which describes him as "using no triggers and a very basic cymbal set up" but names no models; whether he is still a Zildjian artist has not been confirmed. His snare, cymbal models and drumheads are not documented in any source we have verified, so none are given. For an earlier era, Sick Drummer Magazine\'s 2007 profile listed him with Tama drums, Sabian cymbals, Axis pedals and Regal Tip sticks. For the full breakdown, see the [Paul Mazurkiewicz drum setup](/articles/paul-mazurkiewicz-drum-setup).',
    sameAs: [
      'https://en.wikipedia.org/wiki/Paul_Mazurkiewicz',
      'https://www.discogs.com/artist/257779-Paul-Mazurkiewicz'
    ],
    gear: {
      drums: 'ddrum (confirmed in his November 2017 Moshville Times interview and listed on ddrum\'s artist roster; series not stated)',
      cymbals: 'Zildjian (artist profile archived 2015; models and current status not confirmed)',
      hardware: 'Czarcie Kopyto pedals (confirmed in his November 2017 Moshville Times interview and on his Czarcie Kopyto artist page; model not stated)',
      sticks: 'Vic Firth (model not listed on his artist page)',
      verified: true,
      verifiedAt: '2026-12-18',
      sources: [
        'https://moshville.co.uk/interview/2017/11/interview-paul-mazurkiewicz-of-cannibal-corpse/',
        'https://www.ddrum.com/ddrum-artists',
        'https://vicfirth.com/blogs/artist/paul-mazurkiewicz-vf',
        'https://www.czarciekopyto.com/artist/paul-mazurkiewicz/',
        'http://web.archive.org/web/20150530053912/http://zildjian.com/Artists/M/Paul-Mazurkiewicz'
      ]
    },
    photos: [
      '/images/drummers/paul-mazurkiewicz.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/a/a2/Cannibal_Corpse_-_Wacken_Open_Air_2022-3714.jpg
    ],
    endorsements: [
      { name: 'ddrum Drums', url: 'https://www.ddrum.com/ddrum-artists' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.com/blogs/artist/paul-mazurkiewicz-vf' },
      { name: 'Czarcie Kopyto Pedals', url: 'https://www.czarciekopyto.com/artist/paul-mazurkiewicz/' }
    ],
    videos: []
  },
  {
    id: 52,
    name: 'Mike Mangini',
    band: 'Godsmack (2026-present); Dream Theater (2010-2023)',
    bands: [
      { name: 'Godsmack', period: '2026–present', current: true },
      { name: 'Dream Theater', period: '2010–2023', current: false },
      { name: 'Annihilator', period: '2006–2007', current: false },
      { name: 'Extreme', period: '1994–1996', current: false }
    ],
    genre: 'Progressive Metal',
    country: 'USA',
    image: '/images/drummers/mike-mangini.webp',
    bio: 'Mike Mangini (born April 18, 1963) is an American drummer best known for his 2010–2023 tenure in Dream Theater; he was publicly announced as the band\'s drummer on April 29, 2011, and left when Mike Portnoy returned in October 2023. Since June 2026 he has been Godsmack\'s touring drummer. A former Berklee College of Music professor, Mangini holds multiple world records for drumming speed. Before Dream Theater, he played with Steve Vai, Extreme, and Annihilator. His technical approach incorporates odd time signatures, complex polyrhythms, and innovative use of hybrid acoustic/electronic setups.',
    kitOverview: 'Mike Mangini plays a Pearl Reference Pure kit — a single-species maple configuration he switched to in 2019, succeeding the Masterworks Maple shells he used earlier in his Dream Theater tenure — complemented by Sabian HHX and AAX cymbals including 14" HHX Evolution Hi-Hats, 17"/18"/19" Evolution Crashes, and a 21" HHX Raw Bell Dry Ride. A Roland SPD-SX sampling pad integrates electronics into his hybrid setup, driven by Pearl Eliminator Redline double pedals — the configuration he built during his Dream Theater years.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Mike_Mangini',
      'https://www.discogs.com/artist/257048-Mike-Mangini'
    ],
    gear: {
      drums: 'Pearl Reference Pure',
      cymbals: 'Sabian HHX & AAX Series (14" HHX Evolution Hi-Hats, 17", 18", 19" HHX Evolution Crashes, 21" HHX Raw Bell Dry Ride)',
      hardware: 'Pearl Eliminator Redline Double Pedal, Roland SPD-SX Sampling Pad',
      sticks: 'Vater Mike Mangini Wicked Piston (VHMMWP)',
      heads: 'Remo',
      verified: true,
      sources: ['https://en.wikipedia.org/wiki/Mike_Mangini', 'https://sabian.com/artist/mike-mangini/']
    },
    photos: [
      '/images/drummers/mike-mangini.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/d/d4/Mike_Mangini_2012.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Vater Sticks', url: 'https://vater.com' }
    ],
    videos: [
      { title: 'Its Noise - Live at Sweetwater Studios', youtubeId: '358Aib0DAqk', year: 2023 },
      { title: 'The Alien - Drum Cam (Live)', youtubeId: '4wr4sZZcDcc', year: 2022 },
      { title: 'Drum Solo - Luna Park (Live)', youtubeId: 'ZmTJD3sjVIU', year: 2021 }
    ]
  },
  {
    id: 53,
    name: 'Matt Garstka',
    band: 'Animals as Leaders',
    bands: [
      { name: 'Animals as Leaders', period: '2012–present', current: true }
    ],
    genre: 'Progressive Metal / Djent',
    country: 'USA',
    image: '/images/drummers/matt-garstka.webp',
    bio: 'Matt Garstka (born April 27, 1989) is an American drummer known for his virtuosic work with instrumental progressive metal band Animals as Leaders since 2012. His playing seamlessly blends jazz fusion, electronic music, and progressive metal, featuring complex polyrhythms, intricate ghost note patterns, and innovative use of dynamics.',
    kitOverview: 'Matt Garstka\'s drum kit is a DW Collector\'s Series custom shop build — mixing Collector\'s Series wood species and shell configurations — which he switched to in September 2021 after playing Pearl for Animals as Leaders\' first two albums. The Matt Garstka drum set centers on a DW Collector\'s Series Purpleheart snare, delivering the articulate crack that cuts through dense odd-meter passages.\n\nMeinl Byzance Series cymbals complete the Matt Garstka drum kit: 15" Dual Hi-Hats for nuanced, washy articulation; 18" and 20" Extra Dry Medium Crashes for quick-decaying accents; and a 22" Dual Ride for complex rhythmic definition. A Tama Speed Cobra 910 double pedal drives the intricate, ghost-note-laced double bass patterns central to Garstka\'s linear independence, while Vic Firth Matt Garstka Signature sticks and Remo heads complete a drum set built for the technical demands of instrumental progressive metal. For the full gear breakdown, see [what\'s in Matt Garstka\'s kit](/articles/whats-in-matt-garstkas-kit), the [Mike Mangini vs. Matt Garstka technique comparison](/vs/mike-mangini-vs-matt-garstka), and the [complete cymbal setup](/drummer/matt-garstka/cymbals).',
    sameAs: [
      'https://en.wikipedia.org/wiki/Matt_Garstka',
      'https://www.discogs.com/artist/2765180-Matt-Garstka'
    ],
    // Hardware/pedal brand not specified in any post-Sept-2021 DW-switch source found
    // (Modern Drummer/MusicRadar/GGD); Tama Speed Cobra retained as last-verified pending
    // a source confirming a hardware change alongside the drum/snare switch (#5806).
    gear: {
      drums: 'DW Collector\'s Series',
      snare: 'DW Collector\'s Series Purpleheart',
      cymbals: 'Meinl Byzance Series (15" Dual Hi-Hats, 18" & 20" Extra Dry Medium Crashes, 22" Dual Ride)',
      hardware: 'Tama Speed Cobra 910 Double Pedal',
      sticks: 'Vic Firth Matt Garstka Signature',
      heads: 'Remo',
      verified: true,
      sources: ['https://en.wikipedia.org/wiki/Matt_Garstka', 'https://meinlcymbals.com/en/artists', 'https://www.moderndrummer.com/2021/09/matt-garstka-joins-dw/', 'https://ggd.co/products/matt-garstka-signature-drums']
    },
    photos: [
      '/images/drummers/matt-garstka.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/7/75/Obscura_-_7_Summers_Festival_2016_-_07.jpg
    ],
    endorsements: [
      { name: 'DW Drums', url: 'https://www.dwdrums.com' },
      { name: 'Meinl Cymbals', url: 'https://meinlcymbals.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' }
    ],
    videos: [
      { title: 'Animals as Leaders - Tooth and Claw', youtubeId: '9P4GsF1zdzM' }
    ]
  },
  {
    id: 54,
    name: 'Daniel Erlandsson',
    band: 'Arch Enemy',
    bands: [
      { name: 'Arch Enemy', period: '1998–present', current: true }
    ],
    genre: 'Melodic Death Metal',
    country: 'Sweden',
    image: '/images/drummers/daniel-erlandsson.webp',
    bio: 'Daniel Erlandsson (born May 22, 1976) is a Swedish drummer and founding member of melodic death metal band Arch Enemy, formed in 1995. His drumming combines Scandinavian death metal intensity with technical precision and musicality. He has also played with Eucharist, Carcass (live), and In Flames.',
    kitOverview: 'Daniel Erlandsson plays a Pearl Reference Pure drum kit — a versatile hybrid shell pack chosen for the tight low end and articulate attack his melodic death metal drumming demands with Arch Enemy, built around a matching Reference Pure snare that delivers a fast, cracking response suited to his blend of Scandinavian death metal intensity and technical precision.\n\nSabian\'s AAX / HHX Series cymbals shape the Daniel Erlandsson drum kit, built to punch through Arch Enemy\'s dense, dual-guitar attack. A Pearl Eliminator Double Bass Pedal drives his rapid, precise double-bass patterns, giving Erlandsson the speed and control heard across decades of Arch Enemy recordings and tours.\n\nProMark 5B sticks and Remo heads round out the rig, favored for durability under his hard-hitting, high-tempo playing. The Daniel Erlandsson drum set has remained tied to this Pearl/Sabian configuration throughout his work with Arch Enemy, alongside earlier stints with Eucharist and live work with Carcass and In Flames.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Daniel_Erlandsson',
      'https://www.discogs.com/artist/276769-Daniel-Erlandsson'
    ],
    gear: {
      drums: 'Pearl Reference Pure',
      snare: 'Pearl Reference Pure',
      cymbals: 'Sabian AAX / HHX Series',
      hardware: 'Pearl Eliminator Double Bass Pedal',
      sticks: 'ProMark 5B',
      heads: 'Remo',
      verified: true,
      sources: ['https://en.wikipedia.org/wiki/Daniel_Erlandsson']
    },
    photos: [
      '/images/drummers/daniel-erlandsson.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/5/5a/Arch_Enemy_-_Wacken_Open_Air_2016_03.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'ProMark Sticks', url: 'https://www.promark.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Arch Enemy - Nemesis (Official Video)', youtubeId: 'n9AcG0glVu4' }
    ]
  },
  {
    id: 55,
    name: 'Jaska Raatikainen',
    band: 'Children of Bodom',
    bands: [
      { name: 'Children of Bodom', period: '1993–2019', current: false }
    ],
    genre: 'Melodic Death Metal / Power Metal',
    country: 'Finland',
    image: '/images/drummers/jaska-raatikainen.webp',
    bio: 'Jaska Raatikainen (born July 18, 1979) was the drummer and co-founder of Finnish melodic death metal band Children of Bodom, formed in 1993. Alongside the late Alexi Laiho, Raatikainen helped create the band\'s signature sound that blended neoclassical melodies with aggressive death metal.',
    kitOverview: 'Jaska Raatikainen plays a Pearl Masters Premium Maple drum kit — the large-format, double-bass configuration he developed across Children of Bodom\'s catalog from their 1997 debut Something Wild through their 2019 farewell Hexed. As Children of Bodom\'s co-founder and sole drummer for 26 years, Raatikainen anchored the Finnish band\'s signature blend of neoclassical melodies and melodic death metal with precision double bass work and driving blast beats.\n\nThe Jaska Raatikainen drum set centers on a Pearl Masters 14×5.5" Maple snare — a warm, articulate shell that projects clearly beneath Alexi Laiho\'s dense guitar and keyboard arrangements. A Pearl Eliminator double pedal powers Raatikainen\'s precise, fluid bass drum patterns, essential for the rapid double bass volleys Children of Bodom made a genre cornerstone. Zildjian A Custom and K Custom Series cymbals round out the rig: 14" A Custom Hi-Hats for a bright, cutting chick; 17" and 18" A Custom Crashes for fast-attack accents; and a 20" K Custom Ride for dark, controlled rhythmic work. Vic Firth American Classic 5A sticks and Remo drumheads complete Raatikainen\'s kit — a setup built for the precision melodic death metal demands.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Jaska_Raatikainen',
      'https://www.discogs.com/artist/387099-Jaska-Raatikainen'
    ],
    gear: {
      drums: 'Pearl Masters Premium Maple',
      snare: 'Pearl Masters 14x5.5" Maple',
      cymbals: 'Zildjian A Custom & K Custom Series (14" A Custom Hi-Hats, 17" & 18" A Custom Crashes, 20" K Custom Ride)',
      hardware: 'Pearl Eliminator Double Pedal',
      sticks: 'Vic Firth American Classic 5A',
      heads: 'Remo',
      verified: true,
      sources: ['https://en.wikipedia.org/wiki/Jaska_Raatikainen']
    },
    photos: [
      '/images/drummers/jaska-raatikainen.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/1/17/Jaska_Raatikainen_2007.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' }
    ],
    videos: [
      { title: 'Warheart - Drum Performance', youtubeId: 'RtKZ1yMzgCQ', year: 2017 },
      { title: 'Everytime I Die - Drum Cam (Munich)', youtubeId: 'cSgr7fqHwfs', year: 2017 },
      { title: 'Lake Bodom - Tuska Festival Drum Cam', youtubeId: 'tykQPfeu9u0', year: 2014 }
    ]
  },
  {
    id: 56,
    name: 'Hannes Grossmann',
    band: 'Alkaloid / ex-Obscura / ex-Necrophagist',
    bands: [
      { name: 'Alkaloid', period: '2013–present', current: true },
      { name: 'Hate Eternal', period: '2015–2018', current: false },
      { name: 'Obscura', period: '2007–2014', current: false },
      { name: 'Necrophagist', period: '2003–2007', current: false }
    ],
    genre: 'Technical Death Metal',
    country: 'Germany',
    image: '/images/drummers/hannes-grossmann.webp',
    bio: 'Hannes Grossmann (born September 8, 1982) is a German drummer, composer, and producer known for his work with Obscura, Necrophagist, Blotted Science, Hate Eternal, and Alkaloid. Widely regarded as one of the most technically proficient drummers in death metal, his playing combines classical music influences with extreme metal precision.',
    kitOverview: 'Hannes Grossmann\'s kit is built around a DW Collectors Series shell pack, the precision American-made setup behind the hyper-technical, classically-informed drumming that has made him one of death metal\'s most respected players. At the center of the Hannes Grossmann drum kit is a DW Collectors 14x5.5" Maple snare, delivering a crisp, controlled crack suited to the intricate ghost notes and odd-meter phrasing running through his work with Necrophagist, Obscura, and Alkaloid.\n\nMeinl\'s Byzance Series cymbals define the kit\'s tonal character: 14" Byzance Traditional Hi-Hats for tightly articulated technical passages, 18" and 19" Byzance Brilliant Crashes for bright, cutting accents, and a 21" Byzance Traditional Ride for clarity through rapid, complex fills. A DW 9000 Series double pedal drives the demanding blast-beat and odd-subdivision bass drum patterns his compositions require, while Vic Firth American Classic 5B sticks and Evans heads complete a rig built for both stamina and precision. The setup reflects Grossmann\'s dual identity as a technical death metal drummer and classically-trained composer and producer, favoring control and articulation over sheer volume.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Hannes_Grossmann',
      'https://www.discogs.com/artist/1072649-Hannes-Grossmann'
    ],
    gear: {
      drums: 'DW Collectors Series',
      snare: 'DW Collectors 14x5.5" Maple',
      cymbals: 'Meinl Byzance Series (14" Byzance Traditional Hi-Hats, 18" & 19" Byzance Brilliant Crashes, 21" Byzance Traditional Ride)',
      hardware: 'DW 9000 Series Double Pedal',
      sticks: 'Vic Firth American Classic 5B',
      heads: 'Evans',
      verified: true,
      sources: ['https://en.wikipedia.org/wiki/Hannes_Grossmann']
    },
    photos: [
      '/images/drummers/hannes-grossmann.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/d/db/Obscura-Metaldays2014-09.jpg
    ],
    endorsements: [
      { name: 'DW Drums', url: 'https://www.dwdrums.com' },
      { name: 'Meinl Cymbals', url: 'https://meinlcymbals.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' }
    ],
    videos: [
      { title: 'Alien Utopia - Drum Playthrough', youtubeId: '-mgNxQBY7mw', year: 2023 },
      { title: 'Practice Makes Progress - Breakdown', youtubeId: '63eT5f4kxX0', year: 2022 },
      { title: 'Alter Magnitudes - Drum Playthrough', youtubeId: 'Fz6kzxOP5WU', year: 2021 }
    ]
  },
  {
    id: 57,
    name: 'Daray',
    band: 'Dimmu Borgir / Vader',
    bands: [
      { name: 'Dimmu Borgir', period: '2007–present', current: true },
      { name: 'Vader', period: '2004–2008', current: false }
    ],
    genre: 'Black Metal / Death Metal',
    country: 'Poland',
    image: '/images/drummers/daray.webp',
    bio: 'Dariusz "Daray" Brzozowski (born January 30, 1980) is a Polish drummer known for his work with Norwegian symphonic black metal band Dimmu Borgir (since 2008) and Polish death metal legends Vader (2004-2008). His drumming combines extreme speed, technical precision, and theatrical flair.',
    kitOverview: 'Daray\'s kit is anchored by a Tama Starclassic Performer B/B shell pack in Piano Black, a setup built for the volume and low-end depth needed to carry Dimmu Borgir\'s grandiose symphonic arrangements and Vader\'s blast-driven death metal assault. His Tama S.L.P. Black Brass LBR1465 snare supplies a sharp, cutting crack that stays audible against dense orchestral layers and extreme blast-beat tempos alike, forming the backbone of the Daray drum kit.\n\nThe rest of the rig comes from Daray himself: in a 2018 Beatit.tv kit talk at Pol\'and\'Rock Festival he said he plays a Tama Starclassic Birch/Bubinga kit with Meinl Classics Custom Dark cymbals (all except the ride, a 22" Meinl Mb20 on that festival kit), Remo heads, Vater 5B sticks and Tama Speed Cobra pedals. He has been with Meinl since 2007, officially since 2008. With Dimmu Borgir he uses 15" hi-hats as the main pair plus a 14" pair on his right and runs the newer Speed Cobra pedals. He also said he uses triggers as his main kick sound, though he still wants to hear the acoustic bass drum on stage despite his in-ear monitors. His Remo choices in 2018 were P3 Clear kick heads, Emperor Vintage on the toms, a Black Max snare batter and Ebony resonants; he plays 5B sticks live and 2B in the studio. Crash and china sizes, the trigger brand and his current ride are not documented.',
    sameAs: [
      'https://www.discogs.com/artist/868449-Daray'
    ],
    gear: {
      drums: 'Tama Starclassic Performer B/B, Piano Black',
      snare: 'Tama S.L.P. Black Brass LBR1465',
      cymbals: 'Meinl Classics Custom Dark, all except the ride (2018; 15" main hi-hats plus a 14" pair on his right with Dimmu Borgir)',
      hardware: 'Tama Speed Cobra pedals on a double bass drum kit (2018)',
      sticks: 'Vater 5B (live rig as of 2018)',
      heads: 'Remo (2018: P3 Clear kicks, Emperor Vintage toms, Black Max snare batter, Ebony resonants)',
      electronics: 'Kick triggers as his main sound (2018; brand and module not stated)',
      verified: true,
      verifiedAt: '2026-12-21',
      sources: [
        'https://en.beatit.tv/polandrock-festival-2018-behind-the-scenes-daray/',
        'https://www.beatit.tv/polandrock-2018-od-perkusyjnej-kuchni-daray/'
      ]
    },
    photos: [
      '/images/drummers/daray.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/3/3a/Dimmu_Borgir_Nova_Rock_2019_%285%29.jpg
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Meinl Cymbals', url: 'https://meinlcymbals.com' }
    ],
    videos: []
  },
  {
    id: 58,
    name: 'Jocke Wallgren',
    band: 'Amon Amarth',
    bands: [
      { name: 'Amon Amarth', period: '2016–present', current: true }
    ],
    genre: 'Melodic Death Metal / Viking Metal',
    country: 'Sweden',
    image: '/images/drummers/jocke-wallgren.webp',
    bio: 'Jocke Wallgren (born June 10, 1985) is a Swedish drummer who joined melodic death metal band Amon Amarth in 2016, replacing Fredrik Andersson. His drumming brings a fresh energy to Amon Amarth\'s Viking-themed sound, combining powerful double bass patterns with groove-oriented playing.',
    kitOverview: 'Jocke Wallgren plays a Pearl Reference Pure drum kit — the versatile, hybrid-shell configuration that has powered Amon Amarth\'s Viking metal assault since he joined the band in 2016. The Jocke Wallgren drum set centers on a Pearl snare (the specific model has not been independently verified), delivering the warm, full-bodied crack that projects through Amon Amarth\'s dense dual-guitar arrangements and gang-vocal choruses on arena and festival stages worldwide.\n\nZildjian A Custom and K Custom Series cymbals define the Jocke Wallgren drum kit\'s sonic character: 14" A Custom Hi-Hats for tight, driving patterns; 18" and 19" A Custom Crashes for explosive accents that punctuate Amon Amarth\'s galloping riffs; and a 21" K Custom Ride for dark, controlled rhythmic definition. A Pearl Demon Drive double pedal anchors his double bass work, giving Wallgren the speed and stability needed for the band\'s driving, groove-oriented tempos. Vic Firth American Classic 5B sticks and Evans drumheads complete the rig — a setup built for consistency across Amon Amarth\'s relentless touring schedule since he joined the band in 2016, through his studio debut on Berserker (2019).',
    sameAs: [
      'https://www.discogs.com/artist/2723584-Jocke-Wallgren'
    ],
    gear: {
      drums: 'Pearl Reference Pure',
      snare: 'Pearl (specific model not independently verified)',
      cymbals: 'Zildjian A Custom & K Custom Series (14" A Custom Hi-Hats, 18" & 19" A Custom Crashes, 21" K Custom Ride)',
      hardware: 'Pearl Demon Drive Double Pedal',
      sticks: 'Vic Firth American Classic 5B',
      heads: 'Evans',
      verified: false,
      notes: 'Pearl endorsement confirmed via the generic pearldrum.com artist-roster page; the specific snare model is not independently verified.',
      sources: ['https://pearldrum.com/en/artists']
    },
    photos: [
      '/images/drummers/jocke-wallgren.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/b/bf/Amon_Amarth_Rockharz_2019_15.jpg
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' }
    ],
    videos: [
      { title: 'War Of The Gods - With Full Force 2016', youtubeId: '10DYb9ni_AQ', year: 2016 },
      { title: 'Twilight of the Thunder God - Drum Performance', youtubeId: 'Pwr5RAEUrUY', year: 2017 },
      { title: 'First Kill - Live Drum Cam', youtubeId: 'gnxRJrFvOS8', year: 2018 }
    ]
  },
  {
    id: 59,
    name: 'Tim Yeung',
    band: 'As I Lay Dying / ex-Morbid Angel / ex-Hate Eternal',
    bands: [
      { name: 'Hate Eternal', period: '1997–2000', current: false },
      { name: 'Vital Remains', period: '2003–2007', current: false },
      { name: 'Morbid Angel', period: '2010–2015', current: false },
      { name: 'As I Lay Dying', period: '2025–present', current: true }
    ],
    genre: 'Death Metal / Technical Death Metal',
    country: 'USA',
    image: '/images/drummers/tim-yeung.webp',
    bio: 'Tim Yeung (born November 27, 1978) is an American extreme metal drummer. He has played with bands such as Hate Eternal, Morbid Angel, Vital Remains, Divine Heresy, and Nile. His incredible speed, precision, and endurance have made him one of the most sought-after drummers in death metal. He joined As I Lay Dying in October 2025.',
    kitOverview: 'Tim Yeung plays ddrum drums, Sabian cymbals and Vater sticks. He is listed on ddrum\'s current artist roster, and the most detailed description of the Tim Yeung drum kit comes from his own gear page as archived in 2016: a ddrum Dominion drum set with Evans heads, built around two 20x22" kicks, 7x8", 8x10", 8x12" and 8.5x13" rack toms, a 14x16" floor tom and a 6.5x14" snare. The series, shell sizes and heads are documented for 2016 only; which ddrum series he plays today, now that he is the drummer of As I Lay Dying (since October 2025), is not documented. His earliest dated ddrum account is much older: in a Sick Drummer Magazine interview published August 28, 2006, he said he was playing a ddrum Dominion Ash acoustic kit and that he loves Sabian cymbals, without giving sizes, snare, pedals, sticks or heads.\n\nSabian lists Yeung as a cymbal artist, but his artist page does not name models or sizes, so none are given here. His current sticks are the Vater Xtreme Design 5B Nylon; on his Vater artist page he calls it "the most well-balanced stick I\'ve ever played for my style of drumming" and says the nylon tip helps his cymbals cut through during live shows. He previously used Vic Firth 5AN sticks, per the 2016 gear page. The same page lists Axis A Longboard pedals in classic black on his double-kick drum kit; whether the Axis pedals and Evans heads are still part of his setup has not been confirmed.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Tim_Yeung',
      'https://www.discogs.com/artist/327188-Tim-Yeung'
    ],
    gear: {
      drums: 'ddrum (Dominion series documented on his own gear page, 2016)',
      snare: 'ddrum 14x6.5" (2016 gear page; model not documented)',
      cymbals: 'Sabian (models not listed on his Sabian artist page)',
      hardware: 'Axis A Longboard double pedals, classic black (2016 gear page; current pedal not confirmed)',
      sticks: 'Vater Xtreme Design 5B Nylon',
      heads: 'Evans (2016 gear page; current heads not confirmed)',
      verified: true,
      verifiedAt: '2026-12-16',
      sources: [
        'https://www.ddrum.com/ddrum-artists',
        'https://sabian.com/artist/tim-yeung/',
        'https://vater.com/artist/tim-yeung/',
        'http://web.archive.org/web/20160920014719/http://www.timyeung.com/gear/',
        'https://sickdrummermagazine.com/?p=5349'
      ]
    },
    photos: [
      '/images/drummers/tim-yeung.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/4/42/Tim_Yeung.jpg
    ],
    endorsements: [
      { name: 'ddrum Drums', url: 'https://www.ddrum.com/ddrum-artists' },
      { name: 'Sabian Cymbals', url: 'https://sabian.com/artist/tim-yeung/' },
      { name: 'Vater Drumsticks', url: 'https://vater.com/artist/tim-yeung/' }
    ],
    videos: [
      { title: 'Rapture - Morbid Angel Drum Cam', youtubeId: '1CVjY2e8BZg', year: 2012 },
      { title: 'Vengeance is Mine - Drum Cam', youtubeId: '3qKMw2Pt6wE', year: 2013 },
      { title: 'The Lion\'s Den - Drum Cam', youtubeId: 'PUftKgBoyW4', year: 2013 }
    ]
  },
  {
    id: 60,
    name: 'Kevin Talley',
    band: 'Dying Fetus / Misery Index / Six Feet Under',
    bands: [
      { name: 'Dying Fetus', period: '1998–2002', current: false },
      { name: 'Misery Index', period: '2001–2004', current: false },
      { name: 'Six Feet Under', period: '2010–2013', current: false }
    ],
    genre: 'Brutal Death Metal / Grindcore',
    country: 'USA',
    image: '/images/drummers/kevin-talley.webp',
    bio: 'Kevin Talley (born May 21, 1979) is an American drummer renowned for his work with brutal death metal and grindcore bands including Dying Fetus, Misery Index, Six Feet Under, Chimaira, and Suffocation. His incredibly fast and precise drumming helped define the brutal death metal sound.',
    kitOverview: 'The earliest dated Kevin Talley kit list we have found is the "Kevin\'s Kit" diagram Modern Drummer published with its January 2006 Update feature "Drumming At Warp Speed", when he was the drummer in Chimaira. It shows a Pearl Masters Custom kit in Red Wine finish: 9x10, 10x12 and 12x14 rack toms, a 16x16 floor tom and a 16x22 kick drum, with a 6½x14 maple free-floating snare (or brass shell). The cymbals are all Zildjian: 14" Z Custom hi-hats and 14" A Custom hi-hats, an 18" Z Custom medium crash, two 18" A Custom Projection crashes, an 18" Z Custom Thrash ride, a 21" Z Custom Mega Bell ride, two 20" Oriental China Trashes, a 12" Oriental China Trash, an 11" Oriental Trash splash and a 9½" Zil-Bel.\n\nThe same 2006 diagram lists Pearl stands, Axis bass drum pedals set to medium spring tension, Ahead 5B sticks, Evans heads (coated Power Center on the snare, Hydraulic Glass on the toms, EQ3 on the kicks), ddrum triggers on the kicks and an Alesis DM-5 drum module.\n\nIn a Sick Drummer interview dated September 7, 2006, Talley said he was getting his first all-custom kit from Precision Drum Company, including a 20-ply maple 6.5x13 snare; the interview describes a kit he was about to receive, not one he was already playing.\n\nThe latest dated list is from a live show. Filling in with Suffocation in New York City on December 28, 2013, he played a ddrum Reflux kit with 8", 10" and 12" rack toms, a 16" floor tom, 22" kicks and a 14"x6.5" cast steel snare, according to the "Kevin\'s gear in the video" list Sick Drummer Magazine published with his footage of the show on January 8, 2014. The same list gives Zildjian cymbals (three 19" A Custom crashes, 14" Mastersound hats on both sides, a 21" Mega Bell ride, two 12" mini China Trashes, an 18" Oriental China Trash and a 17" K Custom china), Axis A longboard pedals, Ahead 5B sticks with grip wrap, and both mics and triggers on the kicks. It names no heads, snare brand or trigger module. We have not found a source documenting the kit he used before 2006 (including his Dying Fetus and Misery Index years) or any kit after that 2013 show, so this page does not state a current rig.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Kevin_Talley',
      'https://www.discogs.com/artist/382628-Kevin-Talley'
    ],
    gear: {
      drums: 'Pearl Masters Custom, Red Wine finish (2006, Chimaira era): 9x10, 10x12, 12x14 rack toms, 16x16 floor tom, 16x22 kick drum',
      snare: '6½x14 maple free-floating snare (or brass shell) (2006, Chimaira era)',
      cymbals: 'Zildjian (2006, Chimaira era): 9½" Zil-Bel, 14" Z Custom hi-hats, 20" Oriental China Trash, 18" Z Custom medium crash, 18" A Custom Projection crash, 11" Oriental Trash splash, 12" Oriental China Trash, 18" A Custom Projection crash, 18" Z Custom Thrash ride, 21" Z Custom Mega Bell ride, 20" Oriental China Trash, 14" A Custom hi-hats',
      hardware: 'Pearl stands, Axis bass drum pedals (medium spring tension) (2006, Chimaira era)',
      sticks: 'Ahead 5B (2006, Chimaira era)',
      heads: 'Evans coated Power Center on snare, Hydraulic Glass on toms, EQ3 on kicks (2006, Chimaira era)',
      verified: true,
      verifiedAt: '2026-12-18',
      notes: 'Every value is transcribed from the "Kevin\'s Kit" diagram in Modern Drummer\'s January 2006 Update feature (Chimaira era), which also lists ddrum triggers on kicks and an Alesis DM-5 drum module. In a Sick Drummer interview dated 2006-09-07 he said he was getting a custom Precision Drum Company kit with a 20 ply maple 6.5 by 13 inch snare. The gear fields stay on the 2006 diagram. A later dated list exists for one live show: Suffocation, New York City, 2013-12-28 (Sick Drummer Magazine, published 2014-01-08): ddrum Reflux kit, 14 by 6.5 inch cast steel snare, Zildjian cymbals, Axis A longboard pedals, Ahead 5B sticks, mics and triggers on the kicks. No kit list after 2013 was found; this is not a current rig.',
      sources: [
        'https://web.archive.org/web/20060406212847/http://www.moderndrummer.com/updatefull/200001608',
        'https://web.archive.org/web/20060327231923im_/http://www.moderndrummer.com/rsrc/updates/0106_KevinTalley_setup.jpg?0.3677673050885262',
        'https://web.archive.org/web/20070726212111/http://sickdrummer.com/index.php?option=com_content&task=view&id=45&Itemid=63',
        'https://sickdrummermagazine.com/news/latest-news/on-stage-views-with-suffocation-and-kevin-talley-hour-long-footage-122813-nyc-plus-interview-you-are-going-to-want-to-see-this/'
      ]
    },
    photos: [
      '/images/drummers/kevin-talley.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/1/14/Dying_Fetus_Deathfeast_2009.jpg
    ],
    endorsements: [
      { name: 'Ahead Drumsticks', url: 'https://bigbangdist.com/?p=8146' }
    ],
    videos: [
      { title: 'Epidemic of Hate Drum Intro - Dying Fetus', youtubeId: 'Rt4TLrHmW4k' }
    ]
  },
  {
    id: 61,
    name: 'Isaac Lamb',
    band: 'Kublai Khan TX',
    bands: [
      { name: 'Kublai Khan TX', period: '2009–present', current: true }
    ],
    genre: 'Metalcore / Beatdown Hardcore',
    country: 'USA',
    image: '/images/drummers/isaac-lamb.webp',
    bio: 'Isaac Lamb is an American drummer and founding member of the beatdown hardcore/metalcore band Kublai Khan TX, formed in Sherman, Texas in 2009. As the only drummer in the band\'s history, Lamb has been instrumental in developing their signature sound—characterized by crushing breakdowns, heavy grooves, and aggressive intensity that has made them one of the most respected bands in modern hardcore. His drumming style emphasizes power, groove, and devastating timing on breakdowns.',
    kitOverview: 'Isaac Lamb\'s specific drum kit brand and model are not publicly documented — no official artist page, interview, or gear feature naming his equipment could be found as of 2026-08-09. What\'s known is his role: the sole drummer across Kublai Khan TX\'s full discography since the band\'s 2009 formation in Sherman, Texas, playing a setup built to cut through the band\'s heavily downtuned 7-string guitars and land its signature breakdowns.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Kublai_Khan_(band)',
      'https://www.allmusic.com/artist/kublai-khan-mn0003460661'
    ],
    gear: {
      drums: 'Not publicly documented',
      snare: 'Not publicly documented',
      cymbals: 'Not publicly documented',
      hardware: 'Not publicly documented',
      sticks: 'Not publicly documented',
      heads: 'Not publicly documented',
      verified: false,
      sources: ['https://en.wikipedia.org/wiki/Kublai_Khan_(band)']
    },
    photos: [
      '/images/drummers/isaac-lamb.webp' // Original: /images/drummers/isaac-lamb.webp
    ],
    endorsements: [],
    videos: [
      { title: 'Kublai Khan TX - Drum Cam', youtubeId: 'xBFS1A0zOq4', year: 2023 }
    ]
  },
  {
    id: 62,
    name: 'Martin Axenrot',
    band: 'ex-Opeth / Bloodbath',
    bands: [
      { name: 'Opeth', period: '2006–2021', current: false },
      { name: 'Bloodbath', period: '2008–present', current: true },
      { name: 'Witchery', period: '1997–2010', current: false }
    ],
    genre: 'Progressive Metal / Progressive Death Metal',
    country: 'Sweden',
    image: '/images/drummers/martin-axenrot.webp',
    bio: 'Martin Axenrot (born March 17, 1979, in Stockholm, Sweden) is a Swedish drummer best known as Opeth\'s drummer since 2006, when he replaced Martin Lopez mid-tour on the Ghost Reveries cycle. He made his Opeth studio debut on Watershed (2008) and has remained the band\'s drummer through Heritage (2011), Pale Communion (2014), Sorceress (2016), and In Cauda Venenum (2019). Beyond Opeth, Axenrot is a core member of death metal supergroup Bloodbath since 2008 and served in Witchery from 1997 to 2010. His extreme metal background — forged across Bloodbath, Witchery, and Nifelheim — brings a heavier, more aggressive attack to Opeth\'s drum chair than his predecessor while honoring the progressive vocabulary Martin Lopez established.',
    kitOverview: 'Martin Axenrot plays a custom hand-made DW drum kit with maple/gum shells — the setup he described in a 2016 MusicRadar interview around Opeth\'s Sorceress cycle, anchoring his sound since joining the band as their drummer in 2006, replacing Martin Lopez. His studio debut on Watershed (2008) opened the tenure that carried through Heritage (2011), Pale Communion (2014), Sorceress (2016), and In Cauda Venenum (2019).\n\nAxenrot is a current SABIAN artist, playing the company\'s HHX and AAX series cymbals per SABIAN\'s own artist page — including HHX Groove Hats, an HHX Evolution O-Zone Crash, an HHX Legacy Ride, and an AAX Splash. His sticks are Pro-Mark, and his heads are Evans, both confirmed via Wikipedia\'s sourced equipment listing. Specific hardware (pedals, stands) has not been independently verified and is not listed here.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Martin_Axenrot',
      'https://www.discogs.com/artist/475040-Martin-Axenrot'
    ],
    gear: {
      drums: 'DW (Drum Workshop) — custom, maple/gum shells',
      snare: 'DW custom (specific model unverified)',
      cymbals: 'SABIAN HHX / AAX Series (HHX Groove Hats, HHX Evolution O-Zone Crash, HHX Legacy Ride, HHX Chinese, AAX Splash)',
      hardware: 'Unverified',
      sticks: 'Pro-Mark',
      heads: 'Evans',
      verified: true,
      sources: [
        'https://en.wikipedia.org/wiki/Martin_Axenrot',
        'https://sabian.com/artist/martin-axenrot/',
        'https://www.musicradar.com/news/drums/opeths-martin-axe-axenrot-talks-new-album-sorceress-644191'
      ]
    },
    photos: [
      '/images/drummers/martin-axenrot.webp'
    ],
    endorsements: [
      { name: 'DW Drums', url: 'https://www.dwdrums.com' },
      { name: 'SABIAN Cymbals', url: 'https://sabian.com' },
      { name: 'Pro-Mark Sticks', url: 'https://www.promark.com' },
      { name: 'Evans Drumheads', url: 'https://www.evansdrumheads.com' }
    ],
    videos: []
  },
  {
    id: 63,
    name: 'Paul Bostaph',
    band: 'ex-Slayer / Testament',
    bands: [
      { name: 'Slayer', period: '1992–1996, 1997–2001, 2013–2019; reunion shows 2024–2025', current: false },
      { name: 'Testament', period: '2007–2011', current: false },
      { name: 'Exodus', period: '2005–2007', current: false },
      { name: 'Forbidden', period: '1987–1989', current: false }
    ],
    genre: 'Thrash Metal',
    country: 'USA',
    image: '/images/drummers/paul-bostaph.webp',
    bio: 'Paul Bostaph (born March 4, 1964, in San Francisco, California) is an American drummer and Slayer\'s longest-serving drummer outside of Dave Lombardo, holding the drum chair across three stints (1992–1996, 1997–2001 and 2013–2019), the last running until the band\'s farewell tour ended in 2019. He played Slayer\'s reunion shows in 2024 and 2025, and joined Kerry King\'s solo band, announced in February 2024, playing on its album "From Hell I Rise". Before Slayer he cut his teeth in the Bay Area thrash scene with Forbidden, and he has also recorded and toured with Testament and Exodus.',
    kitOverview: 'Paul Bostaph\'s setup during Slayer\'s final chapter centered on a Pearl Masters Maple Complete shell pack — an all-maple, double-bass configuration producer Terry Date brought in for 2015\'s Repentless, the band\'s twelfth and final studio album and the first without guitarist Jeff Hanneman. The Paul Bostaph drum set anchors on a 14x6.5" Pearl Masters steel snare tuned for a sharp, cutting crack that projects through Kerry King and Gary Holt\'s dense guitar work, driven by a Pearl Eliminator double pedal built for the machine-like consistency Bostaph brought to Slayer\'s catalog across two separate tenures.\n\nSabian\'s AAX Series cymbals rounded out the Repentless-era rig — one of only two points in Bostaph\'s career where his cymbal choice broke from the Paiste cymbals he otherwise favored: 14" AAX Stage Hi-Hats, 17" and 19" AAX X-Plosion Crashes, a 21" AAX Stage Ride, and an 18" AAXtreme China for aggressive punctuation. Bostaph carried this Pearl/Sabian configuration through Slayer\'s Final World Tour, including the band\'s last-ever show at the Forum in Los Angeles on November 30, 2019.\n\nEarlier eras document a gear journey through nearly every major drum brand: a Tama Artstar II and Paiste RUDE cymbals on his Slayer debut Divine Intervention (1994); a DW Collector\'s Series Maple kit and Zildjian A Custom cymbals on Diabolus in Musica (1998); and a Tama Starclassic Maple kit with Paiste 2002 cymbals on God Hates Us All (2001), recorded during his stints with Forbidden, Testament, and Exodus. Vater Power 5B sticks and Remo heads have remained constants across every configuration, chosen for the durability his relentless double-bass attack demands.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Paul_Bostaph',
      'https://www.discogs.com/artist/261437-Paul-Bostaph'
    ],
    gear: {
      drums: 'Pearl Masters Maple Complete (MCX)',
      snare: 'Pearl Masters Steel 14x6.5"',
      cymbals: 'Sabian AAX Series (14" AAX Stage Hi-Hats, 17" & 19" AAX X-Plosion Crashes, 21" AAX Stage Ride, 18" AAXtreme China)',
      hardware: 'Pearl Eliminator Double Pedal',
      sticks: 'Vater Power 5B',
      heads: 'Remo Powerstroke 3 / Emperor Coated / Ambassador',
      verified: true,
      sources: ['https://en.wikipedia.org/wiki/Paul_Bostaph']
    },
    photos: [
      '/images/drummers/paul-bostaph.webp'
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Vater Drumsticks', url: 'https://www.vater.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Slayer - Disciple (Drum Cam, Paso Robles)', youtubeId: 'mOy3H1kRcQI', year: 2017 },
      { title: 'Slayer - Dittohead (Drum Cam, Final World Tour)', youtubeId: 'jczYWKej2Dw', year: 2018 }
    ]
  },
  {
    id: 64,
    name: 'Sean Reinert',
    band: 'Death / Cynic',
    bands: [
      { name: 'Cynic', period: '1987–1994, 2006–2015', current: false },
      { name: 'Death', period: '1991–1992', current: false }
    ],
    genre: 'Progressive Death Metal / Technical Death Metal',
    country: 'USA',
    image: '/images/drummers/sean-reinert.webp',
    bio: 'Sean Reinert (May 27, 1971 – January 24, 2020) was an American drummer who co-founded progressive death metal band Cynic in 1987 and recorded Death\'s genre-defining Human (1991) before returning full-time to Cynic for Focus (1993). His jazz-informed, polyrhythmic style is widely credited with pioneering progressive death metal drumming.',
    kitOverview: 'Sean Reinert played Sabian cymbals from 2006, the year Cynic reunited. In a Sick Drummer Magazine feature posted in September 2006 he announced the deal himself: "I have the signed paperwork back from Sabian. I am now exclusively playing Sabian cymbals." The same feature gives the Sean Reinert cymbal setup for Cynic in 2006, piece by piece, as he listed it: 13" Manhattan Jazz Hats (HHX), 12" V-FX Mini Hats (Signature), 18" Evolution Crash (HHX), 20" Duo Ride (Hand Hammered), 16" Legacy Crash (HHX), 10" Paragon Splash (Signature), 21" Dry Ride (HHX), 14" Encore Hi-Hats (Signature), 19" Plosion Crash (HHX), 18" Legacy Crash (HHX) and 20" Thin Chinese (Hand Hammered) — eleven pieces, including three pairs of hi-hats and two rides. He listed a separate, smaller seven-piece Sabian set-up for his other band Aeon Spoke, all of it HHX.\n\nThe Sean Reinert drum kit documented for that period is a Spaun. In the 2006 interview he said: "I really love my Spaun drum kit. I\'ve had it for 7 years now", adding that it had never let him down in the studio. He gave the sizes four months later. In a January 2007 interview with The Metal Circus, Reinert said that with Cynic he played a six-piece Spaun: a 20x18 bass drum with a Tama Iron Cobra double pedal, a 14x6.5 snare, and 8x7, 10x9, 12x11 and 14x13 toms, set 12-10-8-14 from left to right because he thought of the kit as a left kit and a right kit. He named Sabian and Spaun as his sponsors and did not say who made the snare. That is a set-up he described before Cynic\'s planned summer 2007 European shows, not a record of what is on any album, and the kits he played after 2007 are not documented here. Sabian\'s artist page for Reinert, as archived in July 2019, still listed him as a drumset artist and noted that Cynic\'s Traced in Air (2008) "profiles some of the great sounds SABIAN has to offer"; it does not say which cymbals are on the album. On that page he named his favorite Sabian cymbals as a tie between his 20" Jack DeJohnette Encore ride and his 21" Ed Thigpen Crystal Ride.\n\nThe drums and cymbals Reinert used on Death\'s Human (1991) and Cynic\'s Focus (1993) are not documented here, and neither are his sticks or drumheads from any era; the only pedal documented is the Tama Iron Cobra he named in 2007. Human was recorded at Morrisound with producer Scott Burns when Reinert was 20, and it brought jazz vocabulary and polyrhythmic complexity into death metal drumming; Focus followed with Cynic, the band he co-founded with Paul Masvidal. Sean Reinert died on January 24, 2020, at age 48.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Sean_Reinert',
      'https://www.discogs.com/artist/482614-Sean-Reinert'
    ],
    gear: {
      drums: 'Spaun (six-piece Cynic kit as he described it in January 2007: 20x18 bass drum, 8x7, 10x9, 12x11 and 14x13 toms; owned about seven years as of 2006; later kits not documented)',
      cymbals: 'Sabian (endorsed from 2006; HHX, Signature and Hand Hammered models per his 2006 set-up list)',
      verified: true,
      verifiedAt: '2026-12-19',
      sources: [
        'https://sickdrummermagazine.com/?p=5464',
        'https://www.themetalcircus.com/entrevistas/sean-reinert-deathcynic-entrevistamos-al-bateria-sobre-su-carrera-y-su-instrumento/',
        'http://web.archive.org/web/20190721195708/https://sabian.com/en/artist/sean-reinert'
      ]
    },
    photos: [
      '/images/drummers/sean-reinert.webp'
    ],
    endorsements: [
      { name: 'Sabian Cymbals', url: 'http://web.archive.org/web/20190721195708/https://sabian.com/en/artist/sean-reinert' }
    ],
    videos: [
      { title: 'Sean Reinert\'s Drum Cam: Last Live with Cynic Playing "Veil of Maya"', youtubeId: 'WimJPwLdGls', year: 2015 }
    ]
  },
  {
    id: 65,
    name: 'Nick Menza',
    band: 'Megadeth',
    bands: [
      { name: 'Megadeth', period: '1989–1998, 2004', current: false }
    ],
    genre: 'Thrash Metal',
    country: 'USA',
    image: '/images/drummers/nick-menza.webp',
    bio: 'Nick Menza (July 23, 1964 – May 21, 2016) was an American drummer best known as Megadeth\'s drummer from 1989 to 1998, appearing on Rust in Peace (1990), Countdown to Extinction (1992), Youthanasia (1994), and Cryptic Writings (1997). He briefly rejoined the band in 2004, and he died after collapsing on stage during a 2016 performance with jazz-fusion band OHM.',
    kitOverview: 'Nick Menza\'s Rust in Peace-era setup was built around a Tama Artstar II in Midnight Blue finish — a birch-shell kit that proved raw speed and precision mattered more than gear prestige on Megadeth\'s 1990 thrash masterpiece. The Nick Menza drum set centered on a 14x5.5" Tama steel snare for extra brightness and crack against Megadeth\'s dense guitar arrangements, driven by a DW 5000 double pedal that carried the machine-gun double-kick on "Holy Wars... The Punishment Due" and "Tornado of Souls."\n\nZildjian A Series cymbals rounded out the kit — 14" A Hi-Hats, 16" and 18" A Crashes, and a 20" A Ride — a standard, versatile setup that delivered the balanced attack Rust in Peace\'s technical passages required. Remo Ambassador heads, with a Powerstroke 3 kick batter for focused low end, completed the Rust in Peace-era rig. Menza switched to Pearl Masters for Countdown to Extinction (1992), then upgraded to Pearl Masterworks — the most premium kit of his career — for Youthanasia (1994).\n\nHe settled on a Pearl Reference Custom kit, Sabian AA / Signature Series cymbals, and Vater Nick Menza Signature sticks for Cryptic Writings (1997), his final full studio album with Megadeth, before his 1998 departure and brief 2004 return to Megadeth. He died on May 21, 2016, collapsing on stage during a performance with jazz-fusion band OHM — a dramatic end to a career that helped define thrash metal drumming.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Nick_Menza',
      'https://www.discogs.com/artist/410708-Nick-Menza'
    ],
    gear: {
      drums: 'Pearl Reference Custom',
      snare: 'Pearl Reference Custom 14x5.5"',
      cymbals: 'Sabian AA / Signature Series',
      hardware: 'Tama Iron Cobra Double Pedal',
      sticks: 'Vater Nick Menza Signature',
      heads: 'Remo Ambassador / Powerstroke 3',
      verified: true,
      sources: ['https://en.wikipedia.org/wiki/Nick_Menza']
    },
    photos: [
      '/images/drummers/nick-menza.webp'
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://sabian.com' },
      { name: 'Vater Sticks', url: 'https://vater.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Nick Menza Drum Cam - Megadeth - The Conjuring (Live at NEC Centre, Birmingham UK, 1990)', youtubeId: '_lShTMrFVco', year: 1990 }
    ]
  },
  {
    id: 66,
    name: 'Adrian Erlandsson',
    band: 'At the Gates',
    bands: [
      { name: 'At the Gates', period: '1990–present', current: true },
      { name: 'The Haunted', period: '1996–1999, 2013–present', current: true },
      { name: 'Cradle of Filth', period: '1999–2006', current: false },
      { name: 'Paradise Lost', period: '2009–2016', current: false }
    ],
    genre: 'Melodic Death Metal',
    country: 'Sweden',
    image: '/images/drummers/adrian-erlandsson.webp',
    bio: 'Adrian Erlandsson is a Swedish drummer who co-founded At the Gates in Gothenburg in 1990 and delivered the D-beat-driven blast-beat performance on Slaughter of the Soul (1995) that became the blueprint for the entire Gothenburg melodic death metal sound. He also founded The Haunted in 1996 and has drummed for Cradle of Filth (1999–2006) and Paradise Lost (2009–2016); he is the brother of Arch Enemy drummer Daniel Erlandsson.',
    kitOverview: 'Adrian Erlandsson\'s current rig centers on a Tama Starclassic Bubinga kit with twin 22" bass drums — a four-tom, double-kick configuration adopted in 2014 for At the Gates\' reunion album "At War with Reality," carrying forward the mature rig he had developed across his years with The Haunted, Cradle of Filth, and his 2009–2016 stint with Paradise Lost. The Adrian Erlandsson drum set anchors on a Tama Starclassic Bubinga 14x6.5" snare, its hardwood shell delivering the body and depth his D-beat-driven melodic death metal foundation demands beneath At the Gates\' tremolo-picked guitar melodies.\n\nSabian\'s AAX/HHX Series cymbals define the Adrian Erlandsson drum kit\'s cutting edge: 15" HHX Xcelerator hi-hats driving the relentless eighth-note pulse beneath his signature D-beat, a 20" AAX Iso crash for accent, and a 19" AAX Paragon China marking every riff transition with the aggressive, trashy punctuation that became a genre signature on "Blinded by Fear." A Monolit Czarcie Kopyto double pedal — a boutique Polish pedal — drives the twin-kick foundation, giving Erlandsson the physical independence behind Slaughter of the Soul\'s full-velocity blast-beat entrances and the dynamically-controlled grooves of the band\'s reunion-era material.\n\nErlandsson\'s gear history began modestly: a budget Pearl Export kit carried At the Gates through the underground, studio-house-kit circumstances of Slaughter of the Soul (1995) at Studio Fredman, a deliberate contrast to the prestige gear he later adopted. Vic Firth American Classic Rock Nylon Tip sticks — received as artist-only custom-printed batches through his endorsement deal — and Evans EMAD Onyx and EC Reverse Dot heads round out the rig he has carried across At the Gates\' full-time 2008 reformation, The Haunted\'s 2013 return, and his stints with Cradle of Filth and Paradise Lost.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Adrian_Erlandsson',
      'https://www.discogs.com/artist/354902-Adrian-Erlandsson'
    ],
    gear: {
      drums: 'Tama Starclassic Bubinga',
      snare: 'Tama Starclassic Bubinga 14x6.5"',
      cymbals: 'Sabian AAX/HHX Series (15" HHX Xcelerator Hi-Hats, 20" AAX Iso Crash, 19" AAX Paragon China)',
      hardware: 'Monolit Czarcie Kopyto Double Pedal',
      sticks: 'Vic Firth American Classic Rock Nylon Tip (ROCKN)',
      heads: 'Evans EMAD Onyx / EC Reverse Dot',
      verified: true,
      sources: ['https://en.wikipedia.org/wiki/Adrian_Erlandsson']
    },
    photos: [
      '/images/drummers/adrian-erlandsson.webp'
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Vic Firth Sticks', url: 'https://vicfirth.zildjian.com' },
      { name: 'Evans Drumheads', url: 'https://www.evansdrumheads.com' }
    ],
    videos: [
      { title: 'At The Gates - Blinded By Fear [Official Video]', youtubeId: 'nCtjAmtIGf0', year: 1995 }
    ]
  },
  {
    id: 67,
    name: 'Jon Dette',
    band: 'ex-Slayer',
    bands: [
      { name: 'Slayer', period: '1996–1997', current: false },
      { name: 'Testament', period: '1994–1995, 1997–1998', current: false },
      { name: 'Anthrax', period: '2010', current: false }
    ],
    genre: 'Thrash Metal',
    country: 'USA',
    image: '/images/drummers/jon-dette.webp',
    bio: 'Jon Dette (born August 25, 1967, in Milwaukee, Wisconsin) is an American drummer best known as Slayer\'s touring drummer during 1996–1997, filling in for Paul Bostaph and learning the band\'s full live set on short notice. He also toured with Testament across two stints, 1994–1995 and 1997–1998, never recording a studio album with the band — Testament\'s studio albums released in that era and afterward, The Gathering (1999), The Formation of Damnation (2008), and Dark Roots of Earth (2012), were recorded by Dave Lombardo, Paul Bostaph, and Gene Hoglan respectively — and filled in for Charlie Benante on a 2010 Anthrax tour.',
    kitOverview: 'Jon Dette\'s Slayer-era rig was built around a Ludwig Classic Maple kit — a gear choice that set him apart from every other Slayer drummer, since Dave Lombardo played Tama throughout the band\'s founding era and Paul Bostaph moved through DW and other setups. The Jon Dette drum set centered on twin 22" Ludwig Classic Maple bass drums to execute the sustained double-kick patterns Slayer\'s catalog — "Raining Blood," "Angel of Death," "Seasons in the Abyss" — demands, paired with a 14x6.5" metal or maple snare tuned medium-bright for the cut and authority thrash metal\'s dense guitar mix requires.\n\nSabian and Zildjian cymbals rounded out the Jon Dette drum kit across his Slayer and Testament tenures: 14" hi-hats for the fast, articulate sixteenth-note pulse thrash metal\'s 180–220 BPM tempos demand, 16" and 18" crashes for structural accents, a 20" ride, and an 18" China for the aggressive punctuation Slayer\'s most intense passages require. A DW 9000 or Tama Iron Cobra double bass pedal drove his sustained double-kick work, giving Dette the pedal consistency needed to learn Slayer\'s entire live set on short notice in 1996 and execute it reliably from his first night on tour.\n\nRemo Powerstroke 3 heads on the kick, Emperor Coated heads on the toms, and Coated Ambassador on the snare completed the rig, chosen for the focused attack and two-ply durability thrash metal\'s high-impact playing demands across long tours. Promark or Vater 5B sticks — a heavier model favored for authority and durability — carried Dette through his two touring stints as Testament\'s touring drummer (1994–1995, 1997–1998), plus his 2010 fill-in stint for Charlie Benante on an Anthrax tour.',
    sameAs: [
      'https://en.wikipedia.org/wiki/Jon_Dette',
      'https://www.discogs.com/artist/569672-Jon-Dette'
    ],
    gear: {
      drums: 'Ludwig Classic Maple',
      snare: '14x6.5" Metal or Maple Snare',
      cymbals: 'Sabian AAX / Zildjian A Series (14" Hi-Hats, 16" & 18" Crash, 20" Ride, 18" China)',
      hardware: 'DW 9000 or Tama Iron Cobra Double Pedal',
      sticks: 'Promark / Vater 5B',
      heads: 'Remo Powerstroke 3 (Kick) / Emperor Coated (Toms) / Coated Ambassador (Snare)',
      verified: true,
      sources: ['https://en.wikipedia.org/wiki/Jon_Dette']
    },
    photos: [
      '/images/drummers/jon-dette.webp'
    ],
    endorsements: [
      { name: 'Ludwig Drums', url: 'https://www.ludwig-drums.com' },
      { name: 'Sabian Cymbals', url: 'https://www.sabian.com' },
      { name: 'Zildjian Cymbals', url: 'https://zildjian.com' },
      { name: 'Remo Drumheads', url: 'https://remo.com' }
    ],
    videos: [
      { title: 'Slayer - Killing Fields (Drum Playthrough by Former Slayer Drummer Jon Dette)', youtubeId: 'jbvzXH__12k', year: 2022 }
    ]
  },
  {
    id: 68,
    name: 'Jimmy DeGrasso',
    band: 'Megadeth',
    bands: [
      { name: 'Megadeth', period: '1998–2002', current: false },
      { name: 'Y&T', period: '1987–1991, 1995–1997', current: false },
      { name: 'Suicidal Tendencies', period: '1992–1995', current: false },
      { name: 'Alice Cooper', period: '1994–1998, 2008–2010', current: false }
    ],
    genre: 'Thrash Metal',
    country: 'USA',
    image: '/images/drummers/jimmy-degrasso.webp',
    bio: "Jimmy DeGrasso (born March 16, 1963, in Bethlehem, Pennsylvania) is an American drummer best known for his 1998–2002 tenure in Megadeth, recording Risk (1999), The World Needs a Hero (2001), and the band's first live release, Rude Awakening (2002). He relocated to Los Angeles in the 1980s and played on pre-production demos for Ozzy Osbourne's The Ultimate Sin, though he was replaced by Randy Castillo before recording began. He went on to touring/recording stints with Y&T, Suicidal Tendencies, and Alice Cooper, and later drummed for Dokken, Black Star Riders, and Ratt.",
    kitOverview: "Jimmy DeGrasso's Megadeth-era rig centered on a Pearl drum kit paired with his own Pearl JD1455 signature snare — a 14x5.5\" hammered brass shell with gold-plated hardware that Pearl unveiled at the 2008 NAMM Show, built for the cut and authority loud, amplified thrash metal demands. Sabian cymbals rounded out the setup, a relationship DeGrasso has maintained across his touring career with Megadeth, Alice Cooper, and other hard rock acts.\n\nPromark drumsticks and Evans drumheads completed the rig DeGrasso used through Megadeth's Risk (1999) and The World Needs a Hero (2001) sessions and the Rude Awakening (2002) live recording — his highest-profile tenure after joining the band with only days of notice to learn its full back catalogue.",
    sameAs: [
      'https://en.wikipedia.org/wiki/Jimmy_DeGrasso',
      'https://sabian.com/artist/jimmy-degrasso/'
    ],
    gear: {
      drums: 'Pearl',
      snare: 'Pearl JD1455 Jimmy DeGrasso Signature 14x5.5" Hammered Brass',
      cymbals: 'Sabian',
      sticks: 'Promark',
      heads: 'Evans',
      verified: true,
      notes: 'Hardware/pedal brand not independently confirmed — omitted rather than guessed.',
      sources: ['https://sabian.com/artist/jimmy-degrasso/', 'https://www.musicradar.com/news/drums/namm-2008-megadeth-drummer-reveals-pearl-signature-snare-126963', 'https://www.sweetwater.com/store/detail/JD1455--pearl-jimmy-degrasso-signature-snare']
    },
    photos: [
      '/images/drummers/jimmy-degrasso.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/7/7e/Jimmy_DeGrasso_by_bigdrumthump.jpg (CC BY 2.0, bigdrumthump)
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://sabian.com' },
      { name: 'Promark Sticks', url: 'https://www.daddario.com/promark' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' }
    ],
    videos: [
      { title: 'Jimmy DeGrasso (Megadeth) Interview with Jason Saulnier', youtubeId: 'nTduRvhytiY', year: 2012 }
    ]
  },
  {
    id: 69,
    name: 'Nick Barker',
    band: 'Dimmu Borgir',
    bands: [
      { name: 'Cradle of Filth', period: '1993–1999', current: false },
      { name: 'Dimmu Borgir', period: '1999–2004', current: false },
      { name: 'Lock Up', period: '1998–2020', current: false }
    ],
    genre: 'Black Metal / Death Metal',
    country: 'UK',
    image: '/images/drummers/nick-barker.webp',
    bio: "Nicholas Howard Barker (born April 25, 1973, in Chesterfield, Derbyshire, England) is a British extreme metal drummer. He joined Cradle of Filth in 1993, recording The Principle of Evil Made Flesh (1994), Vempire or Dark Faerytales in Phallustein (1996), Dusk... and Her Embrace (1996), Cruelty and the Beast (1998), and From the Cradle to Enslave (1999) before departing in 1999. He then joined Norwegian symphonic black metal band Dimmu Borgir, recording Puritanical Euphoric Misanthropia (2001) and Death Cult Armageddon (2003) during his 1999–2004 tenure. In 1998 he co-founded the grindcore supergroup Lock Up with Napalm Death's Shane Embury, recording Pleasures Pave Sewers (1999), Hate Breeds Suffering (2002), and Demonization (2017) before leaving the band in 2020. He has also done session and touring work for Testament, Old Man's Child, Exodus, Brujeria, Gorgoroth/God Seed, Anaal Nathrakh, and Benediction.",
    kitOverview: "Nick Barker is an official Sonor artist, endorsed by the German drum manufacturer across his touring and session career in extreme metal. Sonor's own artist page credits him for his work with Cradle of Filth (1993–1999) and Dimmu Borgir (1999–2004), alongside his ongoing role in the grindcore supergroup Lock Up and session credits for Testament, Old Man's Child, and Exodus, among others.\n\nSonor's artist materials do not publish a specific kit model, snare spec, cymbal brand, or drumhead endorsement for Barker, so this profile omits those fields rather than guessing — a Nick Barker drum kit breakdown at the same component-level detail as many of his peers isn't independently documented as of this writing.",
    sameAs: [
      'https://en.wikipedia.org/wiki/Nick_Barker_(drummer)'
    ],
    gear: {
      drums: 'Sonor',
      verified: true,
      notes: 'Official Sonor artist endorsement confirmed; specific kit model, snare, cymbals, sticks, and heads are not publicly documented — omitted rather than guessed.',
      sources: ['https://www.sonor.com/drums/artists/artists-detail/nick-barker']
    },
    photos: [
      '/images/drummers/nick-barker.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/2/29/Nick_Barker_%282013%29.jpg (CC BY 2.0, Florian Stangl)
    ],
    endorsements: [
      { name: 'Sonor Drums', url: 'https://www.sonor.com' }
    ],
    videos: [
      { title: 'LOCK UP - Accelerated Mutation - Nicholas Barker - Live in Poland (Drum Cam)', youtubeId: 'm1VxJvAR6NU', year: 2017 },
      { title: 'Czarcie Kopyto Drum Cam - Nicholas Barker (Lock Up) - Brethren of the Pentagram, Krakow', youtubeId: 'PMaxFEL5zbo', year: 2017 }
    ]
  },
  {
    id: 70,
    name: 'Alex Rüdinger',
    band: 'Trivium',
    bands: [
      { name: 'Threat Signal', period: '2010–2012', current: false },
      { name: 'The HAARP Machine', period: '2012–2013', current: false },
      { name: 'The Faceless', period: '2013–2014', current: false },
      { name: 'Conquering Dystopia', period: '2013–present', current: true },
      { name: 'Good Tiger', period: '2015–2018', current: false },
      { name: '7 Horns 7 Eyes', period: '2018–present', current: true },
      { name: 'Trivium', period: '2025–present', current: true }
    ],
    genre: 'Technical Death Metal / Progressive Metal',
    country: 'USA',
    image: '/images/drummers/alex-rudinger.webp',
    bio: "Alex Rüdinger (born November 18, 1991, in Frederick, Maryland) is an American drummer known for his technical, high-precision playing across progressive and technical death metal. He received his first drum kit at age 12 and began his professional career at 18, filling in for Threat Signal and appearing on the band's self-titled album (2011) before departing in April 2012. He went on to join The HAARP Machine (2012–2013) and technical death metal band The Faceless (2013–2014), and has been a member of the instrumental project Conquering Dystopia since 2013 and progressive band 7 Horns 7 Eyes since 2018. He also drummed in the progressive metalcore band Good Tiger from 2015 to 2018. Beyond his studio bands, Rüdinger has done extensive session and touring work, including studio credits with Whitechapel (Kin, 2021), Nonvector (Ashen Time, 2024), Cognizance, and Intronaut, tour fill-ins with Monuments (2014) and Revocation, and live touring with Whitechapel (2019–2021) and Light the Torch (2021). He joined Trivium in October 2025, replacing Alex Bent, played his first show with the band on October 31, 2025, and made his recording debut with them on \"Crown in the Grave\" (2026).",
    kitOverview: "Alex Rüdinger is an official Tama Drums artist, playing a Tama Starclassic Performer B/B kit — Tama's own artist page lists a 20x16\" bass drum and 14x6\" STARPHONIC Brass snare (with an SLP Black Brass snare as an alternate), 8x7\" and 10x7\" rack toms, and 14x12\" and 16x14\" floor toms, driven by Tama Speed Cobra bass drum pedals and hi-hat stands on Tama Roadpro stands and a 1st Chair Ergo-Rider throne.\n\nRüdinger is also a D'Addario/Evans artist: Evans' own artist page credits him with a UV EQ4 Coated bass batter, G2 Clear tom batters, an HD Dry snare batter with a Snare Side 300 reso, and a G1 Clear/EQ3-NP Black bass reso combination. He is additionally a longtime Meinl Cymbals artist, endorsing Meinl's Byzance and MB20 cymbal lines, though Meinl does not publish a component-level spec sheet as detailed as Tama's and Evans', so this profile omits a specific cymbal-by-cymbal breakdown rather than guessing model sizes.",
    sameAs: [
      'https://en.wikipedia.org/wiki/Alex_R%C3%BCdinger',
      'https://www.instagram.com/alexrudinger/'
    ],
    gear: {
      drums: 'Tama Starclassic Performer B/B',
      snare: 'Tama STARPHONIC Brass 14x6" (or SLP Black Brass alternate)',
      hardware: 'Tama Speed Cobra Bass Drum Pedals, Tama Speed Cobra Hi-Hat Stand, Tama Roadpro Stands, Tama 1st Chair Ergo-Rider Throne',
      heads: "Evans (UV EQ4 Coated bass batter, G2 Clear tom batters, HD Dry snare batter, Snare Side 300, G1 Clear/EQ3-NP Black bass reso)",
      cymbals: 'Meinl Cymbals (Byzance and MB20 series; specific models not independently documented — omitted rather than guessed)',
      verified: true,
      verifiedAt: '2026-07-23',
      sources: ['https://www.tama.com/usa/artists/detail/975.html', 'https://www.daddario.com/artists/evans-drumheads/alex_rudinger/']
    },
    photos: [
      '/images/drummers/alex-rudinger.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/7/75/Whitechapel_Full_Force_2019_07_%28cropped%29.jpg (used as Alex Rüdinger's photo on his English Wikipedia infobox)
    ],
    endorsements: [
      { name: 'Tama Drums', url: 'https://www.tama.com' },
      { name: 'Evans Drumheads', url: 'https://www.daddario.com/evans' },
      { name: 'Meinl Cymbals', url: 'https://www.meinlcymbals.com' }
    ],
    videos: [
      { title: 'Alex Rudinger (Drum Playthrough) - Cause For Concern', youtubeId: '6WHuhqN9WSk', year: 2013 },
      { title: 'Alex Rüdinger | Intronaut "Cubensis" (DRUM PLAYTHROUGH)', youtubeId: 'D4bO3EMMShU', year: 2020 },
      { title: 'Alex Rudinger - TRIVIUM - "CATASTROPHIST"', youtubeId: '8O92AS-Drhk', year: 2026 }
    ]
  },
  {
    id: 71,
    name: 'John Longstreth',
    band: 'Origin',
    bands: [
      { name: 'Angelcorpse', period: '1995–1998, 2006–2007', current: false },
      { name: 'Origin', period: '1999–2003, 2006–present', current: true },
      { name: 'Skinless', period: '2003', current: false },
      { name: 'Hate Eternal', period: '2018 (touring fill-in)', current: false }
    ],
    genre: 'Technical Death Metal / Brutal Death Metal',
    country: 'USA',
    image: '/images/drummers/john-longstreth.webp',
    bio: "John Longstreth is an American drummer widely regarded as one of extreme metal's fastest and most technically accomplished, known for his work with Origin, Angelcorpse, and Skinless. A Kansas City, Missouri native now based in New York City, he grew up around jazz drumming — his father was a Kansas City jazz musician for fifty years, exposing John early on to Buddy Rich, Miles Davis, and John Coltrane — before early thrash bands like Slayer pulled him toward extreme metal. He co-founded Angelcorpse in 1995, recording Hammer of Gods (1996) and Exterminate (1998) before departing; he rejoined for the band's 2006–2007 reunion. Since 1999 he has been the driving force behind technical death metal band Origin (with a 2003–2006 hiatus), recording Informis Infinitas Inhumanitas (2002), Antithesis (2008), Entity (2011), Omnipresent (2014), Unparalleled Universe (2017), and Chaosmos (2022). He also drummed for Skinless in 2003, and has done extensive session and touring work for Dying Fetus, Dim Mak, Gorguts, Unmerciful, Codex Ritual, Exhumed, and The Red Chord — including filling in for regular drummer Hannes Grossmann on Hate Eternal's November 2018 US tour. Longstreth is credited with pioneering double-stroke bass drum technique and the one-handed drum roll within extreme metal, and released his own instructional DVD, Drumming of a Madman.",
    kitOverview: "John Longstreth is an endorsed Pearl Drums artist, though Pearl's own artist specification page could not be independently accessed for this profile (it blocks automated requests) — so specific shell sizes and finish are omitted rather than guessed. His documented cymbal setup, per Meinl Cymbals' own artist page, uses the Classics Custom Dark series — an 8\" Dark Splash, 14\" Dark Hihats, and 18\" Dark China — alongside a Generation X 12\"/14\" Trash Hat for the metallic, choked accents heard across his Origin blast-beat patterns.\n\nHe plays Scorpion Percussion's \"Wee Heavy\" signature drumsticks, and drives his kick pedals with ACD Unlimited hardware paired with FootBlaster triggers — a rig built around sustaining the high-speed, high-endurance blast beats and double-bass patterns that define his reputation as one of death metal's fastest drummers.",
    sameAs: [
      'https://www.wikidata.org/wiki/Q11727929',
      'https://www.instagram.com/longstrethjohn/',
      'https://www.discogs.com/artist/474966-John-Longstreth',
      'https://www.allmusic.com/artist/john-longstreth-mn0001899210'
    ],
    gear: {
      drums: 'Pearl (endorsement confirmed via his own Scorpion Percussion artist bio; specific kit model/shell sizes not independently documented — omitted rather than guessed)',
      cymbals: 'Meinl Classics Custom Dark Series (8" Dark Splash, 14" Dark Hihat, 18" Dark China) + Meinl Generation X 12"/14" Trash Hat',
      hardware: 'ACD Unlimited Bass Drum Pedals, FootBlaster Triggers',
      sticks: 'Scorpion Percussion "Wee Heavy" Signature Drumsticks',
      verified: true,
      verifiedAt: '2026-07-23',
      sources: ['https://scorpionpercussion.com/pages/john-longstreth-signature-artist', 'https://meinlcymbals.com/en/artists/john-longstreth-a12223.html']
    },
    photos: [
      '/images/drummers/john-longstreth.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/3/35/John_Longstreth.png (CC BY 3.0, Duude125; live-performance screenshot, Hate Eternal set, Anthology, Rochester NY, Nov 10 2018 — the tour where Longstreth filled in on drums)
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Meinl Cymbals', url: 'https://meinlcymbals.com' },
      { name: 'Scorpion Percussion', url: 'https://scorpionpercussion.com' },
      { name: 'ACD Unlimited', url: 'https://www.acd-unlimited.at' },
      { name: 'FootBlaster', url: 'https://footblaster.com' }
    ],
    videos: [
      { title: 'Origin-John Longstreth Drum Cam at M.O.D 2010- Staring from the Abyss', youtubeId: 'KuxQtRN9wG0', year: 2010 },
      { title: 'Origin - John Longstreth DRUM CAM Summer Slaughter 8/11/17 The Grove Of Anaheim, CA', youtubeId: 'zEeDn_ITQag', year: 2017 },
      { title: 'ORIGIN - Disease Called Man - John Longstreth. Live in Germany 2024 (Drum Cam)', youtubeId: 'UIXrlasrFtk', year: 2024 }
    ],
    quotes: [
      { text: "Embrace the art! Whether it's two-foot blasting, double strokes, one-handed rolls, triggers, etc., if it makes you feel good as a player, USE IT!", source: "Modern Drummer", year: 2011 },
      { text: "They have to write sensibly, not only to keep it interesting for the listener, but to keep it playable for the damn drummer.", source: "Exclaim!", year: 2008 }
    ]
  },
  {
    id: 72,
    name: 'Waltteri Väyrynen',
    band: 'Opeth',
    bands: [
      { name: 'Paradise Lost', period: '2015–2022 (session 2015–2016, official from 2016)', current: false },
      { name: 'Bodom After Midnight', period: '2020–2021', current: false },
      { name: 'Abhorrence', period: '2016–present', current: true },
      { name: 'Opeth', period: '2022–present', current: true }
    ],
    genre: 'Progressive Metal / Gothic Doom Metal',
    country: 'Finland',
    image: '/images/drummers/waltteri-vayrynen.webp',
    bio: "Waltteri Väyrynen is a Finnish drummer born July 5, 1994, in Puolanka, Finland, now based in Helsinki. He first appeared as a session drummer for British gothic doom metal band Paradise Lost in 2015, became an official member in 2016, and recorded the albums Medusa (2017) and Obsidian (2020) with the band before departing in September 2022. In 2020, while still in Paradise Lost, he joined Bodom After Midnight — the project former Children of Bodom frontman Alexi Laiho formed after that band's 2019 split — tracking material later released posthumously as the Paint the Sky with Blood EP (2021) following Laiho's death in December 2020. Väyrynen has also drummed for Finnish death metal band Abhorrence since 2016 and performed live with Bloodbath. In September 2022 he joined Swedish progressive metal band Opeth, replacing longtime drummer Martin Axenrot, and recorded his first album with the band, The Last Will and Testament (2024). His stated influences include Dirk Verbeuren, Kai Hahto, and Daniel Erlandsson.",
    kitOverview: "Waltteri Väyrynen is an endorsed Pearl Drums artist — the relationship is confirmed via Pearl's own artist roster, though that page blocks automated access; Antelope Audio's writeup of his 2020 studio session at Orgone Studios independently corroborates the Pearl (and Sabian) gear from his Paradise Lost years, when specific shell sizes and finish went undocumented. For the Opeth era, XLN Audio's feature on his kit quotes him describing the kit he got just before tracking \"The Last Will and Testament\" (2024): a Pearl Reference Pure kit — one of the last made before Pearl discontinued the line — built around two separate 22\" kick drums tuned slightly apart on purpose, a steel snare praised for its sensitivity, and Pearl Eliminator quad beaters (felt side, for that session). His Sabian cymbal endorsement is documented on Sabian's own artist page, which names a 22\" HH Power Bell Ride as his favourite piece in the setup — the rest of his cymbal lineup isn't itemized there, so only that confirmed piece is listed here.\n\nHe plays Wincent's W-5BXL signature stick model, announced through Wincent's artist roster in December 2022.",
    sameAs: [
      'https://en.wikipedia.org/wiki/Waltteri_V%C3%A4yrynen',
      'https://www.wikidata.org/wiki/Q33524365',
      'https://www.instagram.com/waltsunfyre/',
      'https://www.discogs.com/artist/5371255-Waltteri-V%C3%A4yrynen',
      'https://www.allmusic.com/artist/waltteri-v%C3%A4yrynen-mn0003667066'
    ],
    gear: {
      drums: 'Pearl Reference Pure (Opeth era, per XLN Audio\'s feature on his kit: two separate 22" kicks tuned slightly apart, acquired just before tracking "The Last Will and Testament" (2024); Paradise Lost-era kit model/shell sizes remain not independently documented — omitted rather than guessed)',
      snare: 'Steel snare, specific model unconfirmed (praised for sensitivity per XLN Audio\'s feature on his kit)',
      cymbals: 'Sabian (endorsed artist; confirmed favourite piece per Sabian\'s own artist page: 22" HH Power Bell Ride — full setup not itemized there, so omitted rather than guessed)',
      hardware: 'Pearl Eliminator quad beaters (felt side used per XLN Audio\'s feature on his kit)',
      sticks: 'Wincent W-5BXL',
      verified: true,
      verifiedAt: '2026-12-15',
      sources: ['https://sabian.com/artist/waltteri-vayrynen/', 'https://www.drummingnewsnetwork.com/?p=11605', 'https://en.antelopeaudio.com/2020/05/recording-drums-with-waltteri-vayrynen/', 'https://www.xlnaudio.com/blog/from-pots-pans-to-progressive-precision']
    },
    photos: [
      '/images/drummers/waltteri-vayrynen.webp' // Original: https://upload.wikimedia.org/wikipedia/commons/a/a4/Paradise_Lost_Rockharz_2018_03.jpg (CC BY, Stefan Bollmann; Paradise Lost live at Rockharz Open Air 2018, Ballenstedt, Germany)
    ],
    endorsements: [
      { name: 'Pearl Drums', url: 'https://pearldrum.com' },
      { name: 'Sabian Cymbals', url: 'https://sabian.com' },
      { name: 'Wincent Drumsticks', url: 'https://www.wincentdrumsticks.com' }
    ],
    videos: [
      { title: "Waltteri Väyrynen: Paradise Lost - Forsaken (live drum cam, Athens '22)", youtubeId: 'sCHoc7OO9TE', year: 2022 },
      { title: 'Waltteri Väyrynen: Paradise Lost - Serenity (drum cam from Electric Ballroom, London 2022)', youtubeId: 'J4lvVPr7ENg', year: 2022 },
      { title: 'Waltteri Väyrynen - Opeth - Paragraph 7 (§7) - live drum cam', youtubeId: 'mfpiRNoNONU', year: 2026 }
    ],
    quotes: [
      { text: "I realized I never posted publicly this video that eventually got me the gig in Opeth.", source: "Blabbermouth.net", year: 2025 }
    ]
  }
];

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { genre, search } = req.query;
  let results = drummers;

  if (genre) {
    results = results.filter(d =>
      d.genre.toLowerCase().includes(genre.toLowerCase())
    );
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.band.toLowerCase().includes(q)
    );
  }

  // Brand directories need current setups. Keep the default roster response lean.
  const includeGear = req.query.include === 'gear';
  res.status(200).json(results.map(({ id, name, band, genre, country, image, gear }) => ({
    id, name, band, genre, country, image, ...(includeGear ? { gear } : {})
  })));
}

// Use the same profile URL for HTML, Markdown and article validation.
export function drummerSlug(name) {
  return name.toLowerCase()
    .replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u')
    .replace(/é|è|ê|ë/g, 'e').replace(/í|ì|î|ï/g, 'i').replace(/ó|ò|ô/g, 'o')
    .replace(/ú|ù|û/g, 'u').replace(/ñ/g, 'n').replace(/ß/g, 'ss')
    .replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

// Export drummers array for use in combined API endpoints
export { drummers };
