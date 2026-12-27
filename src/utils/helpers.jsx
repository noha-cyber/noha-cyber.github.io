import { useState, useEffect, useRef } from "react";

export function GeoBg({ opacity = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animFrame = 0;
    let time = 0;
    let running = false;
    let goldRgb = getComputedStyle(document.documentElement).getPropertyValue("--gold-rgb").trim() || "200, 150, 107";
    let cssW = 1;
    let cssH = 1;
    let hexagons = [];

    const makeHexes = (w, h) => {
      const area = w * h;
      const count = Math.round(Math.min(20, Math.max(7, area / 42000)));
      const maxSize = Math.min(88, Math.max(34, Math.min(w, h) * 0.16));
      const minSize = Math.max(16, maxSize * 0.38);
      const drift = w < 640 ? 0.16 : 0.26;
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: minSize + Math.random() * (maxSize - minSize),
        speedX: (Math.random() - 0.5) * drift,
        speedY: (Math.random() - 0.5) * drift,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.0035,
        opacity: 0.05 + Math.random() * 0.22,
      }));
    };

    const resize = () => {
      cssW = Math.max(1, parent.clientWidth);
      cssH = Math.max(1, parent.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(cssW * dpr);
      canvas.height = Math.floor(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!hexagons.length) hexagons = makeHexes(cssW, cssH);
      else {
        hexagons.forEach((h) => {
          if (h.x > cssW + 80) h.x = Math.random() * cssW;
          if (h.y > cssH + 80) h.y = Math.random() * cssH;
        });
      }
      if (reduce) drawFrame();
    };

    function drawHex(x, y, size, rotation, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const px = size * Math.cos(angle);
        const py = size * Math.sin(angle);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(${goldRgb}, ${alpha})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const px = (size * 0.6) * Math.cos(angle);
        const py = (size * 0.6) * Math.sin(angle);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(${goldRgb}, ${alpha * 0.5})`;
      ctx.lineWidth = 0.4;
      ctx.stroke();
      ctx.restore();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, cssW, cssH);
      hexagons.forEach((h) => {
        drawHex(h.x, h.y, h.size, h.rotation, h.opacity);
      });
    }

    function tick() {
      if (!running) return;
      time += 0.005;
      ctx.clearRect(0, 0, cssW, cssH);
      hexagons.forEach((h) => {
        h.x += h.speedX;
        h.y += h.speedY;
        h.rotation += h.rotSpeed;
        const pad = 80;
        if (h.x < -pad) h.x = cssW + pad;
        if (h.x > cssW + pad) h.x = -pad;
        if (h.y < -pad) h.y = cssH + pad;
        if (h.y > cssH + pad) h.y = -pad;
        const pulse = h.opacity + Math.sin(time + h.x * 0.01) * 0.02;
        drawHex(h.x, h.y, h.size, h.rotation, pulse);
      });
      animFrame = requestAnimationFrame(tick);
    }

    const start = () => {
      if (reduce || running) {
        if (reduce) drawFrame();
        return;
      }
      running = true;
      tick();
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(animFrame);
    };

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) start();
      else stop();
    }, { rootMargin: "100px 0px" });
    io.observe(parent);

    const themeObs = new MutationObserver(() => {
      goldRgb = getComputedStyle(document.documentElement).getPropertyValue("--gold-rgb").trim() || goldRgb;
      if (reduce) drawFrame();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      themeObs.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute", inset: 0,
        width: "100%", height: "100%",
        pointerEvents: "none", opacity,
      }}
    />
  );
}

export function Typer({ text, speed = 55, delay = 0 }) {
  const [out, setOut] = useState("");
  const [go, setGo] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGo(true), delay); return () => clearTimeout(t); }, [delay]);
  useEffect(() => {
    if (!go) return;
    let i = 0;
    const iv = setInterval(() => { setOut(text.slice(0, ++i)); if (i >= text.length) clearInterval(iv); }, speed);
    return () => clearInterval(iv);
  }, [go, text, speed]);
  return <span>{out}<span style={{ opacity: out.length < text.length ? 1 : 0, animation: "blink 1s infinite" }}>▋</span></span>;
}