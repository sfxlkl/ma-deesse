/* ============================================
   ANIMATIONS.JS — Helpers d'animation
   ============================================ */

/* Ajoute une classe avec délai */
function animateWithDelay(el, className, delay = 0) {
    if (!el) return;
    setTimeout(() => el.classList.add(className), delay);
}

/* Séquence d'apparition en cascade */
function cascadeAppear(selector, baseDelay = 150) {
    const els = document.querySelectorAll(selector);
    els.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        setTimeout(() => {
            el.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, i * baseDelay);
    });
}

window.animateWithDelay = animateWithDelay;
window.cascadeAppear = cascadeAppear;