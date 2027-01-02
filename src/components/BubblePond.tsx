"use client";

import { useEffect, useRef } from "react";

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  hue: string;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

export default function BubblePond() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = ["16, 185, 129", "52, 211, 153", "6, 182, 212"];

    const spawnBubble = (x?: number, y?: number, boost = false): Bubble => ({
      x: x ?? Math.random() * width,
      y: y ?? height + Math.random() * 60,
      r: boost ? 4 + Math.random() * 10 : 3 + Math.random() * 12,
      vy: boost ? -(1.2 + Math.random() * 1.6) : -(0.4 + Math.random() * 0.9),
      vx: (Math.random() - 0.5) * 0.6,
      alpha: boost ? 0.45 : 0.15 + Math.random() * 0.2,
      hue: colors[Math.floor(Math.random() * colors.length)],
    });

    const bubbles: Bubble[] = Array.from({ length: 28 }, () =>
      spawnBubble(Math.random() * width, Math.random() * height)
    );
    const ripples: Ripple[] = [];

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onClick = (e: MouseEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 4, maxR: 70, alpha: 0.45 });
      for (let i = 0; i < 4; i++) {
        bubbles.push(spawnBubble(e.clientX + (Math.random() - 0.5) * 24, e.clientY, true));
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("click", onClick);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.y += b.vy;
        b.x += b.vx + Math.sin(b.y * 0.02) * 0.25;

        const grad = ctx.createRadialGradient(
          b.x - b.r * 0.3,
          b.y - b.r * 0.3,
          b.r * 0.1,
          b.x,
          b.y,
          b.r
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${b.alpha * 0.65})`);
        grad.addColorStop(0.45, `rgba(${b.hue}, ${b.alpha * 0.3})`);
        grad.addColorStop(1, `rgba(${b.hue}, ${b.alpha * 0.08})`);

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = `rgba(${b.hue}, ${b.alpha * 0.85})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (b.y < -b.r * 2) {
          if (bubbles.length > 28) {
            bubbles.splice(i, 1);
          } else {
            bubbles[i] = spawnBubble();
          }
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 1.8;
        rp.alpha *= 0.95;

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(52, 211, 153, ${rp.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        if (rp.r >= rp.maxR || rp.alpha < 0.02) {
          ripples.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
