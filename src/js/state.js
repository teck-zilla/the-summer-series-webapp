(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});
    const STORAGE_VIBE_KEY = 'tz_summer_vibe';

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

    ns.createStore = function createStore(catalog) {
        const validVibes = Object.keys(catalog.vibeThemeBg);
        const savedVibe = safeStorageGet(STORAGE_VIBE_KEY);

        const state = {
            currentProjectId: resolveInitialProjectId(catalog.projects, catalog.defaultProjectId),
            vibe: validVibes.includes(savedVibe) ? savedVibe : 'golden',
            vinylPaused: false,
            loadedPlayers: {}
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
            markPlayerLoaded(id) {
                if (!catalog.projects[id]) return;
                state.loadedPlayers[id] = true;
            },
            setVibe(mode) {
                if (!validVibes.includes(mode)) return false;
                state.vibe = mode;
                safeStorageSet(STORAGE_VIBE_KEY, mode);
                return true;
            },
            toggleVinyl() {
                state.vinylPaused = !state.vinylPaused;
                return state.vinylPaused;
            }
        };
    };
})(window);
