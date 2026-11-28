import { IoCodeSlash } from "react-icons/io5";
import { FaHeart } from "react-icons/fa6";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";
import { SOURCE_URL, socialLinks } from "../data/site";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-rule bg-board">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-sm md:flex-row md:justify-between md:px-8">
        <p className="group flex items-center gap-3 font-semibold text-ink-2">
          <Logo size={26} />
          <span>
            &copy; {new Date().getFullYear()} ShiroNeko_99. {t("footer.made_with")}{" "}
            <FaHeart role="img" aria-label={t("footer.love")} className="inline align-[-1px] text-line" />
          </span>
        </p>

        <ul className="flex gap-5 text-xl text-ink-2">
          {socialLinks.map(({ label, icon: Icon, href }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                className="block p-1 transition-colors hover:text-line"
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={SOURCE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-bold text-ink-2 transition-colors hover:text-ink"
        >
          <IoCodeSlash aria-hidden="true" /> {t("footer.source")}
        </a>
      </div>
    </footer>
  );
};

export default Footer;
