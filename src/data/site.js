import { FaDiscord, FaEnvelope, FaGithub, FaInstagram } from "react-icons/fa6";
import taleCraftingCover from "../assets/tale-crafting-cover.webp";

export const EMAIL = "shironeko_9908@proton.me";
export const SOURCE_URL = "https://github.com/ShiroNeko99/ShiroNeko99-Homepage";

export const socialLinks = [
  { label: "Email", icon: FaEnvelope, href: `mailto:${EMAIL}` },
  { label: "GitHub", icon: FaGithub, href: "https://github.com/ShiroNeko99" },
  { label: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/lilac.syr/" },
  { label: "Discord", icon: FaDiscord, href: "https://discord.com/users/304828657027776524" },
];

/** Stops on the ShiroNeko Line: the page sections, in order. */
export const stops = ["home", "about", "tools", "works", "contact"];

/**
 * Transfer lines: projects. Text lives in the locale file under works.<key>.
 * `color` is a theme colour token; the first entry is the featured line.
 */
export const projects = [
  {
    key: "tale_crafting",
    code: "TC",
    color: "var(--color-tale)",
    url: "https://talecrafting.shironeko99.com/",
    image: taleCraftingCover,
    imageWidth: 1200,
    imageHeight: 630,
    tags: ["React", "TypeScript", "Tailwind", "Vite"],
  },
  {
    key: "furnish_master",
    code: "FM",
    color: "var(--color-mint)",
    url: "https://www.furnish-master.com/",
  },
  {
    key: "crafty",
    code: "CC",
    color: "var(--color-crafty)",
    url: "https://craftycontrol.com/",
  },
];
