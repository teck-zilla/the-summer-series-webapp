(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});

    let toastTimer = null;
    let bandcampPreconnected = false;

    function showToast(message) {
        const toast = document.getElementById('toast');
        const msg = document.getElementById('toast-message');
        if (!toast || !msg) return;

        msg.textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 3200);
    }

    async function copyText(text, successMessage, fallbackMessage) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            try {
                await navigator.clipboard.writeText(text);
                showToast(successMessage);
                return;
            } catch (err) {
                // Fall back to execCommand on restricted file:// contexts
            }
        }

        const tempInput = document.createElement('input');
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
            document.execCommand('copy');
            showToast(successMessage);
        } catch (err) {
            showToast(fallbackMessage);
        }
        document.body.removeChild(tempInput);
    }

    function preconnectBandcamp() {
        if (bandcampPreconnected) return;
        bandcampPreconnected = true;

        ['https://bandcamp.com', 'https://f4.bcbits.com'].forEach((href) => {
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = href;
            link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
        });
    }

    function updateVinylUI(isPaused) {
        const vinyl = document.getElementById('hero-vinyl');
        const badgeDisc = document.getElementById('badge-disc');
        const btn = document.getElementById('spin-toggle-btn');

        if (vinyl) vinyl.classList.toggle('vinyl-paused', isPaused);
        if (badgeDisc) badgeDisc.classList.toggle('vinyl-paused', isPaused);
        if (btn) {
            btn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
            btn.textContent = isPaused ? '▶ Resume Spin' : '⏸ Pause Spin';
        }
    }

    function initFloatingBadgeObserver() {
        const badge = document.getElementById('floating-badge');
        if (!badge || typeof global.IntersectionObserver !== 'function') return;

        const targets = [
            document.getElementById('projects'),
            document.querySelector('.site-footer')
        ].filter(Boolean);

        if (!targets.length) return;

        const visibleSet = new Set();
        const observer = new global.IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    visibleSet.add(entry.target);
                } else {
                    visibleSet.delete(entry.target);
                }
            });
            badge.classList.toggle('is-hidden', visibleSet.size > 0);
        }, { threshold: 0.12 });

        targets.forEach((el) => observer.observe(el));
    }

    function buildShareUrl(projectId) {
        try {
            const url = new URL(global.location.href);
            url.searchParams.set('tape', projectId);
            url.hash = 'projects';
            return url.toString();
        } catch (err) {
            return global.location.href;
        }
    }

    function init() {
        const catalog = ns.CATALOG;
        const store = ns.createStore(catalog);
        const projectIds = Object.keys(catalog.projects);

        const yearEl = document.getElementById('year');
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());

        ns.applyVibe(store.getState().vibe);
        ns.renderTabs(catalog, store.getState());
        ns.renderShowcase(catalog, store.getState());
        ns.renderOverviewCards(catalog);
        ns.renderBioTags(catalog);
        ns.renderLinkChips(catalog);
        initFloatingBadgeObserver();

        function selectProject(id, shouldScroll, shouldSyncUrl) {
            if (!store.setProject(id)) return;
            if (shouldSyncUrl) store.syncUrl(id);
            ns.renderTabs(catalog, store.getState());
            ns.renderShowcase(catalog, store.getState());
            if (shouldScroll) {
                const projectsSection = document.getElementById('projects');
                if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
            }
        }

        function stepProject(delta) {
            const idx = projectIds.indexOf(store.getState().currentProjectId);
            const nextId = projectIds[(idx + delta + projectIds.length) % projectIds.length];
            selectProject(nextId, false, true);
        }

        // Preconnect to Bandcamp only on hover/focus of the Load Player CTA
        const showcaseEl = document.getElementById('project-showcase');
        if (showcaseEl) {
            showcaseEl.addEventListener('pointerenter', (event) => {
                if (event.target.closest('.player-load-btn')) preconnectBandcamp();
            }, true);
            showcaseEl.addEventListener('focusin', (event) => {
                if (event.target.closest('.player-load-btn')) preconnectBandcamp();
            });
        }

        // Single delegated click listener for all interactive controls
        document.addEventListener('click', (event) => {
            const target = event.target.closest('[data-action], [data-vibe]');
            if (!target) return;

            const vibeMode = target.getAttribute('data-vibe');
            if (vibeMode && target.classList.contains('vibe-btn')) {
                if (store.setVibe(vibeMode)) {
                    ns.applyVibe(vibeMode);
                    ns.renderShowcase(catalog, store.getState());
                }
                return;
            }

            const action = target.getAttribute('data-action');
            const projectId = target.getAttribute('data-project');

            switch (action) {
                case 'select-project':
                    selectProject(projectId, false, true);
                    break;
                case 'jump-project':
                    selectProject(projectId, true, true);
                    break;
                case 'prev-project':
                    stepProject(-1);
                    break;
                case 'next-project':
                    stepProject(1);
                    break;
                case 'load-player':
                    preconnectBandcamp();
                    store.unloadOtherPlayers(projectId);
                    store.markPlayerLoaded(projectId);
                    ns.renderTabs(catalog, store.getState());
                    ns.renderShowcase(catalog, store.getState());
                    showToast(`Loading Bandcamp player for ${catalog.projects[projectId].title}...`);
                    break;
                case 'unload-player':
                    store.unloadPlayer(projectId);
                    ns.renderTabs(catalog, store.getState());
                    ns.renderShowcase(catalog, store.getState());
                    showToast(`Unloaded ${catalog.projects[projectId].title} player.`);
                    break;
                case 'toggle-embed-tracks':
                    store.toggleEmbedTracklist(projectId);
                    ns.renderShowcase(catalog, store.getState());
                    break;
                case 'sync-embed-theme':
                    ns.refreshEmbedTheme(catalog, store.getState(), projectId);
                    ns.renderShowcase(catalog, store.getState());
                    showToast('Matched Bandcamp player to current vibe.');
                    break;
                case 'share-tape': {
                    const project = catalog.projects[projectId];
                    if (project) {
                        const url = buildShareUrl(projectId);
                        copyText(
                            url,
                            `Copied link to ${project.title}`,
                            `Link: ${url}`
                        );
                    }
                    break;
                }
                case 'toggle-vinyl':
                    updateVinylUI(store.toggleVinyl());
                    break;
                case 'copy-email':
                    copyText(
                        catalog.bookingEmail,
                        `Copied booking email: ${catalog.bookingEmail}`,
                        `Booking Email: ${catalog.bookingEmail}`
                    );
                    break;
                case 'placeholder': {
                    const label = target.getAttribute('data-label') || 'Link';
                    if (label === 'Merch Store' && catalog.links.merchUrl) {
                        global.open(catalog.links.merchUrl, '_blank', 'noopener,noreferrer');
                    } else {
                        if (target.tagName === 'A') event.preventDefault();
                        showToast(`Placeholder: Add your ${label} URL in src/data/catalog.js`);
                    }
                    break;
                }
                default:
                    break;
            }
        });

        // Accessible keyboard arrow navigation for project tabs
        const tablist = document.getElementById('project-tabs');
        if (tablist) {
            tablist.addEventListener('keydown', (event) => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
                const currentIdx = tabs.indexOf(document.activeElement);
                if (currentIdx === -1) return;

                event.preventDefault();
                const dir = event.key === 'ArrowRight' ? 1 : -1;
                const nextTab = tabs[(currentIdx + dir + tabs.length) % tabs.length];
                const nextId = nextTab.getAttribute('data-project');
                selectProject(nextId, false, true);
                const updatedTab = document.getElementById(`tab-${nextId}`);
                if (updatedTab) updatedTab.focus();
            });
        }
    }

    document.addEventListener('DOMContentLoaded', init);
})(window);
