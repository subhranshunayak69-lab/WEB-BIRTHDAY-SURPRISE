document.addEventListener('DOMContentLoaded', () => {
  const playBtn = document.getElementById('play-btn');
  const overlay = document.getElementById('start-overlay');
  const audio = document.getElementById('audio-track');
  const reelContainer = document.getElementById('reel-container');

  // --- FADED PETAL GENERATOR FUNCTION ---
  function createPetals() {
    const container = document.getElementById('petals-container');
    const petalCount = 14;

    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement('div');
      petal.classList.add('petal');

      // Random sizes between 8px and 16px
      const size = Math.random() * 8 + 8;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 1.4}px`;
      
      // Random initial position
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.top = `-${Math.random() * 20}%`;

      container.appendChild(petal);

      // Smooth floating motion
      gsap.to(petal, {
        y: 880,
        x: '+=50',
        rotation: '+=240',
        duration: Math.random() * 7 + 8,
        repeat: -1,
        delay: Math.random() * 4,
        ease: 'none'
      });

      // Subtle sway
      gsap.to(petal, {
        x: '-=100',
        duration: Math.random() * 3 + 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }
  }

  playBtn.addEventListener('click', () => {
    // Start Audio & Petals
    audio.play().catch(e => console.log("Audio waiting for interaction", e));
    createPetals();

    // Hide Overlay
    gsap.to(overlay, { opacity: 0, duration: 0.6, onComplete: () => overlay.style.display = 'none' });

    // Timeline Sequence (~55 Seconds)
    const tl = gsap.timeline();

    // --- SCENE 1: Envelope Opening Intro (0s - 8s) ---
    tl.to('#scene-1', { autoAlpha: 1, duration: 0.1 })
      .from('.sub-label', { opacity: 0, y: 15, duration: 1.2, ease: "power2.out" })
      .from('#envelope', { y: 40, opacity: 0, duration: 1.2, ease: "power3.out" }, "-=0.6")
      .to('#seal', { opacity: 0, scale: 0.5, duration: 0.3 })
      .to('#env-flap', { rotateX: 180, duration: 0.8, ease: "power2.inOut" }, "-=0.1")
      .set('#env-flap', { zIndex: 1 })
      .to('#env-photo', { y: -110, duration: 1.2, ease: "power2.out" })
      .to('#env-photo', { zIndex: 10, scale: 1.25, y: -40, duration: 1.0, ease: "back.out(1.4)" })
      .to('#scene-1', { opacity: 0, y: -30, duration: 1, ease: "power2.in" }, "+=2.0");

    // --- SCENE 2: Clean Kinetic Title (8s - 15s) ---
    tl.to(reelContainer, { backgroundColor: '#e8ece5', duration: 1 })
      .to('#scene-2', { autoAlpha: 1, duration: 0.1 })
      .from('#scene-2 .sub-label', { opacity: 0, y: 15, duration: 1.2, ease: "power2.out" })
      .from('#text-1', { opacity: 0, y: 25, duration: 1.5, ease: "power3.out" }, "-=0.6")
      .to('#scene-2', { opacity: 0, y: -20, duration: 1, ease: "power2.in" }, "+=3.0");

    // --- SCENE 3: Dual Photos (15s - 23s) ---
    tl.to('#scene-3', { autoAlpha: 1, duration: 0.1 })
      .from('#scene-3 .scene-caption', { opacity: 0, duration: 1 })
      .from('.c1', { opacity: 0, y: 30, duration: 1.4, ease: "power3.out" }, "-=0.5")
      .from('.c2', { opacity: 0, y: 30, duration: 1.4, ease: "power3.out" }, "-=1.0")
      .to('#scene-3', { opacity: 0, scale: 0.96, duration: 1, ease: "power2.in" }, "+=3.5");

    // --- SCENE 4: Headline & Triple Row (23s - 31s) ---
    tl.to(reelContainer, { backgroundColor: '#f5eae4', duration: 1 })
      .to('#scene-4', { autoAlpha: 1, duration: 0.1 })
      .from('.bold-minimal-text', { opacity: 0, y: 20, duration: 1.2, ease: "power2.out" })
      .from('.row-card', { 
        opacity: 0, 
        y: 20, 
        stagger: 0.3, 
        duration: 1.2, 
        ease: "power2.out" 
      }, "-=0.6")
      .to('#scene-4', { opacity: 0, duration: 1, ease: "power2.in" }, "+=3.5");

    // --- SCENE 5: 4-Photo Grid (31s - 39s) ---
    tl.to('#scene-5', { autoAlpha: 1, duration: 0.1 })
      .from('.grid-card', { 
        opacity: 0, 
        scale: 0.92, 
        stagger: 0.2, 
        duration: 1.2, 
        ease: "power2.out" 
      })
      .from('.grid-caption', { opacity: 0, duration: 1 }, "-=0.4")
      .to('#scene-5', { opacity: 0, y: -20, duration: 1, ease: "power2.in" }, "+=3.5");

    // --- SCENE 6: Single Hero Highlight (39s - 47s) ---
    tl.to(reelContainer, { backgroundColor: '#eae7e1', duration: 1 })
      .to('#scene-6', { autoAlpha: 1, duration: 0.1 })
      .from('.hero-card', { opacity: 0, y: 30, duration: 1.5, ease: "power3.out" })
      .from('.hero-caption', { opacity: 0, duration: 1.2 }, "-=0.6")
      .to('#scene-6', { opacity: 0, duration: 1, ease: "power2.in" }, "+=3.5");

    // --- SCENE 7: Final Wishes & Outro (47s - 55s+) ---
    tl.to(reelContainer, { backgroundColor: '#f3efe6', duration: 1 })
      .to('#scene-7', { autoAlpha: 1, duration: 0.1 })
      .from('.s1', { opacity: 0, x: -30, rotation: -12, duration: 1.2, ease: "power3.out" })
      .from('.s2', { opacity: 0, x: 30, rotation: 12, duration: 1.2, ease: "power3.out" }, "-=0.8")
      .from('.final-title', { opacity: 0, y: 20, duration: 1.2, ease: "power2.out" }, "-=0.4")
      .from('.final-sub', { opacity: 0, duration: 1 }, "-=0.6");
  });
});