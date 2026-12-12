/* ==========================================================================
   High-Resolution Personalized Invitation Exporter (2160 x 3024 PNG)
   ========================================================================== */

(function () {
  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let currentY = y;

    for (let i = 0; i < words.length; i += 1) {
      const testLine = line + words[i] + ' ';
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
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
    ctx.strokeStyle = '#B8914B';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(0, 128);
    ctx.lineTo(0, 28);
    ctx.quadraticCurveTo(0, 0, 28, 0);
    ctx.lineTo(128, 0);
    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(22, 108);
    ctx.lineTo(22, 38);
    ctx.quadraticCurveTo(22, 22, 38, 22);
    ctx.lineTo(108, 22);
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#B8914B';
    ctx.beginPath();
    ctx.arc(36, 36, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSixthEmblem(ctx, cx, cy) {
    ctx.save();

    // Molecular orbitals
    ctx.strokeStyle = 'rgba(184, 145, 75, 0.58)';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([8, 8]);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.34);
    ctx.beginPath();
    ctx.ellipse(0, 0, 210, 78, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = 'rgba(6, 72, 59, 0.45)';
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(0.34);
    ctx.beginPath();
    ctx.ellipse(0, 0, 210, 78, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.setLineDash([]);

    // Symmetrical Antique-Gold Laurels
    const drawLaurelSide = (dir) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);
      ctx.strokeStyle = '#B8914B';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-98, 112);
      ctx.bezierCurveTo(-158, 62, -166, -28, -130, -100);
      ctx.stroke();

      const leaves = [
        [-122, 78, -0.5],
        [-140, 36, -0.35],
        [-148, -10, -0.15],
        [-140, -58, 0.1]
      ];
      ctx.fillStyle = 'rgba(228, 197, 139, 0.36)';
      leaves.forEach(([lx, ly, rot]) => {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, 20, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
    };
    drawLaurelSide(1);
    drawLaurelSide(-1);

    // Central Crest
    ctx.fillStyle = '#FFF9EC';
    ctx.strokeStyle = '#B8914B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 96, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(6, 20, 38, 0.38)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 7]);
    ctx.beginPath();
    ctx.arc(cx, cy, 84, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const numGrad = ctx.createLinearGradient(cx - 42, cy - 64, cx + 42, cy + 64);
    numGrad.addColorStop(0, '#E4C58B');
    numGrad.addColorStop(0.45, '#B8914B');
    numGrad.addColorStop(0.85, '#061426');
    numGrad.addColorStop(1, '#0B213B');
    ctx.fillStyle = numGrad;
    ctx.font = '700 128px "Bodoni Moda", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('6', cx, cy - 6);

    ctx.fillStyle = '#947338';
    ctx.font = '700 22px Cinzel, Georgia, serif';
    ctx.fillText('Y E A R S', cx, cy + 62);

    ctx.restore();
  }

  async function renderCardDataUrl(recipientName) {
    await document.fonts.ready;

    const W = 2160;
    const H = 3024;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Midnight Navy border backdrop
    ctx.fillStyle = '#061426';
    ctx.fillRect(0, 0, W, H);

    // Royal Ivory to Vintage Parchment paper body
    const pad = 76;
    const grad = ctx.createLinearGradient(0, pad, 0, H - pad);
    grad.addColorStop(0, '#FFF9EC');
    grad.addColorStop(0.55, '#FBF3E2');
    grad.addColorStop(1, '#F6EBD5');
    ctx.fillStyle = grad;
    ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2);

    // Outer Antique Gold & Inner Emerald Engraved Borders
    ctx.strokeStyle = 'rgba(184, 145, 75, 0.88)';
    ctx.lineWidth = 4.4;
    ctx.strokeRect(pad + 36, pad + 36, W - (pad + 36) * 2, H - (pad + 36) * 2);

    ctx.strokeStyle = 'rgba(6, 72, 59, 0.36)';
    ctx.lineWidth = 2;
    ctx.strokeRect(pad + 56, pad + 56, W - (pad + 56) * 2, H - (pad + 56) * 2);

    // Corner Ornaments
    drawCornerOrnament(ctx, pad + 58, pad + 58, 1, 1);
    drawCornerOrnament(ctx, W - pad - 58, pad + 58, -1, 1);
    drawCornerOrnament(ctx, pad + 58, H - pad - 58, 1, -1);
    drawCornerOrnament(ctx, W - pad - 58, H - pad - 58, -1, -1);

    const cx = W / 2;

    // Official Logo at Top
    try {
      const logo = await loadLogoImage('assets/aiche-logo.jpg');
      const logoSize = 236;
      const ly = 190;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, ly + logoSize / 2, logoSize / 2 + 8, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#B8914B';
      ctx.stroke();
      ctx.clip();
      ctx.drawImage(logo, cx - logoSize / 2 + 10, ly + 10, logoSize - 20, logoSize - 20);
      ctx.restore();
    } catch (_) {
      // Graceful fallback
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // Institutional Header & Subtitle
    ctx.fillStyle = '#061426';
    ctx.font = '700 42px Cinzel, Georgia, serif';
    ctx.fillText('AIChE ICT-IOCB STUDENT CHAPTER', cx, 520);

    ctx.fillStyle = '#06483B';
    ctx.font = 'italic 500 50px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Celebrating a Legacy of Excellence', cx, 590);

    // 6th Anniversary Emblem
    drawSixthEmblem(ctx, cx, 770);

    // Calligraphic Salutation (Great Vibes)
    ctx.fillStyle = '#061426';
    ctx.font = '600 66px "Cormorant Garamond", Georgia, serif';
    const prefix = 'Dear ';
    const suffix = ',';
    const prefixW = ctx.measureText(prefix).width;

    ctx.font = '400 108px "Great Vibes", "Cormorant Garamond", cursive';
    const nameW = ctx.measureText(recipientName).width;

    ctx.font = '600 66px "Cormorant Garamond", Georgia, serif';
    const suffixW = ctx.measureText(suffix).width;

    const totalW = prefixW + nameW + suffixW + 16;
    const startX = cx - totalW / 2;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#061426';
    ctx.font = '600 66px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(prefix, startX, 995);

    ctx.fillStyle = '#06483B';
    ctx.font = '400 108px "Great Vibes", "Cormorant Garamond", cursive';
    ctx.fillText(recipientName, startX + prefixW + 8, 998);

    ctx.fillStyle = '#061426';
    ctx.font = '600 66px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(suffix, startX + prefixW + nameW + 14, 995);

    ctx.textAlign = 'center';

    // Body Lead (EB Garamond)
    ctx.fillStyle = '#0A182B';
    ctx.font = '400 54px "EB Garamond", Georgia, serif';
    let y = wrapText(
      ctx,
      'Every milestone becomes more meaningful when celebrated with the people who make our journey extraordinary.',
      cx,
      1110,
      1540,
      78
    );

    ctx.fillStyle = '#455367';
    ctx.font = 'italic 400 52px "EB Garamond", Georgia, serif';
    y = wrapText(
      ctx,
      'It is our distinct pleasure to invite you to join us in celebrating the',
      cx,
      y + 32,
      1540,
      72
    );

    // Occasion Title (Playfair Display)
    ctx.fillStyle = '#061426';
    ctx.font = '700 108px "Playfair Display", Georgia, serif';
    ctx.fillText('6th Foundation Day', cx, y + 116);

    ctx.fillStyle = '#B8914B';
    ctx.font = 'italic 600 52px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Six Years of Excellence. A Lifetime of Belonging.', cx, y + 194);

    // Ornamental Divider
    ctx.strokeStyle = 'rgba(184, 145, 75, 0.78)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx - 290, y + 250);
    ctx.lineTo(cx - 38, y + 250);
    ctx.moveTo(cx + 38, y + 250);
    ctx.lineTo(cx + 290, y + 250);
    ctx.stroke();
    ctx.fillStyle = '#B8914B';
    ctx.font = '32px Georgia, serif';
    ctx.fillText('◆', cx, y + 260);

    // Celebration Narrative
    ctx.fillStyle = '#0A182B';
    ctx.font = '400 54px "EB Garamond", Georgia, serif';
    y = wrapText(
      ctx,
      'Celebrating six remarkable years of innovation, leadership, excellence, friendship and the enduring spirit of AIChE ICT-IOCB.',
      cx,
      y + 340,
      1540,
      76
    );

    // Date & Time Plaque
    const plaqueY = y + 36;
    const plaqueW = 1140;
    const plaqueH = 228;
    ctx.fillStyle = 'rgba(6, 20, 38, 0.045)';
    ctx.strokeStyle = 'rgba(184, 145, 75, 0.72)';
    ctx.lineWidth = 3.2;
    ctx.fillRect(cx - plaqueW / 2, plaqueY, plaqueW, plaqueH);
    ctx.strokeRect(cx - plaqueW / 2, plaqueY, plaqueW, plaqueH);

    ctx.fillStyle = '#061426';
    ctx.font = '600 46px Cinzel, Georgia, serif';
    ctx.fillText('Monday, 14 December 2026', cx, plaqueY + 88);

    ctx.strokeStyle = 'rgba(184, 145, 75, 0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 140, plaqueY + 122);
    ctx.lineTo(cx + 140, plaqueY + 122);
    ctx.stroke();

    ctx.fillText('5:00 PM onwards (IST)', cx, plaqueY + 182);

    // Closing Message
    ctx.fillStyle = '#0A182B';
    ctx.font = '400 52px "EB Garamond", Georgia, serif';
    y = wrapText(
      ctx,
      'Your presence will make this momentous occasion even more special as we honour our journey, celebrate our achievements and embrace the possibilities that lie ahead.',
      cx,
      plaqueY + plaqueH + 98,
      1540,
      74
    );

    // Legacy Motto
    ctx.strokeStyle = 'rgba(184, 145, 75, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 500, y + 16);
    ctx.lineTo(cx + 500, y + 16);
    ctx.moveTo(cx - 500, y + 104);
    ctx.lineTo(cx + 500, y + 104);
    ctx.stroke();

    ctx.fillStyle = '#06483B';
    ctx.font = 'italic 600 56px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Once an AIChEICTian, Always an AIChEICTian.', cx, y + 74);

    // Sign-off
    ctx.fillStyle = '#455367';
    ctx.font = 'italic 400 48px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('With warm regards,', cx, y + 178);

    ctx.fillStyle = '#061426';
    ctx.font = '700 44px Cinzel, Georgia, serif';
    ctx.fillText('AIChE ICT-IOCB Student Chapter', cx, y + 244);

    return canvas.toDataURL('image/png', 1.0);
  }

  async function downloadPersonalizedCard(recipientName) {
    const dataUrl = await renderCardDataUrl(recipientName);
    const safeSlug = recipientName.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'Guest';
    const link = document.createElement('a');
    link.download = `AIChE-ICT-IOCB-6th-Foundation-Day-${safeSlug}.png`;
    link.href = dataUrl;
    link.click();
  }

  window.CardExporter = {
    download: downloadPersonalizedCard,
    renderDataUrl: renderCardDataUrl
  };
})();
