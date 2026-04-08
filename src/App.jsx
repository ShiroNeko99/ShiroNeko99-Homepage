import { motion } from "framer-motion";
import { MdOutlineTerminal } from "react-icons/md";
import "./App.css";
import Navbar from "./components/Navbar";
import { FaArrowDown, FaExternalLinkAlt, FaTools } from "react-icons/fa";
import { RiStackshareLine } from "react-icons/ri";
import { TbBrandNextjs, TbBrandVite } from "react-icons/tb";
import { FaGithub, FaNodeJs, FaReact } from "react-icons/fa6";
import { SiFastapi, SiPrisma } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { HiArrowRight } from "react-icons/hi2";
import { IoIosSend } from "react-icons/io";
import Footer from "./components/Footer";
import { Link } from "react-router-dom";
import { useTranslation, Trans } from "react-i18next";
import { useEffect } from "react";
import abouthImage from './assets/about-image.jpg';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <>
      <Navbar />

      <main className="w-full px-6 pb-32 md:pb-52">
        {/* HERO */}
        <section id="home" className="overflow-x-hidden">
          <div className="absolute -top-20 -left-20 w-64 h-64 md:w-96 md:h-96 bg-primary/8 rounded-full blur-[80px] md:blur-[100px] pointer-events-none"></div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 md:w-96 md:h-96 bg-secondary/8 rounded-full blur-[80px] md:blur-[100px] pointer-events-none"></div>

          <div className="flex flex-col w-full items-center justify-center h-[calc(100vh-60px)] min-h-[500px]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-4xl text-center px-4"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-sm md:text-md text-secondary"
              >
                {t("hero.aka")}
              </motion.p>
              <h1 className="font-extrabold text-5xl sm:text-6xl my-4 md:my-6">
                {t("hero.name_first")}{" "}
                <span className="text-primary">{t("hero.name_last")}</span>
              </h1>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-libertinus-seif flex flex-col sm:flex-row justify-center items-center text-[#ADAAAA] text-lg md:text-2xl gap-2 sm:gap-0 w-full"
              >
                <p className="sm:flex-1 sm:text-right">{t("hero.role_engineer")}</p>
                <p className="hidden sm:block px-4 text-[#484847] shrink-0">&</p>
                <p className="sm:flex-1 sm:text-left">{t("hero.role_student")}</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute flex justify-center items-center border p-2 rounded-md bottom-10 text-[#ADAAAA] animate-bounce [animation-duration:2s]"
            >
              <a href="#about">
                <FaArrowDown />
              </a>
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <motion.section
          id="about"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col lg:flex-row items-center w-full gap-10 lg:gap-16 py-16 md:py-24"
        >
          <motion.div
            variants={fadeInUp}
            className="relative w-full max-w-[500px] lg:mx-auto"
          >
            <img
              src={abouthImage}
              className="w-full aspect-square md:w-146 md:h-146 rounded-[32px] md:rounded-[48px] object-cover"
              alt="Profile"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#0E0E0E]/60 via-transparent to-transparent rounded-[32px] md:rounded-[48px]" />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="flex flex-col gap-6 md:gap-8 w-full lg:w-[50%] mx-auto"
          >
            <motion.span
              variants={fadeInUp}
              className="font-libertinus-seif font-bold text-xs md:text-sm text-[#ABDACA] bg-[#214E43] py-1 px-4 w-fit rounded-sm"
            >
              {t("about.badge")}
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-bold"
            >
              <Trans
                i18nKey="about.title"
                components={{
                  highlightP: <span className="text-primary" />,
                }}
              />
            </motion.h2>
            <motion.div
              variants={fadeInUp}
              className="gap-4 md:gap-6 flex flex-col text-[#ADAAAA] text-base md:text-[16px] font-libertinus-seif"
            >
              <p>
                <Trans
                  i18nKey="about.desc_1"
                  components={{
                    highlightS: <span className="text-secondary font-bold" />,
                    iup: <a href="https://cpe.ku.ac.th/index.php/ske/" target="_blank" className="hover:text-secondary/60 transition-color duration-300" />,
                    ku: <a href="https://www.ku.ac.th/th" target="_blank" className="hover:text-secondary/60 transition-color duration-300" />
                  }}
                />
              </p>
              <p>
                <Trans
                  i18nKey="about.desc_2"
                  components={{
                    fngame: <a href="https://store.steampowered.com/app/2004080/Furnish_Master/" target="_blank" className="text-yellow-100 hover:text-yellow-300 transition-colors"/>,
                    crafty: <a href="https://craftycontrol.com/" target="_blank" className="text-purple-200 hover:text-purple-400 transition-colors"/>,
                    fnweb: <a href="https://www.furnish-master.com/" target="_blank" className="text-yellow-100 hover:text-yellow-300 transition-colors"/>,
                  }}
                  />
              </p>
              <p>
                <Trans
                  i18nKey="about.desc_3"
                  components={{
                    year: <span className="text-white font-semibold" />,
                    vconnect: <span className="text-pink-300 font-semibold" />
                  }}
                  />
              </p>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* TOOLS */}
        <section id="tools" className="py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-12 md:mb-16"
          >
            <h3 className="font-bold text-2xl md:text-3xl mb-4">
              {t("tools.title")}
            </h3>
            <hr className="bg-primary w-12 border-0 h-1" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
            {/* Programming Language */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              className="md:col-span-2 p-6 md:p-8 bg-[#131313] hover:bg-[#1a1a1a] transition-all duration-500 border border-[#484847]/10 rounded-[32px] md:rounded-[48px] min-h-[150px]"
            >
              <h4 className="flex items-center gap-4 font-bold text-lg md:text-xl">
                <MdOutlineTerminal className="text-2xl text-primary" />
                {t("tools.categories.programming")}
              </h4>
              <div className="flex flex-wrap gap-2 md:gap-3 mt-6">
                <TechBadge
                  color="bg-primary"
                  label={t("tools.items.typescript")}
                />
                <TechBadge
                  color="bg-[#BCEDDC]"
                  label={t("tools.items.javascript")}
                />
                <TechBadge
                  color="bg-[#AF9EFF]"
                  label={t("tools.items.python")}
                />
              </div>
            </motion.div>

            {/* Tools */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              className="md:col-span-2 p-6 md:p-8 bg-[#131313] hover:bg-[#1a1a1a] transition-all duration-500 border border-[#484847]/10 rounded-[32px] md:rounded-[48px] min-h-[150px]"
            >
              <h4 className="flex items-center gap-4 font-bold text-lg md:text-xl">
                <FaTools className="text-2xl text-[#BCEDDC]" />{" "}
                {t("tools.categories.tools")}
              </h4>
              <div className="flex flex-wrap gap-2 md:gap-3 mt-6">
                {[
                  "VS Code",
                  "Zed",
                  "Pycharm",
                  "Github/Gitlab",
                  "Penpot",
                  "Docker",
                  "Figma",
                ].map((item) => (
                  <SimpleBadge key={item} label={item} />
                ))}
              </div>
            </motion.div>

            {/* Stack */}
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              className="md:col-span-4 p-6 md:p-8 bg-[#131313] hover:bg-[#1a1a1a] transition-all duration-500 border border-[#484847]/10 rounded-[32px] md:rounded-[48px] min-h-[150px]"
            >
              <h4 className="flex items-center gap-4 font-bold text-lg md:text-xl">
                <RiStackshareLine className="text-2xl text-[#AF9EFF]" />{" "}
                {t("tools.categories.tech_stacks")}
              </h4>
              <div className="flex flex-wrap gap-5 md:gap-8 mt-6 text-3xl md:text-4xl">
                <TbBrandVite />
                <TbBrandNextjs />
                <FaReact />
                <SiFastapi />
                <FaNodeJs />
                <SiPrisma />
                <BiLogoPostgresql />
              </div>
            </motion.div>
          </div>
        </section>

        {/* WORKS */}
        <section id="works" className="py-16 md:py-24">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12 md:mb-16">
            <div>
              <h3 className="font-bold text-2xl md:text-3xl mb-4">
                {t("works.title")}
              </h3>
              <hr className="bg-[#BCEDDC] w-12 border-0 h-1" />
            </div>
            <Link to="/archive">
              <motion.button
                whileHover={{ x: 5 }}
                className="flex items-center font-libertinus-seif text-[14px] text-[#ADAAAA] hover:text-primary transition gap-2 cursor-pointer"
              >
                {t("works.view_archive")} <HiArrowRight />
              </motion.button>
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-[#131313] border border-[#484847]/10 rounded-[32px] md:rounded-[48px] overflow-hidden hover:border-primary/30 transition-all duration-500 group"
            >
              <div className="aspect-video relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-primary to-[#C39595] opacity-[0.2] group-hover:opacity-[0.4] transition-all duration-500 pointer-events-none" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-2xl md:text-3xl">
                    {t("works.coming_soon")}
                  </p>
                </div>
              </div>
              <div className="p-6 md:p-8 space-y-6">
                <div className="space-y-2">
                  <h4 className="text-xl md:text-2xl font-bold group-hover:text-primary transition-colors">
                    {t("works.vconnect.title")}
                  </h4>
                  <p className="font-libertinus-seif text-[#ADAAAA] text-sm leading-relaxed">
                    {t("works.vconnect.description")}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["NextJS", "Tailwind", "NodeJS"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#262626] text-[10px] uppercase tracking-wider font-bold rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 pt-4 border-t border-[#484847]/10 font-libertinus-seif">
                  <p className="text-white/60 bg-[#171717] py-1 px-3 rounded-md border border-[#484847]/50 ">In Development</p>
                  {/* <a
                    className="text-white/60 hover:text-white transition-colors flex items-center gap-2 text-sm"
                    href="#"
                  >
                    <FaGithub /> {t("works.links.github")}
                  </a>
                  <a
                    className="text-white/60 hover:text-white transition-colors flex items-center gap-2 text-sm"
                    href="#"
                  >
                    <FaExternalLinkAlt /> {t("works.links.demo")}
                  </a>*/}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* CONTACT */}
        <motion.section
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="py-16 md:py-32 text-center"
          id="contact"
        >
          <div className="bg-[#1A1A1A] rounded-2xl md:rounded-xl p-8 md:p-20 border border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-primary to-[#C39595] opacity-[0.1] pointer-events-none"></div>
            <div className="relative z-10 space-y-8 md:space-y-10">
              <div className="space-y-4">
                <h2 className="font-headline text-3xl md:text-6xl font-extrabold leading-tight">
                  {t("contact.title_main")}{" "}
                  <span className="text-primary">
                    {t("contact.title_highlight")}
                  </span>
                </h2>
                <p className="text-[#ADAAAA] font-libertinus-seif max-w-lg mx-auto text-sm md:text-base">
                  {t("contact.description")}
                </p>
              </div>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-4 px-8 py-4 md:px-10 md:py-5 bg-linear-to-br from-primary to-[#C39595] rounded-full text-[#371A1B] font-bold text-base md:text-lg font-libertinus-seif hover:scale-105 active:scale-95 transition-all group"
                href="mailto:shironeko_9908@proton.me"
              >
                {t("contact.button")}
                <IoIosSend />
              </motion.a>
            </div>
          </div>
        </motion.section>
      </main>

      <Footer />
    </>
  );
}

const TechBadge = ({ color, label }) => (
  <motion.div
    whileHover={{ scale: 1.1 }}
    className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-[#262626] rounded-full border border-[#484847]/20"
  >
    <div className={`w-1.5 h-1.5 rounded-full ${color}`}></div>
    <span className="text-xs md:text-sm font-libertinus-seif">{label}</span>
  </motion.div>
);

const SimpleBadge = ({ label }) => (
  <motion.div
    whileHover={{ scale: 1.1 }}
    className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-[#262626] rounded-full border border-[#484847]/20"
  >
    <span className="text-xs md:text-sm font-libertinus-seif">{label}</span>
  </motion.div>
);

export default App;
