import React, { useEffect, useRef } from 'react';

export default function HexCircuitBackground() {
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

    // Floating ambient glowing particles / sparks
    const particles = [];
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 2.2 + 1,
        alpha: Math.random() * 0.7 + 0.3,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Circuit paths & moving data packets
    let circuits = [];
    let packets = [];
    let hexNodes = [];

    const initCircuits = () => {
      circuits = [];
      packets = [];
      hexNodes = [];

      const scale = Math.min(width / 1100, height / 650, 1.0);
      const midX = width * 0.5;
      const midY = height * 0.50;

      // 1. TOP-LEFT CORNER (Swapped to Top-Left)
      const tlX = width * 0.08;
      const tlY = Math.max(height * 0.12, 80);

      const tlHexCluster = [
        { x: tlX, y: tlY, r: 85 * scale, fill: 'rgba(2, 132, 199, 0.28)', stroke: '#00f0ff', w: 2.2 },
        { x: tlX + 70 * scale, y: tlY - 40 * scale, r: 60 * scale, fill: 'rgba(6, 182, 212, 0.22)', stroke: '#00f0ff', w: 1.8 },
        { x: tlX + 65 * scale, y: tlY + 60 * scale, r: 65 * scale, fill: 'rgba(14, 116, 144, 0.30)', stroke: '#38bdf8', w: 1.8 },
        { x: tlX - 65 * scale, y: tlY + 45 * scale, r: 55 * scale, fill: 'rgba(6, 182, 212, 0.20)', stroke: '#00f0ff', w: 1.5 },
      ];

      // 2. BOTTOM-RIGHT CORNER (Swapped to Bottom-Right)
      const brX = width * 0.92;
      const brY = Math.min(height * 0.88, height - 80);

      const brHexCluster = [
        { x: brX, y: brY, r: 85 * scale, fill: 'rgba(3, 105, 161, 0.30)', stroke: '#00f0ff', w: 2.2 },
        { x: brX - 70 * scale, y: brY - 55 * scale, r: 65 * scale, fill: 'rgba(6, 182, 212, 0.22)', stroke: '#00f0ff', w: 1.8 },
        { x: brX - 65 * scale, y: brY + 45 * scale, r: 60 * scale, fill: 'rgba(14, 116, 144, 0.28)', stroke: '#38bdf8', w: 1.8 },
        { x: brX + 60 * scale, y: brY - 40 * scale, r: 55 * scale, fill: 'rgba(2, 132, 199, 0.20)', stroke: '#00f0ff', w: 1.5 },
      ];

      hexNodes = [...tlHexCluster, ...brHexCluster];

      // Tracks from TOP-LEFT into the Center
      const tlTracks = [
        {
          from: { x: tlX + 110 * scale, y: tlY - 20 * scale },
          bends: [
            { x: tlX + 220 * scale, y: tlY - 20 * scale },
            { x: tlX + 360 * scale, y: midY - 80 * scale },
            { x: midX - 80 * scale, y: midY - 80 * scale },
          ]
        },
        {
          from: { x: tlX + 120 * scale, y: tlY + 30 * scale },
          bends: [
            { x: tlX + 250 * scale, y: tlY + 30 * scale },
            { x: tlX + 380 * scale, y: midY - 10 * scale },
            { x: midX - 20 * scale, y: midY - 10 * scale },
          ]
        },
        {
          from: { x: tlX + 90 * scale, y: tlY + 80 * scale },
          bends: [
            { x: tlX + 200 * scale, y: tlY + 80 * scale },
            { x: tlX + 320 * scale, y: midY + 50 * scale },
            { x: midX - 130 * scale, y: midY + 50 * scale },
          ]
        },
        {
          from: { x: tlX + 130 * scale, y: tlY + 50 * scale },
          bends: [
            { x: tlX + 280 * scale, y: tlY + 50 * scale },
            { x: tlX + 440 * scale, y: midY + 20 * scale },
            { x: midX + 60 * scale, y: midY + 20 * scale },
          ]
        }
      ];

      // Tracks from BOTTOM-RIGHT into the Center
      const brTracks = [
        {
          from: { x: brX - 110 * scale, y: brY + 20 * scale },
          bends: [
            { x: brX - 220 * scale, y: brY + 20 * scale },
            { x: brX - 360 * scale, y: midY + 80 * scale },
            { x: midX + 80 * scale, y: midY + 80 * scale },
          ]
        },
        {
          from: { x: brX - 120 * scale, y: brY - 30 * scale },
          bends: [
            { x: brX - 250 * scale, y: brY - 30 * scale },
            { x: brX - 380 * scale, y: midY + 10 * scale },
            { x: midX + 20 * scale, y: midY + 10 * scale },
          ]
        },
        {
          from: { x: brX - 90 * scale, y: brY - 80 * scale },
          bends: [
            { x: brX - 200 * scale, y: brY - 80 * scale },
            { x: brX - 320 * scale, y: midY - 50 * scale },
            { x: midX + 130 * scale, y: midY - 50 * scale },
          ]
        },
        {
          from: { x: brX - 130 * scale, y: brY - 50 * scale },
          bends: [
            { x: brX - 280 * scale, y: brY - 50 * scale },
            { x: brX - 440 * scale, y: midY - 20 * scale },
            { x: midX - 60 * scale, y: midY - 20 * scale },
          ]
        }
      ];

      const allTracks = [...tlTracks, ...brTracks];

      circuits = allTracks.map((t) => {
        const fullPath = [t.from, ...t.bends];
        return {
          path: fullPath,
          terminal: fullPath[fullPath.length - 1],
        };
      });

      // Data packets on circuits
      circuits.forEach((c, idx) => {
        packets.push({
          circuitIdx: idx,
          progress: Math.random(),
          speed: 0.0035 + Math.random() * 0.0035,
        });
      });
    };

    initCircuits();

    // Helper: Draw regular hexagon
    const drawHex = (hx, hy, r, fill, stroke, strokeW = 2) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const x = hx + r * Math.cos(angle);
        const y = hy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = strokeW;
        ctx.stroke();
      }
    };

    // Helper: Draw Glowing Circular Terminal / Node (Raum) in the Middle
    const drawMiddleCircleNode = (x, y, radius, color = '#00f0ff', pulse = 1) => {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Outer halo
      const halo = ctx.createRadialGradient(x, y, 0, x, y, radius * 3.5 * pulse);
      halo.addColorStop(0, '#ffffff');
      halo.addColorStop(0.3, color);
      halo.addColorStop(1, 'rgba(0, 240, 255, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, radius * 3.5 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Outer Concentric Ring
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(x, y, radius * 1.8 * pulse, 0, Math.PI * 2);
      ctx.stroke();

      // Inner Concentric Ring
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.9, 0, Math.PI * 2);
      ctx.stroke();

      // Center solid dot
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // --- 1. Dark Midnight Blue Radial Ambient Backdrop ---
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        50,
        width * 0.5,
        height * 0.5,
        width * 0.75
      );
      bgGrad.addColorStop(0, '#04162e');
      bgGrad.addColorStop(0.45, '#020b18');
      bgGrad.addColorStop(0.85, '#01050d');
      bgGrad.addColorStop(1, '#000206');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Corner Ambient Radial Glows (Top-Left & Bottom-Right)
      const tlGlow = ctx.createRadialGradient(width * 0.08, Math.max(height * 0.12, 80), 10, width * 0.08, Math.max(height * 0.12, 80), 280);
      tlGlow.addColorStop(0, 'rgba(0, 210, 255, 0.25)');
      tlGlow.addColorStop(0.6, 'rgba(2, 132, 199, 0.08)');
      tlGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = tlGlow;
      ctx.fillRect(0, 0, width, height);

      const brGlow = ctx.createRadialGradient(width * 0.92, Math.min(height * 0.88, height - 80), 10, width * 0.92, Math.min(height * 0.88, height - 80), 280);
      brGlow.addColorStop(0, 'rgba(0, 210, 255, 0.25)');
      brGlow.addColorStop(0.6, 'rgba(2, 132, 199, 0.08)');
      brGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = brGlow;
      ctx.fillRect(0, 0, width, height);

      // Gentle floating oscillations
      const floatY = Math.sin(time * 1.5) * 5;
      const floatY2 = Math.cos(time * 1.5) * 5;
      const pulse = Math.sin(time * 2.5) * 0.2 + 0.9;

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // --- 2. Draw Circuit Tracks from Both Corners to Middle ---
      circuits.forEach((c) => {
        const pts = c.path;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y + floatY);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y + (i < pts.length - 1 ? floatY * 0.5 : 0));
        }
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.50)';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Terminal glowing circles (Raum) in the Middle of the screen
        const term = pts[pts.length - 1];
        drawMiddleCircleNode(term.x, term.y, 5, '#00f0ff', pulse);
      });

      // --- 3. Draw Moving Electric Data Packets into Middle Circles ---
      packets.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) p.progress = 0;

        const circuit = circuits[p.circuitIdx];
        if (!circuit) return;
        const pts = circuit.path;

        const totalSegments = pts.length - 1;
        const currentSegment = Math.min(Math.floor(p.progress * totalSegments), totalSegments - 1);
        const segmentProgress = (p.progress * totalSegments) - currentSegment;

        const p1 = pts[currentSegment];
        const p2 = pts[currentSegment + 1];

        const curX = p1.x + (p2.x - p1.x) * segmentProgress;
        const curY = p1.y + (p2.y - p1.y) * segmentProgress + floatY * 0.5;

        // Packet spark
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(curX, curY, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Trailing glow
        const packetGlow = ctx.createRadialGradient(curX, curY, 0, curX, curY, 12);
        packetGlow.addColorStop(0, 'rgba(0, 240, 255, 0.95)');
        packetGlow.addColorStop(1, 'rgba(0, 240, 255, 0)');
        ctx.fillStyle = packetGlow;
        ctx.beginPath();
        ctx.arc(curX, curY, 12, 0, Math.PI * 2);
        ctx.fill();
      });

      // --- 4. Draw Hexagons at Both Corners (Top-Left & Bottom-Right) ---
      hexNodes.forEach((h, idx) => {
        const f = idx < 4 ? floatY : floatY2;
        drawHex(h.x, h.y + f, h.r, h.fill, h.stroke, h.w);

        // Vertex mini nodes
        for (let i = 0; i < 6; i += 2) {
          const angle = (i * Math.PI) / 3;
          const vx = h.x + h.r * Math.cos(angle);
          const vy = h.y + f + h.r * Math.sin(angle);
          drawMiddleCircleNode(vx, vy, 3.2, '#00f0ff', pulse);
        }
      });

      // --- 5. Draw Floating Cyan Star Dust ---
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const currentAlpha = p.alpha * (Math.sin(time * 2 + p.phase) * 0.3 + 0.7);
        ctx.fillStyle = `rgba(0, 240, 255, ${currentAlpha})`;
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
