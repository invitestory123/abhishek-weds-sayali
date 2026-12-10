export function initScratchReveal({ canvas, onReveal } = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  let revealed = false;
  let drawing = false;
  let lastPt = null;
  let width = 0;
  let height = 0;
  let strokeCount = 0;

  function paintFoil() {
    if (revealed) return;
    const rect = canvas.parentElement?.getBoundingClientRect() || canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#7d927a");
    grad.addColorStop(0.45, "#93a38c");
    grad.addColorStop(0.75, "#d7aaa7");
    grad.addColorStop(1, "#b7777f");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const sheen = ctx.createLinearGradient(0, height * 0.2, width, height * 0.8);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(0.5, "rgba(255,255,255,0.22)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 90; i += 1) {
      const x = ((i * 73) % 100) / 100 * width;
      const y = ((i * 41) % 100) / 100 * height;
      const r = 0.8 + (i % 3) * 0.6;
      ctx.fillStyle = `rgba(255, 250, 242, ${(0.14 + (i % 4) * 0.08).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(251, 247, 239, 0.96)";
    ctx.font = `700 ${Math.max(13, Math.round(width * 0.03))}px "Manrope", Arial, sans-serif`;
    ctx.fillText("SCRATCH TO REVEAL", width / 2, height / 2 - 12);

    ctx.fillStyle = "rgba(251, 247, 239, 0.86)";
    ctx.font = `italic ${Math.max(14, Math.round(width * 0.028))}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText("A date waiting to bloom", width / 2, height / 2 + 16);
  }

  function completeReveal() {
    if (revealed) return;
    revealed = true;
    drawing = false;
    canvas.style.transition = "opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1)";
    canvas.style.opacity = "0";
    canvas.style.transform = "scale(1.03)";
    canvas.style.pointerEvents = "none";
    canvas.blur();
    canvas.setAttribute("aria-hidden", "true");
    canvas.tabIndex = -1;
    onReveal?.();
  }

  function checkProgress() {
    if (revealed || !canvas.width || !canvas.height) return;
    const step = 8;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let total = 0;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 4 * step) {
      total += 1;
      if (data[i] < 64) cleared += 1;
    }
    if (total > 0 && cleared / total >= 0.55) {
      completeReveal();
    }
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function eraseTo(pt) {
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(38, width * 0.085);
    ctx.beginPath();
    if (lastPt) {
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    } else {
      ctx.arc(pt.x, pt.y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    lastPt = pt;
    strokeCount += 1;
    if (strokeCount % 6 === 0) checkProgress();
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (revealed) return;
    drawing = true;
    lastPt = null;
    canvas.setPointerCapture?.(e.pointerId);
    eraseTo(getPoint(e));
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!drawing || revealed) return;
    eraseTo(getPoint(e));
  });

  const endStroke = () => {
    if (!drawing) return;
    drawing = false;
    lastPt = null;
    checkProgress();
  };

  canvas.addEventListener("pointerup", endStroke);
  canvas.addEventListener("pointercancel", endStroke);
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      completeReveal();
    }
  });

  paintFoil();
  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!revealed) paintFoil();
    }, 150);
  });
}
