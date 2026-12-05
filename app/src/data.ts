import { ElementType } from "react";
import { Globe } from "lucide-react";
import { FaBowlFood, FaDiscord, FaGithub, FaInstagram, FaLinkedin, FaThreads, FaTiktok, FaYoutube, FaRegNewspaper } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";

export const profile = {
  name: "Syahreza Satria",
  role: "Digital Creator | Web Developer | UI Designer",
  avatar: "/avatar.webp?v=1",
  bio: "Digital creator living life to the fullest. Tech enthusiast & gamer. See what I've been working on in the links below.",
};

export const social = [
  {
    platform: "Instagram",
    url: "https://instagram.com/syahreza_satria",
    icon: FaInstagram,
  },
  {
    platform: "Youtube",
    url: "https://youtube.com/SyahrezaSatria",
    icon: FaYoutube,
  },
  {
    platform: "Threads",
    url: "https://www.threads.com/@syahreza__satria",
    icon: FaThreads,
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/syahreza-satria-alfath",
    icon: FaLinkedin,
  },
  {
    platform: "Mail",
    url: "mailto:satriaeza221@gmail.com",
    icon: IoIosMail,
  },
  {
    platform: "Github",
    url: "https://github.com/syahreza-satria",
    icon: FaGithub,
  },
  {
    platform: "Tiktok",
    url: "https://www.tiktok.com/@syahrezasatria",
    icon: FaTiktok,
  },
];

export interface LinkData {
  title: string;
  url: string;
  icon: ElementType;
  isHighlighted?: boolean;
  /** Optional local path (e.g. "/previews/portfolio.png") or URL to override Open Graph preview */
  previewImage?: string;
}

export const links: LinkData[] = [
  {
    title: "Developer Portofolio",
    url: "https://syahreza-satria.ai.id/",
    icon: Globe,
    isHighlighted: true,
  },
  {
    title: "Discord Server",
    url: "https://discord.gg/BvjAgC4bBQ/",
    icon: FaDiscord,
    isHighlighted: false,
  },

];
