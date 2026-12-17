(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});

    // Cache mounted Bandcamp embed panels so switching tabs keeps audio playing
    const playerPanelCache = new Map();

    function buildBandcampEmbedUrl(project, vibe, catalog) {
        const bgcol = catalog.vibeThemeBg[vibe] || catalog.vibeThemeBg.golden;
        return `https://bandcamp.com/EmbeddedPlayer/album=${project.bandcampAlbumId}/size=large/bgcol=${bgcol}/linkcol=${project.bandcampLinkColor}/tracklist=false/transparent=true/`;
    }

    function createCoverCardNode(project) {
        const wrapper = document.createElement('div');
        wrapper.className = 'cover-player-card';
        wrapper.innerHTML = `
            <div class="cover-player-card__art">
                <img
                    src="${project.cover}"
                    alt="${project.coverAlt}"
                    width="${project.coverWidth}"
                    height="${project.coverHeight}"
                    decoding="async">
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

    function createPlayerEmbedNode(project, vibe, catalog) {
        const embedUrl = buildBandcampEmbedUrl(project, vibe, catalog);
        const shell = document.createElement('div');
        shell.className = 'embed-shell';
        shell.innerHTML = `
            <div class="embed-shell__frame">
                <div class="embed-shell__loading" aria-hidden="true">
                    <span class="embed-shell__spinner"></span>
                    <span>Loading ${project.title} player&hellip;</span>
                </div>
                <iframe
                    src="${embedUrl}"
                    seamless
                    allow="autoplay"
                    title="${project.title} Bandcamp Player">
                    <a href="${project.bandcampUrl}">${project.title} by Teck-Zilla</a>
                </iframe>
            </div>
            <div class="embed-shell__footer">
                <span class="embed-shell__label">Embedded Bandcamp Player</span>
                <a href="${project.bandcampUrl}" target="_blank" rel="noopener noreferrer" class="embed-shell__link">
                    Open on Bandcamp &#8599;
                </a>
            </div>
        `;

        const iframe = shell.querySelector('iframe');
        if (iframe) {
            iframe.addEventListener('load', () => {
                shell.classList.add('is-loaded');
            }, { once: true });
        }

        return shell;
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
        let entry = playerPanelCache.get(project.id);

        if (!entry) {
            const panel = document.createElement('div');
            panel.dataset.playerPanel = project.id;
            panel.appendChild(createCoverCardNode(project));
            playerSlot.appendChild(panel);
            entry = { panel, hasEmbed: false };
            playerPanelCache.set(project.id, entry);
        }

        if (state.loadedPlayers[project.id] && !entry.hasEmbed) {
            entry.panel.replaceChildren(createPlayerEmbedNode(project, state.vibe, catalog));
            entry.hasEmbed = true;
        }

        playerPanelCache.forEach((cached, id) => {
            cached.panel.hidden = id !== project.id;
        });
    }

    ns.renderTabs = function renderTabs(catalog, activeId) {
        const tablist = document.getElementById('project-tabs');
        if (!tablist) return;

        tablist.innerHTML = Object.values(catalog.projects)
            .map((p) => {
                const isActive = p.id === activeId;
                const yearHtml = p.year && p.year !== 'Vol. 2'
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
                        data-action="select-project"
                        data-project="${p.id}">
                        ${p.number}. ${p.shortTitle}${yearHtml}
                    </button>
                `;
            })
            .join('');
    };

    ns.renderShowcase = function renderShowcase(catalog, state) {
        const project = catalog.projects[state.currentProjectId];
        const container = document.getElementById('project-showcase');
        if (!project || !container) return;

        const { playerSlot, detailsSlot } = ensureShowcaseLayout(container);
        syncPlayerSlot(playerSlot, project, state, catalog);

        const tracksHtml = project.tracks
            .map((track, idx) => `
                <li class="tracklist__item">
                    <span class="tracklist__num">${String(idx + 1).padStart(2, '0')}</span>
                    <span>${track}</span>
                </li>
            `)
            .join('');

        detailsSlot.innerHTML = `
            <div>
                <div class="meta-pills">
                    <span class="meta-pill meta-pill--accent">${project.year}</span>
                    <span class="meta-pill">${project.format}</span>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-label">Released via ${project.label}</p>
            </div>
            <p class="project-synopsis">${project.synopsis}</p>
            <div class="tracklist-box">
                <div class="tracklist-box__head">
                    <h4 class="tracklist-box__title">${project.tracklistTitle}</h4>
                    <span class="tracklist-box__count">${project.tracks.length} tracks</span>
                </div>
                <ul class="tracklist">${tracksHtml}</ul>
            </div>
        `;

        // Sync hero sleeve & floating badge with selected tape
        const heroCover = document.getElementById('hero-cover-img');
        const heroTag = document.getElementById('hero-cover-tag');
        if (heroCover) {
            heroCover.src = project.cover;
            heroCover.alt = project.coverAlt;
        }
        if (heroTag) {
            heroTag.textContent = `${project.number} • ${project.shortTitle}`;
        }

        const badgeTitle = document.getElementById('badge-title');
        const badgeCover = document.getElementById('badge-cover-img');
        if (badgeTitle) {
            badgeTitle.textContent = `${project.title} (${project.year})`;
        }
        if (badgeCover) {
            badgeCover.src = project.cover;
            badgeCover.alt = '';
        }
    };

    ns.renderOverviewCards = function renderOverviewCards(catalog) {
        const container = document.getElementById('overview-cards');
        if (!container) return;

        container.innerHTML = Object.values(catalog.projects)
            .map((p) => `
                <article class="trilogy-card cassette-shadow">
                    <div class="trilogy-card__cover">
                        <img
                            src="${p.cover}"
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
                                <span>${p.year}</span>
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
    };

    ns.renderBioTags = function renderBioTags(catalog) {
        const container = document.getElementById('bio-tags');
        if (!container) return;
        container.innerHTML = catalog.bioTags
            .map((tag) => `<span class="tag-pill">${tag}</span>`)
            .join('');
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

    ns.applyVibe = function applyVibe(mode) {
        document.body.setAttribute('data-vibe', mode);
        document.querySelectorAll('.vibe-btn').forEach((btn) => {
            const active = btn.getAttribute('data-vibe') === mode;
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    };
})(window);
