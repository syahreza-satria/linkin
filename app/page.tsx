"use client";

import { profile, links, social } from "@/app/src/data";
import SideRays from "@/components/SideRays";
import Footer from "./components/Footer";
import ShareButton from "./components/ShareButton";
import ProfileCard from "./components/ProfileCard";
import LinksList from "./components/LinksList";
import { motion } from "motion/react";

const cardVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.98 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } 
  }
};

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }
  }
};

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-base text-white flex flex-col justify-between">
      {/* Background - Fixed SideRays to cover entire viewport */}
      <div className="fixed inset-0 z-0">
        <SideRays
          speed={2}
          rayColor1="#10b981"
          rayColor2="#064e3b"
          intensity={1.6}
          spread={2}
          origin="top-right"
          tilt={0}
          saturation={1.5}
          blend={0.75}
          falloff={1.6}
          opacity={1.0}
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(5,8,7,0)_0%,rgba(5,8,7,0.85)_100%)]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-md sm:max-w-lg mx-auto px-4 pt-6 pb-8 sm:px-6 sm:pt-10 flex flex-col gap-4 sm:gap-6 min-h-screen">
        {/* Share Button (Top Right alignment) */}
        <motion.div 
          className="flex justify-end w-full"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <ShareButton />
        </motion.div>

        {/* Responsive Content Section */}
        <div className="flex flex-col gap-6 w-full items-stretch justify-center">
          {/* Profile Card */}
          <ProfileCard
            name={profile.name}
            role={profile.role}
            avatar={profile.avatar}
            bio={profile.bio}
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

        <motion.hr 
          className="border-emerald-500/10 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        />

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Footer />
        </motion.div>
      </div>
    </main>
  );
}
