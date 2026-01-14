/* movies.js - Central Database */

const movieDatabase = [
    { 
        id: 1, 
        title: "The Amazing World of Gumball", 
        genre: "Animation, Comedy", 
        rating: 8.3, 
        image: "Gumball.jpeg", 
        year: 2011,
        synopsis: "The series revolves around the life of a 12-year-old cat named Gumball Watterson and his frequent shenanigans in the fictional American city of Elmore.",
        cast: [
            { name: "Alkaio Thiele", role: "Gumball", image: "Alkaio.jpeg", id: 201 },
            { name: "Hero Hunter", role: "Darwin", image: "Hero Hunter.jpeg", id: 202 }
        ]
    },
    { 
        id: 2, 
        title: "Across the Spider-Verse", 
        genre: "Action, Adventure", 
        rating: 8.6, 
        image: "spiderman.jpg", 
        year: 2023,
        synopsis: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
        cast: [
            { name: "Hailee Steinfeld", role: "Gwen Stacy", image: "Hailee_Stacy_Spider.jpeg", id: 203 },
            { name: "Oscar Isaac", role: "Miguel O'Hara", image: "Oscar_Miguel_Spider.jpeg", id: 204 }
        ]
    },
    { 
        id: 3, 
        title: "The Dark Knight", 
        genre: "Action, Crime", 
        rating: 9.0, 
        image: "darkknight.jpg", 
        year: 2008,
        synopsis: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        cast: [
            { name: "Christian Bale", role: "Bruce Wayne", image: "Christian_Bruce_DNight.jpeg", id: 205 },
            { name: "Heath Ledger", role: "Joker", image: "Heath_Joker_DNight.jpeg", id: 206 }
        ]
    },
    { 
        id: 4, 
        title: "Inception", 
        genre: "Sci-Fi, Thriller", 
        rating: 8.8, 
        image: "inception.jpg", 
        year: 2010, 
        synopsis: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.", 
        cast: [
             { name: "Joseph Gordon-Levitt", role: "Arthur", image: "Joseph.jpeg", id: 207 },
             { name: "Leonardo DiCaprio", role: "Cobb", image: "Leonardo.jpeg", id: 208 }
        ] 
    },
    { 
        id: 5, 
        title: "Interstellar", 
        genre: "Sci-Fi, Drama", 
        rating: 8.7, 
        image: "interstellar.jpg", 
        year: 2014, 
        synopsis: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", 
        cast: [
            { name: "Matthew McConaughey", role: "Cooper", image: "Mathew.jpeg", id: 209 },
            { name: "Anne Hathaway", role: "Brand", image: "Anne.jpeg", id: 210 }
        ] 
    },
    { 
        id: 6, 
        title: "The Boys", 
        genre: "Action, Comedy", 
        rating: 8.7, 
        image: "theboys.jpeg", 
        year: 2019, 
        synopsis: "A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers.", 
        cast: [
            { name: "Antony Starr", role: "Homelander", image: "Antony.jpeg", id: 211 },
            { name: "Karl Urban", role: "Billy Butcher", image: "Karl Urban.jpeg", id: 212 }
        ] 
    },
    { 
        id: 7, 
        title: "Demon Slayer", 
        genre: "Anime, Action", 
        rating: 8.7, 
        image: "demonsl.jpeg", 
        year: 2019, 
        synopsis: "A family is attacked by demons and only two members survive - Tanjiro and his sister Nezuko, who is turning into a demon slowly.", 
        cast: [
            { name: "Natsuki Hanae", role: "Tanjiro Kamado", image: "Natsuki Hanae.jpeg", id: 213 },
            { name: "Abby Trott", role: "Nezuko Kamado (English)", image: "Abby Trott.jpeg", id: 214 }
        ] 
    },
    { 
        id: 8, 
        title: "Bluey", 
        genre: "Family, Animation", 
        rating: 9.4, 
        image: "bluey.jpg", 
        year: 2018, 
        synopsis: "The slice-of-life adventures of an Australian Blue Heeler Puppy named Bluey and her family.", 
        cast: [
            { name: "Melanie Zanetti", role: "Chilli Heeler", image: "Melanie.jpeg", id: 215 },
            { name: "David McCormack", role: "Bandit Heeler", image: "David.jpeg", id: 216 }
        ] 
    },
    { 
        id: 9, 
        title: "Senario Lagi", 
        genre: "Comedy", 
        rating: 7.5, 
        image: "senariolagi.jpeg", 
        year: 2000, 
        synopsis: "Classic Malaysian comedy about a group of friends facing hilarious daily struggles.", 
        cast: [
             { name: "Azlee Jaafar", role: "Azlee", image: "Azlee Senario.jpeg", id: 217 },
             { name: "Wahid Senario", role: "Wahid", image: "Wahid Senario.jpeg ", id: 218 }
        ] 
    },
    { 
        id: 10, 
        title: "Toy Story", 
        genre: "Animation, Adventure", 
        rating: 9.0, 
        image: "toystory.jpg", 
        year: 2001,
        synopsis: "A cowboy doll is profoundly threatened and jealous when a new spaceman figure supplants him as top toy in a boy's room.",
        cast: [
            { name: "Tom Hanks", role: "Woody", image: "Tom Hanks.jpg", id: 219 },
            { name: "Tim Allen", role: "Buzz Lightyear", image: "Tim Allen.jpg", id: 220 }
        ]
    },
    { 
        id: 11, 
        title: "Pan The Movie", 
        genre: "Adventure, Fantasy", 
        rating: 9.3, 
        image: "panthemovie.jpg", 
        year: 2014,
        synopsis: "12-year-old orphan Peter is spirited away to the magical world of Neverland, where he finds both fun and danger, and ultimately discovers his destiny.",
        cast: [
            { name: "Levi Miller", role: "Peter Pan", image: "Levi_Pan.jpg", id: 221 },
            { name: "Rooney Mara", role: "Tiger Lily", image: "Rooney_Pan.jpg", id: 222 }
        ]
    },
    { 
        id: 12, 
        title: "Home", 
        genre: "Animation, Adventure", 
        rating: 7.3, 
        image: "home.jpg", 
        year: 2019,
        synopsis: "An alien on the run from his own people makes friends with a girl. He tries to help her on her quest, but can be an interference.",
        cast: [
            { name: "Rihanna", role: "Tip", image: "Rihanna.jpg", id: 223 },
            { name: "Jim Parsons", role: "Oh", image: "Jim Parsons.jpg", id: 224 }
        ]
    },
    { 
        id: 13, 
        title: "One Piece", 
        genre: "Animation, Adventure", 
        rating: 9.3, 
        image: "onepiece.jpg", 
        year: 1989,
        synopsis: "Monkey D. Luffy sails the seas to become the King of the Pirates and find the legendary treasure known as One Piece.",
        cast: [
            { name: "Mayumi Tanaka", role: "Monkey D. Luffy", image: "Mayumi Tanaka.jpg", id: 225 },
            { name: "Kazuya Nakai", role: "Roronoa Zoro", image: "Kazuya Nakai.jpg", id: 226 }
        ]
    },
    { 
        id: 14, 
        title: "Squid Game", 
        genre: "Thriller, Drama", 
        rating: 9.3, 
        image: "squidgame.jpg", 
        year: 2020,
        synopsis: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits with deadly high stakes.",
        cast: [
            { name: "Lee Jung-jae", role: "Seong Gi-hun", image: "Lee Jung Jae.jpg", id: 227 },
            { name: "Yim Si-wan", role: "Unknown Player", image: "Yim Si Wan.jpg", id: 228 }
        ]
    },
    { 
        id: 15, 
        title: "All of us Are Dead", 
        genre: "Horror, Thriller", 
        rating: 8.0, 
        image: "allofusaredead.jpg", 
        year: 2020,
        synopsis: "A high school becomes ground zero for a zombie virus outbreak. Trapped students must fight their way out or turn into one of the rabid infected.",
        cast: [
            { name: "Cho Yi-hyun", role: "Nam On-jo", image: "Cho Yi Hyun.jpg", id: 229 },
            { name: "Lomon", role: "Lee Su-hyeok", image: "Lomon.jpg", id: 230 }
        ]
    }
];


