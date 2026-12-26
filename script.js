/* CHASE.EXE window manager — no libraries or APIs required */
(() => {
    "use strict";

    const desktop = document.getElementById("desktop");
    const windowArea = document.getElementById("window-area");
    const taskbarWindows = document.getElementById("taskbar-windows");
    const startButton = document.getElementById("start-button");
    const startMenu = document.getElementById("start-menu");
    const toast = document.getElementById("toast");
    const SPOTIFY_URL = "https://open.spotify.com/playlist/4V3Jn6G4NrIBXcVMEZVqrX";

    let highestZ = 20;
    let toastTimer;
    let dragState = null;

    const projectData = {
        nomtinerary: {
            title: "Nomtinerary",
            category: "UX / UI DESIGN · FOOD & TRAVEL DISCOVERY",
            description: "A food discovery travel app concept designed to help Gen-Z travelers explore Asia’s night markets with the confidence of a knowledgeable local friend. The project began with Taipei as its launch city and uses Shilin, Raohe, and Gongguan Night Markets to demonstrate a browse-first experience for discovering markets, stalls, and local food.",
            date: "Summer 2026",
            role: "Solo designer · Phases 1–3",
            tools: "Figma · Paper sketching",
            tags: ["UX research", "Paper wireframes", "Figma", "Component design", "Interactive prototyping"],
            sections: [
                { title: "01 / Project overview", paragraphs: ["Nomtinerary is a food-focused travel discovery concept for people who want to experience local food culture without spending hours sorting through broad review platforms. Taipei served as the debut city, with Shilin, Raohe, and Gongguan Night Markets grounding the first version in real destinations.", "My role covered concept development, wireframing, component design, and prototyping across three phases. The outcome was a polished, interactive six-screen MVP direction."] },
                { title: "02 / The problem", paragraphs: ["First-time visitors to Asia can find night markets exciting and overwhelming at the same time. It is not always obvious where to begin, what to order, or which stalls are worth waiting in line for.", "General-purpose platforms such as Yelp, Google Maps, TikTok, and Instagram offer plenty of information, but the experience can feel scattered, overly broad, or shaped by sponsored and algorithmic recommendations. Travelers need a more curated starting point that feels like advice from a local friend."] },
                { title: "03 / Design direction", paragraphs: ["The experience was designed around discovery before commitment. Visitors can explore without creating an account, move from city to market to stall, and save favorites only when they are ready.", "The information architecture uses progressive disclosure to keep each decision manageable. A small set of filter chips helps narrow choices without turning the home screen into a complicated search form."], bullets: ["Browse first: no login required to explore.", "Location-aware discovery: surface nearby markets based on the visitor’s city.", "Clear hierarchy: City → Market → Stall.", "Focused filtering: keep the visible filter choices to roughly four or five."] },
                { title: "04 / Phase 1 — Paper wireframes", slideshow: true,
                    images: [
                        { src: "assets/images/nom-01.jpg", alt: "Paper sketch of the landing and home screen", caption: "Landing & Home" },
                        { src: "assets/images/nom-02.jpg", alt: "Paper sketch of the market select and market screen", caption: "Market Select & Market Screen" },
                        { src: "assets/images/nom-03.jpg", alt: "Paper sketch of stall detail and saved list", caption: "Stall Detail & Saved List" },
                        ], paragraphs: ["I began by sketching a six-screen journey: Splash, Home, Market Select, Single Market, Stall Detail, and Favorites. The early flow prioritized a browse-first experience and a simple path from broad discovery to specific food recommendations.", "The Market Select screen was planned to use the visitor’s city to surface nearby markets instead of asking them to search manually. Hick’s Law informed the decision to limit filter chips, while progressive disclosure helped shape the City → Market → Stall structure."] },
                { title: "05 / Phase 2 — Medium-fidelity structure", 
                    images: [
                        { src: "assets/images/nom-04.jpg", alt: "Medium Fidelity App Layout", caption: "Medium Fidelity" },
                    ], paragraphs: ["As the concept developed, it expanded from a Taipei-only guide into a wider Asia food discovery platform, with Taipei remaining the demonstration city. I refined the navigation and expanded the hierarchy around Market Select, Single Market, and Stall Detail.", "Before assembling the screens, I created reusable components for the navigation bar, stall cards, filter chips, and primary and secondary buttons. Establishing these patterns early made the interface more consistent and easier to refine in the final phase."] },
                { title: "06 / Phase 3 — High-fidelity MVP", 
                    images: [
                        { src: "assets/images/nom-05.jpg", alt: "High Fidelity App Layout", caption: "High Fidelity Prototype" },
                    ], paragraphs: ["The final phase replaced placeholder content with real food and destination imagery, including a Shilin street hero, grilled squid, and sweet potato balls. I added recognizable stall content such as Hot Star Large Fried Chicken, Ay-Chung Flour-Rice Noodle, and Shilin Sausage, with menu items and prices in New Taiwan dollars.", "The visual system uses a warm cream foundation, coral for primary actions and selected states, and golden yellow for badges and rating stars. The palette gives the app energy without competing with the food photography.", "I also simplified account creation. Instead of requiring a full email-and-password flow, visitors are prompted to continue with Google only when they choose to save a stall. This keeps browsing low-friction while placing sign-in at the moment it provides value."] },
                { title: "07 / Navigation and interaction", paragraphs: ["The bottom navigation was refined to three destinations: Home, Market, and Favorites. Because the navigation uses icons rather than text labels, I strengthened the active state with a filled icon, coral outline, and subtle background pill to make the current location easier to recognize.", "The final direction drew on familiar patterns from Klook’s travel discovery, Uber Eats’ stall and menu detail, and Google Maps’ location-aware browsing and saved places."] },
                { title: "08 / Outcome and reflection", paragraphs: ["Across three phases, the concept moved from rough paper sketches to a polished interactive six-screen MVP. One of the clearest lessons was the value of building a reusable component system before assembling individual screens. By Phase 3, real content could be introduced without having to redesign the underlying structure.", "The project also reinforced how small interaction decisions shape the overall experience: allowing visitors to browse before signing in, keeping filters focused, and making icon-only navigation legible through a clear active state."] },
                { title: "09 / Next steps", paragraphs: ["The next iteration could expand the destination library beyond Taipei to cities such as Tokyo, Seoul, and Bangkok. I would also explore interactive filtering on the Market Map, social sharing for Favorites so travel companions can plan together, and usability testing with real travelers to validate the navigation and discovery flow."], bullets: ["Expand the destination library to Tokyo, Seoul, and Bangkok.", "Prototype interactive filters on the Market Map.", "Explore shared Favorites for travel companions.", "Conduct usability testing, especially around icon-only navigation."] }
            ]
        },
        "classic-city": {
            title: "Classic City Guide",
            category: "UX / UI DESIGN · TRAVEL & LOCAL DISCOVERY · USABILITY TESTING",
            description: "A mobile travel companion that helps first-time visitors find where to eat and stay in Athens, Georgia. The ten-screen Figma prototype was tested with four users, scored 83.1 on the System Usability Scale, and was revised into a beta based on the findings.",
            date: "Summer 2026",
            role: "Group project (4 designers) · Restaurant and hotel browse screens, shared card components, usability testing",
            tools: "Figma · Zoom · System Usability Scale",
            tags: ["UX research", "Usability testing", "Component design", "Figma", "Interactive prototyping"],
            sections: [
                { title: "01 / Project overview",images: [{ src: "assets/images/classic-city-guide.png", alt: "Classic City Guide landing and home screens in phone frames", caption: "Landing and home screens." }], paragraphs: ["Classic City Guide is a mobile travel companion for visitors who want trustworthy restaurant and hotel recommendations in Athens, Georgia without searching across several apps. The team built a ten-screen interactive Figma prototype, tested it with four users, analyzed the results, and produced a revised beta.", "I worked on this with three teammates. My focus was the restaurant and hotel browsing screens and the shared card components, and I helped write and run the usability test."] },
                { title: "02 / The problem", paragraphs: ["Athens has a strong food scene, a deep music history, and a walkable historic downtown, but first-time visitors often do not know where to start. Searching Google, Yelp, and booking sites means switching between platforms, and the results can be outdated or crowded with listings that do not match a visitor’s budget.", "Our research personas reflected this. One wanted recommendations that were current and made a trip easier, and the other wanted to re-find and save favorite spots without searching again each visit. As one persona put it, “If I don’t have to search all over, that would make my life so much easier.”"] },
                { title: "03 / Design direction", paragraphs: ["The name Classic City Guide uses Athens’ real nickname to signal local knowledge, and the tagline “Athens, Georgia: beyond the hedges” nods to the iconic hedges at Sanford Stadium. Scope was kept deliberately narrow. Focusing on restaurants and hotels let the team do two things well instead of covering everything a city guide could include.", "The prototype includes ten screens across three navigation flows: Landing, Home, Search, Saved, Profile, Restaurants, Restaurant Details, Hotels, Hotel Details, and About."], bullets: ["Curated Top Picks on the Home feed.", "Browse restaurants and hotels by category.", "Detailed listings with ratings, hours, and directions.", "Save favorites for quick access later."] },
                { title: "04 / Component system", paragraphs: ["Before assembling screens, I built the reusable pieces the browse pages needed. The Restaurant Card and Hotel Card share the same structure, spacing, and save icon position but show category-specific information. Restaurants are judged by user ratings, while hotels are judged by star tier and nightly price, so using one rating format for both would have been misleading.", "A shared card pattern meant visitors only had to learn one layout, and it made later revisions faster because a change to a component carried across every screen that used it."], bullets: ["Restaurant Card: photo, name, cuisine and price range, rating, short descriptor, save icon.", "Hotel Card: photo, name, star tier and price, distance, short descriptor, save icon.", "Shared pieces: filter chips, search bar, bottom navigation, and save icon states."] },
                { title: "05 / Usability testing", paragraphs: ["We tested with four participants who were not on the team, using a mix of Zoom and in-person moderated sessions. The test used two personas as the preliminary method, eight tasks, and the System Usability Scale as the post-test method.", "Tasks covered saving a restaurant, locating a specific hotel, navigating to Profile, finding a review count, reaching the About page, finding a restaurant’s address, saving a hotel, and an open-ended dinner decision."], bullets: ["Four success/fail tasks, two timed tasks, and two exploratory tasks.", "Every participant completed all four success/fail tasks (100%). With only four participants, the 95% confidence interval for each task has a lower bound of 45%, so the result is encouraging but not conclusive.", "Geometric mean time on task: 5.2 seconds to find a review count and 14.5 seconds to reach the About page.", "Average SUS score of 83.1, above the 68 industry average."] },
                { title: "06 / What testing showed", paragraphs: ["Participants understood the app quickly, relied on familiar mobile conventions, and responded well to the branding and the price indicators on each card. One participant picked a restaurant partly because its two dollar signs fit a student budget.", "The friction was concentrated in three places. Two of four participants tapped the search icon first when asked to find a named hotel and found it non-functional, so they fell back to browsing. Two of four tapped the heart icon expecting it to save an item, and one said, “The extra label is really helpful, I thought the heart was to save it.” One participant did not recognize the Saved page after saving and checked every navigation item before realizing she had arrived. Another summed up the cost of missing tools: “I don’t really do the planning often, so I really only use Google.”"], bullets: ["Major: no functional search bar, so users defaulted to tab browsing.", "Major: the heart icon did not perform the save action, causing a failed first attempt.", "Minor: the Saved icon and confirmation were not distinct enough."] },
                { title: "07 / Design recommendations and beta", paragraphs: ["The findings led to three recommendations, and I revised the prototype into a beta to address them. Keeping the original alongside the beta made the changes easy to compare.", "The beta file is part of the project deliverables, alongside the original prototype, the test script, and the full analysis."], bullets: ["Add category labels to featured cards and increase font size, since small text and unlabeled cards caused hesitation and even influenced one participant’s choice.", "Rework the save experience so the heart and the Saved page are unmistakable and predictable.", "Add a functional search bar with categories and recent searches."] },
                { title: "08 / Outcome and reflection", paragraphs: ["The final prototype gave visitors a clear path from browsing to saving, and an 83.1 SUS score suggested the core experience was intuitive. Testing was most valuable for the problems it revealed: a non-functional search bar and an ambiguous save icon were invisible to the team but obvious to every new user.", "The project reinforced that users rely on familiar patterns such as search, bottom navigation, and clear labels, and that small text and unclear icons quickly become accessibility problems. It also taught me to prototype in Figma, run moderated tests, and calculate SUS scores."] },
                { title: "09 / Next steps", paragraphs: ["The next iteration would retest the beta against the original to confirm the fixes worked, then extend the experience beyond restaurants and hotels."], bullets: ["Test the beta with a new group of participants.", "Add a map view so visitors do not need to switch to Google Maps.", "Make every card and element clickable.", "Expand into events, music, and sites to see."] }
            ]
        },
        imaginex: {
            title: "Business Process Transformation",
            category: "BUSINESS ANALYSIS · PROCESS IMPROVEMENT",
            description: "ImagineX came to us with 11 disconnected repositories, no single source of truth, and a staffing process that cost $137.67 in senior leadership time every time someone needed to find a qualified candidate. Our team mapped the operational breakdown, quantified the cost, and proposed an AI-Readiness SSOT Dashboard built on an API orchestration layer and a tiered skills model. We presented directly to the client board, who adopted our recommendation to hire interns to build and maintain the infrastructure — projecting $14,640 in annual savings and a 70%+ reduction in staffing search costs.",
            image: "assets/images/imaginex-transformation.png",
            alt: "ImagineX business process transformation diagram",
            tags: ["BPMN", "Process mapping", "Stakeholder analysis", "Requirements", "Recommendations"]
        },
        "hate-crime": {
            title: "Hate Crime Analysis",
            category: "DATA ANALYTICS · TABLEAU",
            description: "Using 4,000+ NYPD hate crime records from Data.gov, we built a Tableau dashboard analyzing hate crime patterns across NYC's five boroughs from 2019–2024. Key findings included a post-COVID surge peaking in 2024, a 43% rise in Anti-Jewish bias complaints, and a 60–70% citywide enforcement gap — with Anti-Jewish crimes carrying the lowest arrest rates (29–40%) despite being the most frequently reported category, a paradox driven by the nature of the offenses themselves (vandalism and harassment vs. physical confrontation).",
            image: "assets/images/nypd-hate-crimes.png",
            alt: "NYPD hate crime analysis Tableau dashboard",
            tags: ["Data cleaning", "Exploratory analysis", "Tableau", "Data storytelling", "NYC"]
        },
        "re-archives": {
            title: "R.E. Archives",
            category: "WEB DEVELOPMENT · UI / UX DESIGN · DIGITAL ARCHIVE",
            description: "An interactive digital archive that organizes Resident Evil characters, relationships, organizations, timelines, and game appearances into one centralized platform.",
            date: "Fall 2026",
            role: "UI/UX Designer & Front-End Developer",
            tools: "HTML5 · CSS · JavaScript · Vue.js · LocalStorage",
            image: "assets/images/re-archives-03.png",
            alt: "R.E. Archives dashboard overview",
            tags: ["UI/UX design", "Vue.js", "Information architecture", "Front-end development", "Responsive design"],
            sections: [
                { title: "01 / Project overview", paragraphs: ["R.E. Archives is an interactive character and game database designed to centralize information from the Resident Evil franchise into one organized digital archive.", "Using HTML5, CSS, JavaScript, and Vue.js, I developed an interface that allows users to explore character profiles, relationships, organizational affiliations, chronological events, and game appearances through an interactive and visually cohesive experience."] },
                { title: "02 / The problem", paragraphs: ["The Resident Evil franchise spans numerous games, characters, organizations, and interconnected storylines. As the franchise has expanded, keeping track of character appearances, relationships, and chronological events across different installments can become increasingly complicated. Information is often scattered across multiple websites and resources, making it difficult to understand how individual characters and events connect throughout the series.", "I wanted to create a centralized resource that would make exploring this interconnected universe easier. The goal was to develop an archive that not only stores information but also presents it in a way that encourages exploration and helps users understand the connections between characters, games, and the broader Resident Evil storyline."] },
                { title: "03 / Design concept", paragraphs: ["I approached R.E. Archives as a digital intelligence archive, using the visual language of classified records and investigative databases to establish its identity. This concept influenced the interface design, navigation, and presentation of information throughout the project."], bullets: ["Classified-records visual language inspired by the franchise’s investigative themes.", "Dedicated sections for Characters, Relationships, Timeline, Organizations, and Game Database.", "Connected information so users can move between related records without losing context."] },
                { title: "04 / Researching and planning the interface", slideshow: true,
                  images: [
                      { src: "assets/images/re-archives-01.jpg", alt: "R.E. Archives Paper Wireframe 1", caption: "Mockup pages 1-4" },
                      { src: "assets/images/re-archives-02.jpg", alt: "R.E. Archives Paper Wireframe 2", caption: "Mockup pages 5-7" },
                      { src: "assets/images/re-archives-03.png", alt: "R.E. Archives dashboard overview", caption: "Final dashboard overview" }
                  ], paragraphs: ["I started the project with a basic outline of the features and information I wanted R.E. Archives to include. To establish a foundation for the database, I researched existing character wikis and online archives, examining how they organize character information, game appearances, relationships, and other franchise details.", "Alongside this research, I explored the visual identity of the Resident Evil franchise, looking at its recurring aesthetics, imagery, and atmosphere. I wanted the application to feel like an extension of the Resident Evil universe rather than a generic database. This led me to adopt a classified intelligence archive concept, drawing inspiration from the franchise’s investigative themes, government organizations, and in-game documentation.", "Once I had established the overall direction, I created rough mockups of the dashboard layout and relationship panel. These sketches helped me visualize how information would be presented, how users would navigate between sections, and how the relationship visualization could function within the application. Planning these layouts beforehand gave me a clearer direction for development and helped translate my initial ideas into a functional interface.", "With the concept and preliminary layouts established, I began developing the dashboard and navigation structure, organizing the application into dedicated sections for Characters, Relationships, Timeline, Organizations, and Game Database."] },
                { title: "05 / Developing interactive character profiles", slideshow: true,
                  images: [
                      { src: "assets/images/re-archives-04.jpg", alt: "Character dossier overview", caption: "Character dossier: overview" },
                      { src: "assets/images/re-archives-05.jpg", alt: "Pop-out view after clicking a character", caption: "Pop-out view upon clicking a character" }
                  ], paragraphs: ["One of the central features is the character database. Each character has an individual profile containing identifying information and relevant details about their role in the franchise.", "Rather than displaying character information as a simple list, I incorporated an expanded profile view to provide a more detailed experience. I also developed an image slideshow concept to accommodate characters with different appearances across multiple games, allowing their visual evolution to be represented within their profiles."] },
                { title: "06 / Connecting relationships and storylines",
                  images: [{ src: "assets/images/re-archives-06.jpg", alt: "Ada Wong relationships highlighted in red", caption: "Ada Wong’s relationships are highlighted in red." }],
                  paragraphs: ["Because relationships are an important part of the Resident Evil narrative, I incorporated a dedicated section for documenting connections between characters.", "This helps users explore how characters are connected through family ties, friendships, rivalries, professional affiliations, and other significant interactions. The timeline and organization sections further support this goal by providing additional context about the events and groups that shape the franchise."] },
                { title: "07 / Organizing the game database",
                  images: [{ src: "assets/images/re-archives-07.jpg", alt: "Resident Evil mainline games organized by release", caption: "Mainline Resident Evil stories organized by original release rather than setting." }],
                  paragraphs: ["The game database provides another way to explore the franchise by organizing its mainline installments chronologically. Instead of separating characters from the games they appear in, the archive connects character appearances to their respective game records.", "This creates a more interconnected browsing experience, allowing users to understand where characters fit within the larger franchise and how their stories develop across different installments."] },
                { title: "08 / Implementing the technology", paragraphs: ["I used HTML5 and CSS to establish the application’s structure and visual design, while JavaScript and Vue.js handled interactive functionality and dynamic content rendering.", "I chose to use locally stored JavaScript data and browser LocalStorage rather than relying on an external API or SQL database. This allowed me to keep the project self-contained while practicing front-end development, data organization, and reactive interface design."] },
                { title: "09 / Results and next steps", paragraphs: ["R.E. Archives resulted in an interactive digital archive that brings together multiple categories of Resident Evil information within one application. Through this project, I gained practical experience combining UI/UX design principles with front-end development, particularly when organizing interconnected information into a cohesive interface.", "One of my biggest takeaways was learning how important information architecture is when designing a content-heavy application. I also gained experience using Vue.js to manage application data and interactive components."], bullets: ["Add more advanced filtering.", "Build visual relationship maps.", "Expand character records.", "Add more detailed game information."] }
            ]
        }
    };

    const graphicDesignProjects = [
        { title: "Project 01", date: "[August 2025]", description: "Promotional flyer for Dawg Ally, a training session hosted by the UGA Pride Center to provide information about LGBTQ+ resources and support.", image: "assets/images/graphic-design/design-01.jpg", alt: "Graphic design project 1" },
        { title: "Project 02", date: "[September 2025]", description: "Promotional flyer for International Pronoun Day, with an event based around crafting and sharing pronouns.", image: "assets/images/graphic-design/design-02.jpg", alt: "Graphic design project 2" },
        { title: "Project 03", date: "[November 2025]", description: "Promotional flyer for Lavender Celebration, an affirming graduation ceremony  for LGBTQ+ students of all identities and their chosen families.", image: "assets/images/graphic-design/design-03.jpg", alt: "Graphic design project 3" },
        { title: "Project 04", date: "[January 2025]", description: "Slideshow presentation for the Asian American Student Association's Lunar's celebration. All 57 slides were carefully curated and designed to fit the aesthetic of the Event Directors.", image: "assets/images/graphic-design/design-04.jpg", alt: "Graphic design project 4" },
        { title: "Project 05", date: "[January 2026]", description: "Promotional poster for UGA Pride Center's 'Build-A-Buddy' event to create a plushie to celebrate the Valentine's Day timeline.", image: "assets/images/graphic-design/design-05.jpg", alt: "Graphic design project 5" },
        { title: "Project 06", date: "[August 2026]", description: "Informational Slides for UGA Pride Center's Instagram to educate on 'Bi' identities.", image: "assets/images/graphic-design/design-06.jpg", alt: "Graphic design project 6" },
        { title: "Project 07", date: "[September 2026]", description: "Promotional flyer for UGA Pride Center and the Engagement, Leadership, and Service program to engage with Latinx Student Organizations.", image: "assets/images/graphic-design/design-07.jpg", alt: "Graphic design project 7" },
        { title: "Project 08", date: "[October 2026]", description: "Promotional flyer for a UGA Pride Center, PFLAG, and Free Mom Hugs to write invite students to write back to their chosen families.", image: "assets/images/graphic-design/design-08.jpg", alt: "Graphic design project 8" },
    ];
    let graphicSlideIndex = 0;

    function renderGraphicSlide() {
        const image = document.getElementById("graphic-slide-image");
        const placeholder = document.getElementById("graphic-slide-placeholder");
        const project = graphicDesignProjects[graphicSlideIndex];
        if (!image || !placeholder || !project) return;

        image.hidden = false;
        placeholder.hidden = true;
        image.src = project.image;
        image.alt = project.alt;
        image.onerror = () => {
            image.hidden = true;
            placeholder.hidden = false;
        };
        document.getElementById("graphic-slide-name").textContent = project.title;
        document.getElementById("graphic-slide-date").textContent = project.date;
        document.getElementById("graphic-slide-description").textContent = project.description;
        document.getElementById("graphic-slide-count").textContent = `${String(graphicSlideIndex + 1).padStart(2, "0")} / ${String(graphicDesignProjects.length).padStart(2, "0")}`;

        const dots = document.getElementById("graphic-slide-dots");
        dots.innerHTML = "";
        graphicDesignProjects.forEach((item, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "graphic-slide-dot";
            dot.setAttribute("aria-label", `Show ${item.title}`);
            dot.setAttribute("aria-current", String(index === graphicSlideIndex));
            dot.addEventListener("click", () => {
                graphicSlideIndex = index;
                renderGraphicSlide();
            });
            dots.appendChild(dot);
        });
    }

    function moveGraphicSlide(direction) {
        graphicSlideIndex = (graphicSlideIndex + direction + graphicDesignProjects.length) % graphicDesignProjects.length;
        renderGraphicSlide();
    }

    function setupMusicPlayer() {
        const player = document.getElementById("music-player");
        const toggle = document.getElementById("music-player-toggle");
        const embed = document.getElementById("spotify-embed");
        const setupMessage = document.getElementById("spotify-setup-message");
        const status = document.getElementById("music-player-status");
        if (!player || !toggle || !embed || !setupMessage || !status) return;
            // Start behind all application windows.
            player.style.zIndex = "20";

            // Clicking anywhere on the player brings it forward.
            player.addEventListener("pointerdown", () => focusMusicPlayer(player));
        toggle.addEventListener("click", () => {
            const collapsed = player.classList.toggle("is-collapsed");
            toggle.textContent = collapsed ? "+" : "−";
            toggle.setAttribute("aria-expanded", String(!collapsed));
            toggle.setAttribute("aria-label", collapsed ? "Expand music player" : "Collapse music player");
        });

        const spotifyUrl = SPOTIFY_URL.trim();
        const validSpotifyUrl = /^https?:\/\/(open\.)?spotify\.com\/(playlist|album|track|show|episode)\/[A-Za-z0-9]+/i.test(spotifyUrl);
        if (!validSpotifyUrl || spotifyUrl.includes("your-playlist-id")) return;

        const parsedUrl = new URL(spotifyUrl);
        const spotifyPath = parsedUrl.pathname.replace(/^\/+|\/+$/g, "");
        const embedUrl = `https://open.spotify.com/embed/${spotifyPath}?utm_source=generator&theme=0`;
        embed.src = embedUrl;
        embed.hidden = false;
        setupMessage.hidden = true;
        status.textContent = spotifyPath.split("/")[0].toUpperCase() + " ON DECK";
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
    }

    function getWindow(id) {
        return document.querySelector(`[data-window="${id}"]`);
    }

    function getWindowTitle(win) {
        return win.querySelector(".window-title")?.textContent.trim() || "Window";
    }

    function focusWindow(win) {
        if (!win || win.hidden || win.classList.contains("is-minimized")) return;
        highestZ += 1;
        win.style.zIndex = highestZ;
        document.querySelectorAll(".window").forEach(item => item.classList.toggle("active", item === win));
        updateTaskbar();
    }
    function focusMusicPlayer(player) {
        if (!player) return;

        highestZ += 1;
        player.style.zIndex = highestZ;

        document.querySelectorAll(".window").forEach(win => {
            win.classList.remove("active");
        });

        updateTaskbar();
    }

    function openWindow(id) {
        if (id === "4020e") {
            window.open("https://cinnamotz.github.io/portfolio/4020e/index.html", "_blank", "noopener");
            return;
        }
        const win = getWindow(id);
        if (!win) return;
        win.hidden = false;
        win.classList.remove("is-minimized");
        focusWindow(win);
        startMenu.hidden = true;
        startButton.setAttribute("aria-expanded", "false");
        updateTaskbar();
    }

    function closeWindow(win) {
        if (!win) return;
        win.hidden = true;
        win.classList.remove("is-minimized", "is-maximized");
        win.style.removeProperty("z-index");
        win.style.removeProperty("left");
        win.style.removeProperty("top");
        win.style.removeProperty("width");
        win.style.removeProperty("height");
        updateTaskbar();
    }

    function minimizeWindow(win) {
        if (!win) return;
        win.classList.add("is-minimized");
        updateTaskbar();
    }

    function maximizeWindow(win) {
        if (!win) return;
        if (win.classList.contains("is-maximized")) {
            win.classList.remove("is-maximized");
            if (win.dataset.restoreLeft) {
                win.style.left = win.dataset.restoreLeft;
                win.style.top = win.dataset.restoreTop;
                win.style.width = win.dataset.restoreWidth;
                win.style.height = win.dataset.restoreHeight;
            }
        } else {
            const rect = win.getBoundingClientRect();
            const areaRect = windowArea.getBoundingClientRect();
            win.dataset.restoreLeft = `${rect.left - areaRect.left}px`;
            win.dataset.restoreTop = `${rect.top - areaRect.top}px`;
            win.dataset.restoreWidth = `${rect.width}px`;
            win.dataset.restoreHeight = `${rect.height}px`;
            win.classList.add("is-maximized");
        }
        focusWindow(win);
    }

    function updateTaskbar() {
        taskbarWindows.innerHTML = "";

        document.querySelectorAll(".window").forEach(win => {
            if (win.hidden) return;

            const button = document.createElement("button");
            button.type = "button";
            button.className = "taskbar-item";

            const title = win.querySelector(".window-title");

            const icon = document.createElement("span");
            icon.className = "taskbar-item-icon";
            icon.setAttribute("aria-hidden", "true");
            icon.textContent = title?.querySelector("span")?.textContent.trim() || "▣";

            const label = document.createElement("span");
            label.className = "taskbar-item-label";
            label.textContent = title?.textContent.replace(
                title.querySelector("span")?.textContent || "",
                ""
            ).trim() || "Window";

            button.append(icon, label);

            button.classList.toggle(
                "active",
                !win.classList.contains("is-minimized") &&
                win.classList.contains("active")
            );

            button.addEventListener("click", () => {
                if (win.classList.contains("is-minimized")) {
                    win.classList.remove("is-minimized");
                    focusWindow(win);
                } else if (win.classList.contains("active")) {
                    minimizeWindow(win);
                } else {
                    focusWindow(win);
                }
            });

            taskbarWindows.appendChild(button);
        });
    }

    function makeProjectWindow(projectId) {
        const project = projectData[projectId];
        if (!project) return;
        const existing = getWindow(`project-${projectId}`);
        if (existing) {
            openWindow(`project-${projectId}`);
            return;
        }

        const template = document.getElementById("project-template");
        const content = template.content.cloneNode(true);
        content.querySelector(".project-category").textContent = project.category;
        content.querySelector(".project-heading").textContent = project.title;
        content.querySelector(".project-description").textContent = project.description;

        const meta = content.querySelector(".project-meta");
        [["DATE", project.date], ["ROLE", project.role], ["TOOLS", project.tools]].forEach(([label, value]) => {
            if (!value) return;
            const item = document.createElement("div");
            const key = document.createElement("span");
            const detail = document.createElement("strong");
            key.textContent = label;
            detail.textContent = value;
            item.append(key, detail);
            meta.appendChild(item);
        });

        const image = content.querySelector(".project-detail-image");
        if (project.image) {
            image.src = project.image;
            image.alt = project.alt || `${project.title} project image`;
            image.hidden = false;
            image.addEventListener("error", () => {
                image.hidden = true;
                const placeholder = document.createElement("p");
                placeholder.className = "tiny-note";
                placeholder.textContent = "Project image not added yet.";
                image.after(placeholder);
            });
        }

        const tags = content.querySelector(".project-extra");
        (project.tags || []).forEach(tag => {
            const item = document.createElement("span");
            item.textContent = tag;
            tags.appendChild(item);
        });

                function buildSectionImages(section) {
            const list = section.images || (section.image ? [section.image] : []);
            if (!list.length) return null;
            const wrap = document.createElement("div");
            wrap.className = "section-images" + (list.length > 1 ? " multi" : "");
            list.forEach(img => {
                const figure = document.createElement("figure");
                figure.className = "section-figure";
                const button = document.createElement("button");
                button.type = "button";
                button.className = "image-zoom";
                button.dataset.image = img.src;
                button.dataset.alt = img.caption || img.alt || "";
                const el = document.createElement("img");
                el.src = img.src;
                el.alt = img.alt || "";
                el.loading = "lazy";
                el.addEventListener("error", () => { figure.hidden = true; });
                button.appendChild(el);
                figure.appendChild(button);
                if (img.caption) {
                    const caption = document.createElement("figcaption");
                    caption.textContent = img.caption;
                    figure.appendChild(caption);
                }
                wrap.appendChild(figure);
            });
            return wrap;
        }

                function buildSlideshow(list) {
            let index = 0;
            const root = document.createElement("div");
            root.className = "case-slideshow";

            const frame = document.createElement("div");
            frame.className = "graphic-slide-frame";
            const zoom = document.createElement("button");
            zoom.type = "button";
            zoom.className = "image-zoom";
            const img = document.createElement("img");
            zoom.appendChild(img);
            const missing = document.createElement("p");
            missing.className = "graphic-slide-placeholder";
            missing.textContent = "Image not added yet.";
            missing.hidden = true;
            frame.append(zoom, missing);

            const info = document.createElement("div");
            info.className = "case-slide-info";
            const caption = document.createElement("p");
            caption.className = "case-slide-caption";
            const count = document.createElement("span");
            count.className = "graphic-slide-count";
            info.append(caption, count);

            const controls = document.createElement("div");
            controls.className = "graphic-slide-controls";
            const prev = document.createElement("button");
            prev.type = "button";
            prev.className = "graphic-slide-button case-slide-button";
            prev.textContent = "‹";
            prev.setAttribute("aria-label", "Previous slide");
            const next = document.createElement("button");
            next.type = "button";
            next.className = "graphic-slide-button case-slide-button";
            next.textContent = "›";
            next.setAttribute("aria-label", "Next slide");
            const dots = document.createElement("div");
            dots.className = "graphic-slide-dots";
            list.forEach((item, i) => {
                const dot = document.createElement("button");
                dot.type = "button";
                dot.className = "graphic-slide-dot case-slide-dot";
                dot.setAttribute("aria-label", `Show slide ${i + 1}`);
                dot.addEventListener("click", () => { index = i; render(); });
                dots.appendChild(dot);
            });
            controls.append(prev, dots, next);

            function render() {
                const slide = list[index];
                img.hidden = false;
                missing.hidden = true;
                img.src = slide.src;
                img.alt = slide.alt || "";
                zoom.dataset.image = slide.src;
                zoom.dataset.alt = slide.caption || slide.alt || "";
                caption.textContent = slide.caption || "";
                count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
                dots.querySelectorAll(".graphic-slide-dot").forEach((dot, i) => {
                    dot.setAttribute("aria-current", String(i === index));
                });
            }

            img.addEventListener("error", () => { img.hidden = true; missing.hidden = false; });
            prev.addEventListener("click", () => { index = (index - 1 + list.length) % list.length; render(); });
            next.addEventListener("click", () => { index = (index + 1) % list.length; render(); });

            root.append(frame, info, controls);
            render();
            return root;
        }

        function buildSectionImages(section) {
            const list = section.images || (section.image ? [section.image] : []);
            if (!list.length) return null;
            if (section.slideshow && list.length > 1) return buildSlideshow(list);

            const wrap = document.createElement("div");
            wrap.className = "section-images" + (list.length > 1 ? " multi" : "");
            list.forEach(img => {
                const figure = document.createElement("figure");
                figure.className = "section-figure";
                const button = document.createElement("button");
                button.type = "button";
                button.className = "image-zoom";
                button.dataset.image = img.src;
                button.dataset.alt = img.caption || img.alt || "";
                const el = document.createElement("img");
                el.src = img.src;
                el.alt = img.alt || "";
                el.loading = "lazy";
                el.addEventListener("error", () => { figure.hidden = true; });
                button.appendChild(el);
                figure.appendChild(button);
                if (img.caption) {
                    const figcaption = document.createElement("figcaption");
                    figcaption.textContent = img.caption;
                    figure.appendChild(figcaption);
                }
                wrap.appendChild(figure);
            });
            return wrap;
        }

        const sections = content.querySelector(".project-sections");
        (project.sections || []).forEach(section => {
            const block = document.createElement("section");
            block.className = "case-section";
            if (section.title) {
                const heading = document.createElement("h3");
                heading.textContent = section.title;
                block.appendChild(heading);
            }
            const sectionImages = buildSectionImages(section);
            if (sectionImages) block.appendChild(sectionImages);
            (section.paragraphs || []).forEach(copy => {
                const paragraph = document.createElement("p");
                paragraph.textContent = copy;
                block.appendChild(paragraph);
            });
            if (section.bullets?.length) {
                const list = document.createElement("ul");
                section.bullets.forEach(copy => {
                    const item = document.createElement("li");
                    item.textContent = copy;
                    list.appendChild(item);
                });
                block.appendChild(list);
            }
            sections.appendChild(block);
        });

        const win = document.createElement("section");
        win.className = "window project-window active";
        win.dataset.window = `project-${projectId}`;
        win.setAttribute("aria-label", `${project.title} project details`);
        win.innerHTML = `
            <div class="title-bar">
                <div class="window-title"><span>📄</span> ${project.title}</div>
                <div class="window-controls">
                    <button class="window-control minimize" data-action="minimize" aria-label="Minimize">_</button>
                    <button class="window-control maximize" data-action="maximize" aria-label="Maximize">□</button>
                    <button class="window-control close" data-action="close" aria-label="Close">×</button>
                </div>
            </div>
            <div class="window-menu"><span>File</span><span>Edit</span><span>View</span><span>Help</span></div>
            <div class="window-content case-study-content"></div>
            <div class="window-status"><span>Project dossier</span><span>Read only</span></div>
        `;
        win.querySelector(".window-content").appendChild(content);
        windowArea.appendChild(win);
        attachWindowEvents(win);
        openWindow(`project-${projectId}`);
    }

    function attachWindowEvents(win) {
        win.addEventListener("pointerdown", () => focusWindow(win));
        win.querySelectorAll("[data-action]").forEach(button => {
            button.addEventListener("click", event => {
                event.preventDefault();
                event.stopPropagation();
                const action = button.dataset.action;
                if (action === "close") closeWindow(win);
                if (action === "minimize") minimizeWindow(win);
                if (action === "maximize") maximizeWindow(win);
            });
        });

        const titleBar = win.querySelector(".title-bar");
        titleBar.addEventListener("pointerdown", event => {
            if (event.target.closest(".window-controls") || win.classList.contains("is-maximized")) return;
            const rect = win.getBoundingClientRect();
            const areaRect = windowArea.getBoundingClientRect();
            dragState = {
                win,
                pointerId: event.pointerId,
                offsetX: event.clientX - rect.left,
                offsetY: event.clientY - rect.top,
                areaRect
            };
            titleBar.setPointerCapture(event.pointerId);
            focusWindow(win);
        });
        titleBar.addEventListener("pointermove", event => {
            if (!dragState || dragState.win !== win || dragState.pointerId !== event.pointerId) return;
            const { areaRect, offsetX, offsetY } = dragState;
            const maxLeft = Math.max(0, areaRect.width - win.offsetWidth);
            const maxTop = Math.max(0, areaRect.height - 38);
            const left = Math.min(maxLeft, Math.max(0, event.clientX - areaRect.left - offsetX));
            const top = Math.min(maxTop, Math.max(0, event.clientY - areaRect.top - offsetY));
            win.style.left = `${left}px`;
            win.style.top = `${top}px`;
            win.style.right = "auto";
        });
        const stopDrag = () => { if (dragState?.win === win) dragState = null; };
        titleBar.addEventListener("pointerup", stopDrag);
        titleBar.addEventListener("pointercancel", stopDrag);
    }

    document.querySelectorAll(".window").forEach(attachWindowEvents);

    const lightbox = document.getElementById("image-lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = lightbox.querySelector(".lightbox-close");
    let previousFocus = null;

    function closeLightbox() {
        lightbox.hidden = true;
        lightboxImage.src = "";
        if (previousFocus) previousFocus.focus();
    }

    document.addEventListener("click", event => {
        const imageButton = event.target.closest("[data-image]");
        if (imageButton) {
            const image = imageButton.querySelector("img");
            const source = imageButton.dataset.image;
            if (image && image.hidden) return;
            previousFocus = imageButton;
            lightboxImage.src = source;
            lightboxImage.alt = imageButton.dataset.alt || image?.alt || "Enlarged photo";
            lightboxCaption.textContent = lightboxImage.alt;
            lightbox.hidden = false;
            lightboxClose.focus();
            return;
        }
        if (event.target === lightbox || event.target.closest(".lightbox-close")) {
            closeLightbox();
            return;
        }

        const slideControl = event.target.closest("[data-slide-step]");
        if (slideControl) {
            moveGraphicSlide(Number(slideControl.dataset.slideStep));
            return;
        }

        const opener = event.target.closest("[data-open]");
        if (opener) {
            openWindow(opener.dataset.open);
            return;
        }

        const projectButton = event.target.closest("[data-project]");
        if (projectButton) {
            makeProjectWindow(projectButton.dataset.project);
            return;
        }

        const tab = event.target.closest("[data-tab]");
        if (tab) {
            const panel = tab.closest(".about-text");
            panel.querySelectorAll(".content-tab").forEach(item => item.classList.toggle("active", item === tab));
            panel.querySelectorAll(".tab-panel").forEach(item => item.classList.toggle("active", item.dataset.panel === tab.dataset.tab));
        }
    });

    document.addEventListener("touchend", event => {
        const control = event.target.closest("button[data-action], button[data-open], button[data-project], button[data-tab], button[data-slide-step], .case-slide-button, .case-slide-dot, #start-button, .taskbar-item, #music-player-toggle, .image-zoom, .lightbox-close");        if (!control || control.disabled) return;
        event.preventDefault();
        control.click();
    }, { passive: false });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
    });

    lightboxClose.addEventListener("click", closeLightbox);

    startButton.addEventListener("click", () => {
        startMenu.hidden = !startMenu.hidden;
        startButton.setAttribute("aria-expanded", String(!startMenu.hidden));
    });

    document.addEventListener("pointerdown", event => {
        if (!startMenu.hidden && !startMenu.contains(event.target) && !startButton.contains(event.target)) {
            startMenu.hidden = true;
            startButton.setAttribute("aria-expanded", "false");
        }
    });

    function updateClock() {
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
        document.getElementById("top-clock").textContent = time;
        document.getElementById("bottom-clock").textContent = time;
    }
    updateClock();
    setInterval(updateClock, 30000);

        function setupHoverFx() {
        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // ---------- Sound (Web Audio, no files) ----------
        let audioCtx = null;
        let soundOn = true;
        try { soundOn = localStorage.getItem("chase-sfx") !== "off"; } catch (e) {}

        function ensureAudio() {
            if (!audioCtx) {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (!Ctx) return;
                audioCtx = new Ctx();
            }
            if (audioCtx.state === "suspended") audioCtx.resume();
        }
        const unlock = () => {
            ensureAudio();
            document.removeEventListener("pointerdown", unlock);
            document.removeEventListener("keydown", unlock);
        };
        document.addEventListener("pointerdown", unlock);
        document.addEventListener("keydown", unlock);

        function blip(freq, duration = 0.08, type = "square", volume = 0.03, slideTo) {
            if (!soundOn || !audioCtx || audioCtx.state !== "running") return;
            const now = audioCtx.currentTime;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, now);
            if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
            gain.gain.setValueAtTime(volume, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
            osc.connect(gain).connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + duration + 0.02);
        }
        function arpeggio(notes, gap = 70) {
            notes.forEach((note, i) => setTimeout(() => blip(note, 0.09, "triangle", 0.03), i * gap));
        }

        // Mute toggle in the taskbar tray
        const tray = document.querySelector(".system-tray");
        if (tray) {
            const toggle = document.createElement("button");
            toggle.type = "button";
            toggle.className = "sfx-toggle";
            const paint = () => {
                toggle.textContent = soundOn ? "🔊" : "🔇";
                toggle.setAttribute("aria-pressed", String(soundOn));
                toggle.setAttribute("aria-label", soundOn ? "Mute sound effects" : "Unmute sound effects");
            };
            paint();
            toggle.addEventListener("click", () => {
                ensureAudio();
                soundOn = !soundOn;
                try { localStorage.setItem("chase-sfx", soundOn ? "on" : "off"); } catch (e) {}
                paint();
                blip(660, 0.08, "triangle");
            });
            tray.prepend(toggle);
        }

        // Soft click on anything interactive
        document.addEventListener("pointerdown", event => {
            if (event.target.closest(".sfx-toggle")) return;
            if (event.target.closest("button, a, .desktop-icon, .project-file")) blip(330, 0.05, "square", 0.025, 220);
        });

        if (!canHover) return;

        // ---------- Particles ----------
        function spawn(x, y, char, dx, dy, className) {
            const el = document.createElement("span");
            el.className = className;
            el.textContent = char;
            el.style.left = `${x}px`;
            el.style.top = `${y}px`;
            el.style.setProperty("--dx", `${dx}px`);
            el.style.setProperty("--dy", `${dy}px`);
            document.body.appendChild(el);
            el.addEventListener("animationend", () => el.remove());
        }
        function burst(x, y) {
            if (reduceMotion) return;
            ["✦", "♡", "✧", "♡", "✦", "✧"].forEach((char, i) => {
                const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
                const distance = 28 + Math.random() * 22;
                spawn(x, y, char, Math.cos(angle) * distance, Math.sin(angle) * distance, "fx-particle");
            });
        }

        // ---------- Sparkle cursor trail ----------
        if (!reduceMotion) {
            let lastX = 0, lastY = 0;
            document.addEventListener("pointermove", event => {
                if (event.pointerType !== "mouse") return;
                const dx = event.clientX - lastX;
                const dy = event.clientY - lastY;
                if (dx * dx + dy * dy < 900) return;
                lastX = event.clientX;
                lastY = event.clientY;
                spawn(event.clientX + 6, event.clientY + 10, "✦", 0, 0, "fx-trail");
            });
        }

        // ---------- Animated typography (letter-by-letter) ----------
        function splitLetters(el) {
            if (!el || el.dataset.split) return;
            const label = el.textContent.trim();
            let index = 0;
            (function walk(node) {
                [...node.childNodes].forEach(child => {
                    if (child.nodeType === Node.TEXT_NODE) {
                        const frag = document.createDocumentFragment();
                        [...child.textContent].forEach(ch => {
                            if (/\s/.test(ch)) {
                                frag.appendChild(document.createTextNode(ch));
                                return;
                            }
                            const span = document.createElement("span");
                            span.className = "fx-letter";
                            span.style.setProperty("--i", index++);
                            span.setAttribute("aria-hidden", "true");
                            span.textContent = ch;
                            frag.appendChild(span);
                        });
                        child.replaceWith(frag);
                    } else if (child.nodeType === Node.ELEMENT_NODE) {
                        walk(child);
                    }
                });
            })(el);
            el.setAttribute("aria-label", label);
            el.dataset.split = "true";
            el.classList.add("fx-wave");
        }
        splitLetters(document.querySelector(".welcome-copy h1"));
        splitLetters(document.querySelector(".top-brand"));

        // ---------- Hidden illustrations on project thumbnails ----------
        const doodles = {
            nomtinerary: "🍜",
            "classic-city": "🌿",
            imaginex: "📊",
            "hate-crime": "📈",
            "re-archives": "🗂️"
        };
        document.querySelectorAll(".project-file[data-project]").forEach(file => {
            const doodle = document.createElement("span");
            doodle.className = "hover-doodle";
            doodle.setAttribute("aria-hidden", "true");
            doodle.textContent = doodles[file.dataset.project] || "✦";
            file.appendChild(doodle);
        });

        // ---------- Hover sounds and bursts ----------
        const scale = [523.25, 587.33, 659.25, 783.99, 880];
        let step = 0;
        document.addEventListener("mouseover", event => {
            const target = event.target.closest(".fx-wave, .project-file, .desktop-icon");
            if (!target || target.contains(event.relatedTarget)) return;
            if (target.classList.contains("fx-wave")) {
                arpeggio([523.25, 659.25, 783.99, 1046.5]);
                burst(event.clientX, event.clientY);
            } else {
                blip(scale[step++ % scale.length], 0.07, "triangle");
            }
        });
    }
        function setupTypeFx() {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

        function splitInto(el) {
            if (!el || el.dataset.split) return;
            const label = el.textContent.trim();
            let index = 0;
            (function walk(node) {
                [...node.childNodes].forEach(child => {
                    if (child.nodeType === Node.TEXT_NODE) {
                        const frag = document.createDocumentFragment();
                        [...child.textContent].forEach(ch => {
                            if (/\s/.test(ch)) { frag.appendChild(document.createTextNode(ch)); return; }
                            const span = document.createElement("span");
                            span.className = "fx-letter";
                            span.style.setProperty("--i", index++);
                            span.setAttribute("aria-hidden", "true");
                            span.textContent = ch;
                            frag.appendChild(span);
                        });
                        child.replaceWith(frag);
                    } else if (child.nodeType === Node.ELEMENT_NODE) {
                        walk(child);
                    }
                });
            })(el);
            el.setAttribute("aria-label", label);
            el.dataset.split = "true";
            el.classList.add("fx-wave");
        }

        function replay(el, cls) {
            if (!el || reduceMotion) return;
            el.classList.remove(cls);
            void el.offsetWidth;
            el.classList.add(cls);
        }

        function intro(el) {
            if (!el || reduceMotion) return;
            replay(el, "fx-intro");
            const count = el.querySelectorAll(".fx-letter").length;
            clearTimeout(el._introTimer);
            el._introTimer = setTimeout(() => el.classList.remove("fx-intro"), 700 + count * 32);
        }

        function typewriter(el, speed = 28) {
            if (!el) return;
            const full = el.dataset.full || (el.dataset.full = el.textContent);
            clearInterval(el._type);
            if (reduceMotion) { el.textContent = full; return; }
            const lock = el.closest("p") || el;
            lock.style.minHeight = `${lock.offsetHeight}px`;
            el.textContent = "";
            el.classList.add("is-typing");
            let i = 0;
            el._type = setInterval(() => {
                i += 1;
                el.textContent = full.slice(0, i);
                if (i >= full.length) {
                    clearInterval(el._type);
                    el.classList.remove("is-typing");
                    lock.style.minHeight = "";
                }
            }, speed);
        }

        function scramble(el) {
            if (!el) return;
            const full = el.dataset.full || (el.dataset.full = el.textContent);
            const glyphs = "!<>-_/[]{}=+*^?#♡✦";
            let frame = 0;
            clearInterval(el._scramble);
            el._scramble = setInterval(() => {
                el.textContent = [...full].map((ch, i) =>
                    (ch === " " || i < frame / 2) ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]
                ).join("");
                if (frame / 2 >= full.length) {
                    clearInterval(el._scramble);
                    el.textContent = full;
                }
                frame += 1;
            }, 28);
        }

        function playPanel(panel) {
            if (!panel) return;
            panel.querySelectorAll("mark").forEach(mark => typewriter(mark, 26));
            panel.querySelectorAll("li, .skill-list span").forEach((node, i) => {
                node.style.setProperty("--i", i);
                replay(node, "fx-pop");
            });
        }

        function playWindow(win) {
            const id = win.dataset.window;
            if (id === "contact") {
                intro(win.querySelector(".contact-content h2"));
                typewriter(win.querySelector(".contact-content .eyebrow"));
                replay(win.querySelector(".mail-stamp"), "fx-bounce");
                win.querySelectorAll(".social-links a").forEach((link, i) => {
                    link.style.setProperty("--i", i);
                    replay(link, "fx-pop");
                });
            }
            if (id === "about") {
                playPanel(win.querySelector(".tab-panel.active"));
                win.querySelectorAll(".about-skills .skill-list span").forEach((chip, i) => {
                    chip.style.setProperty("--i", i);
                    replay(chip, "fx-pop");
                });
                typewriter(win.querySelector(".about-photo-frame p"), 34);
            }
        }

        // Split headings into letters (hover wave comes from the .fx-wave CSS)
        splitInto(document.querySelector(".contact-content h2"));
        splitInto(document.querySelector(".gallery-heading h2"));

        // Replay effects each time the Contact or About window is opened
        document.querySelectorAll('.window[data-window="contact"], .window[data-window="about"]').forEach(win => {
            new MutationObserver(() => { if (!win.hidden) playWindow(win); })
                .observe(win, { attributes: true, attributeFilter: ["hidden"] });
        });

        // Replay when switching About Me tabs
        document.querySelectorAll(".about-text .tab-panel").forEach(panel => {
            panel._on = panel.classList.contains("active");
            new MutationObserver(() => {
                const on = panel.classList.contains("active");
                if (on && !panel._on) playPanel(panel);
                panel._on = on;
            }).observe(panel, { attributes: true, attributeFilter: ["class"] });
        });

        // Behind the Scenes heading animates when scrolled into view
        const galleryHeading = document.querySelector(".gallery-heading");
        if (galleryHeading && "IntersectionObserver" in window) {
            new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    intro(galleryHeading.querySelector("h2"));
                    typewriter(galleryHeading.querySelector(".eyebrow"));
                });
            }, { threshold: 0.8 }).observe(galleryHeading);
        }

        // Scramble effect on the contact button (mouse only)
        if (canHover && !reduceMotion) {
            document.querySelector(".contact-content .retro-button")
                ?.addEventListener("mouseenter", event => scramble(event.currentTarget));
        }
    }

    setupMusicPlayer();
    setupHoverFx();
    setupTypeFx();
    renderGraphicSlide();
    
    // Welcome is the first open window; the rest stay tucked away until selected.
    const welcome = getWindow("welcome");
    focusWindow(welcome);

    openWindow("help");
    updateTaskbar();
    
    updateTaskbar();
    setTimeout(() => showToast("System ready. Welcome to CHASE.EXE ♡"), 700);
})();