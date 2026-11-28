import { useEffect, useRef, useState } from "react";

/**
 * One continuous rail down the page, from the first stop dot to the last (desktop).
 * The sakura fill rides to the middle of the viewport as you scroll, and every stop
 * dot it has reached lights up (data-reached), so the line never breaks between sections.
 * Render it as a direct child of a positioned container that holds the .stop-dot elements.
 */
const LineRail = () => {
  const railRef = useRef(null);
  const fillRef = useRef(null);
  const [geo, setGeo] = useState(null); // { left, top, height } in container px

  useEffect(() => {
    const container = railRef.current?.parentElement ?? document.getElementById("main");
    if (!container) return;
    const dots = () => [...container.querySelectorAll(".stop-dot")];
    let frame = 0;

    const measure = () => {
      const list = dots().filter((d) => d.offsetParent !== null);
      if (list.length < 2) return setGeo(null);
      const base = container.getBoundingClientRect();
      const centre = (d) => {
        const r = d.getBoundingClientRect();
        return { x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top };
      };
      const a = centre(list[0]);
      const b = centre(list[list.length - 1]);
      setGeo({ left: a.x - 2, top: a.y, height: b.y - a.y });
    };

    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      for (const d of dots()) {
        const r = d.getBoundingClientRect();
        d.toggleAttribute("data-reached", r.top + r.height / 2 <= mid);
      }
      const rail = railRef.current;
      if (rail && fillRef.current) {
        const r = rail.getBoundingClientRect();
        const p = r.height ? Math.min(1, Math.max(0, (mid - r.top) / r.height)) : 0;
        fillRef.current.style.transform = `scaleY(${p})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(() => requestAnimationFrame(() => (measure(), update())));
    ro.observe(container);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <span
      ref={railRef}
      aria-hidden="true"
      className="pointer-events-none absolute hidden w-1 bg-rule lg:block"
      style={geo ? { left: geo.left, top: geo.top, height: geo.height } : { display: "none" }}
    >
      {/* transform is driven from the scroll handler; no Tailwind scale-* here (that sets `scale`, which would multiply) */}
      <span ref={fillRef} className="absolute inset-0 origin-top bg-line" style={{ transform: "scaleY(0)" }} />
    </span>
  );
};

export default LineRail;
