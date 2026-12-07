const characters = [
    {
        character_id: 1, file_number: "RE-001", name: "Leon S. Kennedy",
        full_name: "Leon Scott Kennedy", initials: "LK",
        aliases: ["Agent Kennedy", "Condor 1"], role: "U.S. Government",
        occupation: "Federal agent", first_appearance: "Resident Evil 2",
        status: "Alive", organization_ids: [3, 5],
        biography: "A former Raccoon City police officer who became a U.S. government agent. Leon has been involved in multiple major bioterrorism incidents and is known for his experience in high-risk rescue and containment operations.",
        appearances: [
            { game_id: 2, image_path: "images/characters/leon-re2.jpg" },
            { game_id: 6, image_path: "images/characters/leon-re4.jpg" },
            { game_id: 8, image_path: "images/characters/leon-re6.jpg" },
            { game_id: 11, image_path: "images/characters/leon-requiem.jpg" }
        ]
    },
    {
        character_id: 2, file_number: "RE-002", name: "Claire Redfield",
        full_name: "Claire Redfield", initials: "CR",
        aliases: [], role: "Civilian / Humanitarian",
        occupation: "TerraSave activist", first_appearance: "Resident Evil 2",
        status: "Alive", organization_ids: [6],
        biography: "A survivor of the Raccoon City outbreak and the younger sister of Chris Redfield. Claire has continued to assist people affected by bioterrorism through her work with TerraSave.",
        appearances: [
            { game_id: 2, image_path: "images/characters/claire-re2.jpg" },
            { game_id: 4, image_path: "images/characters/claire-codeveronica.jpg" },
        ]
    },
    {
        character_id: 3, file_number: "RE-003", name: "Chris Redfield",
        full_name: "Chris Redfield", initials: "CR",
        aliases: ["Commander Redfield", "Captain Redfield", "Alpha"], role: "Bioterrorism Response",
        occupation: "BSAA operative / captain", first_appearance: "Resident Evil",
        status: "Alive", organization_ids: [2, 3, 4],
        biography: "A former S.T.A.R.S. member who has spent much of his career confronting bioterrorism threats. Chris is a founding figure in the fight against the Umbrella legacy and has served with the BSAA.",
        appearances: [
            { game_id: 1, image_path: "images/characters/chris-re1.jpg" },
            { game_id: 4, image_path: "images/characters/chris-codeveronica.jpg" },
            { game_id: 7, image_path: "images/characters/chris-re5.jpg" },
            { game_id: 8, image_path: "images/characters/chris-re6.jpg" },
            { game_id: 10, image_path: "images/characters/chris-village.jpg" }
        ]
    },
    {
        character_id: 4, file_number: "RE-004", name: "Jill Valentine",
        full_name: "Jill Valentine", initials: "JV",
        aliases: [], role: "Bioterrorism Response",
        occupation: "BSAA operative / former S.T.A.R.S. member", first_appearance: "Resident Evil",
        status: "Alive", organization_ids: [2, 3, 4],
        biography: "A former S.T.A.R.S. member and survivor of the Mansion Incident and Raccoon City outbreak. Jill has continued working against bioterrorism threats and has a long history of cooperation with Chris Redfield.",
        appearances: [
            { game_id: 1, image_path: "images/characters/jill-re1.jpg" },
            { game_id: 3, image_path: "images/characters/jill-re3.jpg" },
            { game_id: 7, image_path: "images/characters/jill-re5.jpg" }
        ]
    },
    {
        character_id: 5, file_number: "RE-005", name: "Ada Wong",
        full_name: "Ada Wong", initials: "AW",
        aliases: ["Unknown / multiple aliases reported"], role: "Independent Operative",
        occupation: "Covert operative", first_appearance: "Resident Evil 2",
        status: "Unknown", organization_ids: [],
        biography: "A highly skilled covert operative whose loyalties and employers have often remained unclear. Ada has repeatedly crossed paths with Leon Kennedy and other individuals involved in major biohazard incidents.",
        appearances: [
            { game_id: 2, image_path: "images/characters/ada-re2.jpg" },
            { game_id: 6, image_path: "images/characters/ada-re4.jpg" },
            { game_id: 8, image_path: "images/characters/ada-re6.jpg" }
        ]
    },
    {
        character_id: 6, file_number: "RE-006", name: "Albert Wesker",
        full_name: "Albert Wesker", initials: "AW",
        aliases: ["Wesker"], role: "Former Umbrella / Antagonist",
        occupation: "Former S.T.A.R.S. captain; researcher", first_appearance: "Resident Evil",
        status: "Deceased", organization_ids: [1, 2, 3],
        biography: "A former S.T.A.R.S. captain who secretly pursued his own research and ambitions. Wesker became a central antagonist in several incidents involving bio-organic weapons and the Umbrella legacy.",
        appearances: [
            { game_id: 1, image_path: "images/characters/wesker-re1.jpg" },
            { game_id: 4, image_path: "images/characters/wesker-codeveronica.jpg" },
            { game_id: 7, image_path: "images/characters/wesker-re5.jpg" }
        ]
    },
    {
        character_id: 7, file_number: "RE-007", name: "Ethan Winters",
        full_name: "Ethan Winters", initials: "EW",
        aliases: [], role: "Civilian / Survivor",
        occupation: "Systems engineer", first_appearance: "Resident Evil 7: Biohazard",
        status: "Deceased", organization_ids: [],
        biography: "An ordinary civilian drawn into a series of extraordinary biohazard incidents while searching for his missing wife. Ethan later became involved in the events surrounding the village in Eastern Europe. He is the only mainline Resident Evil protagonist to be faceless through cutscenes, with his face only revealed in the epilogue of Resident Evil Village.",
        appearances: [
            { game_id: 9 },
            { game_id: 10, image_path: "images/characters/ethan-village.jpg" }
        ]
    },
    {
        character_id: 8, file_number: "RE-008", name: "Carlos Oliveira",
        full_name: "Carlos Oliveira", initials: "CO",
        aliases: [], role: "U.B.C.S.",
        occupation: "Umbrella Biohazard Countermeasure Service operative", first_appearance: "Resident Evil 3: Nemesis",
        status: "Unknown", organization_ids: [1],
        biography: "A member of Umbrella's Biohazard Countermeasure Service deployed during the Raccoon City outbreak. Carlos assists Jill Valentine during the crisis and helps her survive the infected city.",
        appearances: [
            { game_id: 3, image_path: "images/characters/carlos-re3.jpg" }
        ]
    },
    {character_id: 9, file_number: "RE-009", name: "Sherry Birkin",
    full_name: "Sherry Birkin", aliases: [], initials: "SB",
    role: "Survivor turned Government Agent",
    occupation: "Government Agent", first_appearance: "Resident Evil 2 (1998)",
    status: "Alive",organization_ids: [5],
    biography: "Sherry Birkin is the daughter of Umbrella scientists William and Annette Birkin. After surviving the Raccoon City outbreak as a child, she became involved with the United States government. She later works as a government agent and becomes involved in major bioterrorism incidents.",
    appearances: [
            {game_id: 2, image_path: "images/characters/sherry-re2.jpg" },
            { game_id: 8, image_path: "images/characters/sherry-re6.jpg" },
            { game_id: 11, image_path: "images/characters/sherry-requiem.jpg" }
        ]
},
];

