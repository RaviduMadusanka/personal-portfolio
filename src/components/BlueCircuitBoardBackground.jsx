import React, { useEffect, useRef } from 'react';

export default function BlueCircuitBoardBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
      initCircuits();
    };

    window.addEventListener('resize', handleResize);

    // Subtle sparse floating dust
    const particles = [];
    for (let i = 0; i < 18; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.14,
        size: Math.random() * 1.4 + 0.6,
        alpha: Math.random() * 0.25 + 0.08,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let circuits = [];
    let pulses = [];

    const initCircuits = () => {
      circuits = [];
      pulses = [];

      const scale = Math.min(width / 1200, height / 700, 1.0);

      // Refined, sparse corner/edge PCB traces so the hero text stays clean and uncluttered
      const trackDefinitions = [
        // Top-left gentle traces
        { startY: 0.12, startX: 0.0, isMain: false, bends: [{ dx: 130 * scale, dy: 0 }, { dx: 35 * scale, dy: 28 * scale }, { dx: 140 * scale, dy: 0 }] },
        { startY: 0.18, startX: 0.0, isMain: true, bends: [{ dx: 170 * scale, dy: 0 }, { dx: 45 * scale, dy: 35 * scale }, { dx: 160 * scale, dy: 0 }, { dx: 30 * scale, dy: -20 * scale }, { dx: 90 * scale, dy: 0 }] },

        // Mid-left subtle framing trace
        { startY: 0.44, startX: 0.0, isMain: false, bends: [{ dx: 95 * scale, dy: 0 }, { dx: 35 * scale, dy: 30 * scale }, { dx: 110 * scale, dy: 0 }] },

        // Lower-left clean traces
        { startY: 0.74, startX: 0.0, isMain: true, bends: [{ dx: 180 * scale, dy: 0 }, { dx: 40 * scale, dy: -28 * scale }, { dx: 170 * scale, dy: 0 }, { dx: 35 * scale, dy: 25 * scale }, { dx: 110 * scale, dy: 0 }] },
        { startY: 0.84, startX: 0.0, isMain: false, bends: [{ dx: 140 * scale, dy: 0 }, { dx: 35 * scale, dy: 24 * scale }, { dx: 150 * scale, dy: 0 }] },
        { startY: 0.91, startX: 0.02, isMain: false, bends: [{ dx: 110 * scale, dy: 0 }, { dx: 30 * scale, dy: -18 * scale }, { dx: 130 * scale, dy: 0 }] },

        // Subtle right-edge accent trace
        { startY: 0.22, startX: 1.0, isMain: false, bends: [{ dx: -110 * scale, dy: 0 }, { dx: -30 * scale, dy: 25 * scale }, { dx: -95 * scale, dy: 0 }] },
        { startY: 0.80, startX: 1.0, isMain: false, bends: [{ dx: -130 * scale, dy: 0 }, { dx: -35 * scale, dy: -25 * scale }, { dx: -100 * scale, dy: 0 }] },
      ];

      trackDefinitions.forEach((def, idx) => {
        const startX = def.startX * width;
        const startY = def.startY * height;

        const points = [{ x: startX, y: startY }];
        let curX = startX;
        let curY = startY;

        def.bends.forEach((b) => {
          curX += b.dx;
          curY += b.dy;
          points.push({ x: curX, y: curY });
        });

        circuits.push({
          points,
          startX,
          startY,
          terminal: points[points.length - 1],
          isMain: def.isMain,
        });

        pulses.push({
          circuitIdx: idx,
          progress: Math.random(),
          speed: 0.002 + Math.random() * 0.0018,
        });
      });
    };

    initCircuits();

    // Helper: Draw minimal clean terminal node
    const drawTerminalPad = (x, y, radius, isMain) => {
      ctx.save();
      ctx.strokeStyle = isMain ? 'rgba(56, 210, 255, 0.45)' : 'rgba(56, 170, 255, 0.28)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = isMain ? 'rgba(125, 230, 255, 0.55)' : 'rgba(56, 189, 248, 0.35)';
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    let time = 0;

    const render = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // --- 1. Unified Deep Midnight Navy Backdrop matching rest of site (#00061a) ---
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#020c2b');
      bgGrad.addColorStop(0.5, '#010822');
      bgGrad.addColorStop(1, '#00061a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft left ambient royal blue light
      const leftGlow = ctx.createRadialGradient(
        width * 0.15,
        height * 0.35,
        10,
        width * 0.15,
        height * 0.35,
        width * 0.5
      );
      leftGlow.addColorStop(0, 'rgba(0, 85, 220, 0.18)');
      leftGlow.addColorStop(0.6, 'rgba(0, 40, 140, 0.07)');
      leftGlow.addColorStop(1, 'rgba(0, 6, 26, 0)');
      ctx.fillStyle = leftGlow;
      ctx.fillRect(0, 0, width, height);

      // Soft cyan-blue ambient aura behind right portrait
      const hx = width > 1024 ? width * 0.77 : width * 0.5;
      const hy = width > 1024 ? height * 0.50 : height * 0.72;
      const hudR = Math.min(width * 0.20, height * 0.34, 210);

      const rightGlow = ctx.createRadialGradient(hx, hy, 20, hx, hy, hudR * 1.9);
      rightGlow.addColorStop(0, 'rgba(0, 190, 255, 0.14)');
      rightGlow.addColorStop(0.5, 'rgba(30, 80, 220, 0.06)');
      rightGlow.addColorStop(1, 'rgba(0, 6, 26, 0)');
      ctx.fillStyle = rightGlow;
      ctx.fillRect(0, 0, width, height);

      // --- 2. Whisper-subtle architectural dot matrix ---
      const gridSpacing = 36;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.065)';
      for (let gx = gridSpacing; gx < width; gx += gridSpacing) {
        for (let gy = gridSpacing; gy < height - 40; gy += gridSpacing) {
          ctx.fillRect(gx, gy, 1.2, 1.2);
        }
      }

      // --- 3. Subtle Delicate Circuit Traces ---
      circuits.forEach((c) => {
        const pts = c.points;
        if (pts.length < 2) return;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }

        ctx.strokeStyle = c.isMain
          ? 'rgba(56, 195, 255, 0.22)'
          : 'rgba(30, 130, 240, 0.14)';
        ctx.lineWidth = c.isMain ? 1.5 : 1;
        ctx.stroke();
        ctx.restore();

        const term = pts[pts.length - 1];
        drawTerminalPad(term.x, term.y, c.isMain ? 3.2 : 2.3, c.isMain);
      });

      // --- 4. Calm Data Pulses along the traces ---
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      pulses.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) p.progress = 0;

        const circuit = circuits[p.circuitIdx];
        if (!circuit) return;
        const pts = circuit.points;

        const totalSegments = pts.length - 1;
        const currentSegment = Math.min(Math.floor(p.progress * totalSegments), totalSegments - 1);
        const segmentProgress = p.progress * totalSegments - currentSegment;

        const p1 = pts[currentSegment];
        const p2 = pts[currentSegment + 1];

        const curX = p1.x + (p2.x - p1.x) * segmentProgress;
        const curY = p1.y + (p2.y - p1.y) * segmentProgress;

        // Fade pulse nicely near start and end
        const edgeFade = Math.sin(p.progress * Math.PI);

        const pulseGlow = ctx.createRadialGradient(curX, curY, 0, curX, curY, circuit.isMain ? 10 : 7);
        pulseGlow.addColorStop(0, `rgba(180, 245, 255, ${0.75 * edgeFade})`);
        pulseGlow.addColorStop(0.5, `rgba(0, 180, 255, ${0.35 * edgeFade})`);
        pulseGlow.addColorStop(1, 'rgba(0, 80, 200, 0)');
        ctx.fillStyle = pulseGlow;
        ctx.beginPath();
        ctx.arc(curX, curY, circuit.isMain ? 10 : 7, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();

      // --- 5. Understated Minimal Orbital Rings behind the right portrait ---
      if (width > 768) {
        ctx.save();
        ctx.translate(hx, hy);

        // Outer thin dashed ring
        ctx.save();
        ctx.rotate(time * 0.12);
        ctx.strokeStyle = 'rgba(0, 210, 255, 0.12)';
        ctx.lineWidth = 1;
        ctx.setLineDash([6, 14]);
        ctx.beginPath();
        ctx.arc(0, 0, hudR * 1.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Inner subtle segmented arcs
        ctx.save();
        ctx.rotate(-time * 0.18);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.15)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, hudR * 1.08, 0.2, Math.PI * 0.75);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, hudR * 1.08, Math.PI * 1.1, Math.PI * 1.65);
        ctx.stroke();
        ctx.restore();

        ctx.restore();
      }

      // --- 6. Gentle Sparse Floating Particles ---
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const currentAlpha = p.alpha * (Math.sin(time * 2 + p.phase) * 0.35 + 0.65);
        ctx.fillStyle = `rgba(100, 210, 255, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
