import type { VercelRequest, VercelResponse } from "@vercel/node";
import { timingSafeEqual } from "node:crypto";
import { readWaitlist, writeWaitlist } from "./_waitlistStore";

function isAuthorized(req: VercelRequest): boolean {
  const expected = process.env.WAITLIST_ADMIN_SECRET;
  if (!expected) return false;

  const provided = req.headers["x-admin-secret"];
  if (typeof provided !== "string") return false;

  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");

  if (!isAuthorized(req)) {
    return res.status(401).json({ ok: false, error: "Kunci akses salah." });
  }

  try {
    if (req.method === "GET") {
      const entries = await readWaitlist();
      return res.status(200).json({ ok: true, entries });
    }

    if (req.method === "DELETE") {
      const emailParam =
        typeof req.query.email === "string" ? req.query.email.trim().toLowerCase() : "";
      if (!emailParam) {
        return res.status(400).json({ ok: false, error: "Email wajib diisi." });
      }
      const entries = await readWaitlist();
      const next = entries.filter((e) => e.email.toLowerCase() !== emailParam);
      await writeWaitlist(next);
      return res.status(200).json({ ok: true, entries: next });
    }

    return res.status(405).json({ ok: false, error: "Method not allowed" });
  } catch (err) {
    console.error("admin-waitlist error:", err);
    return res.status(500).json({ ok: false, error: "Gagal mengakses penyimpanan." });
  }
}
