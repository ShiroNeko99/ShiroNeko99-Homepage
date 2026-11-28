import { useState } from "react";
import { useTranslation, Trans } from "react-i18next";
import { FaNodeJs, FaReact } from "react-icons/fa6";
import { TbBrandNextjs, TbBrandVite } from "react-icons/tb";
import { SiFastapi, SiPrisma } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { HiArrowLeft, HiArrowRight, HiArrowUpRight } from "react-icons/hi2";
import { IoCheckmark, IoCopyOutline } from "react-icons/io5";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Logo from "./components/Logo";
import LineRail from "./components/LineRail";
import { EMAIL, projects, socialLinks } from "./data/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

const languages = ["TypeScript", "JavaScript", "Python"];
const tools = ["VS Code", "Zed", "PyCharm", "GitHub / GitLab", "Penpot", "Docker", "Figma"];
const stack = [
  { label: "Vite", icon: TbBrandVite },
  { label: "Next.js", icon: TbBrandNextjs },
  { label: "React", icon: FaReact },
  { label: "FastAPI", icon: SiFastapi },
  { label: "Node.js", icon: FaNodeJs },
  { label: "Prisma", icon: SiPrisma },
  { label: "PostgreSQL", icon: BiLogoPostgresql },
];

const btnDark =
  "inline-flex items-center justify-center gap-2 rounded-[4px] bg-ink px-5 py-3 text-lg font-extrabold text-on-ink transition-colors duration-200 hover:bg-line group";
const btnLight =
  "inline-flex items-center justify-center gap-2 rounded-[4px] border border-ink/25 bg-board px-5 py-3 text-lg font-bold text-ink transition-colors duration-200 hover:border-ink cursor-pointer";
const inlineLink = "font-semibold text-ink underline decoration-ink/30 hover:decoration-line hover:text-line";

