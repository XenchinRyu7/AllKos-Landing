import type { VercelRequest, VercelResponse } from "@vercel/node";
import { readWaitlist, writeWaitlist } from "./_waitlistStore";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const rawEmail = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!EMAIL_RE.test(rawEmail) || rawEmail.length > 254) {
      return res.status(400).json({ ok: false, error: "Alamat email tidak valid." });
    }

    const entries = await readWaitlist();
    const exists = entries.some((e) => e.email.toLowerCase() === rawEmail);

    if (!exists) {
      const next = [
        {
          email: rawEmail,
          createdAt: new Date().toISOString(),
          source: typeof body.source === "string" ? body.source.slice(0, 80) : "waitlist",
        },
        ...entries,
      ];
      await writeWaitlist(next);
      return res.status(200).json({ ok: true, alreadyRegistered: false, count: next.length });
    }

    return res.status(200).json({ ok: true, alreadyRegistered: true, count: entries.length });
  } catch (err) {
    console.error("waitlist POST error:", err);
    return res.status(500).json({ ok: false, error: "Gagal menyimpan pendaftaran." });
  }
}
