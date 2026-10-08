"use client";

import LinkCard from "./LinkCard";
import { motion } from "motion/react";

interface LinkItem {
  title: string;
  url: string;
  icon: any;
  isHighlighted?: boolean;
}

interface LinksListProps {
  links: LinkItem[];
  variants?: any;
  listVariants?: any;
  itemVariants?: any;
}

export default function LinksList({
  links,
  variants,
  listVariants,
  itemVariants
}: LinksListProps) {
  return (
    <motion.div
      className="py-2 flex flex-col justify-center w-full gap-4"
      variants={variants}
      initial="hidden"
      animate="visible"
      transition={{ delay: 0.1 }}
    >
      <h2 className="flex items-center gap-3 text-[11px] font-bold text-emerald-400/80 uppercase tracking-[0.25em] mb-1 before:h-px before:flex-1 before:bg-gradient-to-r before:from-transparent before:to-emerald-500/30 after:h-px after:flex-1 after:bg-gradient-to-l after:from-transparent after:to-emerald-500/30">
        Featured Links
      </h2>
      <motion.div
        className="flex flex-col gap-3.5 sm:gap-4 w-full"
        variants={listVariants}
        initial="hidden"
        animate="visible"
      >
        {links.map((link, index) => (
          <motion.div key={index} variants={itemVariants}>
            <LinkCard 
              title={link.title} 
              url={link.url} 
              icon={link.icon} 
              isHighlighted={link.isHighlighted} 
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
