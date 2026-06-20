import React, { useEffect, useRef } from 'react';

// Palette from the wedding color scheme
const PETAL_COLORS = [
    'rgba(162, 196, 211, 0.65)',  // Baby blue
    'rgba(122, 158, 172, 0.55)',  // Deep blue
    'rgba(234, 230, 219, 0.70)',  // Cream
    'rgba(194, 178, 143, 0.45)',  // Gold accent
    'rgba(180, 200, 215, 0.50)',  // Light blue
    'rgba(210, 225, 232, 0.60)',  // Pale sky
];

function createPetal(canvasWidth, canvasHeight, fromTop = false) {
    return {
        x: Math.random() * canvasWidth,
        // Start randomly anywhere entirely on canvas or spawn slightly above
        y: fromTop ? -20 - Math.random() * 60 : Math.random() * canvasHeight,
        size: 6 + Math.random() * 14,        // 6–20px
        speedY: 0.4 + Math.random() * 0.9,   // gentle fall
        speedX: (Math.random() - 0.5) * 0.6, // slight horizontal drift
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: 0.006 + Math.random() * 0.008,
        swayAmount: 0.5 + Math.random() * 1.2,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        opacity: 0.3 + Math.random() * 0.5,
        scaleX: 0.4 + Math.random() * 0.6,  // squish ratio for petal shape
    };
}

function drawPetal(ctx, petal, time) {
    ctx.save();
    ctx.translate(petal.x, petal.y);
    ctx.rotate(petal.rotation);
    ctx.scale(petal.scaleX, 1);

    // Draw an ellipse as the petal with a soft watercolor look
    ctx.beginPath();
    ctx.ellipse(0, 0, petal.size, petal.size * 0.45, 0, 0, Math.PI * 2);

    // Radial gradient for watercolor depth
    const grad = ctx.createRadialGradient(
        -petal.size * 0.2, -petal.size * 0.1, 0,
        0, 0, petal.size
    );
    // Parse the rgba color to add center highlight
    grad.addColorStop(0, petal.color.replace(/[\d.]+\)$/, '0.9)'));
    grad.addColorStop(0.6, petal.color);
    grad.addColorStop(1, petal.color.replace(/[\d.]+\)$/, '0.05)'));

    ctx.fillStyle = grad;
    ctx.shadowColor = petal.color;
    ctx.shadowBlur = 4;
    ctx.fill();
    ctx.restore();
}

export default function FloralCanvas() {
    const canvasRef = useRef(null);
    const petalsRef = useRef([]);
    const animFrameRef = useRef(null);
    const timeRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        // Use a container reference for the document size
        const getDocHeight = () => Math.max(
            document.body.scrollHeight, document.documentElement.scrollHeight,
            document.body.offsetHeight, document.documentElement.offsetHeight,
            document.body.clientHeight, document.documentElement.clientHeight
        );
        const getDocWidth = () => Math.max(
            document.body.scrollWidth, document.documentElement.scrollWidth,
            document.body.offsetWidth, document.documentElement.offsetWidth,
            document.body.clientWidth, document.documentElement.clientWidth
        );

        let currentWidth = 0;
        let currentHeight = 0;

        const syncCanvasSize = () => {
            const newWidth = getDocWidth();
            const newHeight = getDocHeight();

            // Only update if size changed
            if (newWidth !== currentWidth || newHeight !== currentHeight) {
                currentWidth = newWidth;
                currentHeight = newHeight;
                canvas.width = newWidth;
                canvas.height = newHeight;

                // Adjust petals count proportional to area while preventing crazy overhead
                const baseWidth = Math.min(newWidth, 1200);
                const density = 25; // petals per 1000 pixels height & baseWidth max
                const heightRatio = newHeight / 1000;
                let targetCount = Math.floor(baseWidth / 30 * heightRatio);

                // Cap to avoid breaking performance on huge pages
                if (targetCount > 500) targetCount = 500;
                if (targetCount < 30) targetCount = 30;

                const currentPetals = petalsRef.current.length;
                if (targetCount > currentPetals) {
                    petalsRef.current = [
                        ...petalsRef.current,
                        ...Array.from({ length: targetCount - currentPetals }, () =>
                            createPetal(newWidth, newHeight, false)
                        ),
                    ];
                } else if (targetCount < currentPetals) {
                    petalsRef.current = petalsRef.current.slice(0, targetCount);
                }
            }
        };

        syncCanvasSize();

        // Listen to window resize and body resize
        window.addEventListener('resize', syncCanvasSize);
        let resizeObserver;
        if ('ResizeObserver' in window) {
            resizeObserver = new ResizeObserver(() => syncCanvasSize());
            resizeObserver.observe(document.body);
        }

        let lastScrollY = window.scrollY;
        let scrollVelocity = 0;
        
        const onScroll = () => {
            const currentScrollY = window.scrollY;
            const deltaY = currentScrollY - lastScrollY;
            // Only accelerate on scroll down or scroll up (we can use absolute for general flutter)
            scrollVelocity = Math.min(Math.abs(deltaY) * 0.15, 20); // max speed cap
            lastScrollY = currentScrollY;
        };

        window.addEventListener('scroll', onScroll, { passive: true });

        const animate = () => {
            timeRef.current += 1;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Decay scroll velocity for smooth deceleration
            scrollVelocity *= 0.92;

            const petals = petalsRef.current;

            for (let i = 0; i < petals.length; i++) {
                const p = petals[i];

                // Gentle sinusoidal sway
                const sway = Math.sin(timeRef.current * p.swaySpeed + p.swayOffset) * p.swayAmount;
                p.x += p.speedX + sway * 0.04;
                // Add scrollVelocity to speedY so they fall faster while scrolling
                p.y += p.speedY + Math.abs(sway) * 0.01 + scrollVelocity * (p.size / 10);
                p.rotation += p.rotationSpeed + (scrollVelocity * 0.005);
                p.swayOffset += p.swaySpeed + (scrollVelocity * 0.002);

                // Fade in near top
                const fadeZone = 80;
                if (p.y < fadeZone && p.y > 0) {
                    ctx.globalAlpha = (p.y / fadeZone) * p.opacity;
                } else if (p.y > canvas.height - fadeZone) {
                    // Fade out near bottom
                    ctx.globalAlpha = Math.max(0, ((canvas.height - p.y) / fadeZone) * p.opacity);
                } else {
                    ctx.globalAlpha = p.opacity;
                }

                drawPetal(ctx, p, timeRef.current);

                // Reset when petal falls below canvas entirely or drastically off side
                if (p.y > canvas.height + 30 || p.x < -100 || p.x > canvas.width + 100) {
                    petalsRef.current[i] = createPetal(canvas.width, canvas.height, true);
                }
            }

            ctx.globalAlpha = 1;
            animFrameRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', syncCanvasSize);
            window.removeEventListener('scroll', onScroll);
            if (resizeObserver) resizeObserver.disconnect();
            if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                pointerEvents: 'none',
                zIndex: 0, // Behind the content stack
            }}
        />
    );
}
