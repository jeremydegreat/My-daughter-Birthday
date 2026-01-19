async function initDiary() {
    /* ---------- FETCH MEDIA FROM JSON ---------- */
    let media = [];
    try {
        const response = await fetch('assets/media.json');
        media = await response.json();
    } catch (error) {
        console.error("Could not load media.json", error);
        return;
    }

    /* ---------- SLIDESHOW ---------- */
    const slideshow = document.getElementById('slideshow');
    if (!slideshow || media.length === 0) return;

    // Create slides
    media.forEach((m, i) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        if (i === 0) slide.classList.add('active');

        let el;
        if (m.type === 'vid') {
            el = document.createElement('video');
            Object.assign(el, {
                muted: true,
                loop: true,
                playsInline: true, // Better for mobile
                src: m.src
            });
            // If the first slide is a video, play it immediately
            if (i === 0) el.play();
        } else {
            el = document.createElement('img');
            Object.assign(el, {
                src: m.src,
                alt: 'Uriel memory'
            });
        }

        slide.appendChild(el);
        slideshow.appendChild(slide);
    });

    const slides = slideshow.querySelectorAll('.slide');
    let current = 0;
    const DURATION = 5000;

    function nextSlide() {
        slides[current].classList.remove('active');
        const currentVid = slides[current].querySelector('video');
        if (currentVid) {
            currentVid.pause();
            currentVid.currentTime = 0;
        }

        current = (current + 1) % slides.length;
        
        slides[current].classList.add('active');
        const nextVid = slides[current].querySelector('video');
        if (nextVid) nextVid.play();
    }

    setInterval(nextSlide, DURATION);

    /* ---------- LOVE SPARKLE ON HOVER ---------- */
    const sparkles = document.getElementById('sparkles');
    if (sparkles) {
        document.body.addEventListener('mousemove', e => {
            if (Math.random() > .92) {
                const s = document.createElement('div');
                s.className = 'sparkle';
                s.style.left = e.clientX + 'px';
                s.style.top = e.clientY + 'px';
                s.style.setProperty('--tx', (Math.random() - 0.5) * 80 + 'px');
                s.style.setProperty('--ty', (Math.random() - 0.5) * 80 + 'px');
                sparkles.appendChild(s);
                setTimeout(() => s.remove(), 1200);
            }
        });
    }

    /* ---------- MUSIC ---------- */
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');

    if (bgMusic && musicBtn) {
        bgMusic.volume = 0.3;
        musicBtn.onclick = () => {
            if (bgMusic.paused) {
                bgMusic.play();
                musicBtn.textContent = 'pause';
                musicBtn.style.fontSize = '15px'; 
            } else {
                bgMusic.pause();
                musicBtn.textContent = '♪';
                musicBtn.style.fontSize = '20px';
            }
        };

        // Handle autoplay policy
        try {
            await bgMusic.play();
        } catch {
            document.body.addEventListener('click', () => bgMusic.play(), { once: true });
        }
    }
}

// Start the app
initDiary();