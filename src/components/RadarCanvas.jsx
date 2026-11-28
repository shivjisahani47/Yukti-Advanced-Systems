import React, { useEffect, useRef } from 'react';

const RadarCanvas = () => {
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

    let angle = 0;
    const targets = [
      { r: 0.35, theta: 0.8, id: 'TGT-ALPHA [L-2]', type: 'hostile', ping: 0 },
      { r: 0.65, theta: 2.4, id: 'SWARM-VEC [B-7]', type: 'hostile', ping: 0 },
      { r: 0.22, theta: 4.1, id: 'YUKTI-UAV [OWN]', type: 'friendly', ping: 0 },
      { r: 0.80, theta: 5.3, id: 'RECCE-04 [LINKED]', type: 'friendly', ping: 0 },
      { r: 0.50, theta: 1.6, id: 'RADAR-EMITTER [SEAD]', type: 'target', ping: 0 },
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const maxRadius = Math.min(width, height) * 0.46;

      // Draw cyber background grid
      ctx.strokeStyle = 'rgba(30, 48, 77, 0.25)';
      ctx.lineWidth = 1;
      const gridSize = 40;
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

      // Range Rings
      const ringSteps = [0.25, 0.5, 0.75, 1.0];
      const ringLabels = ['10 KM', '25 KM', '50 KM', '100 KM'];
      ringSteps.forEach((step, idx) => {
        const r = maxRadius * step;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 3 ? 'rgba(255, 77, 0, 0.35)' : 'rgba(42, 60, 88, 0.45)';
        ctx.lineWidth = idx === 3 ? 1.5 : 1;
        ctx.stroke();

        // Ring distance text
        ctx.font = '10px "Space Grotesk", monospace';
        ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
        ctx.fillText(ringLabels[idx], cx + 6, cy - r + 12);
      });

      // Axis crosshairs
      ctx.strokeStyle = 'rgba(42, 60, 88, 0.5)';
      ctx.beginPath();
      ctx.moveTo(cx - maxRadius - 20, cy);
      ctx.lineTo(cx + maxRadius + 20, cy);
      ctx.moveTo(cx, cy - maxRadius - 20);
      ctx.lineTo(cx, cy + maxRadius + 20);
      ctx.stroke();

      // Cardinal / Heading tick marks
      ctx.fillStyle = 'rgba(255, 77, 0, 0.8)';
      ctx.font = '11px "Space Grotesk", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('000° [N]', cx, cy - maxRadius - 8);
      ctx.fillText('090° [E]', cx + maxRadius + 28, cy + 4);
      ctx.fillText('180° [S]', cx, cy + maxRadius + 18);
      ctx.fillText('270° [W]', cx - maxRadius - 28, cy + 4);

      // Radar Sweep Cone
      const sweepAngle = 0.35; // radians of sweep trail
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxRadius);
      gradient.addColorStop(0, 'rgba(255, 77, 0, 0.15)');
      gradient.addColorStop(1, 'rgba(255, 77, 0, 0.01)');

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, maxRadius, angle - sweepAngle, angle);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      // Sweep Beam leading edge
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * maxRadius, cy + Math.sin(angle) * maxRadius);
      ctx.strokeStyle = 'rgba(255, 100, 30, 0.85)';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#FF4D00';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();

      // Update and Draw Tactical Targets
      targets.forEach((tgt) => {
        const tx = cx + Math.cos(tgt.theta) * (maxRadius * tgt.r);
        const ty = cy + Math.sin(tgt.theta) * (maxRadius * tgt.r);

        // Check if sweep passed this target
        const angleDiff = (angle - tgt.theta + Math.PI * 2) % (Math.PI * 2);
        if (angleDiff < 0.1) {
          tgt.ping = 1.0;
        } else {
          tgt.ping = Math.max(0.15, tgt.ping - 0.008);
        }

        // Draw blip
        ctx.save();
        ctx.beginPath();
        const isHostile = tgt.type === 'hostile';
        const isTarget = tgt.type === 'target';
        const color = isHostile ? 'rgba(239, 68, 68,' : isTarget ? 'rgba(245, 158, 11,' : 'rgba(16, 185, 129,';
        
        ctx.fillStyle = `${color} ${tgt.ping})`;
        ctx.arc(tx, ty, isHostile ? 4 : 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Expanding echo ring on ping
        if (tgt.ping > 0.4) {
          ctx.beginPath();
          ctx.arc(tx, ty, (1 - tgt.ping) * 24 + 4, 0, Math.PI * 2);
          ctx.strokeStyle = `${color} ${tgt.ping * 0.7})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Target Label
        ctx.font = '9px "Space Grotesk", monospace';
        ctx.fillStyle = `${color} ${Math.max(0.4, tgt.ping)})`;
        ctx.textAlign = 'left';
        ctx.fillText(tgt.id, tx + 8, ty - 4);
        ctx.restore();
      });

      // Advance beam
      angle = (angle + 0.02) % (Math.PI * 2);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      <canvas ref={canvasRef} className="w-full h-full opacity-70" />
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
    </div>
  );
};

export default RadarCanvas;
