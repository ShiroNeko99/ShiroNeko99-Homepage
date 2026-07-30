import { motion, AnimatePresence } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IoClose, IoMenu } from "react-icons/io5";

const SHOW_LANGUAGE_SWITCHER = false;

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  const navItems = [
    { id: "home", label: t("nav.home") },
    { id: "about", label: t("nav.about") },
    { id: "tools", label: t("nav.tools") },
    { id: "works", label: t("nav.works") },
    { id: "contact", label: t("nav.contact") },
  ];

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const options = { root: null, threshold: 0.6 }; 

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleToggle = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="md:sticky top-0 w-full bg-neutral/80 backdrop-blur-md z-50 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        {/* Logo */}
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-bold text-xl md:text-2xl"
        >
          ShiroNeko_99
        </motion.h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          {navItems.map((item) => (
            <li key={item.id} className="relative">
              <a
                href={`#${item.id}`}
                className={`transition-colors duration-300 ${
                  activeSection === item.id
                    ? "text-primary"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            </li>
          ))}
          {SHOW_LANGUAGE_SWITCHER && <LanguageSwitcher />}
        </ul>

        {/* Mobile Toggle & Language (Mobile) */}
        <div className="flex items-center gap-4 md:hidden">
          {SHOW_LANGUAGE_SWITCHER && <LanguageSwitcher />}
          <button
            onClick={handleToggle}
            className="p-2 text-white/80 hover:text-white"
            aria-label="Toggle Menu"
          >
            {isOpen ? <IoClose size={28} /> : <IoMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-neutral border-b border-white/5"
          >
            <ul className="flex flex-col p-6 gap-4 font-semibold text-center">
              {navItems.map((item) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    className={`block py-2 text-lg transition-colors ${
                      activeSection === item.id
                        ? "text-primary"
                        : "text-white/70"
                    }`}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
