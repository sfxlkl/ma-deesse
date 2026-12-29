/* ============================================
   DISCOVERY.JS — Découvertes progressives (v3)
   Ordre : étape → mot → photo → mémo → compliment → bouton
   ============================================ */

let currentDiscoveryIndex = 0;

function initDiscovery() {
    if (typeof CONTENT === 'undefined') {
        console.error('❌ CONTENT non chargé — vérifie data/content.js');
        return;
    }
    const container = document.getElementById('discoveryStage');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const stepParam = parseInt(params.get('step'), 10);
    if (!isNaN(stepParam) && stepParam >= 1 && stepParam <= CONTENT.discoveries.length) {
        currentDiscoveryIndex = stepParam - 1;
    }

    renderDiscovery(currentDiscoveryIndex);
}

function renderDiscovery(index) {
    const container = document.getElementById('discoveryStage');
    const d = CONTENT.discoveries[index];
    if (!container || !d) return;

    container.innerHTML = `
        <div class="discovery-card">
            <p class="discovery-step">ÉTAPE ${d.step}</p>
            <h2 class="discovery-word">${d.word}</h2>

            <div class="discovery-image-wrap">
                <img src="${d.image}" alt="${d.alt}" class="discovery-image" loading="lazy"
                     onerror="this.style.display='none'; this.parentElement.classList.add('image-missing');">
            </div>

            <div class="discovery-memo">
                <p class="discovery-memo-label">MÉMO</p>
                <p class="discovery-memo-text">${d.memo}</p>
            </div>

            <p class="discovery-compliment">« ${d.compliment} »</p>

            <div class="discovery-actions">
                <button class="btn btn-primary" id="btnContinue" type="button">CONTINUER</button>
            </div>
        </div>
    `;

    const btn = document.getElementById('btnContinue');
    if (btn) {
        btn.addEventListener('click', nextDiscovery);
    } else {
        console.error('❌ Bouton CONTINUER introuvable');
    }

    updateDiscoveryProgress(index);

    if (typeof cascadeAppear === 'function') {
        cascadeAppear('.discovery-card > *', 180);
    }
}

function updateDiscoveryProgress(index) {
    const bar = document.getElementById('discoveryProgress');
    if (!bar) return;
    const total = CONTENT.discoveries.length;
    bar.style.width = ((index + 1) / total * 100) + '%';
    const counter = document.getElementById('discoveryCounter');
    if (counter) counter.textContent = `${index + 1} / ${total}`;
}

function nextDiscovery() {
    if (currentDiscoveryIndex < CONTENT.discoveries.length - 1) {
        currentDiscoveryIndex++;
        renderDiscovery(currentDiscoveryIndex);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        window.location.href = 'memories.html';
    }
}

document.addEventListener('DOMContentLoaded', initDiscovery);