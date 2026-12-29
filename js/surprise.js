/* ============================================
   SURPRISE.JS — Interaction enveloppe + sceau
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    const scene = document.getElementById('envelopeScene');
    const seal = document.getElementById('waxSeal');
    const finalBlock = document.getElementById('surpriseFinal');

    // Remplir les messages finaux depuis CONTENT
    if (typeof CONTENT !== 'undefined') {
        const q1 = document.getElementById('surpriseQuote1');
        const q2 = document.getElementById('surpriseQuote2');
        const fl = document.getElementById('surpriseFinalLine');
        const fs = document.getElementById('surpriseSub');
        if (q1) q1.textContent = '"' + CONTENT.surprise.quotes[0] + '"';
        if (q2) q2.textContent = '"' + CONTENT.surprise.quotes[1] + '"';
        if (fl) fl.textContent = CONTENT.surprise.finalLine;
        if (fs) fs.textContent = CONTENT.surprise.finalSub;
    }

    if (!scene) return;

    const openEnvelope = () => {
        if (scene.classList.contains('is-open')) return;

        if (seal) seal.classList.add('is-broken');

        setTimeout(() => {
            scene.classList.add('is-open');
        }, 300);

        setTimeout(() => {
            if (finalBlock) finalBlock.classList.add('is-visible');
        }, 1800);
    };

    scene.addEventListener('click', openEnvelope);

    if (seal) {
        seal.addEventListener('click', (e) => {
            e.stopPropagation();
            openEnvelope();
        });
        seal.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openEnvelope();
            }
        });
    }
});