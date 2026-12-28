document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. Theme Management (Dark/Light Mode)
    ========================================= */
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    function getSystemTheme() {
        return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    }

    function initTheme() {
        const isOverridden = localStorage.getItem('portfolio-theme-overridden') === 'true';
        const savedTheme = localStorage.getItem('portfolio-theme');
        const theme = (isOverridden && savedTheme) ? savedTheme : getSystemTheme();
        htmlElement.setAttribute('data-theme', theme);
    }

    // Initialize theme based on preference or system theme
    initTheme();

    // Listen for live system theme changes (updates if not manually overridden)
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            const isOverridden = localStorage.getItem('portfolio-theme-overridden') === 'true';
            if (!isOverridden) {
                const newTheme = e.matches ? 'dark' : 'light';
                htmlElement.setAttribute('data-theme', newTheme);
            }
        });
    }

    // Toggle theme on button click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme') || getSystemTheme();
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
            localStorage.setItem('portfolio-theme-overridden', 'true');
        });
    }

    /* =========================================
       2. Custom Cursor
    ========================================= */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    // Check if it's a touch device or mobile screen
    const isTouchDevice = (('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0) || window.innerWidth <= 768);

    if (!isTouchDevice && cursorDot && cursorOutline) {
        document.body.classList.add('cursor-none');

        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Move dot instantly
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Move outline with a slight delay using requestAnimationFrame for smoothness
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 100, fill: "forwards" });
        });

        // Add hover effect for clickable elements
        const clickables = document.querySelectorAll('a, button, .hamburger');
        clickables.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.width = '60px';
                cursorOutline.style.height = '60px';
                cursorOutline.style.backgroundColor = 'rgba(6, 182, 212, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.width = '40px';
                cursorOutline.style.height = '40px';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });
    } else if (cursorDot && cursorOutline) {
        // Ensure hidden on touch or mobile
        cursorDot.style.display = 'none';
        cursorOutline.style.display = 'none';
        document.body.classList.remove('cursor-none');
    }

    /* =========================================
       2.5. Secret Admin Trigger
    ========================================= */
    const profileImage = document.querySelector('.profile-frame');
    let clickCount = 0;
    let clickTimer;

    if (profileImage) {
        profileImage.addEventListener('click', () => {
            clickCount++;

            if (clickCount === 3) {
                window.location.href = 'admin.html';
            }

            clearTimeout(clickTimer);
            clickTimer = setTimeout(() => {
                clickCount = 0;
            }, 2000); // Reset if 3 clicks don't happen within 2 seconds
        });
    }

    /* =========================================
       3. Mobile Navigation Drawer
    ========================================= */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navOverlay = document.getElementById('nav-overlay');
    const navMenuClose = document.getElementById('nav-menu-close');
    const navLinks = document.querySelectorAll('.nav-link, .nav-mobile-resume');

    function openMobileMenu() {
        if (!navMenu) return;
        hamburger?.classList.add('active');
        navMenu.classList.add('active');
        navOverlay?.classList.add('active');
        document.body.classList.add('nav-open');
    }

    function closeMobileMenu() {
        if (!navMenu) return;
        hamburger?.classList.remove('active');
        navMenu.classList.remove('active');
        navOverlay?.classList.remove('active');
        document.body.classList.remove('nav-open');
    }

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            const isOpen = navMenu?.classList.contains('active');
            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    if (navMenuClose) {
        navMenuClose.addEventListener('click', closeMobileMenu);
    }

    if (navOverlay) {
        navOverlay.addEventListener('click', closeMobileMenu);
    }

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // Close on window resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu?.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    /* =========================================
       4. Navbar Scroll Effect
    ========================================= */
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* =========================================
       5. Typing Animation
    ========================================= */
    const typingText = document.getElementById('typing-text');
    let words = [
        "Full Stack Developer",
        "Web Developer",
        "CSE Student",
        "Aspiring AI Engineer"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // Faster when deleting
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100; // Normal typing speed
        }

        // Handle word completion and deletion
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, typeSpeed);
    }

    // Start typing effect after a short delay
    if (typingText) {
        setTimeout(typeEffect, 1500); // Wait a bit for loading screen to finish
    }

    /* =========================================
       7. Scroll Reveal Animations
    ========================================= */
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* =========================================
       8. Number Counter Animation
    ========================================= */
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    const statsOptions = {
        threshold: 0.5,
        rootMargin: "0px"
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animatedStats) {
                animatedStats = true;

                statNumbers.forEach(stat => {
                    const target = +stat.getAttribute('data-target');
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;

                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            stat.innerText = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            stat.innerText = target;
                        }
                    };

                    updateCounter();
                });

                observer.disconnect();
            }
        });
    }, statsOptions);

    // Observe the stats grid parent if it exists
    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) {
        statsObserver.observe(statsGrid);
    }

    /* =========================================
       9. Skills Animation
    ========================================= */
    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate linear bars
                const bars = entry.target.querySelectorAll('.skill-bar-fill');
                bars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width;
                });

                // Animate circular progress
                const circles = entry.target.querySelectorAll('.circular-progress');
                circles.forEach(circle => {
                    const percent = circle.getAttribute('data-percent');
                    const circleFill = circle.querySelector('.circle-fill');
                    if (circleFill) {
                        const offset = 251.2 - (251.2 * percent / 100);
                        circleFill.style.strokeDashoffset = offset;
                    }
                });

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    /* =========================================
       10. Active Navigation on Scroll
    ========================================= */
    const sections = document.querySelectorAll('section[id]');
    const navLinksList = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150; // offset for fixed navbar
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href*="#${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinksList.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    });

    /* =========================================
       11. Projects Data and Logic
    ========================================= */
    let projectsData = [
        {
            title: "Personal Portfolio ",
            category: "Web Development",
            filterId: "web-development",
            description: "A modern, fully responsive personal portfolio website built to showcase my skills, projects, experience, and educational background. The application features a dynamic frontend interface and a Node.js/Express backend API for data management.",
            technologies: ["HTML", "CSS", "JavaScript", "Mongo DB"],
            image: "assets/projects/portfolio.jpg",
            liveLink: "https://sivanesan.me",
            githubLink: "https://github.com/sivanesansamy1-rgb/sivanesansamy1-rgb.github.io"
        },
        {
            title: "My Coffee World",
            category: "Web Development",
            filterId: "web-development",
            description: "My Coffee World is a static informational website dedicated to coffee enthusiasts and learners who want to explore the fascinating world of coffee. Built using HTML, CSS, and JavaScript, the project focuses on delivering an engaging and user-friendly experience through a clean and responsive design.",
            technologies: ["HTML", "CSS", "JavaScript", "Python"],
            image: "assets/projects/coffee-world.png",
            liveLink: "https://my-coffee-world.onrender.com/",
            githubLink: "https://github.com/sivanesansamy1-rgb/My-Coffee-World"
        },
        {
            title: "Jewellery E-Commerce Website",
            category: "Web Development",
            filterId: "web-development",
            description: "A complete jewellery e-commerce website built to the project spec: a customer storefront (browsing, cart, checkout, orders, wishlist, reviews) and a separate, secured admin dashboard (products, categories, orders, customers, reviews, coupons, returns, analytics) — backed by a Node.js/Express/MongoDB REST API with JWT authentication and role-based access control.",
            technologies: ["HTML", "CSS", "JavaScript", "Python", "Mongodb"],
            image: "assets/projects/jewellery-ecommerce.png",
            liveLink: "https://ratna-jewellery-1.onrender.com",
            githubLink: "https://github.com/sivanesansamy1-rgb/ratna-jewellery"
        },
        {
            title: "Wine Quality Grouping",
            category: "AI/ML",
            filterId: "ai-ml",
            description: "Technologies: Python Grouped wine samples using 1 hierarchical clustering technique based on feature similarity. Compared cluster quality using silhouette score for all generated groups. Processed dataset in one automated execution flow instead of manual grouping.",
            technologies: ["Python", "hierarchical clustering technique"],
            image: "assets/projects/wine-quality.jpg",
            liveLink: "#",
            githubLink: "https://github.com/sivanesansamy1-rgb/Wine-Quality-Grouping"
        },
        {
            title: "Text-Similarity-Finder",
            category: "AI/ML",
            filterId: "ai-ml",
            description: "Technologies: Python, scikit-learn, NumPy Converted each input document into TF-IDF vectors for similarity analysis. Calculated pairwise cosine similarity scores between userprovided text inputs. Identified the highest similarity score per comparison to rank related documents. Reduced manual text comparison to single-step program execution.",
            technologies: ["Python", "scikit-learn", "NumPy", "TF-IDF vectors"],
            image: "assets/projects/text-similarity-finder.png",
            liveLink: "#",
            githubLink: "https://github.com/sivanesansamy1-rgb/Text-similarity-finder"
        },
        {
            title: "Machine Generated Content Detection",
            category: "Machine Learning",
            filterId: "machine-learning",
            description: "Machine-Generated Content Detection using LSTM, BiLSTM, BERT, DistilBERT, and RoBERTa to classify AI-generated and human-written text. It uses the benchmark datasets like, RAID, MAGE, HC3+ and AI-DETECTION-PILE were used and the results were evaluated based on accuracy, precision, recall, and F1-score.",
            technologies: ["Python", "Machine learning"],
            image: "assets/projects/machine-generated-content-detection.jpg",
            liveLink: "#",
            githubLink: "https://github.com/sivanesansamy1-rgb/Macine-Generated-Content-Detection-"
        },
        {
            title: "E-Mart Website",
            category: "Web Development",
            filterId: "web-development",
            description: "A complete online shop built with plain HTML/CSS/JavaScript on the front end and Node.js + Express + MongoDB on the back end. It has an original brand (\"E-Mart\"), a design system, a customer storefront, a protected admin dashboard, Razorpay (test mode) payments and a server-side order/inventory workflow.",
            technologies: ["HTML", "CSS", "JavaScript", "Mongo DB"],
            image: "/api/project-image/6b2a868aa2614c361e60508a",
            liveLink: "https://e-mart-website-1.onrender.com/",
            githubLink: "https://github.com/sivanesansamy1-rgb/E-Mart-website"
        }
    ];

    const projectsContainer = document.getElementById('projects-container');
    const projectsCounter = document.getElementById('projects-counter');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Modal elements
    const modalOverlay = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-img');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-description');
    const modalTags = document.getElementById('modal-tags');
    const modalLiveBtn = document.getElementById('modal-live-btn');
    const modalGithubBtn = document.getElementById('modal-github-btn');

    const isLocalHostEnv = window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.protocol === 'file:' ||
        !window.location.hostname;
    const BACKEND_ORIGIN = isLocalHostEnv
        ? 'http://localhost:5000'
        : 'https://portfolio-backend-51pc.onrender.com';

    function resolveProjectImageUrl(imagePath) {
        if (!imagePath) return '';
        if (imagePath.startsWith('/api/') || imagePath.startsWith('api/')) {
            const normalized = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
            return `${BACKEND_ORIGIN}${normalized}`;
        }
        return imagePath;
    }

    function renderProjects(filter = 'all') {
        if (!projectsContainer) return;

        projectsContainer.innerHTML = '';

        const filteredProjects = projectsData.filter(project => {
            return filter === 'all' || project.filterId === filter;
        });

        if (projectsCounter) {
            projectsCounter.textContent = `Showing ${filteredProjects.length} Project${filteredProjects.length !== 1 ? 's' : ''}`;
        }

        filteredProjects.forEach((project, index) => {
            const card = document.createElement('div');
            card.classList.add('project-card');

            const techTagsHTML = (project.technologies || []).map(tech => `<span class="tech-tag">${tech}</span>`).join('');

            card.innerHTML = `
                <div class="project-img-wrapper">
                    <img src="${resolveProjectImageUrl(project.image)}" alt="${project.title}" class="project-img" onerror="this.style.display='none'; this.parentElement.classList.add('no-image');">
                    <div class="project-overlay"></div>
                </div>
                <div class="project-content">
                    <span class="project-badge">${project.category}</span>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.description}</p>
                    <div class="project-tech">
                        ${techTagsHTML}
                    </div>
                    <div class="project-buttons" style="display: flex; gap: 1rem;">
                        ${(project.liveLink && project.liveLink !== '#' && project.liveLink.trim() !== '') ? `<a href="${project.liveLink}" target="_blank" class="btn btn-primary card-action-btn" style="flex: 1; text-align: center;">Live Demo</a>` : ''}
                        ${(project.githubLink && project.githubLink !== '#' && project.githubLink.trim() !== '') ? `<a href="${project.githubLink}" target="_blank" class="btn btn-secondary card-action-btn" style="flex: 1; text-align: center;">GitHub</a>` : ''}
                    </div>
                </div>
            `;



            projectsContainer.appendChild(card);
        });
    }

    // Filter functionality
    if (filterBtns) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add to clicked
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');
                renderProjects(filterValue);
            });
        });
    }

    // Modal functionality
    function openModal(project) {
        if (!modalOverlay) return;

        modalImg.src = resolveProjectImageUrl(project.image);
        modalImg.style.display = 'block';
        modalImg.parentElement.classList.remove('no-image');

        modalCategory.textContent = project.category;
        modalTitle.textContent = project.title;
        modalDesc.textContent = project.description;

        modalTags.innerHTML = (project.technologies || []).map(tech => `<span class="tech-tag">${tech}</span>`).join('');

        modalLiveBtn.href = project.liveLink;
        modalGithubBtn.href = project.githubLink;

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeModal() {
        if (!modalOverlay) return;
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Initial render
    renderProjects();

    /* =========================================
       12. Certifications Data and Logic
    ========================================= */
    let certsData = [
        {
            title: "Google Cloud Generative AI",
            organization: "Google",
            date: "Expected 2026",
            icon: "fa-google",
            link: "#"
        },
        {
            title: "AWS EC2 and S3 Bootcamp",
            organization: "Amazon Web Services",
            date: "Expected 2026",
            icon: "fa-aws",
            link: "#"
        },
        {
            title: "Other Programming Certifications",
            organization: "Various Platforms",
            date: "In Progress",
            icon: "fa-certificate",
            link: "#"
        }
    ];

    const certContainer = document.getElementById('cert-container');

    function renderCerts() {
        if (!certContainer) return;
        certContainer.innerHTML = '';
        certsData.forEach(cert => {
            const certCard = document.createElement('div');
            certCard.classList.add('cert-card');

            // Determine if brand or solid icon
            const iconClass = cert.icon === 'fa-certificate' ? 'fa-solid' : 'fa-brands';

            certCard.innerHTML = `
                <i class="${iconClass} ${cert.icon} cert-icon"></i>
                <h3 class="cert-name">${cert.title}</h3>
                <h4 class="cert-org">${cert.organization}</h4>
                <p class="cert-date">${cert.date}</p>
                <a href="${cert.link}" class="cert-btn" target="_blank" rel="noopener noreferrer">View Certificate <i class="fa-solid fa-arrow-right"></i></a>
            `;
            certContainer.appendChild(certCard);
        });
    }

    // Initial render
    renderCerts();

    /* =========================================
       12.6. Education Render Logic
    ========================================= */
    let educationData = [];
    const educationContainer = document.getElementById('education-container');

    function renderEducation() {
        if (!educationContainer) return;
        educationContainer.innerHTML = '';
        educationData.forEach(edu => {
            const eduCard = document.createElement('div');
            eduCard.classList.add('education-card', 'reveal-scale');

            let courseworkHTML = '';
            if (edu.coursework) {
                courseworkHTML = `<p class="edu-coursework"><strong>Relevant Coursework:</strong> ${edu.coursework}</p>`;
            }

            eduCard.innerHTML = `
                <div class="edu-icon-wrapper">
                    <i class="fa-solid fa-graduation-cap edu-icon"></i>
                </div>
                <div class="edu-details">
                    <h3 class="edu-degree">${edu.degree}</h3>
                    <h4 class="edu-major">${edu.major}</h4>
                    <p class="edu-university">${edu.university}</p>
                    <div class="edu-meta">
                        <span class="edu-status"><i class="fa-solid fa-user-graduate"></i> ${edu.status || ''}</span>
                        <span class="edu-year"><i class="fa-regular fa-calendar-check"></i> ${edu.year || ''}</span>
                    </div>
                    ${courseworkHTML}
                </div>
            `;
            educationContainer.appendChild(eduCard);

            if (typeof revealObserver !== 'undefined') {
                revealObserver.observe(eduCard);
            }
        });
    }

    /* =========================================
       12.7. Backend Integration (Dynamic Fetching)
    ========================================= */
    function renderSkills(skills) {
        const skillsGroup = document.querySelector('#skills .skills-linear-group');
        if (!skillsGroup) return;

        // Group skills by category (fields from backend/models/Skill.js: category, name, percentage)
        const grouped = {};
        skills.forEach(s => {
            const cat = s.category || 'Other';
            if (!grouped[cat]) grouped[cat] = [];
            grouped[cat].push(s);
        });

        skillsGroup.innerHTML = Object.entries(grouped).map(([category, items]) => `
            <div class="skill-category">
                <h3 class="skill-category-title">${category}</h3>
                ${items.map(item => `
                    <div class="skill-item">
                        <div class="skill-info">
                            <span class="skill-name">${item.name}</span>
                            <span class="skill-percentage">${item.percentage}%</span>
                        </div>
                        <div class="skill-bar-bg">
                            <div class="skill-bar-fill" data-width="${item.percentage}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `).join('');

        // Apply bar widths immediately if skills section was already revealed, or re-observe
        const skillsSection = document.getElementById('skills');
        if (skillsSection) {
            skillsObserver.observe(skillsSection);
        }
        skillsGroup.querySelectorAll('.skill-bar-fill').forEach(bar => {
            bar.style.width = bar.getAttribute('data-width');
        });
    }

    function renderExperience(experiences) {
        const timeline = document.querySelector('#experience .timeline');
        if (!timeline) return;

        timeline.innerHTML = '';
        experiences.forEach((exp, index) => {
            const item = document.createElement('div');
            const sideClass = index % 2 === 0 ? 'reveal-left' : 'reveal-right';
            item.classList.add('timeline-item', sideClass);

            const modeHTML = exp.mode ? ` <span class="timeline-mode">(${exp.mode})</span>` : '';
            item.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <div class="timeline-date">${exp.date}</div>
                    <h3 class="timeline-title">${exp.title}</h3>
                    <h4 class="timeline-org">${exp.organization}${modeHTML}</h4>
                    <p class="timeline-desc">${exp.description}</p>
                </div>
            `;
            timeline.appendChild(item);

            if (typeof revealObserver !== 'undefined') {
                revealObserver.observe(item);
            }
        });
    }
    async function fetchBackendData(retryCount = 0) {
        const API_URL = `${BACKEND_ORIGIN}/api`;
        let backendReached = false;

        try {
            // Fetch Profile
            const profileRes = await fetch(`${API_URL}/profile`);
            if (profileRes.ok) {
                backendReached = true;
                const profile = await profileRes.json();
                if (profile && profile.name) {
                    const nameEls = document.querySelectorAll('.hero-content h1, .profile-info h3');
                    if (nameEls[0]) {
                        const parts = profile.name.split(' ');
                        nameEls[0].innerHTML = `<span class="highlight">${parts[0]}</span> ${parts.slice(1).join(' ')}`.trim();
                    }
                    if (nameEls[1]) nameEls[1].textContent = profile.name;

                    if (profile.role) {
                        const rolesArray = profile.role.split(',').map(r => r.trim()).filter(r => r);
                        if (rolesArray.length > 0) {
                            words = rolesArray;
                            const aboutRoleEl = document.querySelector('.about-role');
                            if (aboutRoleEl) aboutRoleEl.textContent = rolesArray[0];
                        }
                    }

                    const aboutEl = document.querySelector('.about-text p');
                    if (aboutEl) aboutEl.textContent = profile.aboutText;

                    // Contact Details & Social Links
                    if (profile.email) {
                        document.querySelectorAll('a[href^="mailto:"]').forEach(el => el.href = `mailto:${profile.email}`);
                        const emailCardText = document.querySelector('.contact-card i.fa-envelope')?.closest('.contact-card')?.querySelector('.contact-card-info p');
                        if (emailCardText) emailCardText.textContent = profile.email;
                    }

                    if (profile.location) {
                        const locCardText = document.querySelector('.contact-card i.fa-location-dot')?.closest('.contact-card')?.querySelector('.contact-card-info p');
                        if (locCardText) locCardText.textContent = profile.location;
                    }

                    if (profile.linkedin) {
                        document.querySelectorAll('a[href*="linkedin.com"]').forEach(el => el.href = profile.linkedin);
                        const linkedinCardText = document.querySelector('.contact-card i.fa-linkedin')?.closest('.contact-card')?.querySelector('.contact-card-info p');
                        if (linkedinCardText) {
                            const handle = profile.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//i, '').replace(/\/$/, '');
                            linkedinCardText.textContent = handle || profile.linkedin;
                        }
                    }

                    if (profile.github) {
                        document.querySelectorAll('.social-icons a[aria-label="GitHub"]').forEach(el => el.href = profile.github);
                        const githubCard = document.querySelector('.contact-card i.fa-github')?.closest('.contact-card');
                        if (githubCard) {
                            githubCard.href = profile.github;
                            const githubCardText = githubCard.querySelector('.contact-card-info p');
                            if (githubCardText) {
                                const handle = profile.github.replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/\/$/, '');
                                githubCardText.textContent = handle || profile.github;
                            }
                        }
                    }

                    if (profile.profileImage) {
                        const profileSrc = `${profile.profileImage}?v=${new Date(profile.updatedAt || Date.now()).getTime()}`;
                        const heroProfileImg = document.querySelector('.profile-img');
                        if (heroProfileImg) {
                            heroProfileImg.src = profileSrc;
                            heroProfileImg.style.display = 'block';
                            heroProfileImg.parentElement.classList.remove('no-image');
                        }
                        const aboutProfileImg = document.querySelector('.about-img-container img');
                        if (aboutProfileImg) {
                            aboutProfileImg.src = profileSrc;
                            aboutProfileImg.style.display = 'block';
                            aboutProfileImg.parentElement.classList.remove('no-image');
                        }
                    }

                    // Dynamically update resume links (points reliably to assets/resume.pdf with cache-buster)
                    let finalResumeUrl = `assets/resume.pdf?v=${new Date(profile.updatedAt || Date.now()).getTime()}`;
                    if (profile.resumeLink) {
                        if (profile.resumeLink.startsWith('http://') || profile.resumeLink.startsWith('https://')) {
                            // External hosted link (e.g. Google Drive, Cloudinary)
                            finalResumeUrl = profile.resumeLink;
                        } else if (profile.resumeLink.startsWith('assets/')) {
                            finalResumeUrl = `${profile.resumeLink}?v=${new Date(profile.updatedAt || Date.now()).getTime()}`;
                        }
                    }

                    const resumeButtons = document.querySelectorAll('.resume-btn, .nav-mobile-resume');
                    resumeButtons.forEach(btn => {
                        btn.href = finalResumeUrl;
                    });

                    const downloadBtn = document.querySelector('a[download]');
                    if (downloadBtn) {
                        downloadBtn.href = finalResumeUrl.startsWith('http') ? finalResumeUrl : 'assets/resume.pdf';
                    }
                }
            }

            // Fetch Projects
            const projRes = await fetch(`${API_URL}/projects`);
            if (projRes.ok) {
                const projs = await projRes.json();
                if (projs.length > 0) {
                    projectsData = projs;
                    renderProjects();
                }
            }

            // Fetch Certifications
            const certsRes = await fetch(`${API_URL}/certifications`);
            if (certsRes.ok) {
                const certs = await certsRes.json();
                if (certs.length > 0) {
                    certsData = certs;
                    renderCerts();
                }
            }

            // Fetch Education
            const eduRes = await fetch(`${API_URL}/education`);
            if (eduRes.ok) {
                const edus = await eduRes.json();
                if (edus.length > 0) {
                    educationData = edus;
                    renderEducation();
                }
            }
            // Fetch Skills
            const skillsRes = await fetch(`${API_URL}/skills`);
            if (skillsRes.ok) {
                const skills = await skillsRes.json();
                if (skills.length > 0) {
                    renderSkills(skills);
                }
            }

            // Fetch Experience
            const expRes = await fetch(`${API_URL}/experience`);
            if (expRes.ok) {
                const exps = await expRes.json();
                if (exps.length > 0) {
                    renderExperience(exps);
                }
            }
        } catch (error) {
            console.log('Backend not available, using fallback static data.');
        }

        if (!backendReached && retryCount < 2) {
            const delayMs = (retryCount + 1) * 5000;
            setTimeout(() => fetchBackendData(retryCount + 1), delayMs);
        }
    }

    // Call backend fetch
    fetchBackendData();

    // Connect timeline and education/certs to existing reveal logic
    const additionalRevealElements = document.querySelectorAll('.timeline-item, .education-card, .cert-card');
    if (typeof revealObserver !== 'undefined') {
        additionalRevealElements.forEach(el => {
            revealObserver.observe(el);
        });
    }

    /* =========================================
       13. Contact Form Validation
    ========================================= */
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            let isValid = true;

            // Name validation
            const nameInput = document.getElementById('name');
            if (nameInput.value.trim() === '') {
                nameInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                nameInput.parentElement.classList.remove('invalid');
            }

            // Email validation
            const emailInput = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                emailInput.parentElement.classList.remove('invalid');
            }

            // Subject validation
            const subjectInput = document.getElementById('subject');
            if (subjectInput.value.trim() === '') {
                subjectInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                subjectInput.parentElement.classList.remove('invalid');
            }

            // Message validation
            const messageInput = document.getElementById('message');
            if (messageInput.value.trim() === '') {
                messageInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                messageInput.parentElement.classList.remove('invalid');
            }

            if (isValid) {
                // Send form data to Formspree
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<span>Sending...</span><i class="fa-solid fa-spinner fa-spin"></i>';
                submitBtn.disabled = true;

                fetch('https://formspree.io/f/xqpazoql', {
                    method: 'POST',
                    body: new FormData(contactForm),
                    headers: {
                        'Accept': 'application/json'
                    }
                }).then(response => {
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;

                    if (response.ok) {
                        // Show success message
                        formSuccess.classList.add('show');
                        // Clear form
                        contactForm.reset();
                        // Hide success message after 5 seconds
                        setTimeout(() => {
                            formSuccess.classList.remove('show');
                        }, 5000);
                    } else {
                        alert("Oops! There was a problem sending your message.");
                    }
                }).catch(error => {
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                    alert("Oops! There was a problem sending your message.");
                });
            }
        });

        // Remove invalid class on input
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', function () {
                this.parentElement.classList.remove('invalid');
            });
        });
    }

    /* =========================================
       14. Back to Top Button
    ========================================= */
    const backToTopBtn = document.getElementById('backToTopBtn');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

/* =========================================
   6. Loading Screen
========================================= */
// We use window.onload to ensure all resources (including images if any) are loaded
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        // Add a small artificial delay to ensure the animation is seen (optional, but requested for premium feel)
        setTimeout(() => {
            loadingScreen.classList.add('fade-out');

            // Remove from DOM after fade out completes to prevent blocking interactions
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800); // matches the CSS transition duration
        }, 500);
    }
});
