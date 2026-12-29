/* ============================================
   GALLERY.JS — Grille + Lightbox (images + vidéos)
   ============================================ */

let lightboxIndex = 0;

function initGallery() {
    if (typeof CONTENT === 'undefined') return;
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    grid.innerHTML = CONTENT.memories.map((m, i) => {
        const isVideo = m.type === 'video';
        const media = isVideo
            ? `<div class="gallery-video-placeholder">
                   <span class="video-icon">▶</span>
                   <video src="${m.src}" muted preload="metadata" playsinline></video>
               </div>`
            : `<img src="${m.src}" alt="${m.alt}" loading="lazy"
                    onerror="this.style.display='none'; this.parentElement.classList.add('image-missing');">`;

        return `
            <figure class="gallery-item reveal ${isVideo ? 'is-video' : ''}" data-index="${i}">
                ${media}
                <figcaption>
                    <span class="gallery-caption">${m.caption || ''}</span>
                    ${m.date ? `<span class="gallery-date">${m.date}</span>` : ''}
                </figcaption>
            </figure>
        `;
    }).join('');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('is-visible');
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });
    grid.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    grid.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            openLightbox(parseInt(item.dataset.index, 10));
        });
    });

    bindLightboxControls();
}

function openLightbox(index) {
    lightboxIndex = index;
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCaption');
    const m = CONTENT.memories[index];
    if (!lb || !img) return;

    // Nettoyer une éventuelle vidéo précédente
    const oldVideo = lb.querySelector('.lightbox-video');
    if (oldVideo) oldVideo.remove();

    if (m.type === 'video') {
        img.style.display = 'none';
        const video = document.createElement('video');
        video.src = m.src;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.className = 'lightbox-video';
        lb.appendChild(video);
    } else {
        img.style.display = '';
        img.src = m.src;
        img.alt = m.alt || '';
    }

    if (cap) cap.textContent = m.caption || '';
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (lb) {
        const video = lb.querySelector('.lightbox-video');
        if (video) { video.pause(); video.remove(); }
        lb.classList.remove('is-open');
    }
    document.body.style.overflow = '';
}

function lightboxPrev() {
    lightboxIndex = (lightboxIndex - 1 + CONTENT.memories.length) % CONTENT.memories.length;
    openLightbox(lightboxIndex);
}

function lightboxNext() {
    lightboxIndex = (lightboxIndex + 1) % CONTENT.memories.length;
    openLightbox(lightboxIndex);
}

function bindLightboxControls() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;

    document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev')?.addEventListener('click', lightboxPrev);
    document.getElementById('lightboxNext')?.addEventListener('click', lightboxNext);

    lb.addEventListener('click', (e) => {
        if (e.target === lb) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lb.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lightboxPrev();
        if (e.key === 'ArrowRight') lightboxNext();
    });

    let touchStartX = 0;
    lb.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) lightboxPrev(); else lightboxNext();
        }
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', initGallery);