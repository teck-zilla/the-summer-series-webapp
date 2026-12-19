(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});

    const SPREAD_LABELS = [
        'Front Cover',
        'Intro & Teck-Zilla',
        'Yemoja & XYZ',
        'Ash & Keisha',
        'Back Cover'
    ];

    let spreadStep = 0;
    let mobilePage = 0;

    function isMobileView() {
        return Boolean(global.matchMedia && global.matchMedia('(max-width: 639px)').matches);
    }

    function buildBookMarkup(mag) {
        const sheets = [];
        for (let i = 0; i < mag.pages.length; i += 2) {
            const front = mag.pages[i];
            const back = mag.pages[i + 1];
            const sheetIdx = i / 2;
            sheets.push(`
                <div class="mag-sheet" data-sheet="${sheetIdx}">
                    <button
                        type="button"
                        class="mag-face mag-face--front"
                        data-action="mag-next"
                        aria-label="Flip forward from ${front.label}">
                        <img src="${front.src}" alt="${front.alt}" width="720" height="720" loading="lazy" decoding="async">
                        <span class="mag-face__label">${front.label}</span>
                    </button>
                    <button
                        type="button"
                        class="mag-face mag-face--back"
                        data-action="mag-prev"
                        aria-label="Flip back from ${back.label}">
                        <img src="${back.src}" alt="${back.alt}" width="720" height="720" loading="lazy" decoding="async">
                        <span class="mag-face__label">${back.label}</span>
                    </button>
                </div>
            `);
        }

        const dots = SPREAD_LABELS.map((label, idx) => `
            <button
                type="button"
                class="mag-dot"
                data-action="mag-step"
                data-step="${idx}"
                aria-pressed="false"
                title="${label}">
                ${idx === 0 ? 'Cover' : idx === 4 ? 'Back' : `${idx * 2 - 1}-${idx * 2}`}
            </button>
        `).join('');

        return { sheetsHtml: sheets.join(''), dotsHtml: dots };
    }

    function syncBookUI(catalog) {
        const mag = catalog.magazine;
        const book = document.getElementById('mag-book');
        const mobileFrame = document.getElementById('mag-mobile-page');
        const status = document.getElementById('mag-status');
        const prevBtn = document.getElementById('mag-prev-btn');
        const nextBtn = document.getElementById('mag-next-btn');

        if (book) {
            book.dataset.step = String(spreadStep);
            const sheets = book.querySelectorAll('.mag-sheet');
            const total = sheets.length;
            sheets.forEach((sheet, idx) => {
                const flipped = idx < spreadStep;
                sheet.classList.toggle('is-flipped', flipped);
                sheet.style.zIndex = String(flipped ? idx + 1 : total - idx);
            });
        }

        document.querySelectorAll('#mag-dots .mag-dot').forEach((btn) => {
            const idx = Number(btn.getAttribute('data-step'));
            btn.setAttribute('aria-pressed', idx === spreadStep ? 'true' : 'false');
        });

        if (mobileFrame && mag.pages[mobilePage]) {
            const p = mag.pages[mobilePage];
            mobileFrame.innerHTML = `
                <div class="mag-mobile-card">
                    <img src="${p.src}" alt="${p.alt}" width="720" height="720" decoding="async">
                </div>
            `;
        }

        if (isMobileView()) {
            const p = mag.pages[mobilePage];
            if (status) status.textContent = `Page ${mobilePage + 1} of ${mag.pages.length} • ${p.label}`;
            if (prevBtn) prevBtn.disabled = mobilePage === 0;
            if (nextBtn) nextBtn.disabled = mobilePage === mag.pages.length - 1;
        } else {
            if (status) status.textContent = `${SPREAD_LABELS[spreadStep]} (${spreadStep + 1} / ${SPREAD_LABELS.length})`;
            if (prevBtn) prevBtn.disabled = spreadStep === 0;
            if (nextBtn) nextBtn.disabled = spreadStep === SPREAD_LABELS.length - 1;
        }
    }

    ns.magazine = {
        init(catalog) {
            const mag = catalog.magazine;
            const book = document.getElementById('mag-book');
            const dots = document.getElementById('mag-dots');
            if (!mag || !book) return;

            const { sheetsHtml, dotsHtml } = buildBookMarkup(mag);
            book.innerHTML = sheetsHtml;
            if (dots) dots.innerHTML = dotsHtml;
            syncBookUI(catalog);
        },
        open(catalog) {
            spreadStep = 0;
            mobilePage = 0;
            syncBookUI(catalog);

            const dialog = document.getElementById('magazine-dialog');
            if (dialog && !dialog.open) {
                if (typeof dialog.showModal === 'function') {
                    dialog.showModal();
                } else {
                    dialog.setAttribute('open', '');
                }
            }
        },
        step(delta, catalog) {
            if (isMobileView()) {
                const maxPage = catalog.magazine.pages.length - 1;
                mobilePage = Math.max(0, Math.min(maxPage, mobilePage + delta));
                spreadStep = Math.min(4, Math.ceil(mobilePage / 2));
            } else {
                spreadStep = Math.max(0, Math.min(4, spreadStep + delta));
                mobilePage = Math.min(7, spreadStep * 2);
            }
            syncBookUI(catalog);
        },
        goToStep(stepIdx, catalog) {
            spreadStep = Math.max(0, Math.min(4, stepIdx));
            mobilePage = spreadStep === 0 ? 0 : spreadStep === 4 ? 7 : spreadStep * 2 - 1;
            syncBookUI(catalog);
        },
        syncLayout(catalog) {
            syncBookUI(catalog);
        }
    };
})(window);
