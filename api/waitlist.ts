import type { VercelRequest, VercelResponse } from "@vercel/node";
import { get, put } from "@vercel/blob";

type WaitlistEntry = {
  email: string;
  createdAt: string;
  source?: string;
};

const BLOB_PATH = "allkos/waitlist.json";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
