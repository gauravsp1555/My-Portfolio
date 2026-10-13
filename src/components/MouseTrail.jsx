import React, { useEffect, useRef } from 'react';

/**
 * Interactive Neon Mouse Ribbon and Spark Trail.
 * Automatically disables on touch-only devices and sleeps during idle periods to save battery and CPU.
 */
function MouseTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Disable on touch devices without a fine mouse pointer
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    let mouseHistory = [];
    const maxParticles = 70;
    const maxHistory = 15;
    let isRunning = false;
    let idleCounter = 0;

    const mouse = { x: -100, y: -100, active: false };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.5 + 0.2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.size = Math.random() * 3 + 2;
        this.shrink = Math.random() * 0.04 + 0.03;
        this.hue = Math.random() * 360;
        this.alpha = 1.0;
        this.decay = Math.random() * 0.02 + 0.015;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.96;
        this.vy *= 0.96;
        this.size = Math.max(0, this.size - this.shrink);
        this.alpha = Math.max(0, this.alpha - this.decay);
      }

      draw(c) {
        c.save();
        c.globalAlpha = this.alpha;
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fillStyle = `hsl(${this.hue}, 100%, 65%)`;
        c.shadowBlur = 8;
        c.shadowColor = `hsl(${this.hue}, 100%, 65%)`;
        c.fill();
        c.restore();
      }
    }

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw neon ribbon
      if (mouseHistory.length > 1) {
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#3b82f6';

        for (let i = 1; i < mouseHistory.length; i++) {
          const p1 = mouseHistory[i - 1];
          const p2 = mouseHistory[i];

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);

          const progress = i / mouseHistory.length;
          ctx.lineWidth = progress * 6;

          const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
          grad.addColorStop(0, `hsla(${(i * 15) % 360}, 100%, 65%, ${progress * 0.15})`);
          grad.addColorStop(1, `hsla(${((i + 1) * 15) % 360}, 100%, 65%, ${progress * 0.85})`);

          ctx.strokeStyle = grad;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();
        }
        ctx.restore();

        if (Math.random() > 0.6) {
          mouseHistory.shift();
        }
      }

      // Draw floating sparks
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        if (p.alpha <= 0 || p.size <= 0) {
          particles.splice(i, 1);
        } else {
          p.draw(ctx);
        }
      }

      // Check if idle and can sleep
      if (mouseHistory.length <= 1 && particles.length === 0) {
        idleCounter++;
        if (idleCounter > 30) {
          isRunning = false;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          return;
        }
      } else {
        idleCounter = 0;
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    const startLoopIfNeeded = () => {
      idleCounter = 0;
      if (!isRunning) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(loop);
      }
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      mouseHistory.push({ x: mouse.x, y: mouse.y });
      if (mouseHistory.length > maxHistory) {
        mouseHistory.shift();
      }

      if (particles.length < maxParticles) {
        particles.push(new Particle(mouse.x, mouse.y));
      }

      startLoopIfNeeded();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
}

export default MouseTrail;
