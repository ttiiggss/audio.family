/* ========================================
   Audio.Family — Hero Waveform Animation
   ======================================== */

export function initWaveform() {
    const canvas = document.getElementById('waveform-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;

    function resize() {
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
    }

    function draw() {
        const w = canvas.getBoundingClientRect().width;
        const h = canvas.getBoundingClientRect().height;
        const centerY = h / 2;

        ctx.clearRect(0, 0, w, h);

        // Draw multiple overlapping waves
        const waves = [
            { amplitude: 25, frequency: 0.015, speed: 0.02, color: 'rgba(108, 99, 255, 0.5)', lineWidth: 2.5 },
            { amplitude: 18, frequency: 0.02, speed: 0.03, color: 'rgba(139, 131, 255, 0.35)', lineWidth: 2 },
            { amplitude: 30, frequency: 0.01, speed: 0.015, color: 'rgba(255, 184, 108, 0.25)', lineWidth: 2 },
            { amplitude: 12, frequency: 0.025, speed: 0.04, color: 'rgba(108, 99, 255, 0.2)', lineWidth: 1.5 },
        ];

        waves.forEach((wave) => {
            ctx.beginPath();
            ctx.strokeStyle = wave.color;
            ctx.lineWidth = wave.lineWidth;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            for (let x = 0; x <= w; x++) {
                // Create an envelope so wave fades at edges
                const normalX = x / w;
                const envelope = Math.sin(normalX * Math.PI);
                const y = centerY +
                    Math.sin(x * wave.frequency + time * wave.speed) * wave.amplitude * envelope +
                    Math.sin(x * wave.frequency * 1.8 + time * wave.speed * 0.7) * wave.amplitude * 0.3 * envelope;

                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }

            ctx.stroke();
        });

        // Center dot pulse
        const pulseRadius = 4 + Math.sin(time * 0.05) * 2;
        const pulseAlpha = 0.4 + Math.sin(time * 0.05) * 0.3;

        ctx.beginPath();
        ctx.arc(w / 2, centerY, pulseRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(108, 99, 255, ${pulseAlpha})`;
        ctx.fill();

        // Glow around center
        ctx.beginPath();
        ctx.arc(w / 2, centerY, pulseRadius + 8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(108, 99, 255, ${pulseAlpha * 0.15})`;
        ctx.fill();

        time += 1;
        animationId = requestAnimationFrame(draw);
    }

    // Initialize
    resize();
    draw();

    window.addEventListener('resize', () => {
        resize();
    });

    // Pause when not visible
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    if (!animationId) draw();
                } else {
                    cancelAnimationFrame(animationId);
                    animationId = null;
                }
            });
        },
        { threshold: 0.1 }
    );

    observer.observe(canvas);
}
