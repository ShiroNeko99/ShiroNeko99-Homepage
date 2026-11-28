import { useEffect, useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";

const KEY = "shironeko-theme";
const THEME_COLOR = { light: "#f6f7f9", dark: "#0e1013" };

const current = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
}

/** The theme lives on <html data-theme>; watch it so every switch stays in sync. */
function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/**
 * Day / Night switch. The boot script in index.html sets data-theme before first paint;
 * the knob position is pure CSS (dark: variant), so the prerendered HTML hydrates cleanly.
 */
const ThemeToggle = ({ className = "inline-flex" }) => {
  const { t } = useTranslation();
  const theme = useSyncExternalStore(subscribe, current, () => null); // null while prerendering

  // Follow the device setting until the visitor picks one.
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      if (!localStorage.getItem(KEY)) apply(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next = current() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private mode: the choice lasts this visit */
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(() => apply(next));
    else apply(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === null ? undefined : theme === "dark"}
      aria-label={t("a11y.night_mode")}
      title={t("a11y.night_mode")}
      onClick={toggle}
      className={`group shrink-0 cursor-pointer items-center gap-2.5 py-1 text-sm font-extrabold tracking-wider uppercase ${className}`}
    >
      {/* DAY ●━━○ NIGHT: a two-stop line; the sakura fill rides to the current stop. */}
      <span aria-hidden="true" className="text-ink transition-colors dark:text-ink-2">
        {t("a11y.day")}
      </span>
      <span aria-hidden="true" className="relative block h-[18px] w-[66px]">
        <span className="absolute inset-x-[7px] top-[7px] h-1 rounded-full bg-rule" />
        <span className="absolute inset-x-[7px] top-[7px] h-1 origin-left scale-x-0 rounded-full bg-line transition-transform duration-500 ease-out-expo motion-reduce:transition-none dark:scale-x-100" />
        <span className="absolute top-0 left-0 size-[18px] rounded-full border-[3px] border-line bg-line ring-4 ring-line/20 transition-shadow dark:ring-0" />
        <span className="absolute top-0 right-0 size-[18px] rounded-full border-[3px] border-line bg-ground transition-colors delay-200 group-hover:bg-line-soft dark:bg-line dark:ring-4 dark:ring-line/20 motion-reduce:delay-0" />
      </span>
      <span aria-hidden="true" className="text-ink-2 transition-colors dark:text-ink">
        {t("a11y.night")}
      </span>
    </button>
  );
};

export default ThemeToggle;
