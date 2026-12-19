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

    function prefersReducedMotion() {
        return Boolean(
            global.matchMedia &&
            global.matchMedia('(prefers-reduced-motion: reduce)').matches
        );
    }

    function runWithViewTransition(updateFn) {
        if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
            document.startViewTransition(updateFn);
        } else {
            updateFn();
        }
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

    function updateCrackleUI(isOn) {
        const btn = document.getElementById('crackle-toggle-btn');
        if (btn) {
            btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
            btn.textContent = isOn ? '🔊 Crackle On' : '🔊 Crackle';
        }
    }

    function toggleCrackle(store) {
        if (!ns.vinylAudio || !ns.vinylAudio.isSupported()) {
            showToast('Web Audio is unavailable in this browser.');
            return;
        }
        const nextState = !store.getState().crackleOn;
        if (nextState) {
            ns.vinylAudio.start();
            store.setCrackle(true);
            showToast('Analog vinyl crackle enabled.');
        } else {
            ns.vinylAudio.stop();
            store.setCrackle(false);
            showToast('Vinyl crackle muted.');
        }
        updateCrackleUI(store.getState().crackleOn);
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

    function initNavScrollSpy() {
        const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
        if (!navLinks.length || typeof global.IntersectionObserver !== 'function') return;

        const sections = navLinks
            .map((link) => {
                const id = link.getAttribute('href').replace(/^#/, '');
                return { link, el: document.getElementById(id) };
            })
            .filter((item) => item.el);

        const observer = new global.IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                sections.forEach(({ link, el }) => {
                    const active = el === entry.target;
                    link.classList.toggle('is-active', active);
                    if (active) {
                        link.setAttribute('aria-current', 'location');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
            });
        }, { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 });

        sections.forEach(({ el }) => observer.observe(el));
    }

    function initCoverTilt() {
        if (
            prefersReducedMotion() ||
            !global.matchMedia ||
            !global.matchMedia('(hover: hover) and (pointer: fine)').matches
        ) {
            return;
        }

        let rafId = null;
        document.addEventListener('pointermove', (event) => {
            const card = event.target.closest('.hero-sleeve, .trilogy-card__cover');
            if (!card) return;

            const rect = card.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width - 0.5;
            const py = (event.clientY - rect.top) / rect.height - 0.5;

            if (rafId) global.cancelAnimationFrame(rafId);
            rafId = global.requestAnimationFrame(() => {
                card.style.setProperty('--tilt-x', `${(-py * 6).toFixed(2)}deg`);
                card.style.setProperty('--tilt-y', `${(px * 6).toFixed(2)}deg`);
            });
        });

        document.addEventListener('pointerout', (event) => {
            const card = event.target.closest('.hero-sleeve, .trilogy-card__cover');
            if (!card || card.contains(event.relatedTarget)) return;
            card.style.removeProperty('--tilt-x');
            card.style.removeProperty('--tilt-y');
        });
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

    async function shareTape(project) {
        const url = buildShareUrl(project.id);
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `${project.title} — Teck-Zilla | The Summer Series`,
                    text: `Listen to ${project.title} (${project.year}) by Teck-Zilla.`,
                    url
                });
                return;
            } catch (err) {
                if (err && err.name === 'AbortError') return;
            }
        }
        copyText(url, `Copied link to ${project.title}`, `Link: ${url}`);
    }

    function closeDialog(el) {
        const dialog = el ? el.closest('dialog') : document.querySelector('dialog[open]');
        if (!dialog) return;
        if (typeof dialog.close === 'function') {
            dialog.close();
        } else {
            dialog.removeAttribute('open');
        }
    }

    function toggleShortcutsDialog() {
        const dialog = document.getElementById('shortcuts-dialog');
        if (!dialog) return;
        if (dialog.open) {
            closeDialog(dialog);
        } else if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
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
        ns.renderShowcase(catalog, store.getState(), store);
        ns.renderOverviewCards(catalog);
        ns.renderSoulTrilogyCards(catalog);
        ns.renderBioTags(catalog);
        ns.renderBioPortrait(catalog, store.getState());
        ns.renderTeamCredits(catalog);
        ns.renderGemsCarousel(catalog, store.getState());
        ns.renderLinkChips(catalog);
        if (ns.cards) ns.cards.init(catalog);
        if (ns.magazine) ns.magazine.init(catalog);
        initFloatingBadgeObserver();
        initNavScrollSpy();
        initCoverTilt();

        function selectProject(id, shouldScroll, shouldSyncUrl, animate) {
            if (!store.setProject(id)) return;
            if (shouldSyncUrl) store.syncUrl(id);

            const applyUpdate = () => {
                ns.renderTabs(catalog, store.getState());
                ns.renderShowcase(catalog, store.getState(), store);
            };

            if (animate) {
                runWithViewTransition(applyUpdate);
            } else {
                applyUpdate();
            }

            if (shouldScroll) {
                const projectsSection = document.getElementById('projects');
                if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
            }
        }

        function stepProject(delta) {
            store.clearHighlightedTrack();
            const idx = projectIds.indexOf(store.getState().currentProjectId);
            const nextId = projectIds[(idx + delta + projectIds.length) % projectIds.length];
            selectProject(nextId, false, true, true);
        }

        function runCrateDig() {
            const pool = [];
            projectIds.forEach((pid) => {
                catalog.projects[pid].tracks.forEach((track, trackIdx) => {
                    pool.push({ pid, trackIdx, track });
                });
            });
            const prev = store.getState().highlightedTrack;
            const filtered = prev
                ? pool.filter((item) => !(item.pid === prev.projectId && item.trackIdx === prev.trackIdx))
                : pool;
            const pick = filtered[Math.floor(Math.random() * filtered.length)];
            if (!pick) return;

            store.setHighlightedTrack(pick.pid, pick.trackIdx);
            selectProject(pick.pid, true, true, true);
            showToast(`Crate Dig: "${pick.track}" (${catalog.projects[pick.pid].shortTitle})`);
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

        // Close mobile menu when a link inside it is selected
        document.querySelectorAll('.mobile-nav a').forEach((link) => {
            link.addEventListener('click', () => {
                const details = link.closest('details');
                if (details) details.open = false;
            });
        });

        // Close <dialog> when clicking the backdrop area outside .modal-dialog__card
        document.querySelectorAll('dialog.modal-dialog').forEach((dialog) => {
            dialog.addEventListener('click', (event) => {
                if (event.target === dialog) closeDialog(dialog);
            });
        });

        // Single delegated click listener for all interactive controls
        document.addEventListener('click', (event) => {
            const target = event.target.closest('[data-action], [data-vibe]');
            if (!target) return;

            const vibeMode = target.getAttribute('data-vibe');
            if (vibeMode && target.classList.contains('vibe-btn')) {
                if (store.setVibe(vibeMode)) {
                    ns.applyVibe(vibeMode);
                    ns.renderShowcase(catalog, store.getState(), store);
                    ns.renderBioPortrait(catalog, store.getState());
                }
                return;
            }

            const action = target.getAttribute('data-action');
            const projectId = target.getAttribute('data-project');

            switch (action) {
                case 'switch-series': {
                    const seriesId = target.getAttribute('data-series');
                    const firstInSeries = Object.values(catalog.projects).find((p) => p.series === seriesId);
                    if (firstInSeries) {
                        store.clearHighlightedTrack();
                        selectProject(firstInSeries.id, false, true, true);
                    }
                    break;
                }
                case 'select-project':
                    store.clearHighlightedTrack();
                    selectProject(projectId, false, true, true);
                    break;
                case 'jump-project':
                    store.clearHighlightedTrack();
                    selectProject(projectId, true, true, true);
                    break;
                case 'prev-project':
                    stepProject(-1);
                    break;
                case 'next-project':
                    stepProject(1);
                    break;
                case 'crate-dig':
                    runCrateDig();
                    break;
                case 'load-player':
                    preconnectBandcamp();
                    store.unloadOtherPlayers(projectId);
                    store.markPlayerLoaded(projectId);
                    ns.renderTabs(catalog, store.getState());
                    ns.renderShowcase(catalog, store.getState(), store);
                    showToast(`Loading Bandcamp player for ${catalog.projects[projectId].title}...`);
                    break;
                case 'unload-player':
                    store.unloadPlayer(projectId);
                    ns.renderTabs(catalog, store.getState());
                    ns.renderShowcase(catalog, store.getState(), store);
                    showToast(`Unloaded ${catalog.projects[projectId].title} player.`);
                    break;
                case 'toggle-embed-tracks':
                    store.toggleEmbedTracklist(projectId);
                    ns.renderShowcase(catalog, store.getState(), store);
                    break;
                case 'sync-embed-theme':
                    ns.refreshEmbedTheme(catalog, store.getState(), projectId);
                    ns.renderShowcase(catalog, store.getState(), store);
                    showToast('Matched Bandcamp player to current vibe.');
                    break;
                case 'toggle-favorite': {
                    const trackIdx = Number(target.getAttribute('data-track-idx'));
                    const added = store.toggleFavorite(projectId, trackIdx);
                    ns.renderShowcase(catalog, store.getState(), store);
                    const trackName = catalog.projects[projectId].tracks[trackIdx];
                    showToast(added ? `Saved beat: ${trackName}` : `Removed: ${trackName}`);
                    break;
                }
                case 'copy-favorites': {
                    const picks = store.getFavoriteSummary();
                    if (!picks.length) {
                        showToast('Pin a track first to copy your picks.');
                        break;
                    }
                    const text = `Teck-Zilla Summer Series Picks:\n- ${picks.join('\n- ')}`;
                    copyText(text, `Copied ${picks.length} favorite beat(s)`, text);
                    break;
                }
                case 'share-tape': {
                    const project = catalog.projects[projectId];
                    if (project) shareTape(project);
                    break;
                }
                case 'toggle-vinyl':
                    updateVinylUI(store.toggleVinyl());
                    break;
                case 'toggle-crackle':
                    toggleCrackle(store);
                    break;
                case 'open-lightbox':
                    ns.openCoverLightbox(catalog.projects[projectId || store.getState().currentProjectId]);
                    break;
                case 'open-magazine':
                    if (ns.magazine) ns.magazine.open(catalog);
                    break;
                case 'mag-prev':
                    if (ns.magazine) ns.magazine.step(-1, catalog);
                    break;
                case 'mag-next':
                    if (ns.magazine) ns.magazine.step(1, catalog);
                    break;
                case 'mag-step':
                    if (ns.magazine) ns.magazine.goToStep(Number(target.getAttribute('data-step')), catalog);
                    break;
                case 'select-portrait': {
                    const portraitId = target.getAttribute('data-portrait');
                    if (store.setPortrait(portraitId)) {
                        ns.renderBioPortrait(catalog, store.getState());
                    }
                    break;
                }
                case 'prev-gem':
                    store.stepGem(-1);
                    ns.renderGemsCarousel(catalog, store.getState());
                    break;
                case 'next-gem':
                    store.stepGem(1);
                    ns.renderGemsCarousel(catalog, store.getState());
                    break;
                case 'shuffle-gem':
                    store.shuffleGem();
                    ns.renderGemsCarousel(catalog, store.getState());
                    break;
                case 'draw-persona':
                    if (ns.cards) {
                        const card = ns.cards.drawPersona(catalog);
                        if (card) showToast(`Drew ${card.title} (${card.number}/12)`);
                    }
                    break;
                case 'open-match-game':
                    if (ns.cards) ns.cards.startMatchGame(catalog);
                    break;
                case 'flip-match-card':
                    if (ns.cards) {
                        const idx = Number(target.getAttribute('data-index'));
                        ns.cards.flipCard(idx, catalog, (moves, isNewBest) => {
                            showToast(isNewBest ? `New Best! Matched all pairs in ${moves} moves.` : `Matched all pairs in ${moves} moves!`);
                        });
                    }
                    break;
                case 'open-shortcuts':
                    toggleShortcutsDialog();
                    break;
                case 'close-dialog':
                    closeDialog(target);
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
                store.clearHighlightedTrack();
                selectProject(nextId, false, true, true);
                const updatedTab = document.getElementById(`tab-${nextId}`);
                if (updatedTab) updatedTab.focus();
            });
        }

        // Global single-key shortcuts
        document.addEventListener('keydown', (event) => {
            if (event.metaKey || event.ctrlKey || event.altKey) return;
            const active = document.activeElement;
            if (active && (active.matches('input, textarea, select') || active.isContentEditable)) {
                return;
            }

            if (event.key === '?') {
                event.preventDefault();
                toggleShortcutsDialog();
                return;
            }

            const magDialog = document.getElementById('magazine-dialog');
            if (magDialog && magDialog.open) {
                if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    if (ns.magazine) ns.magazine.step(1, catalog);
                } else if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    if (ns.magazine) ns.magazine.step(-1, catalog);
                }
                return;
            }

            if (document.querySelector('dialog[open]')) return;

            if (event.key === '1' || event.key === '2' || event.key === '3') {
                const currentProject = catalog.projects[store.getState().currentProjectId];
                const activeSeries = currentProject ? currentProject.series : 'summer';
                const seriesProjects = Object.values(catalog.projects).filter((p) => p.series === activeSeries);
                const targetProject = seriesProjects[Number(event.key) - 1];
                if (targetProject) {
                    store.clearHighlightedTrack();
                    selectProject(targetProject.id, false, true, true);
                }
                return;
            }

            switch (event.key.toLowerCase()) {
                case 'v': {
                    const nextVibe = store.cycleVibe();
                    ns.applyVibe(nextVibe);
                    ns.renderShowcase(catalog, store.getState(), store);
                    ns.renderBioPortrait(catalog, store.getState());
                    showToast(`Vibe: ${nextVibe}`);
                    break;
                }
                case 'r':
                    updateVinylUI(store.toggleVinyl());
                    break;
                case 'c':
                    toggleCrackle(store);
                    break;
                case 'd':
                    runCrateDig();
                    break;
                default:
                    break;
            }
        });
    }

    document.addEventListener('DOMContentLoaded', init);
})(window);
