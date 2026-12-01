/**
 * script.js — Interaktivitas & Koreografi Animasi Portofolio "ARUNA."
 * Menggunakan JavaScript modern (ES6+), IntersectionObserver, dan RequestAnimationFrame.
 */

'use strict';

/* ==========================================================================
   DATA STUDI KASUS UNTUK MODAL PORTOFOLIO
   ========================================================================== */
const CASE_STUDIES = {
    'sora-linen': {
        year: '2026',
        monogram: 'S&L',
        bannerClass: 'work-thumb-1',
        category: 'Brand Identity & Editorial Web',
        title: 'Sora & Linen Atelier',
        client: 'Sora Textile House, Bali',
        role: 'Creative Direction & UI Architecture',
        outcome: '+64% Kunjungan Katalog Internasional',
        serviceValue: 'Brand Identity & Direction',
        description:
            'Sora & Linen membutuhkan identitas digital yang mampu menerjemahkan tekstur lembut kain linen alami ke dalam layar. Kami merancang sistem tipografi editorial yang lapang, palet warna krem organik, serta alur katalog koleksi musiman yang tenang agar calon pembeli dapat menikmati cerita di balik setiap tenunan.'
    },
    'kala-residence': {
        year: '2025',
        monogram: 'KALA',
        bannerClass: 'work-thumb-2',
        category: 'Architectural Showcase',
        title: 'Kala Residence Studio',
        client: 'Kala Architecture, Jakarta',
        role: 'Art Direction & Web Design',
        outcome: '3x Peningkatan Inquiry Proyek Privat',
        serviceValue: 'Architectural Showcase',
        description:
            'Untuk studio arsitektur Kala Residence, tantangan utamanya adalah menampilkan portofolio hunian mewah tanpa membuat halaman terasa padat. Solusinya adalah tata letak bergaya majalah seni dengan rasio ruang kosong yang lega, garis pembatas halus, dan hierarki informasi proyek yang langsung terbaca dalam hitungan detik.'
    },
    'verana-parfum': {
        year: '2025',
        monogram: 'VÉR',
        bannerClass: 'work-thumb-3',
        category: 'Digital Flagship',
        title: 'Vérana Botanical Parfum',
        client: 'Vérana Atelier',
        role: 'Digital Experience & Brand System',
        outcome: 'Peluncuran Koleksi Terjual Habis 14 Hari',
        serviceValue: 'Editorial Website Design',
        description:
            'Vérana adalah lini parfum botani edisi terbatas. Website ini dirancang layaknya ruang galeri aroma: setiap varian wewangian dipresentasikan dengan narasi puitis, catatan bahan baku alami, serta aksen emas lembut yang memperkuat kesan eksklusif tanpa terasa mencolok.'
    },
    'aurea-horology': {
        year: '2025',
        monogram: 'AUREA',
        bannerClass: 'work-thumb-2',
        category: 'Brand Identity',
        title: 'Aurea Fine Horology',
        client: 'Aurea Collectors Club',
        role: 'Brand Positioning & Guidelines',
        outcome: 'Konsistensi Identitas di 4 Kanal Digital',
        serviceValue: 'Brand Identity & Direction',
        description:
            'Kami menyusun ulang bahasa visual Aurea agar selaras dengan ketelitian mekanik jam tangan klasik. Fokus utamanya meliputi perancangan monogram presisi, standar jarak tipografi, dan sistem dokumentasi koleksi bagi anggota klub kolektor.'
    },
    'nusa-pavilion': {
        year: '2024',
        monogram: 'NUSA',
        bannerClass: 'work-thumb-3',
        category: 'Architecture & Spatial',
        title: 'Nusa Sanctuary Pavilion',
        client: 'Nusa Hospitality Group',
        role: 'Visual Direction & Showcase Web',
        outcome: 'Pemenang Desain Web Butik Asia 2024',
        serviceValue: 'Architectural Showcase',
        description:
            'Nusa Sanctuary memadukan arsitektur kayu tropis dengan ketenangan alam pesisir. Pengalaman situs web dirancang mengalir perlahan, menghadirkan ritme visual yang menenangkan sehingga tamu dapat merasakan suasana resor bahkan sebelum melakukan reservasi.'
    },
    'atelier-sembilan': {
        year: '2024',
        monogram: 'NO.09',
        bannerClass: 'work-thumb-1',
        category: 'Digital Flagship',
        title: 'Atelier Sembilan Tea House',
        client: 'Atelier Sembilan, Bandung',
        role: 'UX Strategy & Editorial Design',
        outcome: '+85% Reservasi Sesi Cicip Teh Privat',
        serviceValue: 'Editorial Website Design',
        description:
            'Rumah teh kontemporer ini memerlukan platform yang menjelaskan filosofi penyeduhan teh daun tunggal dari Jawa Barat sekaligus memudahkan pemesanan sesi privat. Kami membangun antarmuka yang intim, hangat, dan mudah dinavigasi oleh berbagai kalangan.'
    }
};

