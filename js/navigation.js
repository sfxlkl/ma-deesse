/* ============================================
   NAVIGATION.JS — Ordre des pages & progression
   ============================================ */

const PAGES = [
    'index.html',
    'discovery.html',
    'qualities.html',
    'memories.html',
    'letter.html',
    'messages.html',
    'surprise.html'
];

function getCurrentPage() {
    return window.location.pathname.split('/').pop() || 'index.html';
}

function goToNextPage() {
    const current = getCurrentPage();
    const idx = PAGES.indexOf(current);
    if (idx >= 0 && idx < PAGES.length - 1) {
        window.location.href = PAGES[idx + 1];
    }
}

function goToPrevPage() {
    const current = getCurrentPage();
    const idx = PAGES.indexOf(current);
    if (idx > 0) {
        window.location.href = PAGES[idx - 1];
    }
}

/* Met à jour la barre de progression du parcours */
function updateChapterProgress() {
    const bar = document.querySelector('.chapter-progress-bar');
    if (!bar) return;
    const current = getCurrentPage();
    const idx = PAGES.indexOf(current);
    if (idx >= 0) {
        bar.style.width = ((idx + 1) / PAGES.length * 100) + '%';
    }
}

document.addEventListener('DOMContentLoaded', updateChapterProgress);