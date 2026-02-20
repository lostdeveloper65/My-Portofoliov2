/* ═══════════════════════════════════════════════════════════════
   e3dam Portfolio — Scripts
   Typing effect, scroll reveals, terminal animation, navigation
   ═══════════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    // ── CONFIG ──
    const TYPING_STRINGS = [
        'Flutter & Dart Clean Architecture',
        'Embedded Systems & Digital Logic',
        '3D Modeling in Blender',
        'Fedora Linux Power User',
        'Building from the kernel up.',
    ];
    const TYPING_SPEED = 60;
    const ERASING_SPEED = 30;
    const PAUSE_BEFORE_ERASE = 2000;
    const PAUSE_BEFORE_TYPE = 500;

    // ── DOM READY ──
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        initNavbar();
        initMobileNav();
        initTypingEffect();
        initScrollReveal();
        initTerminalAnimation();
        initActiveNavHighlight();
    }

    // ═══════════════════════════════════════════════
    // NAVBAR — scroll effect
    // ═══════════════════════════════════════════════
    function initNavbar() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        const onScroll = () => {
            if (window.scrollY > 60) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // ═══════════════════════════════════════════════
    // MOBILE NAV — hamburger toggle
    // ═══════════════════════════════════════════════
    function initMobileNav() {
        const toggle = document.getElementById('navToggle');
        const links = document.getElementById('navLinks');
        if (!toggle || !links) return;

        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            links.classList.toggle('open');
            document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
        });

        // Close on link click
        links.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('active');
                links.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ═══════════════════════════════════════════════
    // TYPING EFFECT — hero section
    // ═══════════════════════════════════════════════
    function initTypingEffect() {
        const el = document.getElementById('heroTyping');
        if (!el) return;

        let stringIndex = 0;
        let charIndex = 0;
        let isErasing = false;

        function type() {
            const currentString = TYPING_STRINGS[stringIndex];

            if (!isErasing) {
                el.textContent = currentString.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === currentString.length) {
                    isErasing = true;
                    setTimeout(type, PAUSE_BEFORE_ERASE);
                    return;
                }
                setTimeout(type, TYPING_SPEED);
            } else {
                el.textContent = currentString.substring(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    isErasing = false;
                    stringIndex = (stringIndex + 1) % TYPING_STRINGS.length;
                    setTimeout(type, PAUSE_BEFORE_TYPE);
                    return;
                }
                setTimeout(type, ERASING_SPEED);
            }
        }

        setTimeout(type, 1000);
    }

    // ═══════════════════════════════════════════════
    // SCROLL REVEAL — IntersectionObserver
    // ═══════════════════════════════════════════════
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal');
        if (!reveals.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        reveals.forEach(el => observer.observe(el));
    }

    // ═══════════════════════════════════════════════
    // TERMINAL ANIMATION — line-by-line reveal
    // ═══════════════════════════════════════════════
    function initTerminalAnimation() {
        const terminalBody = document.getElementById('terminalBody');
        if (!terminalBody) return;

        const lines = terminalBody.querySelectorAll('.terminal-line');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateTerminalLines(lines);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        observer.observe(terminalBody);
    }

    function animateTerminalLines(lines) {
        lines.forEach(line => {
            const delay = parseInt(line.dataset.delay, 10) || 0;
            setTimeout(() => {
                line.classList.add('visible');
            }, delay);
        });
    }

    // ═══════════════════════════════════════════════
    // ACTIVE NAV HIGHLIGHT — on scroll
    // ═══════════════════════════════════════════════
    function initActiveNavHighlight() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!sections.length || !navLinks.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        navLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${id}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            },
            {
                threshold: 0.3,
                rootMargin: '-80px 0px -50% 0px',
            }
        );

        sections.forEach(section => observer.observe(section));
    }

})();
