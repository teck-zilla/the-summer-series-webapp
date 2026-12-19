(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});

    ns.CATALOG = {
        projects: {
            sz1: {
                id: 'sz1',
                series: 'summer',
                number: '01',
                title: 'Summer Zilla I',
                shortTitle: 'Summer Zilla I',
                year: '2018',
                label: 'Str8Buttah Productions',
                format: '10-Track Instrumental Album',
                cover: 'assets/images/covers/summer-zilla-1.jpg',
                coverSmall: 'assets/images/covers/summer-zilla-1-480.jpg',
                coverWidth: 900,
                coverHeight: 900,
                coverAlt: 'Summer Zilla album cover showing a basketball hoop silhouetted by palm trees against a golden-hour sunset sky',
                releaseDate: '2018',
                credits: 'Produced by Teck-Zilla • Str8Buttah Productions',
                moods: ['Golden Hour Boom-Bap', 'Crate Digging', 'Warm Synths'],
                bandcampUrl: 'https://str8buttah.bandcamp.com/album/summer-zilla',
                bandcampAlbumId: '2944036959',
                bandcampLinkColor: 'E06D3B',
                synopsis:
                    'Released in 2018 via Str8Buttah Productions, Summer Zilla is a 10-track sun-soaked instrumental album built for warm days and nostalgic hip-hop vibes. It blends mellow grooves, crisp percussion, and classic crate-digging textures across tracks like "Welcome to Summer," "Beach Cheers," "Vanilla Drenched," and "Dear Summer."',
                tracklistTitle: 'Full Tracklist',
                tracks: [
                    'Welcome to Summer',
                    'Beach Cheers',
                    '843645',
                    'Summer Zilla',
                    'Beaucoup',
                    'Summer Camp (Interlude)',
                    'By Buy Bye',
                    'Vanilla Drenched',
                    'You, Me and Summer',
                    'Dear Summer'
                ]
            },
            pst89: {
                id: 'pst89',
                series: 'summer',
                number: '02',
                title: "Pre Summer Tape '89",
                shortTitle: "Pre Summer '89",
                year: '2020',
                label: 'Str8Buttah Productions',
                format: '4-Track EP • ~9 Min',
                cover: 'assets/images/covers/pre-summer-tape-89.jpg',
                coverSmall: 'assets/images/covers/pre-summer-tape-89-480.jpg',
                coverWidth: 900,
                coverHeight: 900,
                coverAlt: "Pre Summer Tape '89 EP cover showing a clear cassette tape with unspooled magnetic ribbon and a rewinding pen on a teal and yellow backdrop",
                releaseDate: 'April 30, 2020',
                credits: 'Produced by Teck-Zilla • Vintage Tape & Vinyl Cuts',
                moods: ['4-Track EP', 'Cassette Warmth', 'Laid-Back Prelude'],
                bandcampUrl: 'https://str8buttah.bandcamp.com/album/pre-summer-tape-89',
                bandcampAlbumId: '3404585647',
                bandcampLinkColor: '3A7D7C',
                synopsis:
                    "Released on April 30, 2020 via Str8Buttah Productions, Pre Summer Tape '89 is a 4-track EP described as the musical equivalent of comfort food for hip-hop heads. Clocking in at around 9 minutes, it feels like a polished mix of favorite sounds pulled from stacks of vintage tapes and vinyl, offering a bright, laid-back prelude to summer.",
                tracklistTitle: 'EP Tracklist',
                tracks: [
                    'Less Mondays, More Summer',
                    'Summertime Plan',
                    '1000 Lonely Summers',
                    'Summer Happiness'
                ]
            },
            sz2: {
                id: 'sz2',
                series: 'summer',
                number: '03',
                title: 'Summer Zilla II',
                shortTitle: 'Summer Zilla II',
                year: '2024',
                label: 'Str8Buttah Productions',
                format: '10-Track Instrumental Album',
                cover: 'assets/images/covers/summer-zilla-2.jpg',
                coverSmall: 'assets/images/covers/summer-zilla-2-480.jpg',
                coverWidth: 900,
                coverHeight: 900,
                coverAlt: 'Summer Zilla II album cover featuring a mint vintage camper van parked under coastal palm trees by a blue ocean sky',
                releaseDate: 'July 31, 2024',
                credits: 'Produced by Teck-Zilla • Narration by Yemoja',
                moods: ['90s Boom-Bap', 'Coastal Soul', 'Spoken Interludes'],
                bandcampUrl: 'https://str8buttah.bandcamp.com/album/summer-zilla-ii',
                bandcampAlbumId: '4035426226',
                bandcampLinkColor: 'D4472A',
                synopsis:
                    'A follow-up instrumental album delivering signature summer-type 90s boom-bap vibes. Featuring sultry narration throughout by Nigerian rapper and fashion stylist Yemoja, Summer Zilla II deepens the series\' warm, soulful atmosphere with tracks like "Return To Summer (Summer Madness)," "Summer Soul," "Definition Of Summer," "Son Of Summer," "Wishing On A Summer Ray," "Black Summer Love," and "Requiem For Summer."',
                tracklistTitle: 'Full Tracklist',
                tracks: [
                    'Return To Summer (Summer Madness)',
                    'Summer Soul',
                    'Summer Zilla II',
                    'Definition Of Summer',
                    'Son Of Summer',
                    'Summer Break (Skit)',
                    'Summer Society Theme',
                    'Wishing On A Summer Ray',
                    'Black Summer Love',
                    'Requiem For Summer'
                ]
            },
            souledOff: {
                id: 'souledOff',
                series: 'soul',
                number: '01',
                title: 'Souled Off: A Dedication To Molly Molls',
                shortTitle: 'Souled Off',
                year: '2013',
                label: 'Str8Buttah Productions',
                format: '11-Track Beat Tape',
                cover: 'assets/images/covers/souled-off.jpg',
                coverSmall: 'assets/images/covers/souled-off-480.jpg',
                coverWidth: 900,
                coverHeight: 900,
                coverAlt: 'Souled Off: A Dedication To Molly Molls cover showing Teck-Zilla in a suit and cap against a retro halftone dot backdrop with Str8Buttah and thewordisbond.com logos',
                releaseDate: 'July 3, 2013',
                credits: 'Produced & Mixed by Teck-Zilla • Mastered by Jemi Satinayah',
                moods: ['Soul Samples', 'Hard Beat Breaks', 'Debut Collection'],
                bandcampUrl: 'https://str8buttah.bandcamp.com/album/souled-off-a-dedication-to-molly-molls',
                bandcampAlbumId: '2284438484',
                bandcampLinkColor: '2A636E',
                synopsis:
                    'Presented by Str8Buttah Productions in conjunction with thewordisbond.com, Souled Off: A Dedication To Molly Molls is an 11-track love-themed instrumental collection built from rich soul samples and hard beat breaks—reflecting on love, lust, heartbreak, and solitude.',
                tracklistTitle: 'Full Tracklist',
                tracks: [
                    'Love Is Waiting',
                    'Never Say Never',
                    'Pieces Of A Broken Heart',
                    'Souled Off',
                    'And She Said',
                    'Summer Of Fall',
                    'All Kosher',
                    'Fall Of Summer',
                    'To You',
                    'Still Waiting, For Love?',
                    'Let Me'
                ]
            },
            jetSoul: {
                id: 'jetSoul',
                series: 'soul',
                number: '02',
                title: 'Jet Soul Musique',
                shortTitle: 'Jet Soul Musique',
                year: '2018',
                label: 'Str8Buttah Productions',
                format: '5-Track Instrumental EP',
                cover: 'assets/images/covers/jet-soul-musique.jpg',
                coverSmall: 'assets/images/covers/jet-soul-musique-480.jpg',
                coverWidth: 900,
                coverHeight: 900,
                coverAlt: 'Jet Soul Musique cover featuring glowing white digital aircraft cabin display text and illuminated no-smoking and seatbelt icons',
                releaseDate: 'January 19, 2018',
                credits: 'Produced by Teck-Zilla • Str8Buttah Productions',
                moods: ['Travel Soundtrack', '5-Track EP', 'In-Flight Vibes'],
                bandcampUrl: 'https://str8buttah.bandcamp.com/album/jet-soul-musique',
                bandcampAlbumId: '1727300689',
                bandcampLinkColor: '3A7D7C',
                synopsis:
                    'Inspired by frequent flights between Montreal, London, and Lagos, Jet Soul Musique is a 5-track instrumental EP crafted as a seamless soundtrack to the flight process—from takeoff and inflight cruising through turbulence to landing gear touch-down.',
                tracklistTitle: 'EP Tracklist',
                tracks: [
                    'Take Off Musique',
                    'In Flight Musique',
                    'Turbulence Musique',
                    'AutoPilot Musique',
                    'Landing Gear Musique'
                ]
            },
            soulButtah: {
                id: 'soulButtah',
                series: 'soul',
                number: '03',
                title: 'Soul Buttah',
                shortTitle: 'Soul Buttah',
                year: '2018',
                label: 'Str8Buttah Productions',
                format: '8-Track Beat Tape',
                cover: 'assets/images/covers/soul-buttah.jpg',
                coverSmall: 'assets/images/covers/soul-buttah-480.jpg',
                coverWidth: 900,
                coverHeight: 900,
                coverAlt: 'Soul Buttah cover art showing three stacked sticks of parchment-wrapped butter labeled Soul Buttah beside a stack of vinyl records',
                releaseDate: 'April 5, 2018',
                credits: 'Produced by Teck-Zilla • Str8Buttah Productions',
                moods: ['Soulful Boom-Bap', 'Beat Switches', 'Full Circle Sequel'],
                bandcampUrl: 'https://str8buttah.bandcamp.com/album/soul-buttah',
                bandcampAlbumId: '899461032',
                bandcampLinkColor: 'E06D3B',
                synopsis:
                    'The direct sequel to Teck-Zilla\'s debut Souled Off: A Dedication To Molly Molls, Soul Buttah blends buttery smooth soul instrumentals and classic boom-bap with subtle trap-leaning textures and beat-switches across standout cuts like "Soul Buttah Medley" and "Northwood Soul."',
                tracklistTitle: 'Full Tracklist',
                tracks: [
                    'Soul Intro',
                    'Beat Cheese',
                    'Soul Buttah Medley',
                    'Butterfly Dreams',
                    'To Damita Jo, With Love',
                    'Northwood Soul',
                    'Soul Retro',
                    'Sugars And Butters'
                ]
            }
        },
        seriesMeta: {
            summer: { id: 'summer', label: 'Summer Series' },
            soul: { id: 'soul', label: 'Soul Trilogy' }
        },
        defaultProjectId: 'sz1',
        vibeThemeBg: {
            golden: 'FAF3E8',
            sunset: 'F8DFC8',
            night: '171D20'
        },
        bookingEmail: 'str8buttahproductions@gmail.com',
        links: {
            merchUrl: 'https://teck-zilla-shop.fourthwall.com/en-gbp',
            streaming: [
                { label: 'Bandcamp', url: 'https://str8buttah.bandcamp.com/music', live: true },
                { label: 'Apple Music', url: 'https://music.apple.com/us/artist/teck-zilla/592511710', live: true },
                { label: 'Spotify', url: 'https://open.spotify.com/artist/7mHvCKcUZZWCMGw1XMcZGG', live: true },
                { label: 'Audiomack', url: 'https://audiomack.com/teck-zilla', live: true }
            ],
            socials: [
                { label: 'Instagram', url: 'https://www.instagram.com/TeckZilla108', live: true },
                { label: 'X / Twitter', url: 'https://x.com/TeckZilla108', live: true },
                { label: 'YouTube', url: 'https://www.youtube.com/@teckzilla108', live: true }
            ]
        },
        bioTags: ['90s Boom-Bap', 'Lo-Fi Beat Tapes', 'Crate Digging', 'Str8Buttah'],
        portraits: [
            {
                id: '2025',
                label: '2025 Shades',
                vibe: 'golden',
                src: 'assets/images/portraits/teck-2025.png',
                alt: 'Illustrated portrait of Teck-Zilla wearing a knit beanie and gold-rimmed shades'
            },
            {
                id: 'shoryuken',
                label: 'Shoryuken',
                vibe: 'sunset',
                src: 'assets/images/portraits/teck-shoryuken.png',
                alt: 'Illustrated portrait of Teck-Zilla wearing a black Shoryuken cap'
            },
            {
                id: 'waap',
                label: 'Pop-Art',
                vibe: 'night',
                src: 'assets/images/portraits/teck-waap.png',
                alt: 'Geometric pop-art portrait of Teck-Zilla'
            },
            {
                id: 'snapback',
                label: 'Snapback',
                vibe: null,
                src: 'assets/images/portraits/teck-classic.png',
                alt: 'Illustrated portrait of Teck-Zilla in a backwards black snapback'
            }
        ],
        magazine: {
            title: 'Meet the Team • Summer Zilla II',
            issue: 'Digital Zine • 8 Pages',
            frontCover: 'assets/images/team/01-front-cover.jpg',
            backCover: 'assets/images/team/06-back-cover.jpg',
            pages: [
                {
                    id: 'front',
                    label: 'Front Cover',
                    src: 'assets/images/team/01-front-cover.jpg',
                    alt: 'Summer Zilla II Flip Magazine Front Cover'
                },
                {
                    id: 'editorial',
                    label: 'Summer Zilla II Intro',
                    src: 'assets/images/team/07-editorial.jpg',
                    alt: 'Summer Zilla II project overview and liner notes'
                },
                {
                    id: 'teck-zilla',
                    label: 'Teck-Zilla',
                    src: 'assets/images/team/teck-zilla.jpg',
                    alt: 'Meet the Team: Teck-Zilla — Music Producer / Project Manager'
                },
                {
                    id: 'yemoja',
                    label: 'Yemoja',
                    src: 'assets/images/team/yemoja.jpg',
                    alt: 'Meet the Team: Yemoja — Voice of Summer Zilla 2'
                },
                {
                    id: 'xyz',
                    label: 'XYZ',
                    src: 'assets/images/team/xyz.jpg',
                    alt: 'Meet the Team: XYZ — Visual Director / Graphic Designer'
                },
                {
                    id: 'ash',
                    label: 'Ash',
                    src: 'assets/images/team/ash.jpg',
                    alt: 'Meet the Team: Ash — Conceptual Photography'
                },
                {
                    id: 'keisha',
                    label: 'Keisha',
                    src: 'assets/images/team/keisha.jpg',
                    alt: 'Meet the Team: Keisha — Content Analyst / Communication Specialist'
                },
                {
                    id: 'back',
                    label: 'Back Cover',
                    src: 'assets/images/team/06-back-cover.jpg',
                    alt: 'Summer Zilla II Flip Magazine Back Cover — Album Release July 31, 2024'
                }
            ]
        },
        gems: [
            {
                category: 'Summer Quote',
                text: '"I\'m sorry for the things I said when it was winter."',
                attribution: 'Unknown'
            },
            {
                category: 'Summer Quote',
                text: '"A man says a lot of things in summer he doesn\'t mean in winter."',
                attribution: 'Patricia Briggs'
            },
            {
                category: 'Summer Quote',
                text: '"A life without love is like a year without summer."',
                attribution: 'Unknown'
            },
            {
                category: 'Summer Quote',
                text: '"Summertime is always the best of what might be."',
                attribution: 'Charles Bowden'
            },
            {
                category: 'Summer Quote',
                text: '"I could never in a hundred summers get tired of this."',
                attribution: 'Susan Branch'
            },
            {
                category: 'Daily Battle #1 — Laziness',
                text: 'Time put to no useful purpose, not even relaxation. Stay purpose driven even during cloudy days or in the face of disappointment.',
                attribution: 'Teck-Zilla Studio Notes'
            },
            {
                category: 'Daily Battle #2 — Procrastination',
                text: 'Putting off things that should be done now. Handle your business now, don\'t let your business handle you later.',
                attribution: 'Teck-Zilla Studio Notes'
            },
            {
                category: 'Daily Battle #3 — Distraction',
                text: 'Time frittered away on the details of side issues. Focus on the bigger picture—solve the most important issue and leave side quests for later.',
                attribution: 'Teck-Zilla Studio Notes'
            },
            {
                category: 'Daily Battle #4 — Impatience',
                text: 'Lack of preparation, thoroughness, or perseverance. Proper Preparation Prevents Poor Performance.',
                attribution: 'Teck-Zilla Studio Notes'
            }
        ],
        cardBack: 'assets/images/cards/card-back.jpg',
        personaCards: [
            { id: 'sage', title: 'The Sage', number: '01', tapeId: 'sz1', note: 'Golden-era patience and deep crate wisdom.', src: 'assets/images/cards/01-sage.jpg' },
            { id: 'ranger', title: 'The Ranger', number: '02', tapeId: 'pst89', note: 'Laid-back wandering through vintage stacks.', src: 'assets/images/cards/02-ranger.jpg' },
            { id: 'fighter', title: 'The Fighter', number: '03', tapeId: 'souledOff', note: 'Hard beat breaks built to conquer daily battles.', src: 'assets/images/cards/03-fighter.jpg' },
            { id: 'scholar', title: 'The Scholar', number: '04', tapeId: 'sz2', note: 'Student of 90s boom-bap craft and texture.', src: 'assets/images/cards/04-scholar.jpg' },
            { id: 'chameleon', title: 'The Chameleon', number: '05', tapeId: 'soulButtah', note: 'Seamless beat-switches across soul and trap.', src: 'assets/images/cards/05-chameleon.jpg' },
            { id: 'druid', title: 'The Druid', number: '06', tapeId: 'sz1', note: 'Sun-drenched organic warmth and mellow grooves.', src: 'assets/images/cards/06-druid.jpg' },
            { id: 'technopath', title: 'The Technopath', number: '07', tapeId: 'jetSoul', note: 'Precision drum programming at 30,000 feet.', src: 'assets/images/cards/07-technopath.jpg' },
            { id: 'warrior', title: 'The Warrior', number: '08', tapeId: 'souledOff', note: 'Resilient soul cuts forged from heartbreak and grit.', src: 'assets/images/cards/08-warrior.jpg' },
            { id: 'operative', title: 'The Operative', number: '09', tapeId: 'jetSoul', note: 'Late-night transit from Lagos to London to Montreal.', src: 'assets/images/cards/09-operative.jpg' },
            { id: 'sonic', title: 'The Sonic Wielder', number: '10', tapeId: 'sz2', note: 'Sculpting coastal atmospheres and soulful rhythms.', src: 'assets/images/cards/10-sonic-wielder.jpg' },
            { id: 'collector', title: 'The Collector', number: '11', tapeId: 'pst89', note: 'Dusty vinyl reels, cassette hiss, and rare loops.', src: 'assets/images/cards/11-collector.jpg' },
            { id: 'variant', title: 'The Variant', number: '12', tapeId: 'soulButtah', note: 'Experimental arrangements with buttery pocket.', src: 'assets/images/cards/12-variant.jpg' }
        ]
    };
})(window);
