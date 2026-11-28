import { HiArrowLeft } from "react-icons/hi2";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../components/Logo";

function Archive() {
  const { t } = useTranslation();

  return (
    <main className="mx-auto grid min-h-screen max-w-3xl place-items-center px-5">
      <div className="w-full overflow-hidden rounded-md border border-rule bg-board">
        <div className="flex items-center gap-5 p-6 md:p-10">
          <Logo size={64} />
          <div>
            <h1 className="text-4xl font-black tracking-tight">{t("archive.title")}</h1>
            <p className="mt-1 font-semibold text-ink-2">{t("archive.empty")}</p>
          </div>
        </div>
        <div className="h-2 bg-line" />
        <div className="p-6 md:px-10">
          <Link to="/" className="inline-flex items-center gap-2 font-bold hover:text-line">
            <HiArrowLeft aria-hidden="true" /> {t("archive.back")}
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Archive;
