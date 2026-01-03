// Game Data (Mock)
const games = [
    { id: 1, title: "Cyber Odyssey", price: 59.99, image: "assets/images/game_cyber_odyssey.webp" },
    { id: 2, title: "Nebula Racers", price: 49.99, image: "assets/images/game_nebula_racers.webp" },
    { id: 3, title: "Void Walker", price: 39.99, image: "assets/images/game_void_walker.webp" },
    { id: 4, title: "Solar Conquest", price: 69.99, image: "assets/images/game_solar_conquest.webp" },
    { id: 5, title: "Cyber Odyssey", price: 44.99, image: "assets/images/game_cyber_odyssey.webp" },
    { id: 6, title: "Galactic Arena", price: 29.99, image: "assets/images/game_nebula_racers.webp" }
];

// Initialize Background Collage
const initBackgroundCollage = () => {
    const container = document.getElementById('background-collage');

    // We will use the generated images repeatedly to fill the grid
    const coverImages = [
        "assets/images/game_cyber_odyssey.webp",
        "assets/images/game_nebula_racers.webp",
        "assets/images/game_void_walker.webp",
        "assets/images/game_solar_conquest.webp",
        "assets/images/game_fantasy_rpg.webp",
        "assets/images/game_horror_mansion.webp",
        "assets/images/game_retro_arcade.webp",
        "assets/images/game_strategy_space.webp"
    ];

    // Create enough tiles to fill the screen (tilted)
    // Increased count for scrolling buffer
    const tileCount = 100;

    for (let i = 0; i < tileCount; i++) {
        const imgPath = coverImages[Math.floor(Math.random() * coverImages.length)];
        const img = document.createElement('img');
        img.src = imgPath;
        img.className = 'collage-item';
        // Randomize brightness slightly for texture
        img.style.filter = `brightness(${0.5 + Math.random() * 0.4}) grayscale(0.2)`;
        container.appendChild(img);
    }

    // Auto-scroll animation logic could go here, but CSS keyframes are smoother. 
    // For now we stick to static "Nextflix wall" style as requested for background.
};

// Initialize Three.js Background (Starfield / Floating Dust)
const initThreeJS = () => {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Particles - "Floating Dust" Style
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);
    const sizeArray = new Float32Array(particlesCount); // Varied sizes

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 25; // Spread wide
        if (i % 3 === 0) sizeArray[i / 3] = Math.random(); // Randomize size
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizeArray, 1));

    // Create a Soft Glow Texture
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const context = canvas.getContext('2d');
    const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
    // Gold/White premium glow
    gradient.addColorStop(0, 'rgba(255, 230, 200, 1)');
    gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.5)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 32, 32);

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
        size: 0.1,
        map: texture,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);

    camera.position.z = 5;

    // Gentle Drift Animation
    const animate = () => {
        requestAnimationFrame(animate);

        // Very slow, majestic rotation
        particlesMesh.rotation.y += 0.0002;
        particlesMesh.rotation.x += 0.0001;

        // Subtle pulsing or vertical drift could go here

        renderer.render(scene, camera);
    };

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

// Populate Games Grid (Main Content)
const renderGames = () => {
    const grid = document.getElementById('gamesGrid');
    if (!grid) return;

    games.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="game-img">
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <p class="game-price">$${game.price}</p>
                <button class="buy-btn-small" onclick="openPaymentModal(${game.id})">Buy Now</button>
            </div>
        `;
        grid.appendChild(card);
    });
};

// Helper to open modal (global scope for onclick)
window.openPaymentModal = (gameId) => {
    const game = games.find(g => g.id === gameId);
    if (game) {
        if (typeof initiatePayment === 'function') {
            initiatePayment(game);
        } else {
            console.error("Payment module not loaded");
        }
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initBackgroundCollage();
    initThreeJS();
    renderGames();

    // Scroll Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    const fadeElements = document.querySelectorAll('.game-card, .section-title, .hero-content');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            const gamesSection = document.getElementById('games');
            if (gamesSection) {
                gamesSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});

