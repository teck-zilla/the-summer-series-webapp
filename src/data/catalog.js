(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});

    ns.CATALOG = {
        projects: {
            sz1: {
                id: 'sz1',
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
                number: '03',
                title: 'Summer Zilla II',
                shortTitle: 'Summer Zilla II',
                year: 'Vol. 2',
                label: 'Str8Buttah Productions',
                format: '10-Track Instrumental Album',
                cover: 'assets/images/covers/summer-zilla-2.jpg',
                coverSmall: 'assets/images/covers/summer-zilla-2-480.jpg',
                coverWidth: 900,
                coverHeight: 900,
                coverAlt: 'Summer Zilla II album cover featuring a mint vintage camper van parked under coastal palm trees by a blue ocean sky',
                releaseDate: 'Series Vol. 2',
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
            }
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
        bioTags: ['90s Boom-Bap', 'Lo-Fi Beat Tapes', 'Crate Digging', 'Str8Buttah']
    };
})(window);