/* ==========================================================================
   INISIALISASI UTAMA SAAT DOKUMEN SIAP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('js-enabled', 'is-loading');

    initThemeToggle();
    initPreloader();
    initCustomCursorAndTouch();
    initParallaxEffects();
    initStudioClock();
    initScrollEffects();
    initScrollReveal();
    initMetricsCounter();
    initActiveNavigation();
    initMobileMenu();
    initWorksFilter();
    initCaseStudyModal();
    initFaqAccordion();
    initCopyEmail();
    initContactForm();
});

/* ==========================================================================
   1. SAKELAR TEMA GANDA (QUIET IVORY <-> DARK LUXURY)
   ========================================================================== */
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('aruna-theme') || 'light';

    document.documentElement.setAttribute('data-theme', savedTheme);

    if (!themeToggle) return;

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('aruna-theme', nextTheme);

        showToast(
            nextTheme === 'dark'
                ? 'Suasana Dark Luxury diaktifkan.'
                : 'Suasana Quiet Ivory diaktifkan.'
        );
    });
}

/* ==========================================================================
   2. LUXURY PRELOADER & ANIMASI SVG LINE DRAW
   ========================================================================== */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('preloader-progress');
    const svgElements = prepareSvgLineDraw();

    if (!preloader) {
        document.body.classList.remove('is-loading');
        triggerSvgLineDraw(svgElements);
        return;
    }

    // Menggerakkan garis kemajuan preloader secara halus
    requestAnimationFrame(() => {
        if (progressBar) progressBar.style.width = '100%';
    });

    const finishPreloader = () => {
        preloader.classList.add('is-done');
        document.body.classList.remove('is-loading');
        triggerSvgLineDraw(svgElements);
    };

    // Tirai terangkat setelah animasi garis preloader selesai
    setTimeout(finishPreloader, 780);
}

function prepareSvgLineDraw() {
    const paths = document.querySelectorAll('#hero-svg .svg-draw');
    const prepared = [];

    paths.forEach((el) => {
        if (typeof el.getTotalLength === 'function') {
            const length = el.getTotalLength();
            el.style.strokeDasharray = `${length}`;
            el.style.strokeDashoffset = `${length}`;
            prepared.push(el);
        }
    });

    return prepared;
}

function triggerSvgLineDraw(elements) {
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.strokeDashoffset = '0';
        }, index * 160);
    });
}

/* ==========================================================================
   3. KURSOR MAGNETIK (DESKTOP) & GELOMBANG SENTUH (PONSEL)
   ========================================================================== */
