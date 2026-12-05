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
      aria-label={platform}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.15, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center justify-center text-white/90 hover:text-white transition-colors duration-200"
    >
      <Icon className="size-6 sm:size-[26px]" />
    </motion.a>
  );
};

export default Social;