const games = [
    {
        game_id: 1, file_number: "G-001", title: "Resident Evil", release_year: 1996, story_year: "1998",
        description: "The original survival-horror incident involving the S.T.A.R.S. team and the investigation of a series of bizarre murders near Raccoon City.",
        versions: [
            { name: "Original release", release_year: 1996, note: "Original PlayStation release" },
            { name: "Remake", release_year: 2002, note: "Expanded remake; included under this record" }
        ]
    },
    {
        game_id: 2, file_number: "G-002", title: "Resident Evil 2", release_year: 1998, story_year: "1998",
        description: "The Raccoon City outbreak seen through the experiences of rookie police officer Leon Kennedy and college student Claire Redfield.",
        versions: [
            { name: "Original release", release_year: 1998, note: "Original release" },
            { name: "Remake", release_year: 2019, note: "Modern remake; included under this record" }
        ]
    },
    {
        game_id: 3, file_number: "G-003", title: "Resident Evil 3: Nemesis", release_year: 1999, story_year: "1998",
        description: "Jill Valentine's attempt to escape Raccoon City during the outbreak, with assistance from Carlos Oliveira.",
        versions: [
            { name: "Original release", release_year: 1999, note: "Original release" },
            { name: "Remake", release_year: 2020, note: "Modern remake; included under this record" }
        ]
    },
    {
        game_id: 4, file_number: "G-004", title: "Resident Evil Code: Veronica", release_year: 2000, story_year: "1998",
        description: "Claire Redfield's search for her brother leads to a confrontation with the Ashford family and the Umbrella Corporation.",
        versions: [
            { name: "Original release", release_year: 2000, note: "Original release" },
            { name: "Code: Veronica X", release_year: 2001, note: "Expanded edition; included under this record" },
            { name: "Veronica", release_year: 2027, note: "Expected Remake; included under this record" }
        ]
    },
    {
        game_id: 5, file_number: "G-005", title: "Resident Evil 0", release_year: 2002, story_year: "1998",
        description: "A prequel following Rebecca Chambers and escaped convict Billy Coen before the Mansion Incident.",
        versions: [
            { name: "Original release", release_year: 2002, note: "Original release" },
            { name: "HD Remaster", release_year: 2016, note: "Remaster; included under this record" }
        ]
    },
    {
        game_id: 6, file_number: "G-006", title: "Resident Evil 4", release_year: 2005, story_year: "2004",
        description: "Leon Kennedy travels to a rural region of Spain to rescue the U.S. president's kidnapped daughter.",
        versions: [
            { name: "Original release", release_year: 2005, note: "Original release" },
            { name: "Remake", release_year: 2023, note: "Modern remake; included under this record" }
        ]
    },
    {
        game_id: 7, file_number: "G-007", title: "Resident Evil 5", release_year: 2009, story_year: "2009",
        description: "Chris Redfield and Sheva Alomar investigate a bioterrorism threat in the Kijuju region of Africa.",
        versions: [
            { name: "Original release", release_year: 2009, note: "Original release" },
            { name: "Gold Edition", release_year: 2010, note: "Expanded edition; included under this record" }
        ]
    },
    {
        game_id: 8, file_number: "G-008", title: "Resident Evil 6", release_year: 2012, story_year: "2012",
        description: "Multiple campaigns follow several returning characters as coordinated bioterrorism incidents unfold around the world.",
        versions: [
            { name: "Original release", release_year: 2012, note: "Original release" }
        ]
    },
    {
        game_id: 9, file_number: "G-009", title: "Resident Evil 7: Biohazard", release_year: 2017, story_year: "2017",
        description: "Ethan Winters searches for his missing wife at the Baker estate in Louisiana and encounters a new biological threat.",
        versions: [
            { name: "Original release", release_year: 2017, note: "Original release" },
            { name: "Gold Edition", release_year: 2017, note: "Includes additional content; included under this record" }
        ]
    },
    {
        game_id: 10, file_number: "G-010", title: "Resident Evil Village", release_year: 2021, story_year: "2021",
        description: "Ethan Winters becomes involved in a new biohazard incident in an isolated European village.",
        versions: [
            { name: "Original release", release_year: 2021, note: "Original release" },
            { name: "Gold Edition", release_year: 2022, note: "Expanded edition; included under this record" }
        ]
    },
    {
        game_id: 11, file_number: "G-011", title: "Resident Evil Requiem", release_year: 2026, story_year: "2026",
        description: "Grace Ashcroft investigates the Raccoon City incident and uncovers a conspiracy alonside .",
        versions: [
            { name: "Original release", release_year: 2026, note: "Mainline entry" }
        ]
    }
];

