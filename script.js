document.addEventListener("DOMContentLoaded", () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ----- Student Work dropdown (tap to open on small screens) -----
    const dropdown = document.querySelector('.dropdown');
    const trigger = document.querySelector('.dropdown-trigger');

    trigger.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!dropdown.classList.contains('show')) {
                e.preventDefault();
                dropdown.classList.add('show');
            }
        }
    });

    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target)) {
            dropdown.classList.remove('show');
        }
    });

    // ----- Reveal sections as they scroll into view -----
    const revealTargets = document.querySelectorAll(
        '.project-card, .project-editorial-block, .cad-section, .timeline-item'
    );

    if (!reduceMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

        revealTargets.forEach((el) => {
            // Anything already on screen is handled by the page's entrance animation
            if (el.getBoundingClientRect().top < window.innerHeight) return;
            el.classList.add('reveal');
            // Stagger cards that sit side by side in the gallery grid
            if (el.classList.contains('project-card')) {
                const index = [...el.parentElement.children].indexOf(el);
                el.style.transitionDelay = `${(index % 2) * 90}ms`;
            }
            observer.observe(el);
        });
    }

    // ----- Page transitions -----
    // Browsers that support cross-document view transitions handle this in CSS.
    // Everywhere else, fade the page out before following an internal link.
    const nativeTransitions = 'CSSViewTransitionRule' in window;
    if (nativeTransitions || reduceMotion) return;

    document.addEventListener('click', (e) => {
        if (e.defaultPrevented || e.button !== 0 ||
            e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        const link = e.target.closest('a[href]');
        if (!link || link.target || link.hasAttribute('download')) return;

        const url = new URL(link.href, location.href);
        if (url.origin !== location.origin) return;
        if (url.pathname === location.pathname && url.hash) return;

        e.preventDefault();
        document.documentElement.classList.add('is-leaving');
        setTimeout(() => { location.href = url.href; }, 260);
    });
});

// Coming back with the Back button can restore the faded-out page from cache
window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
        document.documentElement.classList.remove('is-leaving');
    }
});
