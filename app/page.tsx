"use client";

import { profile, links, social } from "@/app/src/data";
import Footer from "./components/Footer";
import ProfileCard from "./components/ProfileCard";
import LinksList from "./components/LinksList";
import ShareButton from "./components/ShareButton";
import { motion } from "motion/react";

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-base text-white flex flex-col justify-between">
      {/* Main Container */}
      <div className="relative z-10 w-full max-w-md sm:max-w-lg mx-auto px-5 pt-10 pb-8 sm:px-6 sm:pt-14 flex flex-col justify-between gap-8 min-h-screen">
        {/* Top Right Share Button */}
        <motion.div
          className="absolute top-6 right-5 sm:top-8 sm:right-6 z-20"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <ShareButton />
        </motion.div>

        {/* Content Section */}
        <div className="flex flex-col gap-7 w-full items-stretch justify-center">
          {/* Profile Header */}
          <ProfileCard
            name={profile.name}
            role={profile.role}
            avatar={profile.avatar}
            socials={social}
            variants={cardVariants}
          />

          {/* Links List */}
          <LinksList
            links={links}
            variants={cardVariants}
            listVariants={listVariants}
            itemVariants={itemVariants}
          />
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          <Footer />
        </motion.div>
      </div>
    </main>
  );
}
