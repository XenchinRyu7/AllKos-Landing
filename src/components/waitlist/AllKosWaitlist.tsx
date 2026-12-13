"use client";

import * as React from "react";
import { motion, easeOut } from "motion/react";
import { Loader2, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Toaster, toast } from "sonner";
import { SITE_INFO } from "@data/navigation";

const variants = {
  hide: { opacity: 0, translateY: -10 },
  visible: (custom: number) => ({
    opacity: 1,
    translateY: 0,
    transition: {
      delay: custom * 0.2,
      ease: easeOut,
      duration: 0.5,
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
  const [email, setEmail] = React.useState("");
  const [isPending, setIsPending] = React.useState(false);
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(null);
  const [fallbackHref, setFallbackHref] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned)) {
      toast.error("Masukkan alamat email Gmail yang valid.");
      return;
    }

    setIsPending(true);
    setFallbackHref(null);

    const accessKey = import.meta.env.PUBLIC_WEB3FORMS_KEY;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      if (!accessKey) throw new Error("PUBLIC_WEB3FORMS_KEY is not configured");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[AllKos Waitlist Play Store] ${cleaned}`,
          from_name: "AllKos Waitlist",
          email: cleaned,
          email_google_play: cleaned,
          sumber: "allkos.saefulrohman.dev/waitlist",
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error(data?.message || `HTTP ${res.status}`);

      setSubmittedEmail(cleaned);
      setEmail("");
      toast.success("Email kamu sudah masuk daftar tunggu AllKos!");
    } catch {
      const subject = encodeURIComponent(`[AllKos Waitlist Play Store] ${cleaned}`);
      const body = encodeURIComponent(
        `Halo AllKos,\n\nSaya ingin bergabung di akses awal Google Play Store dengan email:\n${cleaned}\n`
      );
      setFallbackHref(`mailto:${SITE_INFO.contactEmail}?subject=${subject}&body=${body}`);
      toast.error("Pengiriman otomatis gagal. Coba lagi atau kirim manual lewat email.");
    } finally {
      window.clearTimeout(timeoutId);
      setIsPending(false);
    }
  };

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
        </div>

        <motion.div
          initial="hide"
          animate="visible"
          className="flex-1 flex flex-col justify-center items-center text-center py-10"
        >
          <header className="space-y-3 mb-10 w-full">
            <motion.h1
              custom={0}
              variants={variants}
              className="leading-normal text-4xl sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60"
              style={{ fontFamily: "'Cal Sans', 'Plus Jakarta Sans Variable', sans-serif", fontWeight: 400 }}
            >
              Gabung Waitlist AllKos
            </motion.h1>
            <motion.div custom={1} variants={variants}>
              <p className="text-lg sm:text-xl text-white/65 text-balance max-w-2xl mx-auto leading-relaxed">
                Daftarkan email Gmail kamu untuk dapat undangan akses awal AllKos di Google Play Store sebelum rilis publik.
              </p>
            </motion.div>
          </header>

          <motion.div custom={2} variants={variants} className="w-full max-w-md mb-8">
            {submittedEmail ? (
              <div className="rounded-xl bg-white/5 ring-1 ring-white/20 p-6 text-left space-y-4">
                <div className="flex items-center gap-2.5 text-sky-400 font-semibold">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Kamu sudah masuk daftar tunggu</span>
                </div>
                <p className="text-sm text-white/75 leading-relaxed">
                  Email <strong className="text-white">{submittedEmail}</strong> sudah kami terima.
                  Link undangan Google Play Store akan segera dikirim ke email kamu.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={SITE_INFO.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-white text-gray-950 hover:bg-white/90 text-sm font-semibold px-4 min-h-[42px] transition-colors"
                  >
                    Gabung Discord AllKos
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedEmail(null)}
                    className="inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm font-medium px-4 min-h-[42px] transition-colors cursor-pointer"
                  >
                    Daftar email lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full space-y-3" noValidate>
                <label htmlFor="waitlist-email" className="sr-only">
                  Alamat email Gmail
                </label>
                <div className="flex overflow-hidden rounded-xl bg-white/5 p-1 ring-1 gap-1 ring-white/20 focus-within:ring-2 focus-within:ring-blue-500 transition-shadow">
                  <input
                    id="waitlist-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="Masukkan email Gmail kamu"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full min-h-[42px] px-3.5 border-0 rounded-lg bg-transparent text-white placeholder:text-white/50 focus:outline-none text-sm sm:text-base"
                  />
                  <button
                    type="submit"
                    disabled={isPending}
                    className="shrink-0 inline-flex items-center justify-center rounded-lg bg-white text-gray-950 hover:bg-white/90 font-medium text-sm px-4 min-h-[42px] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-label="Mengirim" />
                    ) : (
                      "Daftar Beta"
                    )}
                  </button>
                </div>

                {fallbackHref && (
                  <p className="text-xs text-rose-300 text-center">
                    Gagal kirim otomatis?{" "}
                    <a href={fallbackHref} className="underline text-white">
                      Kirim manual lewat email
                    </a>
                  </p>
                )}
              </form>
            )}
          </motion.div>

          <motion.div
            custom={3}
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
              Terbuka untuk tester awal Google Play
            </p>
          </motion.div>
        </motion.div>

        <footer className="pt-8 flex justify-center items-center gap-6 text-sm text-white/55">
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
          <a href={`mailto:${SITE_INFO.contactEmail}`} className="hover:text-white transition-colors">
            {SITE_INFO.contactEmail}
          </a>
        </footer>
      </div>

      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "rgb(23 23 23)",
            color: "white",
            border: "1px solid rgb(63 63 70)",
          },
          className: "rounded-xl",
          duration: 5000,
        }}
      />
    </main>
  );
}
