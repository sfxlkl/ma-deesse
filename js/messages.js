/* ============================================
   MESSAGES.JS — Messages secrets interactifs
   ============================================ */

function initMessages() {
    if (typeof CONTENT === 'undefined') return;
    const grid = document.getElementById('secretsGrid');
    if (!grid) return;

    grid.innerHTML = CONTENT.secrets.map(s => `
        <div class="secret-item" data-id="${s.id}" role="button" tabindex="0">
            <div class="secret-icon">${s.icon}</div>
            <h3 class="secret-title">${s.title}</h3>
            <p class="secret-hint">${s.hint}</p>
            <div class="secret-message">
                <p>${s.message}</p>
            </div>
        </div>
    `).join('');

    grid.querySelectorAll('.secret-item').forEach(item => {
        const open = () => {
            item.classList.add('is-open');
        };
        item.addEventListener('click', open);
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open();
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', initMessages);