(() => {
    "use strict";

    const desktop = document.getElementById("desktop");
    const windowArea = document.getElementById("window-area");
    const taskbarWindows = document.getElementById("taskbar-windows");
    const startButton = document.getElementById("start-button");
    const startMenu = document.getElementById("start-menu");
    const toast = document.getElementById("toast");

    let highestZ = 20;
    let toastTimer;
    let dragState = null;

    const projectData = {
        "classic-city": {
            title: "Classic City Guide",
            category: "UX / UI DESIGN · FIGMA",
            description: "Classic City Guide is a high-fidelity mobile app prototype designed for visitors exploring Athens, Georgia. Built in Figma as part of a UX design course at the University of Georgia, the app features curated restaurant and hotel recommendations with a clean, intuitive browsing experience designed around the needs of first-time visitors to the Classic City. The project demonstrates a full end-to-end design process — from initial wireframing and component system development through interactive prototyping and usability testing with real users.",
            image: "assets/images/classic-city-guide.png",
            alt: "Classic City Guide app prototype",
            tags: ["User research", "Wireframing", "Figma", "Prototyping", "Usability testing"]
        },
        "imaginex": {
            title: "Business Process Transformation",
            category: "BUSINESS ANALYSIS · PROCESS IMPROVEMENT",
            description: "ImagineX came to us with 11 disconnected repositories, no single source of truth, and a staffing process that cost $137.67 in senior leadership time every time someone needed to find a qualified candidate. Our team mapped the operational breakdown, quantified the cost, and proposed an AI-Readiness SSOT Dashboard built on an API orchestration layer and a tiered skills model. We presented directly to the client board, who adopted our recommendation to hire interns to build and maintain the infrastructure — projecting $14,640 in annual savings and a 70%+ reduction in staffing search costs.",
            image: "assets/images/imaginex-transformation.png",
            alt: "ImagineX business process transformation diagram",
            tags: ["BPMN", "Process mapping", "Stakeholder analysis", "Requirements", "Consulting"]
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
            category: "WEB DEVELOPMENT",
            description: "A comprehensive web archive for the R.E. department, showcasing historical documents, research papers, and multimedia content. The site features a responsive design and intuitive navigation to enhance user experience.",
            image: "assets/images/re-archives.png",
            alt: "R.E. Archives website screenshot",
            tags: ["HTML", "CSS", "JavaScript", "Responsive design", "Content management"]
        }
    };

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
            button.textContent = getWindowTitle(win);
            button.classList.toggle("active", !win.classList.contains("is-minimized") && win.classList.contains("active"));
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

        const image = content.querySelector(".project-detail-image");
        image.src = project.image;
        image.alt = project.alt;
        image.addEventListener("error", () => {
            image.hidden = true;
            const placeholder = document.createElement("p");
            placeholder.className = "tiny-note";
            placeholder.textContent = "Project image not added yet. See README for the image filename.";
            image.after(placeholder);
        });

        const tags = content.querySelector(".project-extra");
        project.tags.forEach(tag => {
            const item = document.createElement("span");
            item.textContent = tag;
            tags.appendChild(item);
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
            <div class="window-content"></div>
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

    document.addEventListener("click", event => {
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

    const welcome = getWindow("welcome");
    const help = getWindow("help");

    welcome.hidden = false;
    help.hidden = false;

    focusWindow(welcome);
    focusWindow(help);

    updateTaskbar();

    setTimeout(() => showToast("System ready. Welcome to CHASE.EXE ♡"), 700);


    const spotifyWidget = document.getElementById("spotify-widget");
    const spotifyToggle = document.getElementById("spotify-toggle");

    if (spotifyWidget && spotifyToggle) {
        spotifyToggle.addEventListener("click", () => {
            spotifyWidget.classList.toggle("is-collapsed");

            const isCollapsed = spotifyWidget.classList.contains("is-collapsed");

            spotifyToggle.textContent = isCollapsed ? "+" : "−";
            spotifyToggle.setAttribute(
                "aria-label",
                isCollapsed ? "Expand Spotify player" : "Minimize Spotify player"
            );
        });
    }
})();
