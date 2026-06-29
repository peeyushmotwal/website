/* ══════════════════════════════════════════
   Peeyush Motwal Portfolio — script.js
   Neural Canvas · Typing · Reveal · Filters · Terminal
   ══════════════════════════════════════════ */

'use strict';

/* ───────────────────────────────
   1. NEURAL NETWORK CANVAS
   ─────────────────────────────── */
(function initCanvas() {
    const canvas = document.getElementById('neural-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, nodes = [], animId;

    const NODE_COUNT = 70;
    const MAX_DIST = 160;
    const DARK_COLOR = '56, 189, 248';
    const LIGHT_COLOR = '2, 132, 199';

    function particleColor() {
        return document.documentElement.getAttribute('data-theme') === 'light' ? LIGHT_COLOR : DARK_COLOR;
    }

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }

    function createNodes() {
        nodes = [];
        for (let i = 0; i < NODE_COUNT; i++) {
            nodes.push({
                x: Math.random() * W,
                y: Math.random() * H,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                r: Math.random() * 2 + 1.2,
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        const color = particleColor();
        // Update positions
        for (const n of nodes) {
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < 0 || n.x > W) n.vx *= -1;
            if (n.y < 0 || n.y > H) n.vy *= -1;
        }
        // Draw links
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < MAX_DIST) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(${color}, ${(1 - d / MAX_DIST) * 0.25})`;
                    ctx.lineWidth = 0.8;
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.stroke();
                }
            }
        }
        // Draw nodes
        for (const n of nodes) {
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${color}, 0.6)`;
            ctx.fill();
        }
        animId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => { resize(); createNodes(); });
    resize();
    createNodes();
    draw();
})();


/* ───────────────────────────────
   2. TYPING EFFECT
   ─────────────────────────────── */
(function initTyping() {
    const el = document.getElementById('typingText');
    if (!el) return;

    const roles = [
        'M.Tech. Student',
        'LLM/NLP Enthusiast',
        'IIT Delhi · MINDS',
        'Yardi School of AI',
    ];

    let roleIdx = 0, charIdx = 0, deleting = false;
    const TYPING_SPEED = 90;
    const DELETING_SPEED = 50;
    const PAUSE_END = 1800;
    const PAUSE_START = 350;

    function tick() {
        const current = roles[roleIdx];
        if (!deleting) {
            el.textContent = current.slice(0, ++charIdx);
            if (charIdx === current.length) {
                deleting = true;
                setTimeout(tick, PAUSE_END);
                return;
            }
        } else {
            el.textContent = current.slice(0, --charIdx);
            if (charIdx === 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
                setTimeout(tick, PAUSE_START);
                return;
            }
        }
        setTimeout(tick, deleting ? DELETING_SPEED : TYPING_SPEED);
    }

    setTimeout(tick, 800);
})();


/* ───────────────────────────────
   3. SCROLL REVEAL (IntersectionObserver)
   ─────────────────────────────── */
(function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    observer.unobserve(e.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
})();


/* ───────────────────────────────
   4. ANIMATED STAT COUNTERS
   ─────────────────────────────── */
(function initCounters() {
    const stats = document.querySelectorAll('.stat-num[data-target]');
    if (!stats.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                observer.unobserve(e.target);
                const el = e.target;
                const target = parseFloat(el.dataset.target);
                const decimals = parseInt(el.dataset.decimals || '0', 10);
                const duration = 1800;
                const start = performance.now();

                function update(now) {
                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = (eased * target).toFixed(decimals);
                    if (progress < 1) requestAnimationFrame(update);
                    else el.textContent = target.toFixed(decimals);
                }
                requestAnimationFrame(update);
            });
        },
        { threshold: 0.5 }
    );

    stats.forEach((el) => observer.observe(el));
})();


/* ───────────────────────────────
   5. PROJECT FILTER + MODAL
   ─────────────────────────────── */

