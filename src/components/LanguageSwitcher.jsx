import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { IoGlobeOutline } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import "/node_modules/flag-icons/css/flag-icons.min.css";

const languages = [
  { code: "en", name: "English", country_code: "gb" },
  { code: "th", name: "ไทย", country_code: "th" },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center p-2 rounded-md transition-colors hover:bg-white/5 group"
      >
        <IoGlobeOutline
          className={`text-xl transition-colors ${
            isOpen ? "text-primary" : "text-white/70 group-hover:text-primary cursor-pointer"
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-3 w-40 origin-top-right bg-[#131313] border border-[#484847]/20 rounded-2xl shadow-2xl overflow-hidden z-50"
          >
            <div className="py-2 px-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`flex items-center w-full px-4 py-3 text-sm font-libertinus-seif transition-all duration-300 rounded-xl cursor-pointer
                    ${
                      i18n.language === lang.code
                        ? "bg-primary/10 text-primary font-bold"
                        : "text-[#ADAAAA] hover:bg-white/5 hover:text-white"
                    }`}
                >
                  <span
                    className={`fi fi-${lang.country_code} mr-3 shadow-sm`}
                  ></span>
                  <span className="flex-1 text-left">{lang.name}</span>
                  {i18n.language === lang.code && (
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;
