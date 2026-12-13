import type { VercelRequest, VercelResponse } from "@vercel/node";
import { timingSafeEqual } from "node:crypto";
import { get, put } from "@vercel/blob";

type WaitlistEntry = {
  email: string;
  createdAt: string;
  source?: string;
};

const BLOB_PATH = "allkos/waitlist.json";

async function readWaitlist(): Promise<WaitlistEntry[]> {
  try {
    const result = await get(BLOB_PATH, {
      access: "private",
      useCache: false,
    });
    if (!result || !result.stream) return [];
    const text = await new Response(result.stream).text();
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is WaitlistEntry =>
        Boolean(item && typeof item.email === "string" && typeof item.createdAt === "string")
    );
  } catch (err: unknown) {
    const name = err instanceof Error ? err.name : "";
    if (name === "BlobNotFoundError") return [];
    throw err;
  }
}

async function writeWaitlist(entries: WaitlistEntry[]): Promise<void> {
  await put(BLOB_PATH, JSON.stringify(entries, null, 2), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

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
