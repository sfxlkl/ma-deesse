/* ============================================
   MUSIC.JS — Lecteur audio discret
   ============================================ */

let audioEl = null;
let musicInitialized = false;

function initMusic() {
    if (musicInitialized || typeof CONTENT === 'undefined') return;
    musicInitialized = true;

    audioEl = document.getElementById('audioPlayer');
    if (!audioEl) return;

    audioEl.src = CONTENT.music.src;
    audioEl.volume = 0.5;
    audioEl.loop = true;

    const btnPlay = document.getElementById('musicPlay');
    const btnMute = document.getElementById('musicMute');
    const volumeSlider = document.getElementById('musicVolume');

    if (btnPlay) {
        btnPlay.addEventListener('click', () => {
            if (audioEl.paused) {
                audioEl.play().then(() => {
                    btnPlay.textContent = '⏸';
                    btnPlay.setAttribute('aria-label', 'Pause');
                }).catch(err => {
                    console.warn('Musique non chargée :', err.message);
                    btnPlay.textContent = '⚠';
                    btnPlay.title = 'Fichier musique introuvable';
                });
            } else {
                audioEl.pause();
                btnPlay.textContent = '▶';
                btnPlay.setAttribute('aria-label', 'Lecture');
            }
        });
    }

    if (btnMute) {
        btnMute.addEventListener('click', () => {
            audioEl.muted = !audioEl.muted;
            btnMute.textContent = audioEl.muted ? '🔇' : '🔊';
        });
    }

    if (volumeSlider) {
        volumeSlider.addEventListener('input', () => {
            audioEl.volume = parseFloat(volumeSlider.value);
        });
    }

    audioEl.addEventListener('error', () => {
        if (btnPlay) {
            btnPlay.textContent = '⚠';
            btnPlay.title = 'Fichier musique manquant';
        }
    });
}

/* Reprendre la lecture si déjà en cours dans la même session */
function restoreMusicState() {
    if (!audioEl) return;
    try {
        if (sessionStorage.getItem('musicPlaying') === 'true' && audioEl.paused) {
            audioEl.play().catch(() => {});
        }
    } catch (e) { /* ignore */ }
}

document.addEventListener('DOMContentLoaded', () => {
    initMusic();
    restoreMusicState();
});

document.addEventListener('visibilitychange', () => {
    if (!audioEl) return;
    try {
        sessionStorage.setItem('musicPlaying', audioEl.paused ? 'false' : 'true');
    } catch (e) { /* ignore */ }
});