function initCustomCursorAndTouch() {
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');
    const interactiveSelectors = 'a, button, .work-card, input, select, textarea';

    // Pantau pergerakan mouse untuk kursor halus dengan interpolasi (lerp)
    if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = -100;
        let mouseY = -100;
        let ringX = -100;
        let ringY = -100;

        document.addEventListener('mousemove', (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;
            document.body.classList.add('has-cursor');
            cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        });

        const animateRing = () => {
            // Mengikuti posisi kursor dengan sedikit jeda lembut (0.16)
            ringX += (mouseX - ringX) * 0.16;
            ringY += (mouseY - ringY) * 0.16;
            cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
            requestAnimationFrame(animateRing);
        };
        requestAnimationFrame(animateRing);

        document.addEventListener('mouseover', (event) => {
            if (event.target.closest(interactiveSelectors)) {
                cursorRing.classList.add('is-hovering');
            }
        });

        document.addEventListener('mouseout', (event) => {
            if (event.target.closest(interactiveSelectors)) {
                cursorRing.classList.remove('is-hovering');
            }
        });

        document.addEventListener('mousedown', () => cursorRing.classList.add('is-pressed'));
        document.addEventListener('mouseup', () => cursorRing.classList.remove('is-pressed'));
        document.addEventListener('mouseleave', () => document.body.classList.remove('has-cursor'));

        // Efek tarikan magnetik ringan pada elemen bertanda data-magnetic
        document.querySelectorAll('[data-magnetic]').forEach((el) => {
            el.addEventListener('mousemove', (event) => {
                const rect = el.getBoundingClientRect();
                const offsetX = (event.clientX - rect.left - rect.width / 2) * 0.18;
                const offsetY = (event.clientY - rect.top - rect.height / 2) * 0.18;
                el.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }

    // Gelombang sentuh keemasan untuk perangkat layar sentuh (HP & tablet)
    document.addEventListener(
        'touchstart',
        (event) => {
            const touch = event.touches[0];
            if (!touch) return;

            const ripple = document.createElement('span');
            ripple.className = 'touch-ripple';
            ripple.style.left = `${touch.clientX}px`;
            ripple.style.top = `${touch.clientY}px`;
            document.body.appendChild(ripple);

            setTimeout(() => ripple.remove(), 650);
        },
        { passive: true }
    );
}

/* ==========================================================================
   4. EFEK PARALLAX (GERAK KEDALAMAN PADA KURSOR & GULIR)
   ========================================================================== */
function initParallaxEffects() {
    const heroSection = document.querySelector('.hero');
    const heroCard = document.getElementById('hero-parallax-card');
    const parallaxLayers = document.querySelectorAll('.parallax-layer');

    // Parallax mengikuti posisi gulir di semua perangkat (desktop & ponsel)
    window.addEventListener(
        'scroll',
        () => {
            const scrollY = window.scrollY;
            parallaxLayers.forEach((layer) => {
                const speed = Number(layer.getAttribute('data-speed')) || 0.03;
                layer.style.setProperty('--py', `${scrollY * speed * 3.5}px`);
            });
        },
        { passive: true }
    );

    // Kemiringan 3D halus pada bingkai Hero saat kursor bergerak di atasnya
    if (heroSection && heroCard) {
        heroSection.addEventListener('mousemove', (event) => {
            const rect = heroSection.getBoundingClientRect();
            const normX = (event.clientX - rect.left) / rect.width - 0.5;
            const normY = (event.clientY - rect.top) / rect.height - 0.5;

            heroCard.style.setProperty('--tilt-y', `${normX * 7}deg`);
            heroCard.style.setProperty('--tilt-x', `${normY * -7}deg`);

            parallaxLayers.forEach((layer) => {
                const speed = Number(layer.getAttribute('data-speed')) || 0.03;
                layer.style.setProperty('--px', `${normX * speed * 900}px`);
            });
        });

        heroSection.addEventListener('mouseleave', () => {
            heroCard.style.setProperty('--tilt-x', '0deg');
            heroCard.style.setProperty('--tilt-y', '0deg');
        });
    }
}

/* ==========================================================================
   5. PENUNJUK WAKTU LOKAL STUDIO JAKARTA (REAL-TIME)
   ========================================================================== */
function initStudioClock() {
    const heroClock = document.getElementById('studio-clock');
    const footerClock = document.getElementById('footer-clock');
    if (!heroClock && !footerClock) return;

    const shortFormat = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });

    const fullFormat = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });

    const updateClock = () => {
        const now = new Date();
        if (heroClock) {
            heroClock.textContent = `Jakarta — ${shortFormat.format(now)} WIB`;
        }
        if (footerClock) {
            footerClock.textContent = `Waktu Studio: ${fullFormat.format(now)} WIB`;
        }
    };

    updateClock();
    setInterval(updateClock, 1000);
}

