/* ==========================================
   CANDYLAND EXTRAORDINAIRE - SINGLE PAGE ENGINE
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
    try { initCanvases(); } catch (e) { console.error("Canvases error:", e); }
    try { initIceCreamCone(); } catch (e) { console.error("Ice cream error:", e); }
    try { initKinderJoyEgg(); } catch (e) { console.error("Kinder joy egg error:", e); }
    try { initEntranceScreen(); } catch (e) { console.error("Entrance setup error:", e); }
});

// --------------------------------------
// 1. CANVASES AND SHOWER PARTICLES
// --------------------------------------
let canvasConfetti, ctxConfetti;
let canvasWand, ctxWand;
let wandParticles = [];
let confettiParticles = [];
let mouseX = -100, mouseY = -100;
let lastMouseX = -100, lastMouseY = -100;

function initCanvases() {
    canvasConfetti = document.getElementById("canvas-candyshower");
    ctxConfetti = canvasConfetti.getContext("2d");

    canvasWand = document.getElementById("canvas-wand");
    ctxWand = canvasWand.getContext("2d");

    resizeCanvases();
    window.addEventListener("resize", resizeCanvases);

    // Track cursor trail
    window.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        let dist = Math.hypot(mouseX - lastMouseX, mouseY - lastMouseY);
        if (dist > 15) {
            spawnHeartTrail(mouseX, mouseY);
            lastMouseX = mouseX;
            lastMouseY = mouseY;
        }
    });

    // Populate initial background falling sprinkles & hearts
    for (let i = 0; i < 40; i++) {
        confettiParticles.push(createCandyParticle(true));
    }

    requestAnimationFrame(animationLoop);
}

function resizeCanvases() {
    if (canvasConfetti) {
        canvasConfetti.width = window.innerWidth;
        canvasConfetti.height = window.innerHeight;
    }
    if (canvasWand) {
        canvasWand.width = window.innerWidth;
        canvasWand.height = window.innerHeight;
    }
}

// --------------------------------------
// CANDY PARTICLE GENERATORS
// --------------------------------------

// Trails trailing cursor
function spawnHeartTrail(x, y) {
    const colors = ["#ff007f", "#00ff66", "#00f0ff", "#ffd700", "#ff8c00"];
    for (let i = 0; i < 2; i++) {
        wandParticles.push({
            x: x + (Math.random() - 0.5) * 8,
            y: y + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2 - 1,
            size: Math.random() * 8 + 6,
            maxLife: Math.random() * 20 + 15,
            life: 0,
            color: colors[Math.floor(Math.random() * colors.length)],
            type: Math.random() > 0.4 ? "heart" : "dot"
        });
    }
}

// Spawns heart explosion on Kinder Joy click
function spawnHeartsBlast(x, y) {
    const colors = ["#ff007f", "#00f0ff", "#ff8c00", "#ff69b4", "#ffd700"];
    
    for (let i = 0; i < 50; i++) {
        let angle = Math.random() * Math.PI * 2;
        let speed = Math.random() * 8 + 3;
        wandParticles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.5,
            size: Math.floor(Math.random() * 10) + 8,
            maxLife: Math.random() * 35 + 25,
            life: 0,
            color: colors[Math.floor(Math.random() * colors.length)],
            type: "heart",
            angle: Math.random() * Math.PI * 2,
            vAngle: (Math.random() - 0.5) * 0.1
        });
    }
}

// Background falling candy & hearts
function createCandyParticle(prePopulate = false) {
    const colors = ["#ff007f", "#00f0ff", "#ffd700", "#ff8c00", "#ff69b4"];
    const types = ["dot", "heart", "jellybean"];
    return {
        type: types[Math.floor(Math.random() * types.length)],
        x: Math.random() * (canvasConfetti?.width || window.innerWidth),
        y: prePopulate ? Math.random() * (canvasConfetti?.height || window.innerHeight) : -20,
        vx: Math.random() * 1.5 - 0.75,
        vy: Math.random() * 1.8 + 1.0,
        size: Math.floor(Math.random() * 8) + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.04
    };
}

// Helper to draw a heart on canvas
function drawCanvasHeart(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.quadraticCurveTo(x, y, x - size / 2, y);
    ctx.quadraticCurveTo(x - size, y, x - size, y + size / 2);
    ctx.quadraticCurveTo(x - size, y + size, x, y + size * 1.3);
    ctx.quadraticCurveTo(x + size, y + size, x + size, y + size / 2);
    ctx.quadraticCurveTo(x + size, y, x + size / 2, y);
    ctx.quadraticCurveTo(x, y, x, y + size / 4);
    ctx.closePath();
    ctx.fill();
}

// --------------------------------------
// MAIN ANIMATION LOOP
// --------------------------------------
function animationLoop() {
    // 1. Draw cursor trail (candy stars and dots)
    ctxWand.clearRect(0, 0, canvasWand.width, canvasWand.height);
    for (let i = wandParticles.length - 1; i >= 0; i--) {
        let p = wandParticles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06; // gravity
        if (p.angle !== undefined) p.angle += p.vAngle || 0;

        let alpha = 1 - (p.life / p.maxLife);
        if (alpha <= 0) {
            wandParticles.splice(i, 1);
            continue;
        }

        ctxWand.save();
        ctxWand.globalAlpha = alpha;
        ctxWand.fillStyle = p.color;

        if (p.type === "heart") {
            drawCanvasHeart(ctxWand, p.x, p.y, p.size);
        } else {
            ctxWand.beginPath();
            ctxWand.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
            ctxWand.fill();
        }

        ctxWand.restore();
    }

    // 2. Draw nonstop background candy sprinkles shower
    ctxConfetti.clearRect(0, 0, canvasConfetti.width, canvasConfetti.height);
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
        let p = confettiParticles[i];
        p.y += p.vy;
        p.x += p.vx;
        p.angle += p.vAngle;

        if (p.y > canvasConfetti.height + 20) {
            confettiParticles[i] = createCandyParticle(false);
            continue;
        }

        ctxConfetti.save();
        ctxConfetti.fillStyle = p.color;

        if (p.type === "heart") {
            drawCanvasHeart(ctxConfetti, p.x, p.y, p.size);
        } else if (p.type === "jellybean") {
            ctxConfetti.translate(p.x, p.y);
            ctxConfetti.rotate(p.angle);
            ctxConfetti.beginPath();
            if (ctxConfetti.roundRect) {
                ctxConfetti.roundRect(-p.size, -p.size/2, p.size * 2, p.size, p.size/2);
            } else {
                ctxConfetti.rect(-p.size, -p.size/2, p.size * 2, p.size);
            }
            ctxConfetti.fill();
        } else {
            ctxConfetti.beginPath();
            ctxConfetti.arc(p.x, p.y, p.size/2, 0, Math.PI * 2);
            ctxConfetti.fill();
        }

        ctxConfetti.restore();
    }

    requestAnimationFrame(animationLoop);
}

// --------------------------------------
// 2. MINI ICE CREAM CONE CODES
// --------------------------------------
const miniScoopNotes = {
    future: "OUR FUTURE 🔮\nTo shared dreams, endless kisses, and loving forever!",
    heart: "WARM HEART ❤\nYour beautiful loving soul keeps my whole world cozy!",
    love: "PURE LOVE 🍓\n100% devotion and sweet butterflies. You are my queen!"
};

function initIceCreamCone() {
    const scoops = document.querySelectorAll(".mini-scoop");
    const plaque = document.getElementById("conePlaque");

    scoops.forEach(scoop => {
        scoop.addEventListener("mouseenter", () => {
            const scoopType = scoop.getAttribute("data-scoop");
            plaque.innerText = miniScoopNotes[scoopType];
            plaque.style.color = "var(--color-strawberry)";
            scoop.classList.add("scoop-jiggle-active");
            playSoftPop();
        });

        scoop.addEventListener("mouseleave", () => {
            scoop.classList.remove("scoop-jiggle-active");
        });
    });
}

// --------------------------------------
// 3. KINDER JOY EGG REVEAL
// --------------------------------------
let eggCracked = false;

function initKinderJoyEgg() {
    const egg = document.getElementById("miniEgg");
    const revealBox = document.getElementById("eggRevealNote");

    egg.addEventListener("click", () => {
        if (eggCracked) return;

        eggCracked = true;
        egg.classList.add("cracked");

        // Sound chime blast
        playEggChime();

        // Explosion hearts
        const rect = egg.getBoundingClientRect();
        spawnHeartsBlast(rect.left + rect.width / 2, rect.top + rect.height / 2);

        // Change card label
        revealBox.innerHTML = "❤ FOREVER YOURS ❤";
        revealBox.style.color = "var(--color-strawberry)";
        revealBox.style.animation = "key-wiggle 0.5s infinite alternate";
    });
}

// --------------------------------------
// 4. MUSIC-BOX SYNTHESIZED LULLABY
// --------------------------------------
let audioCtx = null;
let melodyInterval = null;
let musicBoxActive = false;
let sequencerStep = 0;

// Gentle arpeggio progression representing love
// Chords: C-major, G-major, A-minor, F-major
const chordsSeq = [
    [1046.50, 1318.51, 1567.98, 2093.00], // C6, E6, G6, C7 (C Major)
    [783.99, 987.77, 1174.66, 1567.98],   // G5, B5, D6, G6 (G Major)
    [880.00, 1046.50, 1318.51, 1760.00],  // A5, C6, E6, A6 (A Minor)
    [698.46, 880.00, 1046.50, 1396.91]   // F5, A5, C6, F6 (F Major)
];

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
    return audioCtx;
}

function startMusicBoxSequencer() {
    if (melodyInterval) clearInterval(melodyInterval);

    melodyInterval = setInterval(() => {
        if (!musicBoxActive) return;

        // Sequence calculation
        let chordIdx = Math.floor(sequencerStep / 8) % chordsSeq.length;
        let noteIdx = sequencerStep % 4; // arpeggiate back and forth
        if ((sequencerStep % 8) >= 4) {
            // Descend note sequence
            noteIdx = 3 - (sequencerStep % 4);
        }

        let baseFreq = chordsSeq[chordIdx][noteIdx];
        playMusicBoxNote(baseFreq);

        sequencerStep++;
    }, 200); // 200ms step note durations
}

function playMusicBoxNote(freq) {
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;

        let osc = ctx.createOscillator();
        let gain = ctx.createGain();

        // High rounded sine wave for pure glass music-box chime
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        // Exponential decay for plucked sound
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.06, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.7);
    } catch (e) {
        console.warn("Chime failed", e);
    }
}

function playSoftPop() {
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;
        let osc = ctx.createOscillator();
        let gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(700, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.04);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
    } catch (e) {}
}

function playEggChime() {
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;
        // Rising cascade chime arpeggio
        const chimeNotes = [523.25, 659.25, 783.99, 1046.50];
        chimeNotes.forEach((freq, idx) => {
            let osc = ctx.createOscillator();
            let gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + idx * 0.06);
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.05, now + idx * 0.06 + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.3);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + idx * 0.06);
            osc.stop(now + idx * 0.06 + 0.35);
        });
    } catch (e) {}
}

function playWindupNoise() {
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;
        // Cute clicking clockwork windup sound
        for (let i = 0; i < 4; i++) {
            let osc = ctx.createOscillator();
            let gain = ctx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(150, now + i * 0.1);
            gain.gain.setValueAtTime(0.04, now + i * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.06);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + i * 0.1);
            osc.stop(now + i * 0.1 + 0.08);
        }
    } catch (e) {}
}

// --------------------------------------
// 5. ENTRANCE SCREEN & LOVE GAME
// --------------------------------------
function initEntranceScreen() {
    const overlay = document.getElementById("entranceOverlay");
    const giftBox = document.getElementById("giftBoxContainer");
    const openBtn = document.getElementById("openGiftBtn");
    const modal = document.getElementById("loveQuestionModal");
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const audio = document.getElementById("candyAudio");

    // Click unwrapping gift
    openBtn.addEventListener("click", () => {
        playSoftPop();
        // Hide gift box
        giftBox.classList.add("hidden-modal");
        // Show love question modal
        modal.classList.remove("hidden-modal");
        setTimeout(() => {
            modal.classList.add("show-modal");
        }, 50);
    });

    // "No" Button Bouncing Run-away Logic!
    const escapeNoButton = (e) => {
        playSoftPop();
        // Generate random coordinates inside the safe area of the viewport
        const buttonWidth = 120;
        const buttonHeight = 50;
        
        // Ensure it stays inside the viewport bounds
        const maxX = window.innerWidth - buttonWidth;
        const maxY = window.innerHeight - buttonHeight;
        
        const randomX = Math.max(10, Math.random() * maxX);
        const randomY = Math.max(10, Math.random() * maxY);
        
        noBtn.style.position = "fixed";
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        noBtn.style.zIndex = "100000";
    };

    noBtn.addEventListener("mouseenter", escapeNoButton);
    noBtn.addEventListener("click", escapeNoButton);
    noBtn.addEventListener("touchstart", (e) => {
        e.preventDefault();
        escapeNoButton(e);
    });

    // "Yes" Button Action - Triggers Remo Birthday BGM!
    yesBtn.addEventListener("click", () => {
        window.handleLoveYesManual();
    });
}

// Bulletproof inline fallbacks for absolute reliability
window.handleUnwrapGiftManual = function() {
    try {
        playSoftPop();
        const giftBox = document.getElementById("giftBoxContainer");
        const modal = document.getElementById("loveQuestionModal");
        if (giftBox) giftBox.classList.add("hidden-modal");
        if (modal) {
            modal.classList.remove("hidden-modal");
            setTimeout(() => {
                modal.classList.add("show-modal");
            }, 50);
        }
    } catch (e) {
        console.error("Manual unwrap click handling exception:", e);
    }
};

window.handleLoveYesManual = function() {
    try {
        const overlay = document.getElementById("entranceOverlay");
        const audio = document.getElementById("candyAudio");

        getAudioContext();
        if (audio) {
            audio.volume = 0.6;
            audio.play().then(() => {
                console.log("Remo Birthday BGM started successfully (manual click)!");
            }).catch(err => {
                console.error("Audio autoplay failed (manual click):", err);
            });
        }

        playEggChime();

        const yesBtn = document.getElementById("yesBtn");
        if (yesBtn) {
            const rect = yesBtn.getBoundingClientRect();
            spawnHeartsBlast(rect.left + rect.width / 2, rect.top + rect.height / 2);
        }

        if (overlay) {
            overlay.style.opacity = "0";
            overlay.style.transform = "scale(1.05)";
            overlay.style.pointerEvents = "none";
        }

        musicBoxActive = true;
    } catch (e) {
        console.error("Manual love-yes click handling exception:", e);
    }
};
