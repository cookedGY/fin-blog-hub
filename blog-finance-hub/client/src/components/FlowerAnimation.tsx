import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

const tau = Math.PI * 2;
const palettes = [
  ["#ae2656", "#f37599", "#ffd0d7", "#fff1ef"],
  ["#971943", "#d53768", "#f683a4", "#ffd1dd"],
  ["#b25672", "#f3a2b5", "#fff1e9", "#fffef5"],
];

// Paint each blossom or petal once, then rotate the small tiles as they fall.
function makeTile(kind: "cherry" | "lily" | "petal", colors: string[]) {
  const whole = kind !== "petal";
  const lily = kind === "lily";
  const tile = document.createElement("canvas");
  tile.width = tile.height = 160;
  const c = tile.getContext("2d")!;
  c.translate(80, 80);
  if (!whole) {
    c.translate(0, 32);
    c.scale(1.65, 1.8);
  }
  const petal = new Path2D(lily ? "M0 5 Q-36 -25 -4 -72 Q28 -38 0 5" : "M0 5 C-24 -6 -54 -58 -13 -67 Q-6 -68 0 -57 Q6 -68 15 -65 C53 -55 25 -8 0 5");
  const fill = c.createLinearGradient(0, 0, 8, -70);
  [0, .28, .74, 1].forEach((stop, i) => fill.addColorStop(stop, colors[i]));
  const petals = lily ? 10 : whole ? 5 : 1;
  for (let i = 0; i < petals * (lily ? 3 : 1); i++) {
    const layer = Math.floor(i / petals);
    const scale = .74 ** layer;
    c.save();
    c.rotate(i * tau / petals + layer * .31);
    c.scale(scale, scale);
    c.scale(1 + Math.sin(i * 6.8) * .05, 1 + Math.cos(i * 9) * .04);
    c.fillStyle = fill;
    c.fill(petal);
    c.strokeStyle = colors[0] + "88";
    c.lineWidth = 1.3;
    c.stroke(petal);
    c.fillStyle = "#ffffff39";
    c.fill(new Path2D("M0 2 Q-13 -30 -4 -58 Q-1 -28 0 2"));
    c.strokeStyle = colors[0] + "50";
    for (let k = -1; k <= 1; k++) {
      c.beginPath();
      c.moveTo(0, -4);
      c.quadraticCurveTo(k * 8, -22, k * (lily ? 9 : 18), -45);
      c.stroke();
    }
    c.restore();
  }
  if (whole) {
    for (let i = 0; i < 15; i++) {
      c.rotate(tau / 15);
      const length = 13 + 6 * Math.sin(i * 2.4);
      c.strokeStyle = "#9e304c";
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -length);
      c.stroke();
      c.beginPath();
      c.arc(0, -length, 2.6, 0, tau);
      c.fillStyle = "#ffcb58";
      c.fill();
    }
    c.beginPath();
    c.arc(0, 0, 6, 0, tau);
    c.fillStyle = "#ffeb97";
    c.fill();
  }
  return tile;
}

export default function FlowerAnimation() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [path] = useLocation();
  const home = path === "/";
  const article = path.startsWith("/post/");

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const cherry = makeTile("cherry", palettes[0]);
    const lily = makeTile("lily", palettes[2]);
    const petals = palettes.map(colors => makeTile("petal", colors));
    const pieces = Array.from({ length: 24 }, (_, i) => {
      const tile = i % 5 === 0 ? lily : i % 5 === 1 ? cherry : petals[i % 3];
      return {
        tile,
        whole: tile === lily || tile === cherry,
        size: (tile === lily ? 55 : tile === cherry ? 44 : 25) * (.75 + Math.random() * .5),
        phase: Math.random(), lane: Math.random(), angle: Math.random() * tau,
        spin: (Math.random() - .5) * 1.4,
        speed: (home ? .085 : .058) * (.78 + Math.random() * .44),
      };
    });

    let frame = 0;
    let elapsed = 0;
    const start = () => {
      cancelAnimationFrame(frame);
      const width = window.innerWidth;
      const height = window.innerHeight;
      const mobile = width < 600;
      const margin = (width - 1184) / 2;
      const range = article ? margin : mobile ? 25 : Math.min(80, Math.max(48, margin));
      if (reduced.matches || document.hidden || range <= 0) {
        canvas.width = 0;
        return;
      }
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const visible = mobile ? pieces.slice(0, 7) : pieces;
      const space = article ? range : mobile ? 30 : 72;
      let last = performance.now();
      const draw = (now: number) => {
        frame = requestAnimationFrame(draw);
        if (now - last < 30) return;
        elapsed += Math.min(.08, (now - last) / 1000);
        last = now;
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < visible.length; i++) {
          const piece = visible[i];
          const progress = ((i + piece.phase) / visible.length + elapsed * piece.speed) % 1;
          const angle = piece.angle + elapsed * (piece.whole ? 1.2 : 2.4);
          const size = piece.size * (mobile ? .6 : 1);
          const flutter = Math.sin(angle);
          let x, y, fade;
          if (home) {
            // A shared gust speeds the flowers up together. Each follows its
            // own rising arc before gravity draws it down again.
            const wind = progress + .065 * Math.sin(tau * progress)
              + .038 * Math.sin(elapsed * 1.22) * Math.sin(Math.PI * progress);
            const distance = wind * (width + 2 * size) - size;
            x = i % 4 === 3 ? width - distance : distance;
            y = 72 + (height - 72) * (.64 * piece.lane + .46 * progress
              - .13 * Math.sin(Math.PI * progress) + .047 * Math.sin(angle * .65));
            fade = Math.min(1, (y - 60) / 50, (height - y) / 42);
          } else {
            const breeze = Math.sin(.86 * elapsed + piece.angle) * .2 + Math.sin(1.23 * elapsed) * .13;
            const edge = (.14 + .64 * piece.lane + breeze) * range;
            x = i % 2 ? width - edge : edge;
            y = 74 + progress * (height - 74) + flutter * 3;
            fade = Math.min(1, progress * 14, (1 - progress) * 10, (space - edge) / (mobile ? 10 : 32));
          }
          if (fade <= 0) continue;
          ctx.save();
          ctx.globalAlpha = fade * (piece.whole ? .54 : .44);
          ctx.translate(x, y);
          ctx.rotate(piece.angle + elapsed * piece.spin + .42 * Math.sin(angle));
          ctx.scale(piece.whole ? .85 + .14 * Math.sin(angle) : .68 + .31 * Math.sin(angle), 1);
          ctx.drawImage(piece.tile, -size / 2, -size / 2, size, size);
          ctx.restore();
        }
      };
      frame = requestAnimationFrame(draw);
    };

    start();
    window.addEventListener("resize", start);
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", start);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
    };
  }, [article, home]);

  return <canvas ref={ref} className={home ? "flower-animation-canvas windblown" : "flower-animation-canvas"} aria-hidden="true" />;
}
