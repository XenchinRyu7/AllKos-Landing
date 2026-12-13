import { get, put } from "@vercel/blob";

export type WaitlistEntry = {
  email: string;
  createdAt: string;
  source?: string;
};

const BLOB_PATH = "allkos/waitlist.json";

export async function readWaitlist(): Promise<WaitlistEntry[]> {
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

export async function writeWaitlist(entries: WaitlistEntry[]): Promise<void> {
  await put(BLOB_PATH, JSON.stringify(entries, null, 2), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}