const relationships = [
    { character_1_id: 2, character_2_id: 3, relationship_type: "Siblings", description: "Claire and Chris are siblings; Chris's disappearance is one reason Claire searches for him." },
    { character_1_id: 1, character_2_id: 2, relationship_type: "Allies", description: "Leon and Claire cooperate while trying to survive the Raccoon City outbreak." },
    { character_1_id: 1, character_2_id: 5, relationship_type: "Complicated association", description: "Leon and Ada repeatedly cross paths, with overlapping goals and uncertain loyalties." },
    { character_1_id: 3, character_2_id: 4, relationship_type: "Former S.T.A.R.S. partners", description: "Chris and Jill served together in S.T.A.R.S. and have remained trusted allies." },
    { character_1_id: 3, character_2_id: 6, relationship_type: "Adversaries", description: "Chris repeatedly opposes Wesker's plans and bioterrorism activities." },
    { character_1_id: 4, character_2_id: 6, relationship_type: "Adversaries", description: "Jill's history with Wesker includes manipulation, captivity, and direct conflict." },
    { character_1_id: 5, character_2_id: 6, relationship_type: "Professional association", description: "Ada and Wesker have had a history of working within overlapping covert operations." },
    { character_1_id: 4, character_2_id: 8, relationship_type: "Outbreak allies", description: "Carlos assists Jill during the Raccoon City outbreak and helps her escape." },
    { character_1_id: 9, character_2_id: 2, relationship_type: "Protective Bond", description: "Claire Redfield protected Sherry during the Raccoon City outbreak. The two developed a close bond, and Claire became an important figure in Sherry's life." },
    { character_1_id: 9, character_2_id: 1, relationship_type: "Colleagues", description: "Sherry and Leon S. Kennedy share a connection through the Raccoon City outbreak and later government service." },
    { character_1_id: 1, character_2_id:3, relationship_type: "Colleagues", description: "Leon and Chris have worked together on multiple bioterrorism incidents and share a professional bond." },
    { character_1_id: 7, character_2_id: 3, relationship_type: "Allies", description: "Ethan Winters and Chris Redfield collaborate to address the bioterrorism threat in both louisiana and later in Europe- Chris has custody of Ethan's daughter Rosemary after Ethan passes away." },
];