/* ── Project data ── */
const PROJECT_DATA = [
    {
        title: 'Metro Map Planning',
        category: 'ai',
        badge: 'AI',
        github: 'https://github.com/Peeyush100/Metro-Map-Planning-',
        goal: 'Design a city-wide underground metro system by planning paths for multiple lines within a grid-based urban environment.',
        impl: [
            'Transformed a complex path-finding problem into a Boolean Satisfiability (SAT) problem.',
            'Encoded spatial constraints and line-specific requirements — such as a maximum number of turns and necessity of passing through "popular" city cells — into a CNF SAT formula.',
            'Utilized the miniSAT solver to process the encoding and decoded the resulting variable assignments back into a valid metro map.',
        ],
    },
    {
        title: 'Bayesian Weather Forecasting',
        category: 'ai',
        badge: 'AI',
        github: 'https://github.com/Peeyush100/Bayesian-Weather-Forecasting',
        goal: 'Predict severe weather events like hail and tornadoes by learning probabilistic relationships in an atmospheric Bayesian Network.',
        impl: [
            'Applied Statistical Learning techniques to estimate missing conditional probabilities within a large-scale Bayesian Network (hailfinder.bif) containing ~56 variables.',
            'Handled real-world data challenges such as incomplete historical records where specific measurements were missing due to sensor failures.',
            'Optimized the learning process to run within 2 minutes on datasets containing over 10,000 weather records, ensuring high accuracy compared to true "gold" parameters.',
        ],
    },
    {
        title: 'Disaster Relief Helicopter Routing',
        category: 'ai',
        badge: 'AI',
        github: 'https://github.com/Peeyush100/Disaster-Relief-Helicopter-Routing',
        goal: 'Optimize delivery of life-saving aid to stranded villagers in a flood-affected region using a fleet of helicopters.',
        impl: [
            'Formulated the routing problem as a Local Search task to manage complex constraints including helicopter weight capacities, fuel limits, and village demand.',
            'Developed a Simulated Annealing algorithm to navigate the high-dimensional state space and avoid local optima.',
            'Designed multiple custom neighborhood functions — such as reordering village visits or adjusting package loadouts — selected randomly during each iteration.',
            'Balanced maximization of total aid value against logistical strain and operational costs to produce high-quality flight plans within strict time limits.',
        ],
    },
    {
        title: 'Rivers & Stones: AI Game Agent',
        category: 'ai',
        badge: 'AI',
        github: 'https://github.com/Peeyush100/Rivers-Stones-Game-AI-Agent',
        goal: 'Develop an intelligent bot for "Rivers and Stones," a strategic board game centered on mobility, piece-flipping, and scoring.',
        impl: [
            'Architected a competitive AI agent using Alpha-Beta Pruning to efficiently search through the game tree and determine optimal moves.',
            'Developed a robust Heuristic Evaluation Function assessing game states based on piece positioning, "River" flow directions, and proximity to the scoring area.',
            'Implemented full logic for complex game mechanics including "River Pushes" (displacing pieces multiple spaces) and strategic rotation of mobility tiles.',
            'Optimized the agent to perform on board sizes up to 17×16 while adhering to a strict real-time match timer.',
        ],
    },
    {
        title: 'ML Foundation Models',
        category: 'ml',
        badge: 'ML',
        github: 'https://github.com/Peeyush100/ML-Foundational-Models-',
        goal: 'Implement core AI algorithms from scratch to predict and classify outcomes across multiple real-world datasets.',
        impl: [
            'Linear & Logistic Regression: Developed Closed-Form and Gradient Descent models, including Newton\'s Method with L2 Regularization.',
            'Decision Trees: Built a modular framework for classification and regression using Gini, Entropy, and MSE impurity measures.',
            'Evaluated models on Wine Quality (physicochemical properties), Banknote Authentication (wavelet transform features), and Iris (botanical measurements) datasets.',
        ],
    },
    {
        title: 'Wine Quality Analysis & Prediction',
        category: 'ml',
        badge: 'ML',
        github: 'https://github.com/Peeyush100/Wine-Quality-Analysis-Prediction',
        goal: 'Predict Portuguese wine quality using chemical analysis.',
        impl: [
            'Built a k-Nearest Neighbors (k-NN) algorithm from scratch for both regression and classification.',
            'Optimized performance using Euclidean, Manhattan, and Minkowski distance metrics.',
            'Applied Distance-Weighted k-NN and Grid Search to fine-tune k and minimize Mean Squared Error.',
        ],
    },
    {
        title: 'Cricket Tournament Scheduler',
        category: 'dsa',
        badge: 'DSA',
        github: 'https://github.com/Peeyush100/Cricket-Tournament-Scheduler',
        goal: 'Design an optimal tournament schedule where each team plays every other team twice (home and away) in the minimum number of days.',
        impl: [
            'Graph Transformation: Modeled the scheduling problem as a Graph Coloring task, where nodes represent individual games and edges represent scheduling conflicts.',
            'Custom ADT Engineering: Built foundational GRAPH and LIST Abstract Data Types from scratch without external libraries.',
            'Greedy Heuristic: Implemented a Greedy Graph Coloring algorithm assigning games to the fewest possible time slots, ensuring each team follows the "one game every 2 days" constraint.',
        ],
    },
    {
        title: 'Minimum Spanning Tree Analyzer',
        category: 'dsa',
        badge: 'DSA',
        github: 'https://github.com/Peeyush100/MST-Analyzer-',
        goal: 'Implement and compare classical algorithms for finding the Minimum Spanning Tree of weighted, undirected graphs.',
        impl: [
            'Prim\'s Algorithm: Developed a vertex-centric approach that interacts with a custom GRAPH data structure to grow the MST from an initial node.',
            'Kruskal\'s Algorithm: Implemented an edge-centric approach using a Priority Queue for efficient edge sorting and an MFSET (Merge-Find Set) for cycle detection.',
            'Comparative Evaluation: Outputs final MST edges, total path cost, and computational runtime in milliseconds for both algorithms.',
        ],
    },
    {
        title: 'Maximum Flow Network Optimization',
        category: 'dsa',
        badge: 'DSA',
        github: 'https://github.com/Peeyush100/Maxflow-Network-Optimizer-',
        goal: 'Solve the maximum flow problem in directed, weighted networks using different pathfinding strategies.',
        impl: [
            'Ford-Fulkerson Framework: Developed a core maximum flow function that iteratively identifies augmenting paths in a residual graph until no further flow can be added.',
            'Edmonds-Karp (BFS): Utilized Breadth-First Search to ensure the shortest augmenting path in terms of edge count.',
            'DFS-Based Flow: Implemented Depth-First Search as an alternative strategy for path discovery.',
            'Designed a system to output complete flow matrices and calculate total maximum flow values and execution times for performance comparison.',
        ],
    },
    {
        title: 'Frequent Subgraph Mining Comparison',
        category: 'dm',
        badge: 'DM',
        github: 'https://github.com/Peeyush100/Graph-Mining-Benchmarking-',
        goal: 'Benchmark and compare the efficiency of frequent subgraph mining algorithms (gSpan, FSG, and Gaston) on complex datasets like Yeast.',
        impl: [
            'Frequent Subgraph Mining involves finding sub-structures that appear repeatedly in a larger graph database — critical for bioinformatics and chemical analysis.',
            'Engineered a dataset conversion pipeline to transform raw data into specialized formats for gSpan, FSG, and Gaston algorithms.',
            'Automated execution across multiple support levels (5% to 95%) to analyze algorithmic scalability and throughput.',
            'Developed a performance visualization suite generating time-series plots (plot.png) and structured JSON benchmark results.',
        ],
    },
];