/* ==========================================================================
   6. EFEK GULIR (PROGRESS BAR, STICKY HEADER & GARIS TIMELINE)
   ========================================================================== */
function initScrollEffects() {
    const progressBar = document.getElementById('scroll-progress');
    const siteHeader = document.getElementById('site-header');
    const timelineWrapper = document.getElementById('timeline-wrapper');
    const timelineFill = document.getElementById('timeline-fill');

    const updateOnScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (progressBar) {
            progressBar.style.width = `${Math.min(progress, 100)}%`;
        }

        if (siteHeader) {
            siteHeader.classList.toggle('scrolled', scrollTop > 24);
        }

        // Mengisi garis progres timeline saat bagian Process memasuki layar
        if (timelineWrapper && timelineFill) {
            const rect = timelineWrapper.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight * 0.8) {
                timelineFill.style.width = '100%';
            }
        }
    };

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();
}

/* ==========================================================================
   7. ANIMASI MUNCUL HALUS SAAT DIGULIR (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    if (!('IntersectionObserver' in window)) {
        revealElements.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const target = entry.target;
                const delay = target.getAttribute('data-delay');
                if (delay) {
                    target.style.transitionDelay = `${delay}ms`;
                }

                target.classList.add('is-visible');
                observer.unobserve(target);
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -36px 0px'
        }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   8. ANIMASI HITUNG ANGKA METRIK (ANIMATED COUNTER)
   ========================================================================== */
