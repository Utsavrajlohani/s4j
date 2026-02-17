document.addEventListener('DOMContentLoaded', () => {
    const giftBox = document.getElementById('giftBox');
    const container = document.querySelector('.container');
    const floatingItemsContainer = document.getElementById('floating-items-container');
    const bgMusic = document.getElementById('bgMusic');
    const popSound = document.getElementById('popSound');
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const sendHintBtn = document.getElementById('sendHintBtn');

    // Modals
    const modalOverlay = document.getElementById('modalOverlay');
    const modalContent = document.getElementById('modalContent');
    const modalBody = document.getElementById('modalBody');
    const closeModal = document.querySelector('.close-modal');
    const envelopes = document.querySelectorAll('.envelope');

    let isOpen = false;
    let musicStarted = false;

    const surpriseItems = ['🍫', '🍦', '🍩', '🍪', '🍰', '🧁', '🍷', '🧸', '💖', '✨', '🍟', '🍕'];

    // Set initial volume
    bgMusic.volume = 0.3;
    popSound.volume = 0.4;

    // --- Interaction & Audio Start ---
    const startAudio = () => {
        if (!musicStarted) {
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
            musicStarted = true;
        }
    };

    document.body.addEventListener('click', startAudio, { once: true });

    // --- Box Interaction ---
    giftBox.addEventListener('click', () => {
        if (isOpen) return;
        isOpen = true;

        startAudio(); // Ensure audio starts if not already

        // Open the box
        giftBox.classList.add('open');

        // Create confetti/floating items explosion
        createExplosion();

        // Continuous gentle floating items (slower interval to avoid clutter)
        setInterval(() => createFloatingItem(false), 2000);
    });

    // --- Floating Items Logic ---
    function createExplosion() {
        for (let i = 0; i < 30; i++) {
            setTimeout(() => createFloatingItem(true), i * 50);
        }
    }

    function createFloatingItem(fromBox = false) {
        const item = document.createElement('div');
        item.classList.add('floating-item');
        item.innerText = surpriseItems[Math.floor(Math.random() * surpriseItems.length)];

        // Randomize size and animation duration
        const size = Math.random() * 2 + 1; // 1rem to 3rem
        item.style.fontSize = `${size}rem`;

        const duration = Math.random() * 2 + 3; // 3s to 5s
        item.style.animationDuration = `${duration}s`;

        if (fromBox) {
            const boxRect = giftBox.getBoundingClientRect();
            const boxCenterX = boxRect.left + boxRect.width / 2;
            const boxCenterY = boxRect.top + boxRect.height / 2;

            // Random spread around box
            const spreadX = (Math.random() - 0.5) * 150;
            item.style.left = `${boxCenterX + spreadX}px`;
            item.style.top = `${boxCenterY}px`;
        } else {
            // Randomize start position for background effect
            item.style.left = `${Math.random() * 100}vw`;
            item.style.top = `105vh`;
        }

        // Add click interaction to item
        item.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent ensuring audio on body click from double firing logic if weird bubble happens
            playPop();
            item.style.transform = 'scale(1.5)';
            item.style.opacity = '0';
            setTimeout(() => item.remove(), 200);
        });

        floatingItemsContainer.appendChild(item);

        // Remove after animation
        setTimeout(() => {
            if (item.parentNode) item.remove();
        }, duration * 1000);
    }

    function playPop() {
        popSound.currentTime = 0;
        popSound.play().catch(() => { });
    }

    // --- Night Mode ---
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const isLight = body.classList.contains('light-mode');
        themeToggle.innerText = isLight ? '🌙' : '☀️';
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });

    // Load saved theme (Default is now Dark, so we check for 'light')
    if (localStorage.getItem('theme') === 'light') {
        body.classList.add('light-mode');
        themeToggle.innerText = '🌙';
    } else {
        // Default dark
        themeToggle.innerText = '☀️';
    }

    // --- Send Hint logic ---
    // --- Send Hint logic ---
    const myNumber = "918541030170";

    sendHintBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const message = "Oye! Maine surprise dekha. Ab mujhe sach mein chocolate aur pampering chahiye. Jaldi laa kar de! 🥺🍫🍦";
        // Updated to use the specific number
        const whatsappUrl = `https://wa.me/${myNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });

    // --- Interactive Treats Logic (New Feature) ---
    // Makes the treats clickable to send specific requests
    const treats = document.querySelectorAll('.treat');
    treats.forEach(treat => {
        treat.addEventListener('click', (e) => {
            e.stopPropagation();
            // Get the text of the treat (e.g., "Teri Fav Chocolate 🍫")
            const item = treat.innerText;
            const message = `Oye Sun! Mujhe ${item} chahiye abhi ke abhi! 🥺❤️ Jaldi intezaar mat karwa!`;
            const whatsappUrl = `https://wa.me/${myNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');

            // Visual feedback
            treat.style.transform = "scale(0.9)";
            setTimeout(() => treat.style.transform = "scale(1)", 100);
        });
    });

    // --- Open When Logic ---
    const waLink = "https://wa.me/" + myNumber;

    // Helper to create a cute button
    const btn = (text, msg) => `<br><a href="${waLink}?text=${encodeURIComponent(msg)}" target="_blank" style="display:inline-block; margin-top:10px; padding:8px 15px; background:#25d366; color:white; border-radius:20px; text-decoration:none; font-size:0.9rem; box-shadow:0 2px 5px rgba(0,0,0,0.2);">Connect w/ Me: ${text} 💬</a>`;

    const messages = {
        'cramps': `
            <h3>Jab Cramps Ho 😣</h3>
            <p>Pata hai dard ho raha hai. Drama band kar aur hot water bottle le le! (Jk, take care meri jaan) ❤️</p>
            <p>Thoda aaram kar le, mobile side mein rakh de.</p>
            <p style="font-size: 3rem;">🧸💊💧</p>
            ${btn("Dard ho raha hai? 🥺", "Oye! Cramps hain, thoda pamper kar de please! 🥺")}
        `,
        'sad': `
            <h3>Jab Mood Kharab Ho 😢</h3>
            <p>Ro mat pagli, main hoon na tere saath! Hamesha.</p>
            <p>Smile kar, warna daant padegi! 😊</p>
            <p>Yeh le dher saara pyaar.</p>
            <p style="font-size: 3rem;">🌈☀️🌻</p>
             ${btn("Baat karni hai? 👂", "Mera mood kharab hai, mujhe call kar! 🥺")}
        `,
        'angry': `
            <h3>Jab Gussa Aaye 😡</h3>
            <p>Shant gadadhari bheem, shant! Gussa thook de.</p>
            <p>Lambe saans le aur chill maar. (Aur mujhe mat daantna).</p>
            <p style="font-size: 3rem;">😤🍫🧘‍♀️</p>
             ${btn("Gussa nikalna hai? 😤", "Mujhe bohot gussa aa raha hai! Sun na! 😡")}
        `
    };

    envelopes.forEach(envelope => {
        envelope.addEventListener('click', () => {
            const type = envelope.getAttribute('data-type');
            modalBody.innerHTML = messages[type];
            modalOverlay.style.display = 'flex';
        });
    });

    closeModal.addEventListener('click', () => {
        modalOverlay.style.display = 'none';
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.style.display = 'none';
        }
    });

    // --- Tab Title Surprise ---
    const originalTitle = document.title;
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            document.title = "Wapas aaja gadhi! 🥺";
        } else {
            document.title = originalTitle;
        }
    });

    // --- Emergency Button Logic ---
    const emergencyBtn = document.getElementById('emergencyBtn');
    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const msg = "Emergency! 🚨 Mood off hai, jaldi call kar! Jaldi! 😭";
            const url = `https://wa.me/${myNumber}?text=${encodeURIComponent(msg)}`;
            window.open(url, '_blank');
        });
    }

    // --- Magic Cursor Trail ---
    const trailContainer = document.getElementById('cursor-trail');
    if (trailContainer) {
        const particlesList = ['❤️', '✨', '🌸', '💫', '🦋'];

        let lastTime = 0;
        document.addEventListener('mousemove', (e) => {
            const currentTime = Date.now();
            if (currentTime - lastTime < 50) return; // Limit creation rate
            lastTime = currentTime;

            createParticle(e.clientX, e.clientY);
        });

        document.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            createParticle(touch.clientX, touch.clientY);
        });

        function createParticle(x, y) {
            const particle = document.createElement('span');
            particle.classList.add('trail-particle');
            particle.innerText = particlesList[Math.floor(Math.random() * particlesList.length)];
            particle.style.position = 'absolute'; // Ensure absolute positioning

            // Random slight offset
            const offsetX = (Math.random() - 0.5) * 20;
            const offsetY = (Math.random() - 0.5) * 20;

            particle.style.left = `${x + offsetX}px`;
            particle.style.top = `${y + offsetY}px`;

            // Random color rotation for fun
            particle.style.filter = `hue-rotate(${Math.random() * 360}deg)`;

            trailContainer.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }
});