(function initProjectsUI() {
    /* ── Filter ── */
    const btns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.proj-card');
    if (!btns.length) return;

    btns.forEach((btn) => {
        btn.addEventListener('click', () => {
            btns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            cards.forEach((card) => {
                const cat = card.dataset.category || '';
                const show = filter === 'all' || cat === filter;
                card.style.display = show ? '' : 'none';
            });
        });
    });

    /* ── Modal ── */
    const modal = document.getElementById('projModal');
    const backdrop = document.getElementById('projModalBackdrop');
    const closeBtn = document.getElementById('projModalClose');
    const badgeEl = document.getElementById('projModalBadge');
    const titleEl = document.getElementById('projModalTitle');
    const bodyEl = document.getElementById('projModalBody');

    const BADGE_CLASSES = {
        ai: 'badge-ai',
        ml: 'badge-ml',
        dsa: 'badge-dsa',
        dm: 'badge-dm',
    };

    function openModal(idx) {
        const p = PROJECT_DATA[idx];
        if (!p) return;
        /* badge */
        badgeEl.textContent = p.badge;
        badgeEl.className = 'proj-modal-badge ' + (BADGE_CLASSES[p.category] || '');
        /* title */
        titleEl.textContent = p.title;
        /* body */
        const items = p.impl.map((li) => `<li>${li}</li>`).join('');
        const ghBtn = p.github
            ? `<a href="${p.github}" target="_blank" rel="noopener" class="proj-github-btn">⭐ View on GitHub ↗</a>`
            : '';
        bodyEl.innerHTML = `
            <h4>Goal</h4>
            <p>${p.goal}</p>
            <h4>Implementation</h4>
            <ul>${items}</ul>
            ${ghBtn}`;

        modal.classList.add('open');
        backdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('open');
        backdrop.classList.remove('open');
        document.body.style.overflow = '';
    }

    cards.forEach((card) => {
        card.addEventListener('click', () => openModal(Number(card.dataset.modal)));
    });
    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
})();




