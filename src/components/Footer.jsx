import { IoCodeSlash } from "react-icons/io5";
import { motion } from "motion/react";
import { CiMail } from "react-icons/ci";
import { FaDiscord, FaInstagram } from "react-icons/fa6";
import cherrySvg from "../assets/cherry-blossom.svg"

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const socialLinks = [
    { icon: <CiMail />, href: "mailto:shironeko_9908@proton.me" },
    { icon: <FaInstagram />, href: "https://www.instagram.com/lilac.syr/" },
    { icon: <FaDiscord />, href: "https://discord.com/users/304828657027776524" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col sm:flex-row items-center justify-between py-12 px-8 border-t border-white/5 uppercase gap-8 sm:gap-0"
    >
      <div className="flex-1 flex justify-start items-center gap-3">
        <motion.div
          initial={{ rotate: -10 }}
          animate={{ rotate: 10 }}
          transition={{
            repeat: Infinity,
            repeatType: "mirror",
            duration: 2,
            ease: "easeInOut",
          }}
          className="w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-full bg-linear-to-br from-primary to-[#C39595]"
        >
          <img src={cherrySvg} className="w-5" alt="logo" />
        </motion.div>
        <p className="font-libertinus-seif tracking-widest text-white/40 text-xs md:text-sm whitespace-nowrap">
          &copy; {new Date().getFullYear()} ShiroNeko_99. Make with{" "}
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="inline-block ml-1"
          >
            🤍
          </motion.span>
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex-1 flex justify-center gap-6 text-2xl text-white/40"
      >
        {socialLinks.map((social, index) => (
          <motion.a
            key={index}
            href={social.href}
            target="_blank"
            variants={itemVariants}
            whileHover={{ y: -4, color: "#ffffff" }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            {social.icon}
          </motion.a>
        ))}
      </motion.div>

      <div className="flex-1 flex justify-end">
        <motion.a
          href="https://github.com/ShiroNeko99/ShiroNeko99-Homepage"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: -5 }}
          className="flex items-center text-[14px] md:text-[16px] gap-2 text-white/40 hover:text-primary transition-all duration-500 font-libertinus-seif tracking-wide whitespace-nowrap"
        >
          <IoCodeSlash /> Source Code
        </motion.a>
      </div>
    </motion.footer>
  );
};

export default Footer;
