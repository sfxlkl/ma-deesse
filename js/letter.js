/* ============================================
   LETTER.JS — Enveloppe + lettre
   ============================================ */

function initLetter() {
    if (typeof CONTENT === 'undefined') return;

    // Remplir la lettre
    const titleEl = document.getElementById('letterTitle');
    const textEl = document.getElementById('letterText');
    const sigEl = document.getElementById('letterSignature');
    const dateEl = document.getElementById('letterDate');

    if (titleEl) titleEl.textContent = CONTENT.letter.title;
    if (sigEl) sigEl.innerHTML = CONTENT.letter.signature;
    if (dateEl && CONTENT.letter.date) dateEl.textContent = CONTENT.letter.date;

    if (textEl) {
        textEl.innerHTML = CONTENT.letter.paragraphs
            .map(p => `<p>${p}</p>`)
            .join('');
    }

    // Ouverture de l'enveloppe
    const envelope = document.getElementById('envelope');
    const hint = document.getElementById('envelopeHint');
    const actions = document.getElementById('letterActions');

    if (envelope) {
        envelope.addEventListener('click', () => {
            envelope.classList.add('is-open');
            if (hint) hint.style.display = 'none';
            setTimeout(() => {
                if (actions) actions.classList.add('is-visible');
            }, 1200);
        });
    }
}

document.addEventListener('DOMContentLoaded', initLetter);