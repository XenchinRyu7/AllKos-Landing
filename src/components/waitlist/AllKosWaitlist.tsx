"use client";

import { motion, easeOut } from "motion/react";
import { ArrowLeft, CheckCircle2, Download, ExternalLink } from "lucide-react";
import { SITE_INFO } from "@data/navigation";

const variants = {
  hide: { opacity: 0, translateY: -10 },
  visible: (custom: number) => ({
    opacity: 1,
    translateY: 0,
    transition: {
      delay: custom * 0.16,
      ease: easeOut,
      duration: 0.45,
    },
  }),
};

const AVATARS = [
  "https://i.pravatar.cc/150?img=10",
  "https://i.pravatar.cc/150?img=20",
  "https://i.pravatar.cc/150?img=5",
  "https://i.pravatar.cc/150?img=40",
];

export default function AllKosWaitlist() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-radial from-gray-800 to-gray-900 text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="w-full max-w-4xl mx-auto px-6 py-8 sm:p-8 flex flex-col justify-between min-h-screen relative z-10">
        <div className="flex items-center justify-between">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/65 hover:text-white transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>AllKos</span>
          </a>
          <a
            href="/download"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/85 hover:bg-white/10 transition-colors"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download</span>
          </a>
        </div>

        <motion.div
          initial="hide"
          animate="visible"
          className="flex-1 flex flex-col justify-center items-center text-center py-10"
        >
          <motion.div custom={0} variants={variants} className="mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-sky-300">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>HAS BEEN LAUNCHED • v0.10.8</span>
            </span>
          </motion.div>

          <header className="space-y-3 mb-9 w-full">
            <motion.h1
              custom={1}
              variants={variants}
              className="leading-normal text-4xl sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white to-white/65"
              style={{ fontFamily: "'Cal Sans', 'Plus Jakarta Sans Variable', sans-serif", fontWeight: 400 }}
            >
              AllKos Telah Diluncurkan!
            </motion.h1>
            <motion.div custom={2} variants={variants}>
              <p className="text-lg sm:text-xl text-white/65 text-balance max-w-2xl mx-auto leading-relaxed">
                Waitlist sudah resmi ditutup karena AllKos v0.10.8 kini sudah bisa langsung diunduh untuk Android (APK & Google Play) dan iOS (IPA).
              </p>
            </motion.div>
          </header>

          <motion.div custom={3} variants={variants} className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <a
              href="/download"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-gray-950 hover:bg-white/90 font-semibold text-sm sm:text-base px-6 min-h-[48px] transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Unduh Android & iOS</span>
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.saefulrdevs.allkos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 ring-1 ring-white/15 text-white font-medium text-sm sm:text-base px-5 min-h-[48px] transition-colors"
            >
              <span>Google Play Store</span>
              <ExternalLink className="w-4 h-4 opacity-75" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            custom={4}
            variants={variants}
            className="flex items-center justify-center space-x-4"
          >
            <div className="flex -space-x-3" aria-hidden="true">
              {AVATARS.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-9 rounded-full object-cover ring-2 ring-gray-900"
                />
              ))}
            </div>
            <p className="text-white text-sm opacity-70">
              Terima kasih untuk seluruh pendaftar waitlist & tester awal!
            </p>
          </motion.div>
        </motion.div>

        <footer className="pt-8 flex justify-center items-center gap-6 text-sm text-white/55">
          <a href="/download" className="hover:text-white transition-colors">
            Download
          </a>
          <a
            href={SITE_INFO.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Discord
          </a>
          <a href="/privacy" className="hover:text-white transition-colors">
            Privasi
          </a>
          <a href="/terms" className="hover:text-white transition-colors">
            Ketentuan
          </a>
        </footer>
      </div>
    </main>
  );
}