const organizations = [
    { organization_id: 1, file_number: "ORG-001", name: "Umbrella Corporation", status: "Dissolved", description: "A pharmaceutical corporation whose illegal bio-weapons research contributed to multiple catastrophic outbreaks.", member_ids: [6, 8] },
    { organization_id: 2, file_number: "ORG-002", name: "S.T.A.R.S.", status: "Disbanded", description: "The Special Tactics and Rescue Service unit of the Raccoon Police Department. Its members investigated the Mansion Incident.", member_ids: [3, 4, 6] },
    { organization_id: 3, file_number: "ORG-003", name: "R.P.D", status: "Dissolved", description: "The Raccoon Police Department, a local law enforcement agency with a Special Tactics Division.", member_ids: [1, 3, 4, 6] },
    { organization_id: 4, file_number: "ORG-004", name: "BSAA", status: "Active", description: "The Bioterrorism Security Assessment Alliance, an organization established to combat bioterrorism threats.", member_ids: [3, 4] },
    { organization_id: 5, file_number: "ORG-005", name: "D.S.O.", status: "Active", description: "The Division of Security Operations, a U.S. government agency involved in responding to major security and bioterrorism threats.", member_ids: [1, 9] },
    { organization_id: 6, file_number: "ORG-006", name: "TerraSave", status: "Active", description: "A non-governmental organization that provides assistance to victims of bioterrorism and related disasters.", member_ids: [2] }
];

const timelineEvents = [
    { event_id: 1, event_date: "1998 // MAY", game_id: 5, title: "Ecliptic Express Incident", description: "Rebecca Chambers and Billy Coen encounter a biohazard outbreak aboard the Ecliptic Express and at the Umbrella training facility.", character_ids: [] },
    { event_id: 2, event_date: "1998 // JULY", game_id: 1, title: "Mansion Incident", description: "S.T.A.R.S. members investigate the Arklay Mountains murders and uncover Umbrella's biological research.", character_ids: [3, 4, 6] },
    { event_id: 3, event_date: "1998 // SEPTEMBER", game_id: 3, title: "Raccoon City Incident — Jill and Carlos", description: "Jill Valentine attempts to escape the city during the outbreak and receives assistance from Carlos Oliveira.", character_ids: [4, 8] },
    { event_id: 4, event_date: "1998 // SEPTEMBER", game_id: 2, title: "Raccoon City Incident — Leon and Claire", description: "Leon Kennedy and Claire Redfield arrive in Raccoon City as the outbreak spreads and attempt to escape.", character_ids: [1, 2, 5, 9] },
    { event_id: 5, event_date: "1998 // LATE", game_id: 4, title: "Rockfort Island and Antarctic Incidents", description: "Claire's search for Chris leads to further confrontations involving Umbrella and the Ashford family.", character_ids: [2, 3, 6] },
    { event_id: 6, event_date: "2004", game_id: 6, title: "Rescue Mission in Europe", description: "Leon is sent to rescue the U.S. president's daughter and encounters a parasite-based threat.", character_ids: [1, 5] },
    { event_id: 7, event_date: "2009", game_id: 7, title: "Kijuju Incident", description: "Chris and Sheva investigate a bioterrorism operation in Kijuju and confront Albert Wesker.", character_ids: [3, 4, 6] },
    { event_id: 8, event_date: "2012–2013", game_id: 8, title: "Global Bioterrorism Incidents", description: "Multiple outbreaks and coordinated attacks affect several locations around the world.", character_ids: [1, 3, 5, 9] },
    { event_id: 9, event_date: "2017", game_id: 9, title: "Baker Estate Incident", description: "Ethan Winters searches for Mia at the Baker estate and encounters the effects of a dangerous biological agent.", character_ids: [7] },
    { event_id: 10, event_date: "2021", game_id: 10, title: "Village Incident", description: "Ethan becomes involved in a series of events in an isolated village while trying to protect his family.", character_ids: [3, 7] },
    { event_id: 11, event_date: "2026 // OCTOBER", game_id: 11, title: "Raccoon City Investigation", description: "FBI intelligence analyst Grace Ashcroft and veteran DSO agent Leon S. Kennedy as they investigate deaths tied to Raccoon City survivors and uncover a conspiracy surrounding Umbrella founder Oswell Spencer’s final project, Elpis.", character_ids: [1, 9] }
];

