(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});

    let toastTimer = null;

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

    async function copyBookingEmail(email) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            try {
                await navigator.clipboard.writeText(email);
                showToast(`Copied booking email: ${email}`);
                return;
            } catch (err) {
                // Fall back to execCommand on restricted file:// contexts
            }
        }

        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
            document.execCommand('copy');
            showToast(`Copied booking email: ${email}`);
        } catch (err) {
            showToast(`Booking Email: ${email}`);
        }
        document.body.removeChild(tempInput);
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

    function init() {
        const catalog = ns.CATALOG;
        const store = ns.createStore(catalog);

        const yearEl = document.getElementById('year');
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());

        ns.applyVibe(store.getState().vibe);
        ns.renderTabs(catalog, store.getState().currentProjectId);
        ns.renderShowcase(catalog, store.getState());
        ns.renderOverviewCards(catalog);
        ns.renderBioTags(catalog);
        ns.renderLinkChips(catalog);

        function selectProject(id, shouldScroll) {
            if (!store.setProject(id)) return;
            ns.renderTabs(catalog, id);
            ns.renderShowcase(catalog, store.getState());
            if (shouldScroll) {
                const projectsSection = document.getElementById('projects');
                if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
            }
        }

        // Single delegated click listener for all interactive controls
        document.addEventListener('click', (event) => {
            const target = event.target.closest('[data-action], [data-vibe]');
            if (!target) return;

            const vibeMode = target.getAttribute('data-vibe');
            if (vibeMode && target.classList.contains('vibe-btn')) {
                if (store.setVibe(vibeMode)) {
                    ns.applyVibe(vibeMode);
                }
                return;
            }

            const action = target.getAttribute('data-action');
            const projectId = target.getAttribute('data-project');

            switch (action) {
                case 'select-project':
                    selectProject(projectId, false);
                    break;
                case 'jump-project':
                    selectProject(projectId, true);
                    break;
                case 'load-player':
                    store.markPlayerLoaded(projectId);
                    ns.renderShowcase(catalog, store.getState());
                    showToast(`Loading Bandcamp player for ${catalog.projects[projectId].title}...`);
                    break;
                case 'toggle-vinyl':
                    updateVinylUI(store.toggleVinyl());
                    break;
                case 'copy-email':
                    copyBookingEmail(catalog.bookingEmail);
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
                selectProject(nextId, false);
                const updatedTab = document.getElementById(`tab-${nextId}`);
                if (updatedTab) updatedTab.focus();
            });
        }
    }

    document.addEventListener('DOMContentLoaded', init);
})(window);
