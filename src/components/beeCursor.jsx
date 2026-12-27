import { useEffect, useRef } from "react";

export default function BeeCursor() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const el = wrapRef.current;
    if (!el) return;
    el.style.opacity = "1";

    const pos = { x: -80, y: -80 };
    const target = { x: -80, y: -80 };
    let angle = 0;
    let flap = 0;
    let raf = 0;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.16;
      pos.y += (target.y - pos.y) * 0.16;
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      if (Math.hypot(dx, dy) > 1.5) angle = Math.atan2(dy, dx);
      flap += 0.42;
      const beat = Math.sin(flap) * 26;
      el.style.transform = `translate(${pos.x + 16}px, ${pos.y + 10}px) rotate(${angle}rad)`;
      const left = el.querySelector(".bee-wing-l");
      const right = el.querySelector(".bee-wing-r");
      if (left) left.setAttribute("transform", `rotate(${-18 + beat} 11 13)`);
      if (right) right.setAttribute("transform", `rotate(${18 - beat} 25 13)`);
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} className="bee-cursor" aria-hidden="true">
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <g className="bee-wing-l">
          <ellipse cx="11" cy="12" rx="7.5" ry="4.2" fill="var(--gold)" opacity="0.38" />
        </g>
        <g className="bee-wing-r">
          <ellipse cx="25" cy="12" rx="7.5" ry="4.2" fill="var(--gold)" opacity="0.38" />
        </g>
        <polygon
          points="18,9 25.5,13.2 25.5,21.6 18,25.8 10.5,21.6 10.5,13.2"
          fill="var(--gold)"
          stroke="var(--heading)"
          strokeWidth="0.7"
        />
        <path d="M11.4 16.2h13.2" stroke="var(--bg)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M11.6 19.6h12.8" stroke="var(--bg)" strokeWidth="1.5" strokeLinecap="round" />
        <polygon points="18,4.2 21.2,6 21.2,9.4 18,11.2 14.8,9.4 14.8,6" fill="var(--heading)" stroke="var(--gold)" strokeWidth="0.6" />
        <circle cx="16.6" cy="7.5" r="0.55" fill="var(--bg)" />
        <circle cx="19.4" cy="7.5" r="0.55" fill="var(--bg)" />
      </svg>
    </div>
  );
}
