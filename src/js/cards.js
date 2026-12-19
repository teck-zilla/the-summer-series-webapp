(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});
    const BEST_KEY = 'tz_match_best_moves';

    let drawnCard = null;
    let gameDeck = [];
    let flippedIndices = [];
    let matchedCount = 0;
    let moves = 0;
    let lockBoard = false;

    function safeGetBest() {
        try {
            const val = Number(global.localStorage.getItem(BEST_KEY));
            return val > 0 ? val : null;
        } catch (err) {
            return null;
        }
    }

    function safeSetBest(score) {
        try {
            const prev = safeGetBest();
            if (!prev || score < prev) {
                global.localStorage.setItem(BEST_KEY, String(score));
                return true;
            }
        } catch (err) {
            // Ignore storage errors
        }
        return false;
    }

    function shuffle(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
        }
        return copy;
    }

    function renderPersonaPanel(catalog) {
        const slot = document.getElementById('persona-stage');
        if (!slot) return;

        if (!drawnCard) {
            slot.innerHTML = `
                <div class="persona-stage__card">
                    <div class="persona-card-frame">
                        <img
                            src="${catalog.cardBack}"
                            alt="Match The Cards — Teck-Zilla Persona Deck back"
                            width="360"
                            height="600"
                            loading="lazy"
                            decoding="async">
                    </div>
                    <div class="persona-stage__copy">
                        <span class="meta-pill meta-pill--accent">12 Collectible Personas</span>
                        <h3 class="persona-stage__title">Draw Your Summer Persona</h3>
                        <p class="persona-stage__desc">
                            Flip a card from Teck-Zilla's 12-card persona deck to uncover today's producer archetype and a paired beat tape, or test your memory in <strong>Match The Cards</strong>.
                        </p>
                        <div class="persona-stage__actions">
                            <button type="button" class="btn btn--primary" data-action="draw-persona">
                                Draw a Card
                            </button>
                            <button type="button" class="btn btn--secondary" data-action="open-match-game">
                                Play Match The Cards
                            </button>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        const tape = catalog.projects[drawnCard.tapeId];
        slot.innerHTML = `
            <div class="persona-stage__card is-revealed">
                <div class="persona-card-frame persona-card-frame--revealed">
                    <img
                        src="${drawnCard.src}"
                        alt="${drawnCard.title} — Teck-Zilla persona card"
                        width="360"
                        height="600"
                        decoding="async">
                </div>
                <div class="persona-stage__copy">
                    <span class="meta-pill meta-pill--accent">Card ${drawnCard.number} of 12</span>
                    <h3 class="persona-stage__title">${drawnCard.title}</h3>
                    <p class="persona-stage__desc">${drawnCard.note}</p>
                    <p class="persona-stage__pairing">
                        Paired Release: <strong>${tape ? tape.title : 'Summer Zilla I'}</strong>
                    </p>
                    <div class="persona-stage__actions">
                        <button type="button" class="btn btn--primary" data-action="jump-project" data-project="${drawnCard.tapeId}">
                            Load ${tape ? tape.shortTitle : 'Tape'} &#8594;
                        </button>
                        <button type="button" class="btn btn--secondary" data-action="draw-persona">
                            Draw Another
                        </button>
                        <button type="button" class="btn btn--ghost" data-action="open-match-game">
                            Match The Cards
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    function renderMatchBoard(catalog) {
        const grid = document.getElementById('match-grid');
        const stats = document.getElementById('match-stats');
        const banner = document.getElementById('match-win-banner');
        if (!grid) return;

        const best = safeGetBest();
        if (stats) {
            stats.textContent = `Moves: ${moves} • Pairs: ${matchedCount}/6${best ? ` • Best: ${best}` : ''}`;
        }

        const won = matchedCount === 6;
        if (banner) {
            banner.hidden = !won;
            if (won) {
                banner.textContent = `Deck cleared in ${moves} moves!`;
            }
        }

        grid.innerHTML = gameDeck
            .map((card, idx) => {
                const flipped = card.flipped || card.matched;
                return `
                    <button
                        type="button"
                        class="match-tile${flipped ? ' is-flipped' : ''}${card.matched ? ' is-matched' : ''}"
                        data-action="flip-match-card"
                        data-index="${idx}"
                        aria-label="${flipped ? card.title : `Face-down card ${idx + 1}`}"
                        ${card.matched ? 'disabled' : ''}>
                        <span class="match-tile__inner">
                            <span class="match-tile__face match-tile__face--back">
                                <img src="${catalog.cardBack}" alt="" width="360" height="600" loading="lazy">
                            </span>
                            <span class="match-tile__face match-tile__face--front">
                                <img src="${card.src}" alt="${card.title}" width="360" height="600">
                            </span>
                        </span>
                    </button>
                `;
            })
            .join('');
    }

    ns.cards = {
        init(catalog) {
            renderPersonaPanel(catalog);
        },
        drawPersona(catalog) {
            const pool = drawnCard
                ? catalog.personaCards.filter((c) => c.id !== drawnCard.id)
                : catalog.personaCards;
            drawnCard = pool[Math.floor(Math.random() * pool.length)];
            renderPersonaPanel(catalog);
            return drawnCard;
        },
        startMatchGame(catalog) {
            const selected = shuffle(catalog.personaCards).slice(0, 6);
            gameDeck = shuffle(
                selected.concat(selected).map((c) => ({
                    id: c.id,
                    title: c.title,
                    src: c.src,
                    flipped: false,
                    matched: false
                }))
            );
            flippedIndices = [];
            matchedCount = 0;
            moves = 0;
            lockBoard = false;
            renderMatchBoard(catalog);

            const dialog = document.getElementById('match-game-dialog');
            if (dialog && !dialog.open) {
                if (typeof dialog.showModal === 'function') {
                    dialog.showModal();
                } else {
                    dialog.setAttribute('open', '');
                }
            }
        },
        flipCard(index, catalog, onWin) {
            if (lockBoard) return;
            const card = gameDeck[index];
            if (!card || card.flipped || card.matched) return;

            card.flipped = true;
            flippedIndices.push(index);
            renderMatchBoard(catalog);

            if (flippedIndices.length < 2) return;

            moves += 1;
            const [firstIdx, secondIdx] = flippedIndices;
            const first = gameDeck[firstIdx];
            const second = gameDeck[secondIdx];

            if (first.id === second.id) {
                first.matched = true;
                second.matched = true;
                matchedCount += 1;
                flippedIndices = [];
                if (matchedCount === 6) {
                    const isNewBest = safeSetBest(moves);
                    if (typeof onWin === 'function') onWin(moves, isNewBest);
                }
                renderMatchBoard(catalog);
                return;
            }

            lockBoard = true;
            global.setTimeout(() => {
                first.flipped = false;
                second.flipped = false;
                flippedIndices = [];
                lockBoard = false;
                renderMatchBoard(catalog);
            }, 650);
        }
    };
})(window);
