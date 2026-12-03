import React, { useEffect, useRef } from 'react';

export default function CyberHUDWaveBackground() {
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
    };

    window.addEventListener('resize', handleResize);

    // Floating particles / sparks
    const particles = [];
    const particleCount = 35;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.2) * 0.5,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 1,
        color: Math.random() > 0.5 ? '#00f0ff' : '#ff007f',
        alpha: Math.random() * 0.7 + 0.3,
        pulseSpeed: Math.random() * 0.05 + 0.02,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Static/floating flare positions matching the artwork
    const flares = [
      { relX: 0.55, relY: 0.25, size: 28, color: '#a855f7' },
      { relX: 0.62, relY: 0.36, size: 34, color: '#ff007f' },
      { relX: 0.52, relY: 0.70, size: 30, color: '#00f0ff' },
      { relX: 0.68, relY: 0.72, size: 36, color: '#d946ef' },
      { relX: 0.88, relY: 0.44, size: 24, color: '#00f0ff' },
    ];

    let time = 0;

    // Helper: draw 4-pointed star flare
    const drawStarFlare = (cx, cy, radius, color, alpha = 1) => {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      
      // Halo
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.2, color);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Sharp 4-point spikes
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - radius * 1.3, cy);
      ctx.lineTo(cx + radius * 1.3, cy);
      ctx.moveTo(cx, cy - radius * 1.3);
      ctx.lineTo(cx, cy + radius * 1.3);
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.lineWidth = 0.8;
      const diag = radius * 0.6;
      ctx.beginPath();
      ctx.moveTo(cx - diag, cy - diag);
      ctx.lineTo(cx + diag, cy + diag);
      ctx.moveTo(cx - diag, cy + diag);
      ctx.lineTo(cx + diag, cy - diag);
      ctx.stroke();

      ctx.restore();
    };

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // --- 1. Background Grid & Deep Colors ---
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#0a0017');
      bgGrad.addColorStop(0.5, '#0e0122');
      bgGrad.addColorStop(1, '#050010');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Purple Grid Lines
      ctx.strokeStyle = 'rgba(147, 51, 234, 0.14)';
      ctx.lineWidth = 1;
      const gridSize = 45;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // HUD Center Coordinate (Original dynamic position)
      const hx = width > 768 ? Math.min(width * 0.30, 390) : width * 0.5;
      const hy = height * 0.50;
      const baseR = Math.min(width * 0.25, height * 0.40, 230);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // --- 2. Right Side Wave Ribbon Lines (Frequency Mesh) ---
      const waveStartX = hx + baseR * 0.3;
      const waveCount = 14;
      for (let w = 0; w < waveCount; w++) {
        const offset = (w - waveCount / 2) * 6;
        const phase = w * 0.22;
        ctx.beginPath();
        ctx.strokeStyle = w % 2 === 0 ? `rgba(217, 70, 239, ${0.25 + (w / waveCount) * 0.35})` : `rgba(168, 85, 247, ${0.2 + (w / waveCount) * 0.3})`;
        ctx.lineWidth = 1.2;

        const points = 40;
        for (let p = 0; p <= points; p++) {
          const t = p / points;
          const px = waveStartX + t * (width - waveStartX);
          const py = hy + offset + Math.sin(t * 7 + time * 1.5 + phase) * (45 - t * 15) + Math.cos(t * 4 - time * 1.2) * 20;
          if (p === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // --- 3. Right Side Horizontal Laser Beam ---
      const beamGrad = ctx.createLinearGradient(hx, hy, width, hy);
      beamGrad.addColorStop(0, 'rgba(255, 0, 128, 0.9)');
      beamGrad.addColorStop(0.3, 'rgba(217, 70, 239, 0.7)');
      beamGrad.addColorStop(0.7, 'rgba(168, 85, 247, 0.4)');
      beamGrad.addColorStop(1, 'rgba(147, 51, 234, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(hx, hy - 4, width - hx, 8);

      // Beam center bright core
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillRect(hx, hy - 1, (width - hx) * 0.6, 2);

      // --- 4. Main HUD Wheel Layers (Concentric Rotations) ---

      // Outer Magenta Radial Blocks Ring
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(time * 0.15);
      const outerBlockCount = 28;
      for (let i = 0; i < outerBlockCount; i++) {
        const angle = (i / outerBlockCount) * Math.PI * 2;
        if (i % 3 !== 0) {
          const bx = Math.cos(angle) * (baseR * 1.15);
          const by = Math.sin(angle) * (baseR * 1.15);
          ctx.fillStyle = i % 2 === 0 ? '#ff007f' : '#a855f7';
          ctx.fillRect(bx - 4, by - 4, 8, 8);
        }
      }
      ctx.restore();

      // Outer Cyan Arcs & Ring
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(-time * 0.3);
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.05, 0, Math.PI * 1.4);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.05, Math.PI * 1.55, Math.PI * 1.85);
      ctx.stroke();
      ctx.restore();

      // Thick Cyan Segmented Blocks
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(time * 0.4);
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 8;
      const cyanSegments = [
        [0, Math.PI * 0.4],
        [Math.PI * 0.5, Math.PI * 0.8],
        [Math.PI * 0.95, Math.PI * 1.35],
        [Math.PI * 1.5, Math.PI * 1.85],
      ];
      cyanSegments.forEach(([start, end]) => {
        ctx.beginPath();
        ctx.arc(0, 0, baseR * 0.92, start, end);
        ctx.stroke();
      });
      ctx.restore();

      // Magenta / Purple Inner Segmented Tech Ring
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(-time * 0.55);
      ctx.strokeStyle = '#ff007f';
      ctx.lineWidth = 6;
      const pinkSegments = [
        [0.2, Math.PI * 0.35],
        [Math.PI * 0.45, Math.PI * 0.75],
        [Math.PI * 0.9, Math.PI * 1.2],
        [Math.PI * 1.35, Math.PI * 1.6],
        [Math.PI * 1.7, Math.PI * 1.95],
      ];
      pinkSegments.forEach(([start, end]) => {
        ctx.beginPath();
        ctx.arc(0, 0, baseR * 0.78, start, end);
        ctx.stroke();
      });

      // Dash ticks on Magenta Ring
      ctx.strokeStyle = '#e000ff';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 0.84, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Bright Cyan Teeth / Square Ring
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(time * 0.7);
      const innerTeethCount = 36;
      for (let i = 0; i < innerTeethCount; i++) {
        const angle = (i / innerTeethCount) * Math.PI * 2;
        if (i % 2 === 0) {
          const tx = Math.cos(angle) * (baseR * 0.65);
          const ty = Math.sin(angle) * (baseR * 0.65);
          ctx.fillStyle = '#00f0ff';
          ctx.fillRect(tx - 3, ty - 3, 6, 6);
        }
      }
      ctx.restore();

      // Dotted Circular Halo
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(-time * 0.2);
      const dotCount = 48;
      for (let i = 0; i < dotCount; i++) {
        const angle = (i / dotCount) * Math.PI * 2;
        const dx = Math.cos(angle) * (baseR * 0.52);
        const dy = Math.sin(angle) * (baseR * 0.52);
        ctx.fillStyle = i % 4 === 0 ? '#ffffff' : '#ff007f';
        ctx.beginPath();
        ctx.arc(dx, dy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Glowing Center Reactor Core
      const coreR = baseR * 0.38;
      const coreGlow = ctx.createRadialGradient(hx, hy, 0, hx, hy, coreR * 1.5);
      coreGlow.addColorStop(0, '#ffffff');
      coreGlow.addColorStop(0.3, '#ff007f');
      coreGlow.addColorStop(0.65, '#00f0ff');
      coreGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(hx, hy, coreR * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Inner Core Concentric Rings
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(hx, hy, coreR * 0.6, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(hx, hy, coreR * 0.35, 0, Math.PI * 2);
      ctx.stroke();

      // Center Bright Sparkle
      drawStarFlare(hx, hy, 28, '#00f0ff', 1);

      // --- 5. Lens Flares on Key Nodes ---
      flares.forEach((flare) => {
        const fx = width * flare.relX;
        const fy = height * flare.relY;
        const pulse = Math.sin(time * 2.5 + flare.relX * 10) * 0.3 + 0.85;
        drawStarFlare(fx, fy, flare.size * pulse, flare.color, 0.9);
      });

      // --- 6. Floating Spark Particles ---
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const pAlpha = p.alpha * (Math.sin(time * 4 + p.phase) * 0.3 + 0.7);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = pAlpha;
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
