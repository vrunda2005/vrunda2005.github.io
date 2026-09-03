/* ==========================================================================
   premium Hybrid Contrast Editorial & Grid-Brutalist Portfolio Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------
    // 1. Live Telemetry Clock & Metadata
    // ----------------------------------------------------
    const liveTimeElement = document.getElementById('live-time');
    
    function updateLiveTelemetry() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        
        if (liveTimeElement) {
            liveTimeElement.textContent = `${year}.${month}.${day} // ${hours}:${minutes}:${seconds}`;
        }
    }
    setInterval(updateLiveTelemetry, 1000);
    updateLiveTelemetry();

    // ----------------------------------------------------
    // 2. Blueprint Real-time Coordinate Tracker
    // ----------------------------------------------------
    const coordXElement = document.getElementById('coord-x');
    const coordYElement = document.getElementById('coord-y');
    const heroSection = document.getElementById('hero');

    if (heroSection && coordXElement && coordYElement) {
        heroSection.addEventListener('mousemove', (e) => {
            // Calculate coordinates relative to the hero section
            const rect = heroSection.getBoundingClientRect();
            const x = Math.round(e.clientX - rect.left);
            const y = Math.round(e.clientY - rect.top);
            
            // Pad coordinates with zeroes for a uniform monospaced look
            coordXElement.textContent = String(x).padStart(3, '0');
            coordYElement.textContent = String(y).padStart(3, '0');
        });

        heroSection.addEventListener('mouseleave', () => {
            coordXElement.textContent = '000';
            coordYElement.textContent = '000';
        });
    }

    // ----------------------------------------------------
    // 3. Dynamic Typewriter Effect for Hero Subsection
    // ----------------------------------------------------
    const typedTextSpan = document.getElementById('typed-text');
    const roles = [
        "Software & AI Systems Engineer building production-ready LLM solutions.",
        "Full-Stack Developer crafting RAG pipelines, FastAPI backends & React UIs.",
        "Engineering intelligent agent systems, graph models & clean REST services.",
        "Passionate about clean code, high performance, and real-world impact."
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 50; // Milliseconds per char

    function typeRole() {
        if (!typedTextSpan) return;
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typedTextSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 20; // Deleting is faster
        } else {
            typedTextSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 50; // Standard typing speed
        }

        // State switching logic
        if (!isDeleting && charIndex === currentRole.length) {
            // Finished typing, pause
            isDeleting = true;
            typingSpeed = 2500; // Hold role for 2.5 seconds
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause briefly before next role
        }

        setTimeout(typeRole, typingSpeed);
    }
    
    // Launch typewriter loop
    setTimeout(typeRole, 1000);

    // ----------------------------------------------------
    // 4. Project Dossier Accordion Controller
    // ----------------------------------------------------
    const dossierCards = document.querySelectorAll('.dossier-card');

    dossierCards.forEach((card) => {
        const header = card.querySelector('.dossier-header');
        const toggleButton = card.querySelector('.dossier-toggle');
        const body = card.querySelector('.dossier-body');

        // Clicking either header or toggle executes expand/collapse
        const toggleDossier = (e) => {
            if (e.target.closest('.dossier-action-btn')) return;
            e.stopPropagation();
            
            const isActive = card.classList.contains('active');
            
            // Collapse all other active cards to enforce grid balance
            dossierCards.forEach((otherCard) => {
                if (otherCard !== card && otherCard.classList.contains('active')) {
                    otherCard.classList.remove('active');
                    const otherButton = otherCard.querySelector('.dossier-toggle');
                    const otherIcon = otherCard.querySelector('.toggle-icon');
                    if (otherButton) otherButton.setAttribute('aria-expanded', 'false');
                    if (otherIcon) otherIcon.textContent = '+';
                }
            });

            // Toggle target card status
            card.classList.toggle('active');
            
            if (toggleButton) {
                toggleButton.setAttribute('aria-expanded', !isActive);
            }
            
            const icon = card.querySelector('.toggle-icon');
            if (icon) {
                icon.textContent = isActive ? '+' : '−';
            }

            // If expanding, smoothly scroll card header into comfortable reading window
            if (!isActive) {
                setTimeout(() => {
                    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 250);
            }
        };

        header.addEventListener('click', toggleDossier);
        if (toggleButton) {
            toggleButton.addEventListener('click', toggleDossier);
        }
    });

    // ----------------------------------------------------
    // 5. Interactive RAG Console CLI Simulator
    // ----------------------------------------------------
    const terminalBody = document.getElementById('terminal-body');
    const terminalInput = document.getElementById('terminal-input');
    const shortcutButtons = document.querySelectorAll('.shortcut-btn');

    // Preconfigured response definitions (formatted monospaced technical feedback logs)
    const commandResponses = {
        '/help': `
<span class="text-yellow">[DEVELOPER TERMINAL] AVAILABLE COMMAND SHORTCUTS:</span>
  <span class="text-green">/about</span>       Background, degree, and university details.
  <span class="text-green">/experience</span>  Industry internship experience timeline.
  <span class="text-green">/projects</span>    Featured engineering projects archive.
  <span class="text-green">/skills</span>      Technical skills breakdown and competencies.
  <span class="text-green">/achievements</span>LeetCode stats, hackathon awards &amp; certs.
  <span class="text-green">/contact</span>     Direct email, phone, and social profile links.
  <span class="text-green">/clear</span>       Clear the terminal screen.
        `,
        '/about': `
<span class="text-cyan">[CANDIDATE BACKGROUND & EDUCATION]</span>
--------------------------------------------------------------------------
<span class="text-green">Name:</span> Vrunda Patel
<span class="text-green">Degree:</span> B.Tech in Computer Science &amp; Engineering
<span class="text-green">University:</span> Ahmedabad University (2022–2026) | CGPA: 3.21/4.00
<span class="text-green">Current Role:</span> Trainee Engineer Intern @ Aarav Solutions (March 2026–Present)
<span class="text-green">Focus:</span> Generative AI (LLMs, RAG, Gemini API, Ollama), Odoo 19 ERP 
development, relational database architecture (SQL, PostgreSQL, DBMS), 
and modern full-stack web engineering.
--------------------------------------------------------------------------
        `,
        '/experience': `
<span class="text-cyan">[ENGINEERING INTERNSHIPS & LEADERSHIP]</span>
--------------------------------------------------------------------------
<span class="text-green">// ENGINEERING INTERNSHIPS</span>
<span class="text-yellow">[01] Trainee Engineer Intern — Aarav Solutions (March 2026 – Present)</span>
   Stack: Python, XML, PostgreSQL, OWL Framework, Odoo 19 ERP
   • Developed &amp; customized Odoo 19 ERP modules (Hotel POS, Reservations).

<span class="text-yellow">[02] Database Design Intern — SEWA (July 2025 – Sep 2025)</span>
   Focus: Field Research, ER Diagrams, Relational Schemas
   • Designed normalized relational database schema for a 10+ entity system.

<span class="text-yellow">[03] MERN Stack Intern — RadixWeb (May 2025 – July 2025)</span>
   Stack: React.js, Node.js, Express.js, MongoDB, REST APIs, JWT Auth
   • Developed full-stack e-commerce features, JWT auth, cart &amp; database flows.

<span class="text-green">// LEADERSHIP &amp; ACADEMIC MENTORSHIP</span>
<span class="text-yellow">[04] Teaching Assistant (DBMS) — Ahmedabad University (Jan 2026 – May 2026)</span>
   Focus: SQL Query Optimization, Database Normalization, Indexing, B-Trees
   • Supported 140+ students in SQL, relational algebra &amp; 1NF-3NF schema design.

<span class="text-yellow">[05] Top Contributor &amp; Technical Mentor — Winter of Code (AUPC)</span>
   Focus: Open Source Mentorship &amp; Code Reviews
   • Recognized by AUPC for guiding students in open-source projects.
--------------------------------------------------------------------------
        `,
        '/skills': `
<span class="text-cyan">[TECHNICAL SKILLS MATRIX]</span>
--------------------------------------------------------------------------
<span class="text-yellow">Category             Skill Competency                 Proficiency</span>
--------------------------------------------------------------------------
Languages            Python, SQL, JS, TS, C/C++, Bash  [ EXPERT   ]
Generative AI        Gemini API, LangChain, RAG, LLMs [ EXPERT   ]
Local LLMs / Vector  Ollama (LLaMA 3), ChromaDB, spaCy [ EXPERT   ]
Backend &amp; ERP        Django REST, FastAPI, Odoo 19     [ EXPERT   ]
Databases            PostgreSQL, SQLite, MongoDB      [ ADVANCED ]
Frontend &amp; Tools     React, Next.js, Docker, Git      [ EXPERT   ]
--------------------------------------------------------------------------
        `,
        '/projects': `
<span class="text-cyan">[FEATURED ENGINEERING PROJECTS]</span>
--------------------------------------------------------------------------
<span class="text-green">[PROJECT #01] Curriculum Analysis &amp; AI Academic Copilot (2026)</span>
   Stack: Python, LangChain, ChromaDB, LLaMA 3, Django REST, spaCy, WeasyPrint
   • Mapped 50+ course dependencies into a DAG (15+ topological metrics).
   • Django REST backend with spaCy skill extraction &amp; ChromaDB vector search.
   • Student readiness advisor using local LLaMA 3 (Ollama).
   • LangChain syllabus comparison tool exporting PDF advice reports.
   Link: <a href="https://github.com/vrunda2005" target="_blank" style="color: #00e676;">[GitHub Repo]</a>

<span class="text-green">[PROJECT #02] Personalized AI Financial Advisor (2026)</span>
   Stack: React, TypeScript, FastAPI, Python, PostgreSQL, Docker, Gemini API
   • Full-stack finance advisor simulating purchase verdicts &amp; coaching.
   • Hybrid AI pipeline combining cash-flow math with LLM reasoning.
   • Dynamic prompt injection using 5+ user profile data points.
   • Schema validation enforcing strict JSON outputs.
   Links: <a href="https://github.com/vrunda2005" target="_blank" style="color: #00e676;">[GitHub Repo]</a> | <a href="https://vrunda2005.github.io" target="_blank" style="color: #00e676;">[Live Website]</a>

<span class="text-green">[PROJECT #03] TakeNote - AI Notes Featured (2025)</span>
   Stack: React, Next.js, Gemini API, Tailwind, PostgreSQL, Prisma, CryptoJS
   • Instant summaries, grammar suggestions &amp; tags via Gemini API.
   • Decrypts encrypted notes locally before sending to AI.
   • API response length &amp; temperature management for token cost control.
   Links: <a href="https://github.com/vrunda2005" target="_blank" style="color: #00e676;">[GitHub Repo]</a> | <a href="https://vrunda2005.github.io" target="_blank" style="color: #00e676;">[Live Website]</a>

<span class="text-green">[PROJECT #04] Epsilon Program Recruitment (2024)</span>
   Stack: React, MongoDB, NodeJs, Tailwind CSS, Express
   • Multi-role web app with JWT user/admin authentication flows.
   • 6 core product modules (donations, testimonials, news, quizzes, etc).
   • Role-based admin panel for content and donation oversight.
   Links: <a href="https://github.com/vrunda2005" target="_blank" style="color: #00e676;">[GitHub Repo]</a> | <a href="https://vrunda2005.github.io" target="_blank" style="color: #00e676;">[Live Website]</a>
--------------------------------------------------------------------------
        `,
        '/achievements': `
<span class="text-cyan">[ACHIEVEMENTS & CERTIFICATIONS]</span>
--------------------------------------------------------------------------
<span class="text-yellow">Category             Description</span>
--------------------------------------------------------------------------
LeetCode             Max Rating 1446 | 421+ DSA Problems Solved
Odoo Hackathon       Top 250 of 19,000+ Teams Nationwide
WMC 5.0              Best Backend Website Award
Winter of Code       Top Contributor (AUPC)
AWS Academy          Cloud Foundations &amp; Data Engineering
Google Cloud         Cybersecurity Certificate
Postman              API Fundamentals Student Expert
--------------------------------------------------------------------------
        `,
        '/contact': `
<span class="text-cyan">[CONTACT CHANNELS & PROFILES]</span>
--------------------------------------------------------------------------
Channel            Link / Address
--------------------------------------------------------------------------
Email 1            <a href="mailto:vrunda12005@gmail.com" style="color: #3377ff;">vrunda12005@gmail.com</a>
Email 2            <a href="mailto:vrunda.p@ahduni.edu.in" style="color: #3377ff;">vrunda.p@ahduni.edu.in</a>
Phone              +91 94283 03089 (Ahmedabad, India)
GitHub             <a href="https://github.com/vrunda2005" target="_blank" style="color: #00e676;">https://github.com/vrunda2005</a>
LinkedIn           <a href="https://linkedin.com/in/vrunda2005" target="_blank" style="color: #00e676;">https://linkedin.com/in/vrunda2005</a>
LeetCode           <a href="https://leetcode.com/vrunda2005" target="_blank" style="color: #00e676;">https://leetcode.com/vrunda2005</a>
--------------------------------------------------------------------------
        `
    };

    function appendTerminalOutput(text, type = 'output') {
        const line = document.createElement('p');
        line.className = type === 'input' ? 'terminal-line text-green' : 'terminal-line';
        
        if (type === 'input') {
            line.innerHTML = `<span class="terminal-prompt-symbol">guest@vrunda:~#</span> ${text}`;
            terminalBody.appendChild(line);
        } else {
            // Split by newline and append with typing effect or block insert
            line.innerHTML = text;
            terminalBody.appendChild(line);
        }
        
        // Auto Scroll to bottom
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function processCommand(cmdText) {
        const cleanCmd = cmdText.trim();
        if (cleanCmd === '') return;

        // Log the entered command
        appendTerminalOutput(cleanCmd, 'input');

        if (cleanCmd.toLowerCase() === '/clear') {
            terminalBody.innerHTML = `
                <p class="terminal-line text-muted">// Sandbox cleared. Active and ready.</p>
                <p class="terminal-line text-yellow">// Type '/help' to list all supported terminal operations.</p>
                <br>
            `;
        } else if (commandResponses.hasOwnProperty(cleanCmd.toLowerCase())) {
            appendTerminalOutput(commandResponses[cleanCmd.toLowerCase()]);
        } else {
            // Handle mock semantic fallbacks
            appendTerminalOutput(`
<span class="text-red">[ROUTING ERROR] Command "${cleanCmd}" not recognized.</span>
Did you mean to run: <span class="text-yellow">/help</span>, <span class="text-yellow">/about</span>, <span class="text-yellow">/skills</span>, or <span class="text-yellow">/projects</span>?
            `);
        }

        // Reset input field
        if (terminalInput) terminalInput.value = '';
    }

    if (terminalInput) {
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                processCommand(terminalInput.value);
            }
        });
    }

    shortcutButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.getAttribute('data-cmd');
            processCommand(cmd);
        });
    });

    // ----------------------------------------------------
    // 6. Copy Email to Clipboard Widget
    // ----------------------------------------------------
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copySuccessMsg = document.getElementById('copy-success');

    if (copyEmailBtn && copySuccessMsg) {
        copyEmailBtn.addEventListener('click', () => {
            const emailText = "vrunda12005@gmail.com";
            
            navigator.clipboard.writeText(emailText).then(() => {
                copySuccessMsg.style.display = 'block';
                
                // Fade out after 2.5 seconds
                setTimeout(() => {
                    copySuccessMsg.style.display = 'none';
                }, 2500);
            }).catch(err => {
                console.error('Could not copy email address: ', err);
            });
        });
    }

    // ----------------------------------------------------
    // 7. Mobile Responsive Menu Navigation Toggle
    // ----------------------------------------------------
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const header = document.getElementById('main-header');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('mobile-open');
            mobileToggle.classList.toggle('open');
            
            // Adjust header background opacity if open
            if (navMenu.classList.contains('mobile-open')) {
                header.style.backgroundColor = '#0a0b0f';
            } else {
                header.style.backgroundColor = 'rgba(10, 11, 15, 0.95)';
            }
        });

        // Auto close drawer when navigation links are triggered
        const navLinks = document.querySelectorAll('.nav-link, .nav-cta');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('mobile-open');
                mobileToggle.classList.remove('open');
                header.style.backgroundColor = 'rgba(10, 11, 15, 0.95)';
            });
        });
    }
});
