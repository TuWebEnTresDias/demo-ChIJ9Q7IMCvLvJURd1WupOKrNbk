/* ═══════════════════════════════════════════════════════════════
   PIRRUKEN — Landing Page JavaScript
   Interacciones: scroll animations, menú, tabs, form→WhatsApp
   ═══════════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    // ─── DOM ELEMENTS ───
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuTabs = document.getElementById('menuTabs');
    const contactForm = document.getElementById('contactForm');
    const allLinks = document.querySelectorAll('a[href^="#"]');

    // ─── WHATSAPP NUMBER ───
    const WHATSAPP_NUMBER = '5491156573114';

    // ═══════════════════════════════════════════════════════════════
    // HEADER — Scroll Effect
    // ═══════════════════════════════════════════════════════════════
    let lastScrollY = 0;
    let ticking = false;

    function handleHeaderScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScrollY = scrollY;
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(handleHeaderScroll);
            ticking = true;
        }
    }, { passive: true });

    // ═══════════════════════════════════════════════════════════════
    // MOBILE MENU — Toggle
    // ═══════════════════════════════════════════════════════════════
    function toggleMobileMenu() {
        const isActive = mobileMenu.classList.contains('active');

        mobileMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', !isActive);
        mobileMenu.setAttribute('aria-hidden', isActive);

        // Prevent body scroll when menu is open
        document.body.style.overflow = isActive ? '' : 'hidden';

        // Stagger animation for mobile menu links
        if (!isActive) {
            const links = mobileMenu.querySelectorAll('.mobile-menu__link, .mobile-menu__cta');
            links.forEach(function (link, i) {
                link.style.transitionDelay = (0.05 + i * 0.06) + 's';
            });
        } else {
            var links = mobileMenu.querySelectorAll('.mobile-menu__link, .mobile-menu__cta');
            links.forEach(function (link) {
                link.style.transitionDelay = '0s';
            });
        }
    }

    hamburger.addEventListener('click', toggleMobileMenu);

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            if (mobileMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // ═══════════════════════════════════════════════════════════════
    // SMOOTH SCROLL — Anchor Links
    // ═══════════════════════════════════════════════════════════════
    allLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href && href.startsWith('#') && href.length > 1) {
                var target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    var headerHeight = header.offsetHeight;
                    var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ═══════════════════════════════════════════════════════════════
    // MENU TABS
    // ═══════════════════════════════════════════════════════════════
    if (menuTabs) {
        var tabButtons = menuTabs.querySelectorAll('.menu__tab');
        var panels = document.querySelectorAll('.menu__panel');

        tabButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var tabId = this.getAttribute('data-tab');

                // Update active tab button
                tabButtons.forEach(function (b) { b.classList.remove('active'); });
                this.classList.add('active');

                // Update active panel
                panels.forEach(function (panel) {
                    panel.classList.remove('active');
                    if (panel.getAttribute('data-panel') === tabId) {
                        panel.classList.add('active');

                        // Re-trigger animations for newly visible cards
                        var cards = panel.querySelectorAll('.anim-fade-up');
                        cards.forEach(function (card) {
                            card.classList.remove('visible');
                            // Force reflow
                            void card.offsetWidth;
                            // Use IntersectionObserver re-check or manual trigger
                            setTimeout(function () {
                                checkElement(card);
                            }, 50);
                        });
                    }
                });
            });
        });
    }

    // ═══════════════════════════════════════════════════════════════
    // SCROLL ANIMATIONS — Intersection Observer
    // ═══════════════════════════════════════════════════════════════
    function checkElement(el) {
        if (!el) return;
        var rect = el.getBoundingClientRect();
        var windowHeight = window.innerHeight || document.documentElement.clientHeight;

        if (rect.top <= windowHeight * 0.88) {
            el.classList.add('visible');
        }
    }

    // Initial check for elements already in viewport
    function initialCheck() {
        var elements = document.querySelectorAll('.anim-fade-up');
        elements.forEach(function (el) {
            checkElement(el);
        });
    }

    // Use Intersection Observer if available
    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -60px 0px'
        });

        document.querySelectorAll('.anim-fade-up').forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Fallback: check on scroll
        window.addEventListener('scroll', function () {
            document.querySelectorAll('.anim-fade-up:not(.visible)').forEach(function (el) {
                checkElement(el);
            });
        }, { passive: true });
    }

    // Run initial check after a short delay (for hero animations)
    setTimeout(initialCheck, 100);

    // ═══════════════════════════════════════════════════════════════
    // HERO ANIMATIONS — On Load
    // ═══════════════════════════════════════════════════════════════
    function animateHero() {
        var heroElements = document.querySelectorAll('.hero .anim-fade-up');
        heroElements.forEach(function (el, i) {
            setTimeout(function () {
                el.classList.add('visible');
            }, 300 + i * 180);
        });
    }

    // Run hero animation when page loads
    if (document.readyState === 'complete') {
        animateHero();
    } else {
        window.addEventListener('load', animateHero);
    }

    // ═══════════════════════════════════════════════════════════════
    // CONTACT FORM → WhatsApp
    // ═══════════════════════════════════════════════════════════════
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = document.getElementById('formName').value.trim();
            var phone = document.getElementById('formPhone').value.trim();
            var type = document.getElementById('formType').value;
            var message = document.getElementById('formMessage').value.trim();

            if (!name || !phone || !type) {
                // Simple validation feedback
                var inputs = contactForm.querySelectorAll('.form__input[required]');
                inputs.forEach(function (input) {
                    if (!input.value.trim()) {
                        input.style.borderColor = '#e74c3c';
                        setTimeout(function () {
                            input.style.borderColor = '';
                        }, 2000);
                    }
                });
                return;
            }

            // Map type values to readable labels
            var typeLabels = {
                'pedido': 'Hacer un pedido',
                'reserva': 'Reservar para un grupo',
                'consulta': 'Consulta general',
                'despensa': 'Quiero productos chilenos'
            };

            var typeLabel = typeLabels[type] || type;

            // Build WhatsApp message
            var whatsappMessage = 'Hola! Soy ' + name + ' 👋\n';
            whatsappMessage += 'Me comunico desde la web de Pirruken.\n\n';
            whatsappMessage += '📋 *Consulta:* ' + typeLabel + '\n';
            whatsappMessage += '📱 *Teléfono:* ' + phone + '\n';

            if (message) {
                whatsappMessage += '\n💬 *Mensaje:*\n' + message + '\n';
            }

            whatsappMessage += '\n¡Gracias!';

            // Encode for URL
            var encodedMessage = encodeURIComponent(whatsappMessage);

            // Open WhatsApp
            var whatsappURL = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodedMessage;
            window.open(whatsappURL, '_blank', 'noopener,noreferrer');

            // Reset form
            contactForm.reset();

            // Success feedback
            var submitBtn = contactForm.querySelector('button[type="submit"]');
            var originalText = submitBtn.textContent;
            submitBtn.textContent = '¡Mensaje enviado! ✓';
            submitBtn.style.background = '#25D366';
            submitBtn.style.borderColor = '#25D366';

            setTimeout(function () {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.style.borderColor = '';
            }, 3000);
        });
    }

    // ═══════════════════════════════════════════════════════════════
    // PARALLAX — Hero background (subtle)
    // ═══════════════════════════════════════════════════════════════
    var heroBg = document.querySelector('.hero__bg-img');

    if (heroBg && window.innerWidth > 768) {
        var heroSection = document.querySelector('.hero');

        window.addEventListener('scroll', function () {
            var scrollY = window.scrollY;
            var heroHeight = heroSection.offsetHeight;

            if (scrollY < heroHeight) {
                var parallaxOffset = scrollY * 0.25;
                heroBg.style.transform = 'scale(1.08) translateY(' + parallaxOffset + 'px)';
            }
        }, { passive: true });
    }

    // ═══════════════════════════════════════════════════════════════
    // ACTIVE NAV LINK — Highlight on scroll
    // ═══════════════════════════════════════════════════════════════
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.header__nav-link[href^="#"]');

    function highlightNavOnScroll() {
        var scrollY = window.scrollY + 200;

        sections.forEach(function (section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;
            var sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(function (link) {
                    link.style.color = '';
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.style.color = 'var(--orange)';
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

    // ═══════════════════════════════════════════════════════════════
    // WHATSAPP FLOAT — Show after scroll
    // ═══════════════════════════════════════════════════════════════
    var whatsappFloat = document.getElementById('whatsappFloat');

    if (whatsappFloat) {
        whatsappFloat.style.opacity = '0';
        whatsappFloat.style.transform = 'scale(0.5)';
        whatsappFloat.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';

        var whatsappShown = false;

        window.addEventListener('scroll', function () {
            if (window.scrollY > 400 && !whatsappShown) {
                whatsappFloat.style.opacity = '1';
                whatsappFloat.style.transform = 'scale(1)';
                whatsappShown = true;
            } else if (window.scrollY <= 400 && whatsappShown) {
                whatsappFloat.style.opacity = '0';
                whatsappFloat.style.transform = 'scale(0.5)';
                whatsappShown = false;
            }
        }, { passive: true });
    }

    // ═══════════════════════════════════════════════════════════════
    // KEYBOARD ACCESSIBILITY
    // ═══════════════════════════════════════════════════════════════
    document.addEventListener('keydown', function (e) {
        // Close mobile menu on Escape
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });

    // ═══════════════════════════════════════════════════════════════
    // MENU TAB KEYBOARD NAVIGATION
    // ═══════════════════════════════════════════════════════════════
    if (menuTabs) {
        var tabs = menuTabs.querySelectorAll('.menu__tab');

        tabs.forEach(function (tab, index) {
            tab.addEventListener('keydown', function (e) {
                var newIndex;

                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    newIndex = (index + 1) % tabs.length;
                    tabs[newIndex].focus();
                    tabs[newIndex].click();
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    newIndex = (index - 1 + tabs.length) % tabs.length;
                    tabs[newIndex].focus();
                    tabs[newIndex].click();
                }
            });
        });
    }

})();
