(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});

    // Cache mounted Bandcamp embed panels so switching tabs keeps audio playing
    const playerPanelCache = new Map();
    const EMBED_TIMEOUT_MS = 6000;

    function buildBandcampEmbedUrl(project, vibe, tracklistOn, catalog) {
        const bgcol = catalog.vibeThemeBg[vibe] || catalog.vibeThemeBg.golden;
        const tl = tracklistOn ? 'true' : 'false';
        return `https://bandcamp.com/EmbeddedPlayer/album=${project.bandcampAlbumId}/size=large/bgcol=${bgcol}/linkcol=${project.bandcampLinkColor}/tracklist=${tl}/transparent=true/`;
    }

    function createCoverCardNode(project) {
        const wrapper = document.createElement('div');
        wrapper.className = 'cover-player-card';
        wrapper.innerHTML = `
            <div class="cover-player-card__art">
                <button type="button" class="cover-zoom-btn" data-action="open-lightbox" data-project="${project.id}" aria-label="View full ${project.title} cover artwork">
                    <img
                        src="${project.cover}"
                        srcset="${project.coverSmall} 480w, ${project.cover} 900w"
                        sizes="(max-width: 1023px) 90vw, 38vw"
                        alt="${project.coverAlt}"
                        width="${project.coverWidth}"
                        height="${project.coverHeight}"
                        decoding="async">
                    <span class="cover-zoom-hint" aria-hidden="true">Zoom Cover</span>
                </button>
                <div class="cover-player-card__meta">
                    <span class="cover-pill">Tape ${project.number} &bull; ${project.year}</span>
                    <span class="cover-pill">${project.label}</span>
                </div>
            </div>
            <div class="cover-player-card__controls">
                <button type="button" class="player-load-btn" data-action="load-player" data-project="${project.id}">
                    <span>&#9654; Load Bandcamp Player</span>
                </button>
                <a href="${project.bandcampUrl}" target="_blank" rel="noopener noreferrer" class="player-ext-link">
                    <span>Listen on Bandcamp &#8599;</span>
                </a>
            </div>
        `;
        return wrapper;
    }

    function createPlayerEmbedNode(project, vibe, tracklistOn, catalog) {
        const embedUrl = buildBandcampEmbedUrl(project, vibe, tracklistOn, catalog);
        const frameHeight = tracklistOn ? 540 : 470;
        const shell = document.createElement('div');
        shell.className = 'embed-shell';
        shell.innerHTML = `
            <div class="embed-shell__frame" style="min-height: ${frameHeight}px;">
                <div class="embed-shell__loading">
                    <span class="embed-shell__spinner" aria-hidden="true"></span>
                    <span class="embed-shell__status-text">Loading ${project.title} player&hellip;</span>
                    <a href="${project.bandcampUrl}" target="_blank" rel="noopener noreferrer" class="embed-shell__fallback-btn" hidden>
                        Open on Bandcamp &#8599;
                    </a>
                </div>
                <iframe
                    src="${embedUrl}"
                    style="height: ${frameHeight}px;"
                    seamless
                    allow="autoplay"
                    referrerpolicy="origin"
                    title="${project.title} Bandcamp Player">
                    <a href="${project.bandcampUrl}">${project.title} by Teck-Zilla</a>
                </iframe>
            </div>
            <div class="embed-shell__footer">
                <div class="embed-shell__actions">
                    <button type="button" class="embed-shell__btn" data-action="toggle-embed-tracks" data-project="${project.id}">
                        ${tracklistOn ? 'Hide Tracks' : 'Show Tracks'}
                    </button>
                    <button type="button" class="embed-shell__btn" data-action="sync-embed-theme" data-project="${project.id}" hidden>
                        Match Theme
                    </button>
                    <button type="button" class="embed-shell__btn" data-action="unload-player" data-project="${project.id}">
                        Unload
                    </button>
                </div>
                <a href="${project.bandcampUrl}" target="_blank" rel="noopener noreferrer" class="embed-shell__link">
                    Bandcamp &#8599;
                </a>
            </div>
        `;

        const iframe = shell.querySelector('iframe');
        const loadingBox = shell.querySelector('.embed-shell__loading');
        const statusText = shell.querySelector('.embed-shell__status-text');
        const fallbackBtn = shell.querySelector('.embed-shell__fallback-btn');

        const timeoutId = global.setTimeout(() => {
            if (shell.classList.contains('is-loaded')) return;
            shell.classList.add('is-timed-out');
            if (statusText) {
                statusText.textContent = 'Player blocked or taking too long to respond.';
            }
            if (fallbackBtn) {
                fallbackBtn.hidden = false;
            }
            if (loadingBox) {
                loadingBox.setAttribute('aria-live', 'polite');
            }
        }, EMBED_TIMEOUT_MS);

        if (iframe) {
            iframe.addEventListener('load', () => {
                global.clearTimeout(timeoutId);
                shell.classList.remove('is-timed-out');
                shell.classList.add('is-loaded');
            }, { once: true });
        }

        return { shell, timeoutId };
    }

    function clearEntryTimer(entry) {
        if (entry && entry.timeoutId) {
            global.clearTimeout(entry.timeoutId);
            entry.timeoutId = null;
        }
    }

    function mountCoverCard(entry, project) {
        clearEntryTimer(entry);
        entry.panel.replaceChildren(createCoverCardNode(project));
        entry.hasEmbed = false;
        entry.vibe = null;
        entry.tracklist = false;
    }

    function mountEmbed(entry, project, state, catalog) {
        clearEntryTimer(entry);
        const tracklistOn = Boolean(state.embedTracklist[project.id]);
        const { shell, timeoutId } = createPlayerEmbedNode(project, state.vibe, tracklistOn, catalog);
        entry.panel.replaceChildren(shell);
        entry.hasEmbed = true;
        entry.vibe = state.vibe;
        entry.tracklist = tracklistOn;
        entry.timeoutId = timeoutId;
    }

    function ensureShowcaseLayout(container) {
        let playerSlot = document.getElementById('showcase-player-slot');
        let detailsSlot = document.getElementById('showcase-details-slot');

        if (!playerSlot || !detailsSlot) {
            container.innerHTML = `
                <div class="showcase-grid">
                    <div id="showcase-player-slot"></div>
                    <div id="showcase-details-slot" class="project-details"></div>
                </div>
            `;
            playerSlot = document.getElementById('showcase-player-slot');
            detailsSlot = document.getElementById('showcase-details-slot');
        }

        return { playerSlot, detailsSlot };
    }

    function syncPlayerSlot(playerSlot, project, state, catalog) {
        playerPanelCache.forEach((cached, id) => {
            if (cached.hasEmbed && !state.loadedPlayers[id]) {
                mountCoverCard(cached, catalog.projects[id]);
            }
        });

        let entry = playerPanelCache.get(project.id);
        if (!entry) {
            const panel = document.createElement('div');
            panel.dataset.playerPanel = project.id;
            playerSlot.appendChild(panel);
            entry = { panel, hasEmbed: false, vibe: null, tracklist: false, timeoutId: null };
            playerPanelCache.set(project.id, entry);
            mountCoverCard(entry, project);
        }

        const shouldHaveEmbed = Boolean(state.loadedPlayers[project.id]);
        const wantTracklist = Boolean(state.embedTracklist[project.id]);

        if (shouldHaveEmbed && (!entry.hasEmbed || entry.tracklist !== wantTracklist)) {
            mountEmbed(entry, project, state, catalog);
        }

        if (entry.hasEmbed) {
            const themeBtn = entry.panel.querySelector('[data-action="sync-embed-theme"]');
            if (themeBtn) {
                themeBtn.hidden = entry.vibe === state.vibe;
            }
        }

        playerPanelCache.forEach((cached, id) => {
            cached.panel.hidden = id !== project.id;
        });
    }

    ns.refreshEmbedTheme = function refreshEmbedTheme(catalog, state, projectId) {
        const entry = playerPanelCache.get(projectId);
        const project = catalog.projects[projectId];
        if (!entry || !project || !state.loadedPlayers[projectId]) return;
        mountEmbed(entry, project, state, catalog);
    };

    ns.syncTurntableState = function syncTurntableState(state) {
        const anyLoaded = Object.values(state.loadedPlayers).some(Boolean);
        const vinyl = document.getElementById('hero-vinyl');
        const badgeDisc = document.getElementById('badge-disc');
        if (vinyl) vinyl.classList.toggle('is-player-active', anyLoaded);
        if (badgeDisc) badgeDisc.classList.toggle('is-player-active', anyLoaded);
    };

    function getProjectsBySeries(catalog, seriesId) {
        return Object.values(catalog.projects).filter((p) => p.series === seriesId);
    }

    ns.renderHeroPips = function renderHeroPips(catalog, activeId) {
        const pips = document.getElementById('hero-sleeve-pips');
        if (!pips) return;

        const activeProject = catalog.projects[activeId];
        const activeSeries = activeProject ? activeProject.series : 'summer';
        pips.innerHTML = getProjectsBySeries(catalog, activeSeries)
            .map((p) => {
                const active = p.id === activeId;
                return `
                    <button
                        type="button"
                        class="sleeve-pip"
                        data-action="select-project"
                        data-project="${p.id}"
                        aria-pressed="${active ? 'true' : 'false'}"
                        title="Preview ${p.title}">
                        ${p.number}
                    </button>
                `;
            })
            .join('');
    };

    ns.renderTabs = function renderTabs(catalog, state) {
        const activeId = state.currentProjectId;
        const activeProject = catalog.projects[activeId];
        const activeSeries = activeProject ? activeProject.series : 'summer';

        document.querySelectorAll('#series-switcher .series-btn').forEach((btn) => {
            const matches = btn.getAttribute('data-series') === activeSeries;
            btn.setAttribute('aria-pressed', matches ? 'true' : 'false');
        });

        const tablist = document.getElementById('project-tabs');
        if (!tablist) return;

        tablist.innerHTML = getProjectsBySeries(catalog, activeSeries)
            .map((p) => {
                const isActive = p.id === activeId;
                const isLoaded = Boolean(state.loadedPlayers[p.id]);
                const yearHtml = p.year
                    ? ` <span class="tab-btn__year">(${p.year})</span>`
                    : '';
                return `
                    <button
                        type="button"
                        role="tab"
                        id="tab-${p.id}"
                        class="tab-btn"
                        aria-selected="${isActive ? 'true' : 'false'}"
                        aria-controls="project-showcase"
                        tabindex="${isActive ? '0' : '-1'}"
                        data-loaded="${isLoaded ? 'true' : 'false'}"
                        data-action="select-project"
                        data-project="${p.id}">
                        <span class="tab-btn__dot" aria-hidden="true"></span>
                        <span>${p.number}. ${p.shortTitle}${yearHtml}</span>
                    </button>
                `;
            })
            .join('');
    };

    ns.renderShowcase = function renderShowcase(catalog, state, store) {
        const project = catalog.projects[state.currentProjectId];
        const container = document.getElementById('project-showcase');
        if (!project || !container) return;

        const { playerSlot, detailsSlot } = ensureShowcaseLayout(container);
        syncPlayerSlot(playerSlot, project, state, catalog);

        const moodsHtml = (project.moods || [])
            .map((m) => `<span class="liner-pill">${m}</span>`)
            .join('');

        const favCount = Object.keys(state.favorites || {}).length;
        const tracksHtml = project.tracks
            .map((track, idx) => {
                const isFav = store ? store.isFavorite(project.id, idx) : false;
                const isPick = Boolean(
                    state.highlightedTrack &&
                    state.highlightedTrack.projectId === project.id &&
                    state.highlightedTrack.trackIdx === idx
                );
                return `
                    <li class="tracklist__item${isPick ? ' is-crate-pick' : ''}" data-track-row="${project.id}:${idx}">
                        <span class="tracklist__num">${String(idx + 1).padStart(2, '0')}</span>
                        <span class="tracklist__name">${track}</span>
                        <button
                            type="button"
                            class="track-fav-btn${isFav ? ' is-favorite' : ''}"
                            data-action="toggle-favorite"
                            data-project="${project.id}"
                            data-track-idx="${idx}"
                            aria-pressed="${isFav ? 'true' : 'false'}"
                            aria-label="${isFav ? 'Remove' : 'Save'} ${track} from favorites"
                            title="${isFav ? 'Saved beat' : 'Pin favorite beat'}">
                            ${isFav ? '&#9829;' : '&#9825;'}
                        </button>
                    </li>
                `;
            })
            .join('');

        detailsSlot.innerHTML = `
            <div>
                <div class="meta-pills">
                    <span class="meta-pill meta-pill--accent">${project.releaseDate || project.year}</span>
                    <span class="meta-pill">${project.format}</span>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-label">${project.credits || `Released via ${project.label}`}</p>
            </div>
            <p class="project-synopsis">${project.synopsis}</p>
            <div class="liner-notes" aria-label="Release mood tags">${moodsHtml}</div>
            <div class="tracklist-box">
                <div class="tracklist-box__head">
                    <h4 class="tracklist-box__title">${project.tracklistTitle}</h4>
                    <div class="tracklist-box__meta">
                        <button
                            type="button"
                            class="tracklist-picks-btn"
                            data-action="copy-favorites"
                            ${favCount === 0 ? 'hidden' : ''}>
                            Copy Picks (${favCount})
                        </button>
                        <span class="tracklist-box__count">${project.tracks.length} tracks</span>
                    </div>
                </div>
                <ul class="tracklist">${tracksHtml}</ul>
            </div>
            <div class="showcase-nav">
                <div class="showcase-nav__steps">
                    <button type="button" class="showcase-nav__btn" data-action="prev-project">
                        &#8592; Prev Tape
                    </button>
                    <button type="button" class="showcase-nav__btn" data-action="next-project">
                        Next Tape &#8594;
                    </button>
                    <button type="button" class="showcase-nav__btn showcase-nav__btn--dig" data-action="crate-dig">
                        &#127922; Crate Dig
                    </button>
                </div>
                <button type="button" class="showcase-nav__btn showcase-nav__btn--share" data-action="share-tape" data-project="${project.id}">
                    Share Tape Link
                </button>
            </div>
        `;

        // Sync hero sleeve, quick-flip pips & floating badge with selected tape
        const heroCover = document.getElementById('hero-cover-img');
        const heroTag = document.getElementById('hero-cover-tag');
        const heroSleeveBtn = document.getElementById('hero-sleeve-btn');
        if (heroCover) {
            heroCover.src = project.cover;
            heroCover.srcset = `${project.coverSmall} 480w, ${project.cover} 900w`;
            heroCover.alt = project.coverAlt;
        }
        if (heroTag) {
            heroTag.textContent = `${project.number} • ${project.shortTitle}`;
        }
        if (heroSleeveBtn) {
            heroSleeveBtn.setAttribute('data-project', project.id);
        }

        ns.renderHeroPips(catalog, project.id);

        const badgeTitle = document.getElementById('badge-title');
        const badgeCover = document.getElementById('badge-cover-img');
        if (badgeTitle) {
            badgeTitle.textContent = `${project.title} (${project.year})`;
        }
        if (badgeCover) {
            badgeCover.src = project.coverSmall || project.cover;
            badgeCover.alt = '';
        }

        ns.syncTurntableState(state);
    };

    function renderTrilogyGrid(containerId, projects, showReleaseDate) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = projects
            .map((p) => `
                <article class="trilogy-card cassette-shadow">
                    <div class="trilogy-card__cover">
                        <img
                            src="${p.cover}"
                            srcset="${p.coverSmall} 480w, ${p.cover} 900w"
                            sizes="(max-width: 767px) 92vw, 31vw"
                            alt="${p.coverAlt}"
                            width="${p.coverWidth}"
                            height="${p.coverHeight}"
                            loading="lazy"
                            decoding="async">
                    </div>
                    <div class="trilogy-card__body">
                        <div>
                            <div class="trilogy-card__meta">
                                <span>Vol. ${p.number}</span>
                                <span>${showReleaseDate ? (p.releaseDate || p.year) : p.year}</span>
                            </div>
                            <h3 class="trilogy-card__title">${p.title}</h3>
                            <p class="trilogy-card__synopsis">${p.synopsis}</p>
                        </div>
                        <button type="button" class="trilogy-card__cta" data-action="jump-project" data-project="${p.id}">
                            <span>Load in Showcase</span>
                            <span class="trilogy-card__cta-arrow" aria-hidden="true">&#8594;</span>
                        </button>
                    </div>
                </article>
            `)
            .join('');
    }

    ns.renderOverviewCards = function renderOverviewCards(catalog) {
        renderTrilogyGrid('overview-cards', getProjectsBySeries(catalog, 'summer'), false);
    };

    ns.renderSoulTrilogyCards = function renderSoulTrilogyCards(catalog) {
        renderTrilogyGrid('soul-cards', getProjectsBySeries(catalog, 'soul'), true);
    };

    ns.renderBioTags = function renderBioTags(catalog) {
        const container = document.getElementById('bio-tags');
        if (!container) return;
        container.innerHTML = catalog.bioTags
            .map((tag) => `<span class="tag-pill">${tag}</span>`)
            .join('');
    };

    ns.renderBioPortrait = function renderBioPortrait(catalog, state) {
        const portraits = catalog.portraits || [];
        const active = portraits.find((p) => p.id === state.portraitId) || portraits[0];
        if (!active) return;

        const img = document.getElementById('bio-portrait-img');
        if (img) {
            img.src = active.src;
            img.alt = active.alt;
        }

        const switcher = document.getElementById('bio-portrait-switcher');
        if (switcher) {
            switcher.innerHTML = portraits
                .map((p) => `
                    <button
                        type="button"
                        class="portrait-chip"
                        data-action="select-portrait"
                        data-portrait="${p.id}"
                        aria-pressed="${p.id === active.id ? 'true' : 'false'}">
                        ${p.label}
                    </button>
                `)
                .join('');
        }
    };

    ns.renderTeamCredits = function renderTeamCredits(catalog) {
        const container = document.getElementById('team-strip');
        const mag = catalog.magazine;
        if (!container || !mag) return;

        container.innerHTML = `
            <button
                type="button"
                class="zine-launch-card cassette-shadow"
                data-action="open-magazine"
                aria-label="Open Meet the Team Flip Magazine">
                <div class="zine-launch-card__cover">
                    <span class="zine-launch-card__pages" aria-hidden="true"></span>
                    <img
                        src="${mag.frontCover}"
                        alt="${mag.title} Front Cover"
                        width="720"
                        height="720"
                        loading="lazy"
                        decoding="async">
                </div>
                <div class="zine-launch-card__body">
                    <span class="meta-pill meta-pill--accent">${mag.issue}</span>
                    <h4 class="zine-launch-card__title">${mag.title}</h4>
                    <p class="zine-launch-card__desc">
                        Flip through all ${mag.pages.length} pages—from the front cover and liner notes to Teck-Zilla, Yemoja, XYZ, Ash, Keisha, and the July 31, 2024 release back cover.
                    </p>
                    <span class="zine-launch-card__cta">
                        <span>Open Flip Magazine</span>
                        <span aria-hidden="true">&#8594;</span>
                    </span>
                </div>
            </button>
        `;
    };

    ns.renderGemsCarousel = function renderGemsCarousel(catalog, state) {
        const gems = catalog.gems || [];
        if (!gems.length) return;
        const gem = gems[state.gemIdx] || gems[0];

        const catEl = document.getElementById('gem-category');
        const textEl = document.getElementById('gem-text');
        const attrEl = document.getElementById('gem-attribution');
        const countEl = document.getElementById('gem-counter');

        if (catEl) catEl.textContent = gem.category;
        if (textEl) textEl.textContent = gem.text;
        if (attrEl) attrEl.textContent = `— ${gem.attribution}`;
        if (countEl) countEl.textContent = `${state.gemIdx + 1} / ${gems.length}`;
    };

    ns.renderLinkChips = function renderLinkChips(catalog) {
        const renderChips = (items) =>
            items
                .map((item) => {
                    if (item.live && item.url) {
                        return `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="chip-link chip-link--live">${item.label} &#8599;</a>`;
                    }
                    return `<button type="button" class="chip-link" data-action="placeholder" data-label="${item.label}">${item.label}</button>`;
                })
                .join('');

        const merchEl = document.getElementById('merch-store-link');
        if (merchEl && catalog.links.merchUrl) {
            merchEl.href = catalog.links.merchUrl;
        }

        const streamingEl = document.getElementById('streaming-chips');
        const socialsEl = document.getElementById('socials-chips');
        if (streamingEl) streamingEl.innerHTML = renderChips(catalog.links.streaming);
        if (socialsEl) socialsEl.innerHTML = renderChips(catalog.links.socials);
    };

    function showLightbox(opts) {
        const dialog = document.getElementById('cover-lightbox');
        if (!dialog) return;

        const img = document.getElementById('lightbox-img');
        const title = document.getElementById('lightbox-title');
        const meta = document.getElementById('lightbox-meta');
        const link = document.getElementById('lightbox-bandcamp');

        if (img) {
            img.src = opts.src;
            img.alt = opts.alt || '';
        }
        if (title) title.textContent = opts.title;
        if (meta) meta.textContent = opts.meta;
        if (link) {
            link.hidden = Boolean(opts.hideLink);
            if (opts.href) link.href = opts.href;
        }

        if (typeof dialog.showModal === 'function') {
            if (!dialog.open) dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }
    }

    ns.openCoverLightbox = function openCoverLightbox(project) {
        if (!project) return;
        showLightbox({
            src: project.cover,
            alt: project.coverAlt,
            title: `${project.title} (${project.year})`,
            meta: project.credits || project.label,
            href: project.bandcampUrl,
            hideLink: false
        });
    };

    ns.applyVibe = function applyVibe(mode) {
        document.body.setAttribute('data-vibe', mode);
        document.querySelectorAll('.vibe-btn').forEach((btn) => {
            const active = btn.getAttribute('data-vibe') === mode;
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    };
})(window);
