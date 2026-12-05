"use client";

import React, { ElementType, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, ExternalLink, MoreVertical } from "lucide-react";

interface LinkCardProps {
  title: string;
  url: string;
  icon: ElementType;
  isHighlighted?: boolean;
  previewImage?: string;
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

interface PreviewFrameProps {
  targetUrl: string;
  previewImage?: string;
  title: string;
  hostname: string;
  icon: ElementType;
}

const PreviewFrame: React.FC<PreviewFrameProps> = ({
  targetUrl,
  previewImage,
  title,
  hostname,
  icon: Icon,
}) => {
  const [resolvedSrc, setResolvedSrc] = useState<string | null>(
    previewImage ?? null
  );
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    if (previewImage) return;

    const controller = new AbortController();

    fetch(`/api/og?url=${encodeURIComponent(targetUrl)}&format=json`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("No embed image");
        const data = (await res.json()) as { imageUrl?: string };
        if (!data.imageUrl) throw new Error("Missing imageUrl");
        setResolvedSrc(data.imageUrl);
      })
      .catch((err) => {
        if (err instanceof Error && err.name === "AbortError") return;
        setStatus("error");
      });

    return () => controller.abort();
  }, [targetUrl, previewImage]);

  if (status === "error") {
    return (
      <div className="relative w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-neutral-800 via-neutral-900 to-black p-5 text-center">
        <div className="absolute top-3 left-3.5 flex items-center gap-1.5 opacity-40">
          <span className="w-2 h-2 rounded-full bg-neutral-400" />
          <span className="w-2 h-2 rounded-full bg-neutral-500" />
          <span className="w-2 h-2 rounded-full bg-neutral-600" />
        </div>
        {Icon && (
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white/[0.08] border border-white/15 text-white shadow-inner">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <div className="flex flex-col items-center gap-0.5 max-w-full">
          <span className="text-xs font-medium text-neutral-300 truncate max-w-full">
            {hostname}
          </span>
          <span className="text-[11px] text-neutral-500 flex items-center gap-1">
            Visit site <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <>
      {status === "loading" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-neutral-800/80 animate-pulse">
          {Icon && <Icon className="w-7 h-7 text-neutral-400" />}
          <span className="text-[11px] font-medium text-neutral-400 tracking-wide">
            {hostname}
          </span>
        </div>
      )}
      {resolvedSrc && (
        <img
          src={resolvedSrc}
          alt={`${title} preview`}
          loading="lazy"
          onLoad={(e) => {
            setStatus(e.currentTarget.naturalWidth === 0 ? "error" : "loaded");
          }}
          onError={() => setStatus("error")}
          className="relative z-10 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      )}
    </>
  );
};

const FeaturedLinkCard: React.FC<LinkCardProps> = ({
  title,
  url,
  icon: Icon,
  previewImage,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const hostname = getHostname(url);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setMenuOpen(false);
      }, 1200);
    } catch {
      setMenuOpen(false);
    }
  };

  return (
    <motion.div
      className="group relative rounded-[26px] sm:rounded-[28px] bg-[#3a3a3c] hover:bg-[#444447] border border-white/[0.08] hover:border-white/20 p-3 sm:p-3.5 transition-colors duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.995 }}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title={title}
        className="block rounded-[18px] focus-visible:outline-none"
      >
        {/* Preview Frame */}
        <div className="relative w-full aspect-[16/10] rounded-[18px] sm:rounded-[20px] overflow-hidden bg-neutral-900 border border-white/[0.06]">
          <PreviewFrame
            key={`${url}-${previewImage ?? ""}`}
            targetUrl={url}
            previewImage={previewImage}
            title={title}
            hostname={hostname}
            icon={Icon}
          />
        </div>

        {/* Centered Title */}
        <div className="pt-3.5 pb-1 px-9 text-center">
          <span className="block truncate font-semibold text-white text-sm sm:text-[15px] tracking-wide">
            {title}
          </span>
        </div>
      </a>

      {/* Three-dots Action Menu */}
      <div
        ref={menuRef}
        className="absolute right-3.5 bottom-3 sm:right-4 sm:bottom-3.5 z-20"
      >
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={`More options for ${title}`}
          aria-expanded={menuOpen}
          className="flex items-center justify-center w-8 h-8 rounded-full text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <MoreVertical className="w-4 h-4" />
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 4 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 bottom-10 w-40 rounded-xl bg-neutral-900 border border-white/15 shadow-2xl p-1 flex flex-col gap-0.5"
            >
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-neutral-200 hover:text-white hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open link</span>
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-neutral-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-left w-full"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const LinkCard: React.FC<LinkCardProps> = ({
  title,
  url,
  icon: Icon,
  isHighlighted = false,
  previewImage,
}) => {
  if (isHighlighted) {
    return (
      <FeaturedLinkCard
        title={title}
        url={url}
        icon={Icon}
        previewImage={previewImage}
      />
    );
  }

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center justify-between p-3.5 px-4 sm:p-4 sm:px-5 w-full min-h-[64px] bg-[#1c1c1e] hover:bg-[#27272a] border border-white/[0.08] hover:border-white/20 rounded-2xl transition-all duration-300"
      title={title}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
        {Icon && (
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.06] group-hover:bg-white/[0.12] text-neutral-300 group-hover:text-white transition-all duration-300">
            <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
          </div>
        )}
        <span className="truncate font-medium text-neutral-100 group-hover:text-white text-sm sm:text-[15px] tracking-wide transition-colors duration-300">
          {title}
        </span>
      </div>

      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.04] group-hover:bg-white/[0.12] border border-white/5 group-hover:border-white/15 transition-all duration-300">
        <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </motion.a>
  );
};

export default LinkCard;