function App() {
  const { t } = useTranslation();
  const [featured, ...others] = projects;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-[4px] focus:bg-ink focus:px-4 focus:py-2 focus:font-bold focus:text-on-ink"
      >
        {t("a11y.skip_to_content")}
      </a>
      <Navbar />

      <main id="main" className="relative mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <LineRail />
        {/* HOME: the station-name board */}
        <section id="home" className="pt-8 md:pt-14">
          <div className="sign-lit sign-glow overflow-hidden rounded-md border border-rule bg-board">
            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center md:gap-10 md:p-12">
              <span className="group self-start">
                <Logo size={84} className="inline-block md:hidden" />
                <Logo size={140} className="hidden md:inline-block" />
              </span>
              <div className="min-w-0">
                <h1 className="text-[clamp(1.75rem,7.4vw,5.25rem)] leading-[0.98] font-black tracking-[-0.03em] text-balance">
                  {t("hero.name")}
                </h1>
                <p className="mt-4 flex flex-col gap-1 text-lg font-semibold text-ink-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
                  {[<span key="k" lang="ja">{t("hero.kana")}</span>, t("hero.handle"), t("hero.role"), t("hero.focus")].map((part, i) => (
                    <span key={i} className="inline-flex items-center gap-3">
                      {i > 0 && <span aria-hidden="true" className="hidden size-1.5 rounded-full bg-line sm:inline-block" />}
                      {part}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div className="anim-stripe flex h-8 items-center justify-between bg-line px-6 text-sm font-extrabold tracking-[0.14em] text-on-ink uppercase md:h-9 md:px-12">
              <span>{t("hero.line")}</span>
              <span>SN 99</span>
            </div>
            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between md:px-12 md:py-7">
              <a
                href="https://cpe.ku.ac.th/index.php/ske/"
                {...external}
                className="group inline-flex items-center gap-2 font-bold text-ink-2 transition-colors hover:text-ink"
              >
                <HiArrowLeft aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1 group-focus-visible:-translate-x-1 motion-reduce:transition-none" /> {t("hero.previous")}
              </a>
              <div className="flex items-center gap-4">
                <span className="hidden text-sm font-extrabold tracking-widest text-ink-2 uppercase sm:inline">{t("hero.next")}</span>
                <a href="#works" className={`${btnDark} w-full sm:w-auto`}>
                  {t("hero.next_cta")} <HiArrowRight aria-hidden="true" className="nudge" />
                </a>
              </div>
            </div>
          </div>

          {/* Transfer lines */}
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {projects.map((p, i) => (
              <li key={p.key}>
                <a href={p.url} {...external} className="group block">
                  <span aria-hidden="true" className="anim-draw mb-4 block h-3" style={{ animationDelay: `${700 + i * 160}ms` }}>
                    <span
                      className="block h-full origin-bottom scale-y-[0.667] transition-transform duration-300 ease-out-expo group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
                      style={{ background: p.color }}
                    />
                  </span>
                  <span className="flex items-center gap-3 text-lg font-extrabold">
                    <LineCode code={p.code} color={p.color} />
                    <span className="group-hover:underline group-hover:decoration-2">{t(`works.${p.key}.title`)}</span>
                  </span>
                  <Status className="mt-2 block">{t(`works.${p.key}.status`)}</Status>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ABOUT */}
        <Stop id="about" title={t("nav.about")}>
          <div>
            <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-ink-2">
              <p>
                <Trans
                  i18nKey="about.desc_1"
                  components={{
                    iup: <a href="https://cpe.ku.ac.th/index.php/ske/" {...external} className={inlineLink} />,
                    ku: <a href="https://www.ku.ac.th/th" {...external} className={inlineLink} />,
                  }}
                />
              </p>
              <p>
                <Trans
                  i18nKey="about.desc_2"
                  components={{
                    fngame: <a href="https://store.steampowered.com/app/2004080/Furnish_Master/" {...external} className={inlineLink} />,
                    crafty: <a href="https://craftycontrol.com/" {...external} className={inlineLink} />,
                    fnweb: <a href="https://www.furnish-master.com/" {...external} className={inlineLink} />,
                  }}
                />
              </p>
              <p>
                <Trans
                  i18nKey="about.desc_3"
                  components={{
                    year: <span className="font-mono font-semibold text-ink" />,
                    talecraft: <a href="https://talecrafting.shironeko99.com/" {...external} className={inlineLink} />,
                  }}
                />
              </p>
            </div>
          </div>
        </Stop>

        {/* TOOLS */}
        <Stop id="tools" title={t("tools.title")}>
          <div className="overflow-hidden rounded-md border border-rule bg-board">
            <ToolRow label={t("tools.categories.programming")}>
              {languages.map((label) => (
                <Chip key={label}>{label}</Chip>
              ))}
            </ToolRow>
            <ToolRow label={t("tools.categories.tools")}>
              {tools.map((label) => (
                <Chip key={label}>{label}</Chip>
              ))}
            </ToolRow>
            <ToolRow label={t("tools.categories.tech_stacks")}>
              {stack.map(({ label, icon: Icon }) => (
                <Chip key={label}>
                  <Icon aria-hidden="true" className="text-base text-ink-2" />
                  {label}
                </Chip>
              ))}
            </ToolRow>
          </div>
        </Stop>

        {/* WORKS */}
        <Stop id="works" title={t("works.title")}>
          <article className="overflow-hidden rounded-md border border-rule bg-board">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 text-white md:px-8" style={{ background: featured.color }}>
              <h3 className="flex items-center gap-3 text-lg font-extrabold">
                <LineCode code={featured.code} color={featured.color} />
                {t(`works.${featured.key}.title`)}
              </h3>
              <Status className="text-white">{t(`works.${featured.key}.status`)}</Status>
            </div>
            {/* The cover runs full width as the line's banner, never cropped. */}
            <img
              src={featured.image}
              alt={t(`works.${featured.key}.image_alt`)}
              width={featured.imageWidth}
              height={featured.imageHeight}
              loading="lazy"
              decoding="async"
              className="aspect-[1200/630] h-auto w-full"
            />
            <div className="grid gap-6 p-6 md:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
              <div className="space-y-5">
                <p className="max-w-[60ch] leading-relaxed text-ink-2">{t(`works.${featured.key}.description`)}</p>
                <ul className="flex flex-wrap gap-2">
                  {featured.tags.map((tag) => (
                    <Chip key={tag}>{tag}</Chip>
                  ))}
                </ul>
              </div>
              <a
                href={featured.url}
                {...external}
                className={`${btnDark.replace("bg-ink", "bg-(--c)").replace("text-on-ink", "text-white").replace("hover:bg-line", "hover:brightness-110")} self-start lg:self-end`}
                style={{ "--c": featured.color }}
              >
                {t(`works.${featured.key}.cta`)} <HiArrowUpRight aria-hidden="true" className="nudge-up nudge" />
                <span className="sr-only">{t("a11y.external")}</span>
              </a>
            </div>
          </article>

          <ul className="mt-6 overflow-hidden rounded-md border border-rule bg-board">
            {others.map((p) => (
              <li key={p.key} className="flex flex-col gap-3 border-b border-rule px-5 py-5 last:border-b-0 sm:flex-row sm:items-center sm:gap-6 md:px-8">
                <h3 className="flex min-w-56 items-center gap-3 text-lg font-extrabold">
                  <LineCode code={p.code} color={p.color} />
                  {t(`works.${p.key}.title`)}
                </h3>
                <div className="flex-1">
                  <p className="text-ink-2">{t(`works.${p.key}.description`)}</p>
                  <Status className="mt-1 block">{t(`works.${p.key}.status`)}</Status>
                </div>
                <a href={p.url} {...external} className="group inline-flex items-center gap-1.5 font-bold hover:text-line">
                  {t("works.visit")} <HiArrowUpRight aria-hidden="true" className="nudge-up nudge" />
                  <span className="sr-only">
                    {t(`works.${p.key}.title`)} {t("a11y.external")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Stop>

        {/* CONTACT: the terminal */}
        <Stop id="contact" title={t("contact.title")}>
          <div className="rounded-md border border-rule bg-board p-6 md:p-10">
            <p className="max-w-[52ch] text-lg leading-relaxed text-ink-2">{t("contact.description")}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={`mailto:${EMAIL}`} className={btnDark}>
                {t("contact.button")} <HiArrowRight aria-hidden="true" className="nudge" />
              </a>
              <CopyEmailButton />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-rule pt-6">
              <span className="text-sm font-extrabold tracking-wider text-ink-2 uppercase">{t("contact.or_find_me")}</span>
              {socialLinks
                .filter(({ href }) => href.startsWith("http"))
                .map(({ label, icon: Icon, href }) => (
                  <a key={label} href={href} {...external} className="inline-flex items-center gap-2 font-bold hover:text-line">
                    <Icon aria-hidden="true" className="text-lg" /> {label}
                  </a>
                ))}
            </div>
          </div>
        </Stop>
      </main>

      <Footer />
    </>
  );
}

/** A section as a stop on the line: a station dot on the rail beside its heading (desktop). */
const Stop = ({ id, title, children }) => (
  <section id={id} className="relative py-14 md:py-20 lg:pl-20">
    <div className="relative mb-8 flex items-center gap-3 md:mb-10">
      <span
        aria-hidden="true"
        className="stop-dot relative z-10 size-[22px] shrink-0 rounded-full border-4 border-line bg-board lg:absolute lg:top-1/2 lg:-left-20 lg:-translate-y-1/2"
      />
      <h2 className="rounded-[4px] bg-ink px-3.5 py-0.5 text-lg leading-7 font-black tracking-[0.08em] text-on-ink uppercase">{title}</h2>
    </div>
    {children}
  </section>
);

const ToolRow = ({ label, children }) => (
  <div className="grid gap-3 border-b border-rule px-5 py-5 last:border-b-0 sm:grid-cols-[140px_1fr] sm:gap-6 md:px-8">
    <h3 className="text-sm font-extrabold tracking-wider text-ink-2 uppercase sm:leading-8">{label}</h3>
    <ul className="flex flex-wrap gap-2">{children}</ul>
  </div>
);

const Chip = ({ children }) => (
  <li className="inline-flex items-center gap-2 rounded-full border border-rule bg-ground px-3 py-1 text-sm font-semibold">{children}</li>
);

/** Status band: dates and live state are data (mono); roles are words (sans). */
const Status = ({ children, className = "" }) => (
  <span
    className={`text-sm tracking-wider uppercase ${className.includes("text-white") ? "" : "text-ink-2"} ${className}`}
  >
    {String(children)
      .split(" · ")
      .map((part, i) => (
        <span key={i}>
          {i > 0 && <span aria-hidden="true" className="mx-2 inline-block size-1 rounded-full bg-current align-middle" />}
          <span className={/\d/.test(part) || /^live$/i.test(part) ? "font-mono font-semibold" : "font-extrabold"}>{part}</span>
        </span>
      ))}
  </span>
);

/** Station-number style code for a transfer line. */
const LineCode = ({ code, color }) => (
  <span
    aria-hidden="true"
    className="sign-lit inline-grid size-9 shrink-0 place-items-center rounded-full border-[3px] bg-board pt-[0.21em] text-sm leading-none font-black text-ink"
    style={{ borderColor: color }}
  >
    {code}
  </span>
);

const CopyEmailButton = () => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t("contact.copy_email"), EMAIL);
    }
  };

  return (
    <button type="button" onClick={copy} className={btnLight}>
      {copied ? <IoCheckmark aria-hidden="true" className="text-mint" /> : <IoCopyOutline aria-hidden="true" />}
      <span aria-live="polite">{copied ? t("contact.copied") : EMAIL}</span>
      {!copied && <span className="sr-only">, {t("contact.copy_email")}</span>}
    </button>
  );
};

export default App;
