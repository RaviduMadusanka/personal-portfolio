import React, { useEffect, useRef } from 'react';

export default function WavePlexusBackground() {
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
      initNodes();
    };

    window.addEventListener('resize', handleResize);

    // --- Plexus Network Nodes ---
    let nodes = [];
    const nodeCount = Math.min(Math.floor(width / 35), 45);

    const initNodes = () => {
      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: height * 0.15 + Math.random() * (height * 0.7),
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2.2 + 1.2,
          isFocal: Math.random() > 0.82, // Glowing star nodes
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    initNodes();

    // Mouse interaction for parallax
    let mouse = { x: width / 2, y: height / 2 };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let time = 0;

    // --- Render Loop ---
    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // 1. Deep Ambient Radial Glows (Cyan left, Magenta center/right)
      const cyanGlow = ctx.createRadialGradient(
        width * 0.15,
        height * 0.45,
        10,
        width * 0.15,
        height * 0.45,
        width * 0.45
      );
      cyanGlow.addColorStop(0, 'rgba(6, 182, 212, 0.22)');
      cyanGlow.addColorStop(0.5, 'rgba(14, 116, 144, 0.08)');
      cyanGlow.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = cyanGlow;
      ctx.fillRect(0, 0, width, height);

      const magentaGlow = ctx.createRadialGradient(
        width * 0.65,
        height * 0.55,
        10,
        width * 0.65,
        height * 0.55,
        width * 0.5
      );
      magentaGlow.addColorStop(0, 'rgba(236, 72, 153, 0.24)');
      magentaGlow.addColorStop(0.4, 'rgba(168, 85, 247, 0.12)');
      magentaGlow.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = magentaGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Multi-layer 3D Dotted Particle Waves (The flowing ribbons in the image)
      const ribbons = [
        // Layer 1 (Background deep ribbon)
        {
          baseY: height * 0.58,
          amplitude: 65,
          freq: 0.0022,
          speed: 1.2,
          dots: Math.floor(width / 16),
          rows: 6,
          rowSpacing: 9,
          colorStart: [6, 182, 212], // cyan
          colorEnd: [236, 72, 153],  // pink
          alpha: 0.5,
          dotSize: 1.4,
        },
        // Layer 2 (Main intense luminous wave ribbon)
        {
          baseY: height * 0.50,
          amplitude: 80,
          freq: 0.0028,
          speed: 1.6,
          dots: Math.floor(width / 12),
          rows: 10,
          rowSpacing: 11,
          colorStart: [56, 189, 248], // bright cyan
          colorEnd: [244, 63, 94],   // neon rose
          alpha: 0.85,
          dotSize: 2.0,
        },
        // Layer 3 (Foreground undulating dotted matrix)
        {
          baseY: height * 0.44,
          amplitude: 70,
          freq: 0.0034,
          speed: 2.0,
          dots: Math.floor(width / 14),
          rows: 7,
          rowSpacing: 10,
          colorStart: [34, 211, 238],
          colorEnd: [192, 38, 211],  // purple
          alpha: 0.65,
          dotSize: 1.6,
        }
      ];

      ribbons.forEach((ribbon, rIdx) => {
        for (let row = 0; row < ribbon.rows; row++) {
          const rowOffset = (row - ribbon.rows / 2) * ribbon.rowSpacing;
          const rowPhase = row * 0.18;

          for (let i = 0; i <= ribbon.dots; i++) {
            const x = (i / ribbon.dots) * width;
            const progress = x / width;

            // Dual sine-wave function with time modulation
            const wave1 = Math.sin(x * ribbon.freq + time * ribbon.speed + rowPhase);
            const wave2 = Math.cos(x * ribbon.freq * 0.6 - time * 0.8 + rowPhase);
            const y = ribbon.baseY + rowOffset + (wave1 * ribbon.amplitude) + (wave2 * ribbon.amplitude * 0.35);

            // Interpolate color from Cyan (left) to Pink/Magenta (right)
            const r = Math.round(ribbon.colorStart[0] + (ribbon.colorEnd[0] - ribbon.colorStart[0]) * progress);
            const g = Math.round(ribbon.colorStart[1] + (ribbon.colorEnd[1] - ribbon.colorStart[1]) * progress);
            const b = Math.round(ribbon.colorStart[2] + (ribbon.colorEnd[2] - ribbon.colorStart[2]) * progress);

            // Depth calculation: dots closer to wave peaks are brighter and slightly larger
            const depthFactor = (wave1 + 1) / 2; // 0 to 1
            const currentAlpha = ribbon.alpha * (0.35 + depthFactor * 0.65);
            const size = ribbon.dotSize * (0.7 + depthFactor * 0.6);

            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${currentAlpha})`;
            ctx.fill();

            // Extra glow for top edge particles
            if (row === 0 && (i % 6 === 0) && depthFactor > 0.7) {
              ctx.beginPath();
              ctx.arc(x, y, size * 2.5, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${currentAlpha * 0.35})`;
              ctx.fill();
            }
          }
        }
      });

      // 3. Plexus Constellation Network (Nodes & Connecting Lines)
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        // Update position
        node.x += node.vx;
        node.y += node.vy;

        // Bounce from bounds
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < height * 0.1 || node.y > height * 0.85) node.vy *= -1;

        // Proximity lines
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = other.x - node.x;
          const dy = other.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 135;

          if (dist < maxDist) {
            const lineProgress = ((node.x + other.x) / 2) / width;
            const lineAlpha = (1 - dist / maxDist) * 0.35;

            const r = Math.round(6 + (236 - 6) * lineProgress);
            const g = Math.round(182 + (72 - 182) * lineProgress);
            const b = Math.round(212 + (153 - 212) * lineProgress);

            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lineAlpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // Draw Node
        const progress = node.x / width;
        const r = Math.round(34 + (244 - 34) * progress);
        const g = Math.round(211 + (63 - 211) * progress);
        const b = Math.round(238 + (94 - 238) * progress);

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.85)`;
        ctx.fill();

        // 4. Luminous Starburst / Lens Flare on Key Focal Nodes
        if (node.isFocal) {
          const pulse = Math.sin(time * 3 + node.phase) * 0.4 + 0.9;
          
          // Outer halo
          const halo = ctx.createRadialGradient(
            node.x,
            node.y,
            0,
            node.x,
            node.y,
            24 * pulse
          );
          halo.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.8)`);
          halo.addColorStop(0.3, `rgba(${r}, ${g}, ${b}, 0.25)`);
          halo.addColorStop(1, 'rgba(2, 6, 23, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 24 * pulse, 0, Math.PI * 2);
          ctx.fill();

          // Star spikes
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${0.6 * pulse})`;
          ctx.lineWidth = 1;
          const spikeLen = 14 * pulse;
          
          ctx.beginPath();
          ctx.moveTo(node.x - spikeLen, node.y);
          ctx.lineTo(node.x + spikeLen, node.y);
          ctx.moveTo(node.x, node.y - spikeLen);
          ctx.lineTo(node.x, node.y + spikeLen);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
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
