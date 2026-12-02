document.addEventListener('DOMContentLoaded', () => {
    const { animate, scroll } = window.motion || {};

    if (animate) {
        animate('.hero-badge', { opacity: [0, 1], y: [20, 0] }, { duration: 0.8, delay: 0.1 });
        animate('.hero-title .title-line', { opacity: [0, 1], y: [30, 0] }, { duration: 0.8, delay: (i) => 0.2 + i * 0.15, stagger: 0.1 });
        animate('.hero-subtitle, .hero-cta, .hero-stats', { opacity: [0, 1], y: [25, 0] }, { duration: 0.8, delay: 0.6 });
    }

    /* ===== NAVBAR ===== */
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const animatedTabs = document.getElementById('animatedTabs');
    const tabsIndicator = document.getElementById('tabsIndicator');
    const allTabLinks = document.querySelectorAll('.tab-link');

    function updateIndicator(activeTab) {
        if (!activeTab || !tabsIndicator || window.innerWidth <= 768) return;
        const containerRect = animatedTabs.getBoundingClientRect();
        const tabRect = activeTab.getBoundingClientRect();
        const offsetLeft = tabRect.left - containerRect.left - 4;
        tabsIndicator.style.width = tabRect.width + 'px';
        tabsIndicator.style.transform = `translateX(${offsetLeft}px)`;
    }

    const activeTab = document.querySelector('.tab-link.active');
    if (activeTab) {
        setTimeout(() => updateIndicator(activeTab), 50);
    }

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        animatedTabs.classList.toggle('open');
    });

    allTabLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            animatedTabs.classList.remove('open');
        });
        link.addEventListener('mouseenter', () => {
            if (window.innerWidth > 768) updateIndicator(link);
        });
    });

    animatedTabs.addEventListener('mouseleave', () => {
        const currentActive = document.querySelector('.tab-link.active');
        if (currentActive && window.innerWidth > 768) updateIndicator(currentActive);
    });

    window.addEventListener('resize', () => {
        const currentActive = document.querySelector('.tab-link.active');
        if (currentActive) updateIndicator(currentActive);
    });

    /* ===== ACTIVE NAV LINK ===== */
    const sections = document.querySelectorAll('section, header, #ejemplos-edicion');
    const observerOptions = { rootMargin: '-30% 0px -70% 0px' };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                allTabLinks.forEach(link => {
                    const isActive = link.getAttribute('href') === `#${id}`;
                    link.classList.toggle('active', isActive);
                    if (isActive) updateIndicator(link);
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        if (section.id) sectionObserver.observe(section);
    });

    /* ===== TEXT GENERATE EFFECT ===== */
    function initTextGenerate(element, options = {}) {
        if (!element) return;

        const text = element.textContent.trim();
        element.innerHTML = '';
        element.classList.add('text-generate');

        const chars = text.split('').map(char => {
            const span = document.createElement('span');
            span.className = 'char';
            span.textContent = char === ' ' ? '\u00A0' : char;
            element.appendChild(span);
            return span;
        });

        const {
            speed = 35,
            delay = 500,
            onComplete = null
        } = options;

        let currentIndex = 0;
        let timeoutId = null;

        function startTyping() {
            element.classList.add('typing');

            function typeNext() {
                if (currentIndex < chars.length) {
                    chars[currentIndex].classList.add('visible');
                    currentIndex++;
                    timeoutId = setTimeout(typeNext, speed);
                } else {
                    element.classList.remove('typing');
                    element.classList.add('done');
                    if (onComplete) onComplete();
                }
            }

            timeoutId = setTimeout(typeNext, delay);
        }

        return {
            start: startTyping,
            stop: () => {
                if (timeoutId) clearTimeout(timeoutId);
                element.classList.remove('typing');
            }
        };
    }

    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const typewriter = initTextGenerate(heroSubtitle, {
            speed: 30,
            delay: 1200
        });
        typewriter.start();
    }

    const sectionTitles = document.querySelectorAll('.section-title');
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset/generated) {
                entry.target.dataset.generated = 'true';
                const typewriter = initTextGenerate(entry.target, {
                    speed: 40,
                    delay: 200
                });
                typewriter.start();
                titleObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    sectionTitles.forEach(title => titleObserver.observe(title));

    /* ===== REVEAL ON SCROLL ===== */
    const revealElements = document.querySelectorAll('.anim-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible', 'animate__animated', 'animate__fadeInUp');

                if (entry.target.classList.contains('delay-1')) {
                    entry.target.classList.add('animate__delay-1s');
                }
                if (entry.target.classList.contains('delay-2')) {
                    entry.target.classList.add('animate__delay-2s');
                }
                if (entry.target.classList.contains('delay-3')) {
                    entry.target.classList.add('animate__delay-3s');
                }
                if (entry.target.classList.contains('delay-4')) {
                    entry.target.classList.add('animate__delay-4s');
                }
                if (entry.target.classList.contains('delay-5')) {
                    entry.target.classList.add('animate__delay-5s');
                }

                if (scroll) {
                    scroll(animate, {
                        target: entry.target,
                        offset: ['start end', 'end start']
                    });
                }

                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ===== SKILL BARS ===== */
    const skillFills = document.querySelectorAll('.skill-fill');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                const width = fill.getAttribute('data-width');
                fill.style.setProperty('--target-width', width + '%');
                fill.classList.add('animated');
                skillObserver.unobserve(fill);
            }
        });
    }, { threshold: 0.5 });

    skillFills.forEach(fill => skillObserver.observe(fill));

    /* ===== COUNTER ANIMATION ===== */
    const statNumbers = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                animateCounter(el, target);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => counterObserver.observe(num));

    function animateCounter(el, target) {
        const duration = 2000;
        const start = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            el.textContent = Math.floor(eased * target);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        }

        requestAnimationFrame(update);
    }

    /* ===== FORM ===== */
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name')?.value.trim() || '';
            const email = document.getElementById('email')?.value.trim() || '';
            const service = document.getElementById('service')?.value || '';
            const message = document.getElementById('message')?.value.trim() || '';
            const waMsg = encodeURIComponent(
                `Hola Emmanuel, te contacto desde tu portafolio.\n\n` +
                `*Nombre:* ${name}\n*Email:* ${email}\n*Servicio:* ${service}\n*Mensaje:* ${message}`
            );
            window.open(`https://wa.me/573114337985?text=${waMsg}`, '_blank');
            form.innerHTML = `
                <div class="form-success">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    <h3>¡Mensaje listo en WhatsApp!</h3>
                    <p>Gracias por escribirme. Te responderé muy pronto.</p>
                </div>
            `;
        });
    }

    /* ===== DATABASE & REGISTRATION ===== */
    const WHATSAPP_NUMBER = '573114337985';
    const API_URL = '/api';

    async function fetchClients() {
        try {
            const res = await fetch(`${API_URL}/clients`);
            return await res.json();
        } catch (e) {
            console.error('Error fetching clients:', e);
            return [];
        }
    }

    async function registerClient(client) {
        const res = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(client)
        });
        const data = await res.json();
        if (data.success) {
            client.id = data.id;
            client.created_at = new Date().toISOString();
        }
        return data;
    }

    async function renderRegisteredClients() {
        const clients = await fetchClients();
        const countEl = document.getElementById('totalRegistered');
        const itemsEl = document.getElementById('registeredItems');
        if (!countEl || !itemsEl) return;

        countEl.textContent = clients.length;

        if (clients.length === 0) {
            itemsEl.innerHTML = '<p class="empty-msg">Aun no hay registros</p>';
            return;
        }

        const recent = clients.slice(0, 10);
        itemsEl.innerHTML = recent.map(c => {
            const initials = c.name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
            const time = new Date(c.created_at);
            const timeStr = time.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
            return `
                <div class="registered-item">
                    <div class="reg-avatar">${initials}</div>
                    <div class="reg-info">
                        <div class="reg-name">${c.name}</div>
                        <div class="reg-service">${c.service}</div>
                    </div>
                    <div class="reg-time">${timeStr}</div>
                </div>
            `;
        }).join('');
    }

    function sendToWhatsApp(client) {
        const msg = encodeURIComponent(
            `*Nuevo cliente registrado*\n\n` +
            `*Nombre:* ${client.name}\n` +
            `*Email:* ${client.email}\n` +
            `*Telefono:* ${client.phone}\n` +
            `*Servicio:* ${client.service}\n` +
            `*Mensaje:* ${client.message}\n\n` +
            `_Registrado el ${new Date().toLocaleString('es-ES')}_`
        );
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    }

    renderRegisteredClients();

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const client = {
                name: document.getElementById('reg-name').value.trim(),
                email: document.getElementById('reg-email').value.trim(),
                phone: document.getElementById('reg-phone').value.trim(),
                service: document.getElementById('reg-service').value,
                message: document.getElementById('reg-message').value.trim()
            };

            const result = await registerClient(client);
            if (result.success) {
                renderRegisteredClients();
                sendToWhatsApp(client);

                registerForm.innerHTML = `
                    <div class="form-success">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                        <h3>Registro exitoso!</h3>
                        <p>Tus datos se guardaron en el servidor. Se abrio WhatsApp con tu info.</p>
                    </div>
                `;
            } else {
                alert('Error al registrar. Intenta de nuevo.');
            }
        });
    }

    /* ===== SMOOTH PARALLAX ON ORBS ===== */
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const orbs = document.querySelectorAll('.orb');
                orbs.forEach((orb, i) => {
                    const speed = 0.02 + (i * 0.01);
                    orb.style.transform = `translateY(${scrollY * speed}px)`;
                });
                ticking = false;
            });
            ticking = true;
        }
    });

    /* ===== MAGNETIC EFFECT ON BUTTONS ===== */
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            btn.style.setProperty('--glow-x', x + 'px');
            btn.style.setProperty('--glow-y', y + 'px');
        });
    });

    /* ===== TILT EFFECT ON CARDS ===== */
    const tiltCards = document.querySelectorAll('.skill-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0)';
        });
    });

    /* ===== VIDEO EDITING SHOWCASE ===== */
    const videoCards = document.querySelectorAll('.video-card');
    const filterButtons = document.querySelectorAll('.video-filter-btn');
    const lightbox = document.getElementById('videoLightbox');
    const lightboxVideo = document.getElementById('lightboxVideo');
    const lightboxClose = document.getElementById('videoLightboxClose');
    const lightboxBackdrop = document.getElementById('videoLightboxBackdrop');
    const lightboxCategory = document.getElementById('lightboxCategory');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');

    function pauseAllCardVideos(exceptVideo = null) {
        videoCards.forEach(card => {
            const vid = card.querySelector('.portfolio-video');
            if (vid && vid !== exceptVideo && !vid.paused) {
                vid.pause();
                card.classList.remove('is-playing');
            }
        });
    }

    videoCards.forEach(card => {
        const video = card.querySelector('.portfolio-video');
        const playOverlay = card.querySelector('.video-play-overlay');
        const muteBtn = card.querySelector('.btn-mute');
        const expandBtn = card.querySelector('.btn-expand');
        const progressFill = card.querySelector('.video-progress-fill');

        if (!video) return;

        function togglePlay(e) {
            if (e) e.stopPropagation();
            if (video.paused) {
                pauseAllCardVideos(video);
                video.play().then(() => {
                    card.classList.add('is-playing');
                }).catch(() => {});
            } else {
                video.pause();
                card.classList.remove('is-playing');
            }
        }

        if (playOverlay) {
            playOverlay.addEventListener('click', togglePlay);
        }
        video.addEventListener('click', togglePlay);

        video.addEventListener('timeupdate', () => {
            if (video.duration && progressFill) {
                const pct = (video.currentTime / video.duration) * 100;
                progressFill.style.width = `${pct}%`;
            }
        });

        video.addEventListener('pause', () => {
            card.classList.remove('is-playing');
        });

        video.addEventListener('ended', () => {
            card.classList.remove('is-playing');
        });

        if (muteBtn) {
            muteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                video.muted = !video.muted;
                card.classList.toggle('is-muted', video.muted);
            });
        }

        if (expandBtn && lightbox && lightboxVideo) {
            expandBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                pauseAllCardVideos();
                const source = video.querySelector('source');
                const srcUrl = source ? source.getAttribute('src') : video.currentSrc;
                lightboxVideo.src = srcUrl;
                lightboxVideo.currentTime = video.currentTime || 0;

                const catEl = card.querySelector('.video-category-label');
                const titleEl = card.querySelector('h4');
                const descEl = card.querySelector('.video-card-body p');

                if (lightboxCategory) lightboxCategory.textContent = catEl ? catEl.textContent : '';
                if (lightboxTitle) lightboxTitle.textContent = titleEl ? titleEl.textContent : '';
                if (lightboxDesc) lightboxDesc.textContent = descEl ? descEl.textContent : '';

                lightbox.classList.add('open');
                lightbox.setAttribute('aria-hidden', 'false');
                lightboxVideo.play().catch(() => {});
            });
        }
    });

    function closeLightbox() {
        if (!lightbox || !lightboxVideo) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        lightboxVideo.pause();
        lightboxVideo.removeAttribute('src');
        lightboxVideo.load();
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
            closeLightbox();
        }
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterButtons.forEach(b => b.classList.toggle('active', b === btn));

            videoCards.forEach(card => {
                const category = card.getAttribute('data-category') || '';
                const categories = category.split(/\s+/);
                const matches = filter === 'all' || categories.includes(filter);
                if (!matches) {
                    const vid = card.querySelector('.portfolio-video');
                    if (vid && !vid.paused) {
                        vid.pause();
                        card.classList.remove('is-playing');
                    }
                }
                card.classList.toggle('hidden-card', !matches);
            });
        });
    });

});