/* --- COMPLETE REPLACEMENT ARTIST DATABASE --- */
/* (Matches IDs and IMAGES used in the movieDatabase above) */

const artistDatabase = [
    // --- GUMBALL ---
    {
        id: 201,
        name: "Alkaio Thiele",
        image: "Alkaio.jpeg",
        bio: "Alkaio (al-KAY-oh) Thiele (theel) is a 15 year-old Greek-American performer from the San Francisco Bay Area who decided to professionally pursue acting at the age of twelve. Within three months of committing to the entertainment industry, Alkaio booked back-to-back feature film roles in HBO Max's 'A Christmas Mystery' and festival award-winner 'I'll Be There.' The exceedingly positive experiences Alkaio had on set with cast and crews reaffirmed his desire to make a career of entertaining.",
        knownFor: "The Amazing World of Gumball, A Christmas Mystery"
    },
    {
        id: 202,
        name: "Hero Hunter",
        image: "Hero Hunter.jpeg",
        bio: "Hero Hunter is a young actor known for his work in voice acting and television. He provides the voice for Darwin Watterson in The Amazing World of Gumball. He has also appeared in popular television series such as Chicago Fire and the hit sitcom Abbott Elementary.",
        knownFor: "Chicago Fire, The Amazing World of Gumball, Abbott Elementary"
    },

    // --- SPIDER-MAN ---
    {
        id: 203,
        name: "Hailee Steinfeld",
        image: "Hailee_Stacy_Spider.jpeg",
        bio: "Hailee Steinfeld is an American actress and singer, born on December 11, 1996, in Los Angeles, California. Hailee voices as Gwen Stacy / Spider-Gwen in Spider-Man: Into the Spider-Verse (2018) and Spider-Man: Across the Spider-Verse (2023). She also widely known for her roles in Pitch Perfect 2 & 3, The Edge of Seventeen, Bumblebee, and the Disney+ series Hawkeye.",
        knownFor: "Hawkeye, Spider-Man: Across the Spider-Verse, Bumblebee"
    },
    {
        id: 204,
        name: "Oscar Isaac",
        image: "Oscar_Miguel_Spider.jpeg",
        bio: "Oscar Isaac is an American actor, born on March 9, 1979, in Guatemala and raised in the United States. In animation, Oscar Isaac voices Miguel O’Hara / Spider-Man 2099 in Spider-Man: Across the Spider-Verse (2023). He is known for his wide range of roles in film and television, including Poe Dameron in Star Wars, Duke Leto Atreides in Dune (2021), and his critically acclaimed performance in Ex Machina. He also starred as Marc Spector in the Marvel Disney+ series Moon Knight.",
        knownFor: "Moon Knight, Dune, Star Wars: The Force Awakens"
    },

    // --- DARK KNIGHT ---
    {
        id: 205,
        name: "Christian Bale",
        image: "Christian_Bruce_DNight.jpeg",
        bio: "Christian Bale is a British actor, born on January 30, 1974, in Wales. He is widely known for his role as Bruce Wayne / Batman in The Dark Knight trilogy (Batman Begins, The Dark Knight, and The Dark Knight Rises). Christian Bale is also recognized for his intense performances in films such as American Psycho, The Prestige, and Ford v Ferrari. Known for his strong dedication to roles and dramatic physical transformations, he is considered one of the most respected actors in Hollywood.",
        knownFor: "The Dark Knight, American Psycho, Ford v Ferrari"
    },
    {
        id: 206,
        name: "Heath Ledger",
        image: "Heath_Joker_DNight.jpeg",
        bio: "Heath Ledger was an Australian actor, born on April 4, 1979, in Perth, Australia. He is best remembered for his iconic role as the Joker in The Dark Knight (2008), which earned him a posthumous Academy Award for Best Supporting Actor. Heath Ledger was also known for his performances in films such as Brokeback Mountain, 10 Things I Hate About You, and A Knight’s Tale.",
        knownFor: "The Dark Knight, 10 Things I Hate About You, Brokeback Mountain"
    },

    // --- INCEPTION ---
    {
        id: 207,
        name: "Joseph Gordon-Levitt",
        image: "Joseph.jpeg",
        bio: "Joseph Gordon-Levitt is an American actor, born on February 17, 1981, in Los Angeles, California. He is known for his role as Arthur in the science-fiction film Inception (2010), where he plays a skilled extractor working alongside a team that enters dreams to steal and plant ideas. He is also recognized for his performances in 500 Days of Summer, The Dark Knight Rises, and Looper. Known for his intelligence and versatility.",
        knownFor: "Inception, 500 Days of Summer, Looper"
    },
    {
        id: 208,
        name: "Leonardo DiCaprio",
        image: "Leonardo.jpeg",
        bio: "Leonardo DiCaprio is an American actor and film producer, born on November 11, 1974, in Los Angeles, California. He is best known for his role as Dom Cobb in the science-fiction film Inception (2010), where he portrays a skilled thief who enters people’s dreams to steal secrets. Leonardo DiCaprio is also widely recognized for his performances in Titanic, and The Revenant, for which he won an Academy Award. Known for his powerful acting and dedication to his roles, he is considered one of the greatest actors of his generation.",
        knownFor: "Inception, Titanic, The Revenant"
    },

    // --- INTERSTELLAR ---
    {
        id: 209,
        name: "Matthew McConaughey",
        image: "Mathew.jpeg",
        bio: "Matthew McConaughey is an American actor, born on November 4, 1969, in Texas, USA. He is best known for his role as Joseph Cooper in the science-fiction film Interstellar (2014), where he portrays a former NASA pilot on a mission to save humanity. He is also widely recognized for his performances in Dallas Buyers Club, The Wolf of Wall Street, and the TV series True Detective. Known for his charismatic presence and emotional depth.",
        knownFor: "Interstellar, Dallas Buyers Club, True Detective"
    },
    {
        id: 210,
        name: "Anne Hathaway",
        image: "Anne.jpeg",
        bio: "Anne Hathaway is an American actress, born on November 12, 1982, in Brooklyn, New York. She is known for her role as Dr. Amelia Brand in the science-fiction film Interstellar (2014). Anne Hathaway is also widely recognized for her performances in The Devil Wears Prada, Les Misérables (for which she won an Academy Award), and The Dark Knight Rises. Known for her versatility and strong screen presence, she is one of the most successful actresses in Hollywood.",
        knownFor: "Interstellar, Les Misérables, The Devil Wears Prada"
    },

    // --- THE BOYS ---
    {
        id: 211,
        name: "Antony Starr",
        image: "Antony.jpeg",
        bio: "Antony Starr is a New Zealand actor best known for his starring role as Homelander in Amazon Prime Video's original series The Boys, which is based on the comic book series of the same name. In New Zealand, he is best known for his dual role as twins Jethro and Van West in Outrageous Fortune and Billy Newwood in Without a Paddle. He was the lead character, Lucas Hood, in the four-season run of Banshee.",
        knownFor: "The Boys, Banshee, Outrageous Fortune"
    },
    {
        id: 212,
        name: "Karl Urban",
        image: "Karl Urban.jpeg",
        bio: "Originally from Wellington, New Zealand, Karl Urban now lives in Auckland. Born on June 7, 1972, he is the son of a leather-goods manufacturer. His first acting role was when he was 8. He was offered a role in the NZ soap opera Shortland Street (1992) as he was preparing to attend Victoria University. He is widely known for his role as Billy Butcher in The Boys and Eomer in Lord of the Rings.",
        knownFor: "The Boys, Star Trek, Thor: Ragnarok"
    },

    // --- DEMON SLAYER ---
    {
        id: 213,
        name: "Natsuki Hanae",
        image: "Natsuki Hanae.jpeg",
        bio: "Natsuki Hanae is a highly acclaimed Japanese voice actor, born on June 26, 1991, in Kanagawa Prefecture, Japan. He provides the voice for the protagonist Tanjiro Kamado in the global phenomenon Demon Slayer: Kimetsu no Yaiba. He is also well known for voicing Ken Kaneki in Tokyo Ghoul and Kousei Arima in Your Lie in April. He has won the Best Lead Actor Award at the Seiyu Awards multiple times.",
        knownFor: "Demon Slayer, Tokyo Ghoul, Your Lie in April"
    },
    {
        id: 214,
        name: "Abby Trott",
        image: "Abby Trott.jpeg",
        bio: "Abby Trott is an American voice actress and singer. She is best known for providing the English voice for Nezuko Kamado in the hit anime series Demon Slayer: Kimetsu no Yaiba, where she also performed the English version of the theme song 'Kamado Tanjiro no Uta'. Her other notable roles include Annette in Fire Emblem: Three Houses and Yoh Asakura in the 2021 Shaman King reboot.",
        knownFor: "Demon Slayer, Fire Emblem: Three Houses, Shaman King"
    },

    // --- BLUEY ---
    {
        id: 215,
        name: "Melanie Zanetti",
        image: "Melanie.jpeg",
        bio: "Melanie Zanetti was born on March 20, 1985. She is an actress, known for voicing Chilli Heeler (Mum) in the hit animated series Bluey (2018). She is also known for starring in Bluey: The Movie (2027) and Head Count (2023).",
        knownFor: "Bluey, Raven's Hollow, Head Count"
    },
    {
        id: 216,
        name: "David McCormack",
        image: "David.jpeg",
        bio: "David McCormack is a composer and actor, known for voicing Bandit Heeler (Dad) in Bluey (2018). He is also the frontman of the Australian rock band Custard. His other television credits include Five Bedrooms (2019) and Jack Irish (2016).",
        knownFor: "Bluey, Five Bedrooms, Jack Irish"
    },

    // --- SENARIO LAGI ---
    {
        id: 217,
        name: "Azlee Jaafar",
        image: "Azlee Senario.jpeg",
        bio: "Azlee Senario was born on 11 June 1967. He is an actor and comedian, known as a key member of the Senario comedy group. He has starred in numerous films including Senario the Movie (1999), Senario Dalam Pemburu Emas Yamashita (2006) and Lang Buana (2003).",
        knownFor: "Senario The Movie, Lang Buana"
    },
    {
        id: 218,
        name: "Wahid Senario",
        image: "Wahid Senario.jpeg ",
        bio: "Wahid Senario was born on 5 October 1975 in Kampung Sungai Rokam, Ipoh, Perak, Malaysia. He is an actor and comedian, best known for his work with the comedy troupe Senario. He is known for Senario Dalam Pemburu Emas Yamashita (2006), Senario XX (2005) and Keluang Man (2025).",
        knownFor: "Senario XX, Lagi-Lagi Senario"
    },

    // --- TOY STORY ---
    {
        id: 219,
        name: "Tom Hanks",
        image: "Tom Hanks.jpg",
        bio: "Tom Hanks is an American actor and filmmaker, born on July 9, 1956. He is best known for voicing Sheriff Woody in the Toy Story franchise. A two-time Academy Award winner, Hanks is one of the most recognizable film stars in the world, known for iconic roles in Forrest Gump, Cast Away, Saving Private Ryan, and Big.",
        knownFor: "Toy Story, Forrest Gump, Cast Away"
    },
    {
        id: 220,
        name: "Tim Allen",
        image: "Tim Allen.jpg",
        bio: "Tim Allen is an American actor and comedian, born on June 13, 1953. He is famous for voicing Buzz Lightyear in the Toy Story franchise. He also starred as Tim 'The Toolman' Taylor in the hit sitcom Home Improvement and played Scott Calvin in The Santa Clause movie trilogy.",
        knownFor: "Toy Story, Home Improvement, The Santa Clause"
    },

    // --- PAN THE MOVIE ---
    {
        id: 221,
        name: "Levi Miller",
        image: "Levi_Pan.jpg",
        bio: "Levi Zane Miller (born September 30, 2002) is an Australian actor and model. He is known for his roles in Pan (2015), Better Watch Out (2016), and A Wrinkle in Time (2018). At the age of 5 or 6, he won a drama competition with a Peter Pan monologue. In 2015, he was named ambassador for Polo, the Ralph Lauren kids' fall campaign.",
        knownFor: "Pan, A Wrinkle in Time, Better Watch Out"
    },
    {
        id: 222,
        name: "Patricia Rooney Mara",
        image: "Rooney_Pan.jpg",
        bio: "Patricia Rooney Mara (born April 17, 1985) is an American film and television actress. Mara made her acting debut in 2005 and has gone on to star in films including A Nightmare on Elm Street and The Social Network. Mara also portrayed Lisbeth Salander in The Girl with the Dragon Tattoo. Mara is also known for her charity work. She oversees the charity Faces of Kibera, which benefits orphans from the Kibera slum in Nairobi, Kenya.",
        knownFor: "The Girl with the Dragon Tattoo, Carol, Pan"
    },

    // --- HOME ---
    {
        id: 223,
        name: "Rihanna",
        image: "Rihanna.jpg",
        bio: "Robyn Rihanna Fenty is a Barbadian singer, actress, and businesswoman. In the animated film Home (2015), she voices the main character, Tip. Beyond her massive music career, she has acted in films such as Battleship, Ocean's 8, and Valerian and the City of a Thousand Planets. She is also the founder of Fenty Beauty.",
        knownFor: "Home, Ocean's 8, Battleship"
    },
    {
        id: 224,
        name: "Jim Parsons",
        image: "Jim Parsons.jpg",
        bio: "Jim Parsons is an American actor, born on March 24, 1973. He voices the lovable alien Oh in the animated film Home (2015). He is best known worldwide for his role as Sheldon Cooper in the sitcom The Big Bang Theory, for which he won four Primetime Emmy Awards.",
        knownFor: "Home, The Big Bang Theory, Hidden Figures"
    },

    // --- ONE PIECE ---
    {
        id: 225,
        name: "Mayumi Tanaka",
        image: "Mayumi Tanaka.jpg",
        bio: "Mayumi Tanaka is a veteran Japanese voice actress, born on January 15, 1955. She is best known for her iconic role as the voice of Monkey D. Luffy in the long-running anime series One Piece. She is also famous for voicing Krillin in the Dragon Ball franchise and Pazu in Studio Ghibli's Castle in the Sky.",
        knownFor: "One Piece, Dragon Ball, Castle in the Sky"
    },
    {
        id: 226,
        name: "Kazuya Nakai",
        image: "Kazuya Nakai.jpg",
        bio: "Kazuya Nakai is a Japanese voice actor born on November 25, 1967. He is best known for voicing Roronoa Zoro in One Piece. His distinctive voice has also brought to life characters like Toshiro Hijikata in Gintama and Date Masamune in the Sengoku Basara series.",
        knownFor: "One Piece, Gintama, Sengoku Basara"
    },

    // --- SQUID GAME ---
    {
        id: 227,
        name: "Lee Jung-jae",
        image: "Lee Jung Jae.jpg",
        bio: "Lee Jung-jae is a South Korean actor and filmmaker, born on December 15, 1972. He gained international fame for his role as Seong Gi-hun (Player 456) in the hit series Squid Game, for which he won a Primetime Emmy Award. He is also known for starring in The Face Reader, Assassination, and the Star Wars series The Acolyte.",
        knownFor: "Squid Game, The Acolyte, Hunt"
    },
    {
        id: 228,
        name: "Yim Si-wan",
        image: "Yim Si Wan.jpg",
        bio: "Yim Si-wan is a South Korean singer and actor, born on December 1, 1988. A member of the boy band ZE:A, he transitioned to acting with acclaimed roles in the film The Attorney and the series Misaeng: Incomplete Life. He has been cast as a major player for the second season of Squid Game.",
        knownFor: "Squid Game 2, Misaeng, The Attorney"
    },

    // --- ALL OF US ARE DEAD ---
    {
        id: 229,
        name: "Cho Yi-hyun",
        image: "Cho Yi Hyun.jpg",
        bio: "Cho Yi-hyun is a South Korean actress born on December 8, 1999. She gained international recognition for her role as Nam On-jo in the Netflix zombie apocalypse series All of Us Are Dead (2022). She is also known for her role as Jang Yun-bok in the popular medical drama Hospital Playlist.",
        knownFor: "All of Us Are Dead, Hospital Playlist, School 2021"
    },
    {
        id: 230,
        name: "Lomon",
        image: "Lomon.jpg",
        bio: "Park Solomon, known professionally as Lomon, is a South Korean-Uzbek actor born on November 11, 1999. He became widely known for his role as Lee Su-hyeok in the Netflix hit All of Us Are Dead (2022). He also starred in the Disney+ series Revenge of Others.",
        knownFor: "All of Us Are Dead, Revenge of Others, Sweet Revenge"
    }
];