/* ───────────────────────────────
   6. TERMINAL TYPING EFFECT
   ─────────────────────────────── */
(function initTerminal() {
    const output = document.getElementById('termOutput');
    const termEl = document.querySelector('.terminal-window');
    if (!output || !termEl) return;

    const lines = [
        '[INFO] Initializing Rivers & Stones AI Agent...',
        '[INFO] Board size: 12 x 13 | Player: MAX | Time limit: 60s',
        '[INFO] Loading alpha-beta pruning with iterative deepening...',
        '',
        '[TURN 1]  Evaluating 847 positions... Best move: (3,5) → PUSH_RIGHT',
        '[TURN 2]  River detected at col 7. Redirecting flow analysis...',
        '[TURN 3]  Stone flip triggered. Heuristic Δ = +1.42',
        '[TURN 4]  Opponent captured zone B. Recomputing threat map...',
        '[TURN 5]  Deep search depth=6 | Nodes pruned: 12,483',
        '',
        '[RESULT]  Final board evaluation: +3.78 (favorable)',
        '[RESULT]  Tournament moves completed in 47.3s / 60s',
        '[WIN]     Agent performance: OPTIMAL ✓',
    ];

    let triggered = false;

    const observer = new IntersectionObserver(
        (entries) => {
            if (!entries[0].isIntersecting || triggered) return;
            triggered = true;
            observer.disconnect();

            let lineIdx = 0, charIdx = 0;
            let currentLine = '';

            function typeChar() {
                if (lineIdx >= lines.length) return;

                const line = lines[lineIdx];

                if (charIdx <= line.length) {
                    currentLine = line.slice(0, charIdx);
                    const full = lines
                        .slice(0, lineIdx)
                        .map((l) => (l === '' ? '' : colorize(l)))
                        .join('\n') + (lineIdx > 0 ? '\n' : '') + colorize(currentLine);
                    output.innerHTML = full;
                    charIdx++;
                    setTimeout(typeChar, line === '' ? 0 : 22);
                } else {
                    lineIdx++;
                    charIdx = 0;
                    setTimeout(typeChar, line === '' ? 80 : 140);
                }
            }

            typeChar();
        },
        { threshold: 0.4 }
    );

    observer.observe(termEl);

    function colorize(text) {
        if (!text) return '';
        return text
            .replace(/\[INFO\]/g, '<span style="color:#38bdf8;">[INFO]</span>')
            .replace(/\[TURN \d+\]/g, (m) => `<span style="color:#c084fc;">${m}</span>`)
            .replace(/\[RESULT\]/g, '<span style="color:#2dd4bf;">[RESULT]</span>')
            .replace(/\[WIN\]/g, '<span style="color:#4ade80;">[WIN]</span>')
            .replace(/✓/g, '<span style="color:#4ade80;">✓</span>');
    }
})();


