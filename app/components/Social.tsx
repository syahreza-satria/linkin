import { ElementType } from "react";
import { motion } from "motion/react";

interface SocialProps {
  platform: string;
  url: string;
  icon: ElementType;
}

const Social: React.FC<SocialProps> = ({ platform, url, icon: Icon }) => {
  return (
    <motion.a
      href={url}
      title={platform}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.15, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/[0.03] border border-white/10 transition-all duration-300 text-zinc-400 hover:text-emerald-300 hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:shadow-[0_0_18px_rgba(16,185,129,0.25)]`}
    >
      <Icon className="size-[18px] sm:size-5 transition-colors duration-300" />
    </motion.a>
  );
};

export default Social;