function initMetricsCounter() {
    const metricsGrid = document.getElementById('metrics-grid');
    if (!metricsGrid) return;

    const metricValues = metricsGrid.querySelectorAll('.metric-value');
    let hasAnimated = false;

    const animateValue = (element) => {
        const target = Number(element.getAttribute('data-target')) || 0;
        const suffix = element.getAttribute('data-suffix') || '';
        const shouldPad = element.getAttribute('data-pad') === 'true';
        const duration = 1400;
        const startTime = performance.now();

        const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentNumber = Math.round(eased * target);
            const formatted = shouldPad && currentNumber < 10
                ? `0${currentNumber}`
                : `${currentNumber}`;

            element.textContent = `${formatted}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    };

    const metricsObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !hasAnimated) {
                    hasAnimated = true;
                    metricValues.forEach(animateValue);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.35 }
    );

    metricsObserver.observe(metricsGrid);
}

/* ==========================================================================
   9. PENANDA MENU NAVIGASI AKTIF OTOMATIS
   ========================================================================== */
function initActiveNavigation() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    if (!sections.length || !navLinks.length) return;

    const setActiveLink = (sectionId) => {
        navLinks.forEach((link) => {
            const isMatch = link.getAttribute('data-section') === sectionId;
            link.classList.toggle('active', isMatch);
        });
    };

    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveLink(entry.target.id);
                }
            });
        },
        {
            rootMargin: '-35% 0px -55% 0px',
            threshold: 0
        }
    );

    sections.forEach((section) => navObserver.observe(section));
}

/* ==========================================================================
   10. MOBILE MENU DRAWER
   ========================================================================== */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const backdrop = document.getElementById('nav-backdrop');
    const navLinks = document.querySelectorAll('.main-nav a');

    if (!menuToggle || !mainNav || !backdrop) return;

    const toggleMenu = (forceOpen) => {
        const willOpen = typeof forceOpen === 'boolean'
            ? forceOpen
            : !mainNav.classList.contains('is-open');

        mainNav.classList.toggle('is-open', willOpen);
        menuToggle.classList.toggle('is-open', willOpen);
        backdrop.classList.toggle('is-open', willOpen);
        document.body.classList.toggle('menu-open', willOpen);
        menuToggle.setAttribute('aria-expanded', String(willOpen));
    };

    menuToggle.addEventListener('click', () => toggleMenu());
    backdrop.addEventListener('click', () => toggleMenu(false));
    navLinks.forEach((link) => link.addEventListener('click', () => toggleMenu(false)));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
            toggleMenu(false);
        }
    });
}

/* ==========================================================================
   11. FILTER KATEGORI KARYA
   ========================================================================== */
function initWorksFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const workCards = document.querySelectorAll('.work-card');
    if (!filterButtons.length || !workCards.length) return;

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const selectedFilter = button.getAttribute('data-filter');

            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            workCards.forEach((card) => {
                const cardCategory = card.getAttribute('data-category');
                const shouldShow = selectedFilter === 'all' || cardCategory === selectedFilter;

                card.classList.remove('is-filtering-in');

                if (shouldShow) {
                    card.classList.remove('is-hidden');
                    card.classList.add('is-visible');
                    void card.offsetWidth;
                    card.classList.add('is-filtering-in');
                } else {
                    card.classList.add('is-hidden');
                }
            });
        });
    });
}

/* ==========================================================================
   12. MODAL STUDI KASUS INTERAKTIF
   ========================================================================== */
function initCaseStudyModal() {
    const modal = document.getElementById('case-study-modal');
    const closeBtn = document.getElementById('modal-close');
    const inquireBtn = document.getElementById('modal-inquire-btn');
    const workCards = document.querySelectorAll('.work-card');

    if (!modal || !closeBtn) return;

    const modalBanner = document.getElementById('modal-banner');
    const modalYear = document.getElementById('modal-year');
    const modalMonogram = document.getElementById('modal-monogram');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalClient = document.getElementById('modal-client');
    const modalRole = document.getElementById('modal-role');
    const modalOutcome = document.getElementById('modal-outcome');
    const modalDescription = document.getElementById('modal-description');

    let activeProjectService = '';
    let lastFocusedElement = null;

    const openModal = (projectId) => {
        const data = CASE_STUDIES[projectId];
        if (!data) return;

        lastFocusedElement = document.activeElement;
        activeProjectService = data.serviceValue;

        modalBanner.className = `modal-banner ${data.bannerClass}`;
        modalYear.textContent = data.year;
        modalMonogram.textContent = data.monogram;
        modalCategory.textContent = data.category;
        modalTitle.textContent = data.title;
        modalClient.textContent = data.client;
        modalRole.textContent = data.role;
        modalOutcome.textContent = data.outcome;
        modalDescription.textContent = data.description;

        modal.hidden = false;
        document.body.classList.add('modal-open');

        requestAnimationFrame(() => {
            modal.classList.add('is-open');
            closeBtn.focus();
        });
    };

    const closeModal = () => {
        modal.classList.remove('is-open');
        document.body.classList.remove('modal-open');

        setTimeout(() => {
            modal.hidden = true;
            if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
                lastFocusedElement.focus();
            }
        }, 300);
    };

    workCards.forEach((card) => {
        card.addEventListener('click', () => {
            openModal(card.getAttribute('data-project'));
        });
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.hidden) closeModal();
    });

    if (inquireBtn) {
        inquireBtn.addEventListener('click', () => {
            closeModal();
            const serviceSelect = document.getElementById('service');
            const contactSection = document.getElementById('contact');
            const fullNameInput = document.getElementById('full-name');

            if (serviceSelect && activeProjectService) {
                serviceSelect.value = activeProjectService;
            }
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
            setTimeout(() => {
                if (fullNameInput) fullNameInput.focus();
            }, 600);
        });
    }
}

/* ==========================================================================
   13. ACCORDION FAQ (BUKA-TUTUP PERTANYAAN UMUM)
   ========================================================================== */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach((item) => {
        const questionBtn = item.querySelector('.faq-question');
        if (!questionBtn) return;

        questionBtn.addEventListener('click', () => {
            const isAlreadyOpen = item.classList.contains('is-open');

            // Tutup semua item lain agar tampilan tetap ringkas dan elegan
            faqItems.forEach((other) => {
                other.classList.remove('is-open');
                const otherBtn = other.querySelector('.faq-question');
                if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            });

            if (!isAlreadyOpen) {
                item.classList.add('is-open');
                questionBtn.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

/* ==========================================================================
   14. SALIN ALAMAT EMAIL SATU KLIK (DUKUNG CLIPBOARD & FALLBACK HTTP LOKAL)
   ========================================================================== */
function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    const emailLink = document.getElementById('email-address');
    if (!copyBtn || !emailLink) return;

    const emailText = emailLink.textContent.trim();

    copyBtn.addEventListener('click', async () => {
        let copied = false;

        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(emailText);
                copied = true;
            } catch {
                copied = false;
            }
        }

        // Fallback agar tetap berfungsi saat dibuka lewat IP Wi-Fi lokal (HTTP non-HTTPS)
        if (!copied) {
            const tempInput = document.createElement('textarea');
            tempInput.value = emailText;
            tempInput.style.position = 'fixed';
            tempInput.style.opacity = '0';
            document.body.appendChild(tempInput);
            tempInput.select();
            try {
                copied = document.execCommand('copy');
            } catch {
                copied = false;
            }
            tempInput.remove();
        }

        if (copied) {
            copyBtn.textContent = 'Tersalin';
            copyBtn.classList.add('is-copied');
            showToast(`Email ${emailText} berhasil disalin.`);
            setTimeout(() => {
                copyBtn.textContent = 'Salin';
                copyBtn.classList.remove('is-copied');
            }, 2200);
        } else {
            showToast('Silakan salin email secara manual: ' + emailText);
        }
    });
}

/* ==========================================================================
   15. VALIDASI FORMULIR KONTAK & NOTIFIKASI TOAST
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const successBox = document.getElementById('form-success');
    const resetBtn = document.getElementById('reset-form-btn');
    const submitBtn = document.getElementById('submit-btn');

    if (!form || !successBox) return;

    const nameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const serviceSelect = document.getElementById('service');
    const messageInput = document.getElementById('message');

    const errorName = document.getElementById('error-full-name');
    const errorEmail = document.getElementById('error-email');
    const errorMessage = document.getElementById('error-message');

    const confirmName = document.getElementById('confirm-name');
    const confirmSummary = document.getElementById('confirm-summary');

    const setFieldError = (inputEl, errorEl, message) => {
        if (message) {
            inputEl.classList.add('input-invalid');
            errorEl.textContent = message;
            return false;
        }
        inputEl.classList.remove('input-invalid');
        errorEl.textContent = '';
        return true;
    };

    [
        { input: nameInput, error: errorName },
        { input: emailInput, error: errorEmail },
        { input: messageInput, error: errorMessage }
    ].forEach(({ input, error }) => {
        input.addEventListener('input', () => {
            if (input.classList.contains('input-invalid')) {
                setFieldError(input, error, '');
            }
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const messageVal = messageInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const isNameValid = setFieldError(
            nameInput,
            errorName,
            nameVal.length < 2 ? 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).' : ''
        );

        const isEmailValid = setFieldError(
            emailInput,
            errorEmail,
            !emailPattern.test(emailVal) ? 'Mohon masukkan alamat email yang valid.' : ''
        );

        const isMessageValid = setFieldError(
            messageInput,
            errorMessage,
            messageVal.length < 10 ? 'Mohon ceritakan gambaran proyek minimal 10 karakter.' : ''
        );

        if (!isNameValid || !isEmailValid || !isMessageValid) {
            showToast('Mohon periksa kembali beberapa kolom yang belum sesuai.');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Mengirim Inquiry...';

        setTimeout(() => {
            confirmName.textContent = nameVal;
            confirmSummary.textContent =
                `Permintaan konsultasi Anda untuk fokus "${serviceSelect.value}" telah dicatat. ` +
                `Balasan akan dikirimkan ke ${emailVal} dalam 1–2 hari kerja.`;

            form.hidden = true;
            successBox.hidden = false;
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Private Inquiry';

            showToast('Terima kasih! Pesan konsultasi Anda berhasil dikirim.');
        }, 500);
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            form.reset();
            form.hidden = false;
            successBox.hidden = true;
            nameInput.focus();
        });
    }
}

/* ==========================================================================
   UTILITAS: NOTIFIKASI TOAST SINGKAT
   ========================================================================== */
let toastTimeoutId = null;

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('is-visible');

    if (toastTimeoutId) {
        clearTimeout(toastTimeoutId);
    }

    toastTimeoutId = setTimeout(() => {
        toast.classList.remove('is-visible');
    }, 3600);
}
