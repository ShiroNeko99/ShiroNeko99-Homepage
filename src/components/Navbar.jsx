import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IoClose, IoMenu } from "react-icons/io5";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { stops } from "../data/site";

const STOP_W = 88; // px between stations on the desktop line map

/** Tracks which section crosses the middle band of the viewport. */
function useActiveStop() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = stops.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(stops.indexOf(entry.target.id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return active;
}

const Navbar = () => {
  const { t } = useTranslation();
  const active = useActiveStop();
  const [isOpen, setIsOpen] = useState(false);
  const fill = active / (stops.length - 1);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-ground/92 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#home" aria-label={t("a11y.home")} className="group flex items-center gap-3 text-lg font-extrabold tracking-tight">
          <Logo size={34} />
          <span aria-hidden="true">ShiroNeko_99</span>
        </a>

        <div className="flex items-center gap-6">
        {/* Desktop: the line map */}
        <nav aria-label={t("a11y.line_map")} className="hidden md:block">
          <ol className="relative flex" style={{ width: STOP_W * stops.length }}>
            {/* rail track and the sakura fill that rides to the current stop */}
            <span aria-hidden="true" className="absolute top-[7px] h-1 rounded-full bg-rule" style={{ left: STOP_W / 2, right: STOP_W / 2 }} />
            <span
              aria-hidden="true"
              className="absolute top-[7px] h-1 origin-left rounded-full bg-line transition-transform duration-700 ease-out-expo motion-reduce:transition-none"
              style={{ left: STOP_W / 2, right: STOP_W / 2, transform: `scaleX(${fill})` }}
            />
            {stops.map((id, i) => (
              <li key={id} style={{ width: STOP_W }}>
                <a
                  href={`#${id}`}
                  aria-current={i === active ? "location" : undefined}
                  className="group flex flex-col items-center gap-1.5 text-sm font-semibold"
                >
                  <span
                    aria-hidden="true"
                    className={`relative z-10 size-[18px] rounded-full border-[3px] border-line transition-colors duration-300 ${
                      i <= active ? "bg-line" : "bg-ground group-hover:bg-line-soft"
                    } ${i === active ? "ring-4 ring-line/20" : ""}`}
                  />
                  <span className={i === active ? "text-ink" : "text-ink-2 group-hover:text-ink"}>{t(`nav.${id}`)}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <ThemeToggle className="hidden md:inline-flex" />

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          className="-mr-2 -ml-3 p-2 text-ink md:hidden"
          aria-label={t("a11y.toggle_menu")}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <IoClose size={26} aria-hidden="true" /> : <IoMenu size={26} aria-hidden="true" />}
        </button>
        </div>
      </div>

      {/* Mobile: compact line map, the same sakura fill riding to the current stop */}
      <div aria-hidden="true" className="relative mx-5 mb-3 h-2.5 md:hidden">
        <span className="absolute inset-x-[5px] top-[3px] h-1 rounded-full bg-rule" />
        <span
          className="absolute inset-x-[5px] top-[3px] h-1 origin-left rounded-full bg-line transition-transform duration-700 ease-out-expo motion-reduce:transition-none"
          style={{ transform: `scaleX(${fill})` }}
        />
        {stops.map((id, i) => (
          <span
            key={id}
            className={`absolute top-0 size-2.5 -translate-x-1/2 rounded-full border-2 border-line ${i <= active ? "bg-line" : "bg-ground"}`}
            style={{ left: `calc(5px + (100% - 10px) * ${i / (stops.length - 1)})` }}
          />
        ))}
      </div>

      {/* Mobile: the line map, vertical */}
      <nav
        id="mobile-menu"
        aria-label={t("a11y.line_map")}
        className={`grid transition-[grid-template-rows] duration-500 ease-out-expo motion-reduce:transition-none md:hidden ${
          isOpen ? "grid-rows-[1fr] border-t border-rule" : "grid-rows-[0fr]"
        }`}
        inert={!isOpen}
      >
        {/* one grid child, so the collapsed 0fr row hides the stops and the switch together */}
        <div className="min-h-0 overflow-hidden">
        <ol className="relative px-5">
          <span aria-hidden="true" className="absolute top-7 bottom-7 left-[28px] w-1 rounded-full bg-rule" />
          {stops.map((id, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setIsOpen(false)}
                aria-current={i === active ? "location" : undefined}
                className="relative flex items-center gap-4 py-3 text-lg font-bold"
              >
                <span
                  aria-hidden="true"
                  className={`z-10 size-5 rounded-full border-[3px] border-line ${i <= active ? "bg-line" : "bg-ground"}`}
                />
                <span className={i === active ? "text-ink" : "text-ink-2"}>{t(`nav.${id}`)}</span>
              </a>
            </li>
          ))}
        </ol>
          <div className="border-t border-rule px-5 py-4">
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