new Vue({
    el: "#app",
    data: {
        currentPage: "dashboard",
        searchQuery: "",
        selectedGame: "",
        selectedCharacter: null,
        activeImageIndex: 0,
        selectedNetworkCharacterId: null,
        selectedNetworkRelationshipIndex: null,
        draggedNetworkCharacterId: null,
        networkPositions: {},
        navigation: [
            { id: "dashboard", label: "Dashboard", symbol: "⌂" },
            { id: "characters", label: "Characters", symbol: "▤" },
            { id: "relationships", label: "Relationships", symbol: "⌘" },
            { id: "timeline", label: "Timeline", symbol: "◷" },
            { id: "organizations", label: "Organizations", symbol: "▦" },
            { id: "games", label: "Game Database", symbol: "▣" },
            { id: "reflection", label: "Project Reflection", symbol: "✎" }
        ],
        characters,
        games,
        relationships,
        organizations,
        timelineEvents
    },
    computed: {
        featuredCharacters() {
            return this.characters.slice(0, 5);
        },
        filteredCharacters() {
            const query = this.searchQuery.toLowerCase();
            return this.characters.filter(character => {
                const matchesSearch = !query ||
                    character.name.toLowerCase().includes(query) ||
                    character.full_name.toLowerCase().includes(query) ||
                    character.file_number.toLowerCase().includes(query) ||
                    character.aliases.join(" ").toLowerCase().includes(query);
                const matchesGame = !this.selectedGame ||
                    character.appearances.some(appearance => appearance.game_id === Number(this.selectedGame));
                return matchesSearch && matchesGame;
            });
        },
        sortedTimeline() {
            return this.timelineEvents.slice().sort((a, b) => a.event_id - b.event_id);
        },
        currentAppearance() {
            if (!this.selectedCharacter || !this.selectedCharacter.appearances.length) return null;
            return this.selectedCharacter.appearances[this.activeImageIndex] || this.selectedCharacter.appearances[0];
        },
        networkNodes() {
            return this.characters.map((character, index) => {
                const savedPosition = this.networkPositions[character.character_id];
                return {
                    ...character,
                    x: savedPosition ? savedPosition.x : 140 + (index % 4) * 270,
                    y: savedPosition ? savedPosition.y : 110 + Math.floor(index / 4) * 190
                };
            });
        },
        networkConnections() {
            return this.relationships.map((relationship, index) => {
                const first = this.networkNodes.find(
                    character => character.character_id === relationship.character_1_id
                );
                const second = this.networkNodes.find(
                    character => character.character_id === relationship.character_2_id
                );
                if (!first || !second) return null;
                return {
                    ...relationship,
                    index: index,
                    x1: first.x,
                    y1: first.y,
                    x2: second.x,
                    y2: second.y
                };
            }).filter(connection => connection !== null);
        },
        selectedNetworkCharacter() {
            return this.characters.find(
                character => character.character_id === this.selectedNetworkCharacterId
            ) || null;
        },
        selectedNetworkRelationship() {
            if (this.selectedNetworkRelationshipIndex === null) return null;

            return this.relationships[this.selectedNetworkRelationshipIndex] || null;
        }
    },
    methods: {
        navigate(page) {
            this.currentPage = page;
            this.selectedCharacter = null;
            window.scrollTo({ top: 0, behavior: "smooth" });
        },
        openCharacter(character) {
            this.selectedCharacter = character;
            this.activeImageIndex = 0;
            document.body.style.overflow = "hidden";
        },
        openCharacterById(id) {
            const character = this.characters.find(item => item.character_id === id);
            if (character) this.openCharacter(character);
        },
        closeCharacter() {
            this.selectedCharacter = null;
            document.body.style.overflow = "";
        },
        nextImage() {
            if (!this.selectedCharacter || this.selectedCharacter.appearances.length < 2) return;
            this.activeImageIndex = (this.activeImageIndex + 1) % this.selectedCharacter.appearances.length;
        },
        previousImage() {
            if (!this.selectedCharacter || this.selectedCharacter.appearances.length < 2) return;
            this.activeImageIndex = (this.activeImageIndex - 1 + this.selectedCharacter.appearances.length) % this.selectedCharacter.appearances.length;
        },
        setImage(index) {
            if (this.selectedCharacter && index >= 0 && index < this.selectedCharacter.appearances.length) {
                this.activeImageIndex = index;
            }
        },
        hideBrokenImage(event) {
            event.target.style.display = "none";
        },
        characterName(id) {
            const character = this.characters.find(item => item.character_id === id);
            return character ? character.name : "Unknown personnel";
        },
        gameTitle(id) {
            const game = this.games.find(item => item.game_id === id);
            return game ? game.title : "Unspecified game";
        },
        charactersForGame(gameId) {
            return this.characters.filter(character =>
                character.appearances.some(appearance => appearance.game_id === gameId)
            );
        },
        relationshipsFor(characterId) {
            return this.relationships.filter(item =>
                item.character_1_id === characterId || item.character_2_id === characterId
            );
        },
        otherCharacterId(relationship, characterId) {
            return relationship.character_1_id === characterId
                ? relationship.character_2_id
                : relationship.character_1_id;
        },
        organizationNames(ids) {
            if (!ids || !ids.length) return "No confirmed affiliation";
            return ids.map(id => {
                const organization = this.organizations.find(item => item.organization_id === id);
                return organization ? organization.name : null;
            }).filter(Boolean).join(", ");
        },
        selectNetworkCharacter(id) {
            this.selectedNetworkCharacterId = id;
            this.selectedNetworkRelationshipIndex = null;
        },
        selectNetworkRelationship(index) {
            this.selectedNetworkRelationshipIndex = index;
            this.selectedNetworkCharacterId = null;
        },
        clearNetworkSelection() {
            this.selectedNetworkCharacterId = null;
            this.selectedNetworkRelationshipIndex = null;
        },
        isNetworkNodeConnected(characterId) {
            return this.relationships.some(relationship => {
                return (
                    relationship.character_1_id === this.selectedNetworkCharacterId &&
                    relationship.character_2_id === characterId
                ) || (
                    relationship.character_2_id === this.selectedNetworkCharacterId &&
                    relationship.character_1_id === characterId
                );
            });
        },
        startNetworkDrag(event, characterId) {
            if (event.button !== 0) return;
            this.draggedNetworkCharacterId = characterId;
            this.selectNetworkCharacter(characterId);
            const svg = event.currentTarget.ownerSVGElement;
            if (svg) {
                svg.setPointerCapture(event.pointerId);
            }
        },
        moveNetworkNode(event) {
            if (this.draggedNetworkCharacterId === null) return;
            const svg = event.currentTarget;
            const rect = svg.getBoundingClientRect();
            let x = (event.clientX - rect.left) / rect.width * 1100;
            let y = (event.clientY - rect.top) / rect.height * 720;
            x = Math.max(90, Math.min(1010, x));
            y = Math.max(50, Math.min(670, y));
            this.$set(this.networkPositions, this.draggedNetworkCharacterId, {
                x: x,
                y: y
            });
        },
        endNetworkDrag() {
            if (this.draggedNetworkCharacterId === null) return;
            localStorage.setItem(
                "reArchivesNetworkPositions",
                JSON.stringify(this.networkPositions)
            );
            this.draggedNetworkCharacterId = null;
        },
        resetNetworkPositions() {
            this.networkPositions = {};
            localStorage.removeItem("reArchivesNetworkPositions");
            this.clearNetworkSelection();
        },

    },
    watch: {
        selectedCharacter(value) {
            if (!value) document.body.style.overflow = "";
        }
    }
});
