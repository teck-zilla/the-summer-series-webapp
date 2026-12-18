(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});
    const STORAGE_VIBE_KEY = 'tz_summer_vibe';
    const STORAGE_FAVS_KEY = 'tz_summer_favs';

    function safeStorageGet(key) {
        try {
            return global.localStorage.getItem(key);
        } catch (err) {
            return null;
        }
    }

    function safeStorageSet(key, value) {
        try {
            global.localStorage.setItem(key, value);
        } catch (err) {
            // Ignore storage restrictions in sandboxed/private contexts
        }
    }

    function loadSavedFavorites() {
        const raw = safeStorageGet(STORAGE_FAVS_KEY);
        if (!raw) return {};
        try {
            const parsed = JSON.parse(raw);
            return parsed && typeof parsed === 'object' ? parsed : {};
        } catch (err) {
            return {};
        }
    }

    function resolveInitialProjectId(projects, fallbackId) {
        const params = new URLSearchParams(global.location.search);
        const queryTape = params.get('tape');
        if (queryTape && projects[queryTape]) {
            return queryTape;
        }

        const hashId = global.location.hash.replace(/^#/, '');
        if (hashId && projects[hashId]) {
            return hashId;
        }

        return fallbackId;
    }

    function resolveInitialVibe(validVibes) {
        const savedVibe = safeStorageGet(STORAGE_VIBE_KEY);
        if (validVibes.includes(savedVibe)) {
            return savedVibe;
        }
        if (global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'night';
        }
        return 'golden';
    }

    function favKey(projectId, trackIdx) {
        return `${projectId}:${trackIdx}`;
    }

    ns.createStore = function createStore(catalog) {
        const validVibes = Object.keys(catalog.vibeThemeBg);

        const state = {
            currentProjectId: resolveInitialProjectId(catalog.projects, catalog.defaultProjectId),
            vibe: resolveInitialVibe(validVibes),
            vinylPaused: false,
            crackleOn: false,
            loadedPlayers: {},
            embedTracklist: {},
            favorites: loadSavedFavorites(),
            highlightedTrack: null
        };

        return {
            getState() {
                return state;
            },
            setProject(id) {
                if (!catalog.projects[id]) return false;
                state.currentProjectId = id;
                return true;
            },
            syncUrl(id) {
                if (!catalog.projects[id] || !global.history || typeof global.history.replaceState !== 'function') {
                    return;
                }
                try {
                    const url = new URL(global.location.href);
                    url.searchParams.set('tape', id);
                    global.history.replaceState(null, '', url.toString());
                } catch (err) {
                    // Ignore replaceState restrictions on sandboxed/file origins
                }
            },
            markPlayerLoaded(id) {
                if (!catalog.projects[id]) return;
                state.loadedPlayers[id] = true;
            },
            unloadPlayer(id) {
                delete state.loadedPlayers[id];
            },
            unloadOtherPlayers(activeId) {
                Object.keys(state.loadedPlayers).forEach((id) => {
                    if (id !== activeId) {
                        delete state.loadedPlayers[id];
                    }
                });
            },
            toggleEmbedTracklist(id) {
                state.embedTracklist[id] = !state.embedTracklist[id];
                return state.embedTracklist[id];
            },
            setVibe(mode) {
                if (!validVibes.includes(mode)) return false;
                state.vibe = mode;
                safeStorageSet(STORAGE_VIBE_KEY, mode);
                return true;
            },
            cycleVibe() {
                const idx = validVibes.indexOf(state.vibe);
                const next = validVibes[(idx + 1) % validVibes.length];
                this.setVibe(next);
                return next;
            },
            toggleVinyl() {
                state.vinylPaused = !state.vinylPaused;
                return state.vinylPaused;
            },
            setCrackle(active) {
                state.crackleOn = Boolean(active);
                return state.crackleOn;
            },
            toggleFavorite(projectId, trackIdx) {
                const key = favKey(projectId, trackIdx);
                if (state.favorites[key]) {
                    delete state.favorites[key];
                } else {
                    state.favorites[key] = true;
                }
                safeStorageSet(STORAGE_FAVS_KEY, JSON.stringify(state.favorites));
                return Boolean(state.favorites[key]);
            },
            isFavorite(projectId, trackIdx) {
                return Boolean(state.favorites[favKey(projectId, trackIdx)]);
            },
            getFavoriteSummary() {
                const entries = [];
                Object.values(catalog.projects).forEach((project) => {
                    project.tracks.forEach((track, idx) => {
                        if (state.favorites[favKey(project.id, idx)]) {
                            entries.push(`${track} — ${project.shortTitle}`);
                        }
                    });
                });
                return entries;
            },
            setHighlightedTrack(projectId, trackIdx) {
                state.highlightedTrack = { projectId, trackIdx };
            },
            clearHighlightedTrack() {
                state.highlightedTrack = null;
            }
        };
    };
})(window);
