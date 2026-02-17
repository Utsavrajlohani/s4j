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
    sendHintBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const message = "Oye! Maine surprise dekha. Ab mujhe sach mein chocolate aur pampering chahiye. Jaldi laa kar de! 🥺🍫🍦";
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });

    // --- Open When Logic ---
    const messages = {
        'cramps': `
            <h3>Jab Cramps Ho 😣</h3>
            <p>Pata hai dard ho raha hai. Drama band kar aur hot water bottle le le! (Jk, take care meri jaan) ❤️</p>
            <p>Thoda aaram kar le, mobile side mein rakh de.</p>
            <p style="font-size: 3rem;">🧸💊💧</p>
        `,
        'sad': `
            <h3>Jab Mood Kharab Ho 😢</h3>
            <p>Ro mat pagli, main hoon na tere saath! Hamesha.</p>
            <p>Smile kar, warna daant padegi! 😊</p>
            <p>Yeh le dher saara pyaar.</p>
            <p style="font-size: 3rem;">🌈☀️🌻</p>
        `,
        'angry': `
            <h3>Jab Gussa Aaye 😡</h3>
            <p>Shant gadadhari bheem, shant! Gussa thook de.</p>
            <p>Lambe saans le aur chill maar. (Aur mujhe mat daantna).</p>
            <p style="font-size: 3rem;">😤🍫🧘‍♀️</p>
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
});