/* ───────────────────────────────
   7. STICKY NAVBAR — active link + scroll shadow
   ─────────────────────────────── */
(function initNavbar() {
    const navbar = document.getElementById('navbar');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Shadow on scroll
    window.addEventListener('scroll', () => {
        navbar.style.boxShadow = window.scrollY > 20
            ? '0 4px 24px rgba(0,0,0,0.4)'
            : 'none';
    }, { passive: true });

    // Active section highlight
    const secObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    links.forEach((l) => l.classList.remove('active'));
                    const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
                    if (active) active.classList.add('active');
                }
            });
        },
        { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((s) => secObserver.observe(s));
})();


/* ───────────────────────────────
   8. MOBILE NAV TOGGLE
   ─────────────────────────────── */
(function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        toggle.classList.toggle('open');
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
            navLinks.classList.remove('open');
            toggle.classList.remove('open');
        });
    });
})();


/* ───────────────────────────────
   9. TRAIN SCROLL INDICATOR
   ─────────────────────────────── */
(function initTrainScroll() {
    const track = document.getElementById('train-track');
    const car = document.getElementById('trainCar');
    const progress = document.getElementById('trackProgress');
    const sleepersEl = document.getElementById('trackSleepers');
    if (!track || !car || !progress) return;

    /* ── Generate sleepers (cross-ties) ── */
    const SLEEPER_COUNT = 32;
    for (let i = 0; i < SLEEPER_COUNT; i++) {
        const s = document.createElement('div');
        s.className = 'track-sleeper';
        s.style.top = `${(i / (SLEEPER_COUNT - 1)) * 100}%`;
        sleepersEl.appendChild(s);
    }

    /* ── Scroll handler ── */
    const wheels = car.querySelectorAll('.train-wheel');
    let scrolling = false;
    let idleTimer = null;

    function getScrollPct() {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        if (docH <= 0) return 0;
        return Math.min(window.scrollY / docH, 1);
    }

    function updateTrain() {
        const pct = getScrollPct();
        progress.style.height = `${pct * 100}%`;
        const minPct = 4;
        const maxPct = 96;
        const topPct = minPct + pct * (maxPct - minPct);
        car.style.top = `${topPct}%`;
    }

    function startMoving() {
        if (!scrolling) {
            scrolling = true;
            wheels.forEach(w => (w.style.animationPlayState = 'running'));
        }
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => {
            scrolling = false;
            wheels.forEach(w => (w.style.animationPlayState = 'paused'));
        }, 300);
    }

    updateTrain();

    window.addEventListener('scroll', () => {
        startMoving();
        updateTrain();
    }, { passive: true });
})();


/* ───────────────────────────────
   10. THEME TOGGLE — light / dark
   ─────────────────────────────── */
(function initThemeToggle() {
    const STORAGE_KEY = 'pm-theme';
    const root = document.documentElement;
    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    function apply(theme) {
        if (theme === 'light') {
            root.setAttribute('data-theme', 'light');
            btn.setAttribute('aria-pressed', 'true');
            btn.setAttribute('aria-label', 'Switch to dark theme');
        } else {
            root.removeAttribute('data-theme');
            btn.setAttribute('aria-pressed', 'false');
            btn.setAttribute('aria-label', 'Switch to light theme');
        }
    }

    apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

    btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        apply(next);
        try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { }
    });
})();
