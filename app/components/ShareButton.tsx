"use client";

import { useEffect, useRef, useState } from "react";
import { Share, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const SHARE_URL = "https://link.syahreza-satria.ai.id/";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Clipboard access may be blocked in unsupported contexts
    }
  };

  return (
    <div className="relative flex items-center">
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.15 }}
            className="mr-2 px-2.5 py-1 rounded-full bg-neutral-900 border border-white/15 text-[11px] font-medium text-white whitespace-nowrap"
          >
            Copied!
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleCopy}
        aria-label="Share link"
        title="Copy link"
        className="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-950/80 hover:bg-neutral-900 border border-white/15 hover:border-white/30 text-white cursor-pointer transition-colors duration-200"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.75, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex items-center justify-center"
            >
              <Check className="w-[18px] h-[18px] text-white" strokeWidth={2} />
            </motion.span>
          ) : (
            <motion.span
              key="share"
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.75, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex items-center justify-center"
            >
              <Share className="w-[18px] h-[18px] text-white" strokeWidth={1.75} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
