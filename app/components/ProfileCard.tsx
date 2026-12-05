"use client";

import { ElementType, useState } from "react";
import { X } from "lucide-react";
import Social from "./Social";
import { AnimatePresence, motion, Variants } from "motion/react";

interface SocialLink {
  platform: string;
  url: string;
  icon: ElementType;
}

interface ProfileCardProps {
  name: string;
  role: string;
  avatar: string;
  socials: SocialLink[];
  variants?: Variants;
}

export default function ProfileCard({
  name,
  role,
  avatar,
  socials,
  variants,
}: ProfileCardProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <>
      <motion.header
        className="flex flex-col items-center justify-center text-center w-full pt-2"
        variants={variants}
        initial="hidden"
        animate="visible"
      >
        <div
          className="relative group cursor-zoom-in"
          onClick={() => setIsPreviewOpen(true)}
        >
          <img
            src={avatar}
            width={112}
            height={112}
            className="rounded-full mx-auto object-cover h-[96px] w-[96px] sm:h-[108px] sm:w-[108px] ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105"
            alt={name}
            loading="eager"
          />
        </div>

        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-4 leading-snug">
          {name}
        </h1>

        <p className="text-xs sm:text-sm font-medium text-neutral-300 mt-1">
          {role}
        </p>

        <div className="flex flex-wrap gap-5 sm:gap-6 justify-center items-center mt-5 w-full">
          {socials.map((socialLink, index) => (
            <Social
              key={index}
              platform={socialLink.platform}
              url={socialLink.url}
              icon={socialLink.icon}
            />
          ))}
        </div>
      </motion.header>

      {/* Full-screen Lightbox Modal */}
      <AnimatePresence>
        {isPreviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsPreviewOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-full max-h-[85vh] aspect-square rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-neutral-950 flex items-center justify-center p-1"
            >
              <img
                src={avatar}
                alt={name}
                className="max-w-[90vw] max-h-[75vh] md:max-w-[500px] md:max-h-[500px] rounded-2xl object-contain"
              />
              <button
                onClick={() => setIsPreviewOpen(false)}
                aria-label="Close preview"
                className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 border border-white/15 text-white cursor-pointer transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
