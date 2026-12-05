"use client";

import { ElementType } from "react";
import LinkCard from "./LinkCard";
import { motion, Variants } from "motion/react";

interface LinkItem {
  title: string;
  url: string;
  icon: ElementType;
  isHighlighted?: boolean;
  previewImage?: string;
}

interface LinksListProps {
  links: LinkItem[];
  variants?: Variants;
  listVariants?: Variants;
  itemVariants?: Variants;
}

export default function LinksList({
  links,
  variants,
  listVariants,
  itemVariants,
}: LinksListProps) {
  return (
    <motion.section
      aria-label="Links"
      className="flex flex-col justify-center w-full"
      variants={variants}
      initial="hidden"
      animate="visible"
      transition={{ delay: 0.1 }}
    >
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
              previewImage={link.previewImage}
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
