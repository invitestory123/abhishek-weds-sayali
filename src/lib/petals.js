const GLYPHS = ["❀", "✿", "❧", "•", "♡"];
const COLORS = ["#d7aaa7", "#e8c4c1", "#b7777f", "#c9b17e", "#7d927a"];

const rand = (min, max) => min + Math.random() * (max - min);

export function showerPetals(layer, count = 58) {
  if (!layer) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  layer.textContent = "";
  const frag = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement("span");
    petal.textContent = GLYPHS[i % GLYPHS.length];
    petal.style.color = COLORS[i % COLORS.length];
    petal.style.setProperty("--x", `${rand(2, 98).toFixed(2)}vw`);
    petal.style.setProperty("--size", `${rand(13, 25).toFixed(1)}px`);
    petal.style.setProperty("--duration", `${rand(2.6, 5.1).toFixed(2)}s`);
    petal.style.setProperty("--delay", `${rand(0, 0.75).toFixed(2)}s`);
    petal.style.setProperty("--drift", `${rand(-90, 90).toFixed(1)}px`);
    petal.style.setProperty("--spin", `${rand(-320, 320).toFixed(0)}deg`);
    petal.style.opacity = rand(0.6, 0.95).toFixed(2);
    petal.addEventListener("animationend", () => petal.remove(), { once: true });
    frag.appendChild(petal);
  }

  layer.appendChild(frag);
}
