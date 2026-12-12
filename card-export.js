/* ==========================================================================
   High-Resolution Personalized Invitation Card Exporter (1200 x 1680 PNG)
   ========================================================================== */

(function () {
  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;

    for (let i = 0; i < words.length; i += 1) {
      const testLine = line + words[i] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && i > 0) {
        ctx.fillText(line.trim(), x, currentY);
        line = words[i] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), x, currentY);
      currentY += lineHeight;
    }
    return currentY;
  }

  function loadLogoImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function drawCornerOrnament(ctx, x, y, flipX, flipY) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flipX, flipY);
    ctx.strokeStyle = '#9B7B3E';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, 74);
    ctx.lineTo(0, 16);
    ctx.quadraticCurveTo(0, 0, 16, 0);
    ctx.lineTo(74, 0);
    ctx.stroke();

    ctx.lineWidth = 1.2;
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.moveTo(12, 62);
    ctx.lineTo(12, 22);
    ctx.quadraticCurveTo(12, 12, 22, 12);
    ctx.lineTo(62, 12);
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#9B7B3E';
    ctx.beginPath();
    ctx.arc(20, 20, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSixthEmblem(ctx, cx, cy) {
    ctx.save();

    // Subtle molecular orbital rings
    ctx.strokeStyle = 'rgba(200, 168, 107, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 5]);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.34);
    ctx.beginPath();
    ctx.ellipse(0, 0, 118, 44, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = 'rgba(27, 107, 64, 0.42)';
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(0.34);
    ctx.beginPath();
    ctx.ellipse(0, 0, 118, 44, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.setLineDash([]);

    // Laurel arcs
    const drawLaurelSide = (dir) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);
      ctx.strokeStyle = '#B8924C';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-54, 62);
      ctx.bezierCurveTo(-88, 34, -92, -16, -72, -56);
      ctx.stroke();

      const leaves = [
        [-68, 44, -0.5],
        [-78, 20, -0.35],
        [-82, -6, -0.15],
        [-78, -32, 0.1]
      ];
      ctx.fillStyle = 'rgba(200, 168, 107, 0.35)';
      leaves.forEach(([lx, ly, rot]) => {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, 11, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
    };
    drawLaurelSide(1);
    drawLaurelSide(-1);

    // Central medallion
    ctx.fillStyle = 'rgba(255, 253, 248, 0.94)';
    ctx.strokeStyle = '#C8A86B';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(16, 36, 71, 0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, 47, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const numGrad = ctx.createLinearGradient(cx - 24, cy - 36, cx + 24, cy + 36);
    numGrad.addColorStop(0, '#DFC48E');
    numGrad.addColorStop(0.45, '#B8924C');
    numGrad.addColorStop(0.75, '#0B1A33');
    numGrad.addColorStop(1, '#17335E');
    ctx.fillStyle = numGrad;
    ctx.font = '700 70px Cinzel, Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('6', cx, cy - 4);

    ctx.fillStyle = '#9B7B3E';
    ctx.font = '700 13px Cinzel, Georgia, serif';
    ctx.fillText('Y E A R S', cx, cy + 34);

    ctx.restore();
  }

  async function downloadPersonalizedCard(recipientName) {
    await document.fonts.ready;

    const W = 1200;
    const H = 1680;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Outer royal navy frame
    ctx.fillStyle = '#0B1A33';
    ctx.fillRect(0, 0, W, H);

    // Ivory parchment card body
    const pad = 44;
    const grad = ctx.createLinearGradient(0, pad, 0, H - pad);
    grad.addColorStop(0, '#FFFDF8');
    grad.addColorStop(0.55, '#FAF5EA');
    grad.addColorStop(1, '#F3EAD7');
    ctx.fillStyle = grad;
    ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2);

    // Outer gold border + Inner Sovereign Palace Arch
    ctx.strokeStyle = 'rgba(184, 146, 76, 0.85)';
    ctx.lineWidth = 2.6;
    ctx.strokeRect(pad + 20, pad + 20, W - (pad + 20) * 2, H - (pad + 20) * 2);

    ctx.strokeStyle = 'rgba(27, 107, 64, 0.36)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(pad + 32, pad + 32, W - (pad + 32) * 2, H - (pad + 32) * 2, [340, 340, 10, 10]);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(184, 146, 76, 0.42)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(pad + 40, pad + 40, W - (pad + 40) * 2, H - (pad + 40) * 2, [332, 332, 8, 8]);
    ctx.stroke();

    // Corner ornaments
    drawCornerOrnament(ctx, pad + 36, pad + 36, 1, 1);
    drawCornerOrnament(ctx, W - pad - 36, pad + 36, -1, 1);
    drawCornerOrnament(ctx, pad + 36, H - pad - 36, 1, -1);
    drawCornerOrnament(ctx, W - pad - 36, H - pad - 36, -1, -1);

    const cx = W / 2;

    // Official Logo Crest Row at Top (2020 — LOGO — 2026)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#9B7B3E';
    ctx.font = '600 18px Cinzel, Georgia, serif';
    ctx.fillText('2020', cx - 175, 180);
    ctx.fillText('2026', cx + 175, 180);

    ctx.strokeStyle = 'rgba(184, 146, 76, 0.65)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - 135, 180);
    ctx.lineTo(cx - 86, 180);
    ctx.moveTo(cx + 86, 180);
    ctx.lineTo(cx + 135, 180);
    ctx.stroke();

    try {
      const logo = await loadLogoImage('assets/aiche-logo.jpg');
      const logoSize = 136;
      const ly = 112;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, ly + logoSize / 2, logoSize / 2 + 4, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#C8A86B';
      ctx.stroke();
      ctx.clip();
      ctx.drawImage(logo, cx - logoSize / 2 + 6, ly + 6, logoSize - 12, logoSize - 12);
      ctx.restore();
    } catch (_) {
      // Continue gracefully if image fails to load
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // Chapter Kicker & Subtitle
    ctx.fillStyle = '#0B1A33';
    ctx.font = '700 23px Cinzel, Georgia, serif';
    ctx.fillText('AIChE ICT-IOCB STUDENT CHAPTER', cx, 296);

    ctx.fillStyle = '#1B6B40';
    ctx.font = 'italic 500 28px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Celebrating a Legacy of Excellence', cx, 336);

    // 6th Anniversary Emblem
    drawSixthEmblem(ctx, cx, 434);

    // Personalized Salutation
    ctx.fillStyle = '#0B1A33';
    ctx.font = '600 40px "Cormorant Garamond", Georgia, serif';
    const salutation = `Dear ${recipientName},`;
    ctx.fillText(salutation, cx, 558);

    // Body Lead
    ctx.fillStyle = '#142138';
    ctx.font = '400 30px "Cormorant Garamond", Georgia, serif';
    let y = wrapText(
      ctx,
      'Every milestone becomes more meaningful when celebrated with the people who make our journey extraordinary.',
      cx,
      622,
      860,
      44
    );

    ctx.fillStyle = '#46546A';
    ctx.font = 'italic 400 29px "Cormorant Garamond", Georgia, serif';
    y = wrapText(
      ctx,
      'It is our distinct pleasure to invite you to join us in celebrating the',
      cx,
      y + 18,
      860,
      40
    );

    // Occasion Title
    ctx.fillStyle = '#0B1A33';
    ctx.font = '700 60px Cinzel, Georgia, serif';
    ctx.fillText('6th Foundation Day', cx, y + 66);

    ctx.fillStyle = '#9B7B3E';
    ctx.font = 'italic 600 29px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Six Years of Excellence. A Lifetime of Belonging.', cx, y + 112);

    // Divider
    ctx.strokeStyle = 'rgba(200, 168, 107, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 170, y + 144);
    ctx.lineTo(cx - 22, y + 144);
    ctx.moveTo(cx + 22, y + 144);
    ctx.lineTo(cx + 170, y + 144);
    ctx.stroke();
    ctx.fillStyle = '#9B7B3E';
    ctx.font = '20px Georgia, serif';
    ctx.fillText('✦', cx, y + 151);

    // Celebration Narrative
    ctx.fillStyle = '#142138';
    ctx.font = '400 30px "Cormorant Garamond", Georgia, serif';
    y = wrapText(
      ctx,
      'Celebrating six remarkable years of innovation, leadership, excellence, friendship and the enduring spirit of AIChE ICT-IOCB.',
      cx,
      y + 196,
      860,
      42
    );

    // Event Details Plaque
    const plaqueY = y + 20;
    const plaqueW = 640;
    const plaqueH = 128;
    ctx.fillStyle = 'rgba(11, 26, 51, 0.05)';
    ctx.strokeStyle = 'rgba(184, 146, 76, 0.72)';
    ctx.lineWidth = 2;
    ctx.fillRect(cx - plaqueW / 2, plaqueY, plaqueW, plaqueH);
    ctx.strokeRect(cx - plaqueW / 2, plaqueY, plaqueW, plaqueH);

    // Corner gold studs
    ctx.fillStyle = '#947338';
    [
      [cx - plaqueW / 2 + 10, plaqueY + 10],
      [cx + plaqueW / 2 - 10, plaqueY + 10],
      [cx - plaqueW / 2 + 10, plaqueY + plaqueH - 10],
      [cx + plaqueW / 2 - 10, plaqueY + plaqueH - 10]
    ].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#0B1A33';
    ctx.font = '600 26px Cinzel, Georgia, serif';
    ctx.fillText('Monday, 14 December 2026', cx, plaqueY + 50);

    ctx.strokeStyle = 'rgba(184, 146, 76, 0.55)';
    ctx.beginPath();
    ctx.moveTo(cx - 80, plaqueY + 69);
    ctx.lineTo(cx + 80, plaqueY + 69);
    ctx.stroke();

    ctx.fillText('5:00 PM onwards (IST)', cx, plaqueY + 102);

    // Closing Message
    ctx.fillStyle = '#142138';
    ctx.font = '400 29px "Cormorant Garamond", Georgia, serif';
    y = wrapText(
      ctx,
      'Your presence will make this momentous occasion even more special as we honour our journey, celebrate our achievements and embrace the possibilities that lie ahead.',
      cx,
      plaqueY + plaqueH + 56,
      860,
      42
    );

    // Legacy Signature Line with top & bottom gold rules
    ctx.strokeStyle = 'rgba(184, 146, 76, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - 280, y + 4);
    ctx.lineTo(cx + 280, y + 4);
    ctx.moveTo(cx - 280, y + 52);
    ctx.lineTo(cx + 280, y + 52);
    ctx.stroke();

    ctx.fillStyle = '#1B6B40';
    ctx.font = 'italic 600 31px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Once an AIChEICTian, Always an AIChEICTian.', cx, y + 36);

    // Sign-off
    ctx.fillStyle = '#46546A';
    ctx.font = 'italic 400 26px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('With warm regards,', cx, y + 84);

    ctx.fillStyle = '#0B1A33';
    ctx.font = '700 24px Cinzel, Georgia, serif';
    ctx.fillText('AIChE ICT-IOCB Student Chapter', cx, y + 122);

    const safeSlug = recipientName.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'Guest';
    const link = document.createElement('a');
    link.download = `AIChE-ICT-IOCB-6th-Foundation-Day-${safeSlug}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
  }

  window.CardExporter = {
    download: downloadPersonalizedCard
  };
})();
