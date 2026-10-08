import { Globe } from "lucide-react";
import { FaBowlFood, FaDiscord, FaGithub, FaInstagram, FaLinkedin, FaThreads, FaTiktok, FaYoutube, FaRegNewspaper  } from "react-icons/fa6";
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
    url: "https://www.threads.com/@syahreza_satria",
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

export const links = [
  {
    title: "Mie Ayam Production",
    url: "https://mie-ayam-production.vercel.app/",
    icon: FaBowlFood,
  },
  {
    title: "Discord Server",
    url: "https://discord.gg/zjacHr23yt",
    icon: FaDiscord,
  },
  {
    title: "Developer Portofolio",
    url: "https://syahreza-satria.xyz",
    icon: Globe,
    isHighlighted: true,
  },
  {
    title: "Photography",
    url: "https://instagram.com/pixbyez/",
    icon: FaInstagram,
    isHighlighted: true,
  },
  {
    title: "Rakit CV",
    url: "https://rakitcv.syahreza-satria.xyz/",
    icon: FaRegNewspaper ,
    isHighlighted: false,
  },
  {
    title: "UangkuApp",
    url: "https://script.google.com/macros/s/AKfycbxvLs-pq15ZO0HWHKIM8CPRxNcHq40e4yNypetxK-4MVmVx6OxWZ4-5sk0z2qzqarz0/exec",
    icon: Globe,
  },
  {
    title: "GaweTools",
    url: "https://gawetools.vercel.app/",
    icon: Globe,
  },
  {
    title: "Local Taste Coffee Website",
    url: "https://localtastecoffee.my.id/",
    icon: Globe,
  },
  {
    title: "Learn Japanese Web",
    url: "https://syahreza-satria.github.io/learn-japanese/",
    icon: Globe,
  },
];
