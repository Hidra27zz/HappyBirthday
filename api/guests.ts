import { get, put } from '@vercel/blob';

export interface SavedGuestRow {
  id: string;
  slug?: string;
  guestName: string;
  salutation: string;
  pronoun: 'chau' | 'con' | 'be';
  customMessage?: string;
  copiedAt?: boolean;
}

const BLOB_PATH = 'baouyen-data/guests.json';
let memoryGuests: SavedGuestRow[] = [];

function hasBlobConfig(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

async function readGuests(): Promise<{ guests: SavedGuestRow[]; storage: 'blob' | 'memory' }> {
  if (hasBlobConfig()) {
    try {
      const result = await get(BLOB_PATH, { access: 'private', useCache: false });
      if (result && result.statusCode === 200 && result.stream) {
        const text = await new Response(result.stream).text();
        const parsed = JSON.parse(text) as SavedGuestRow[];
        if (Array.isArray(parsed)) {
          return { guests: parsed, storage: 'blob' };
        }
      }
      return { guests: [], storage: 'blob' };
    } catch {
      return { guests: [], storage: 'blob' };
    }
  }
  return { guests: memoryGuests, storage: 'memory' };
}

async function writeGuests(guests: SavedGuestRow[]): Promise<'blob' | 'memory'> {
  if (hasBlobConfig()) {
    await put(BLOB_PATH, JSON.stringify(guests), {
      access: 'private',
      contentType: 'application/json',
      allowOverwrite: true,
      addRandomSuffix: false,
    });
    return 'blob';
  }
  memoryGuests = guests;
  return 'memory';
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function GET(): Promise<Response> {
  try {
    const data = await readGuests();
    return jsonResponse(data);
  } catch (error) {
    return jsonResponse({ guests: [], storage: 'memory', error: String(error) }, 200);
  }
}

export async function PUT(request: Request): Promise<Response> {
  try {
    const payload = (await request.json()) as { guests?: SavedGuestRow[] };
    if (!Array.isArray(payload.guests)) {
      return jsonResponse({ error: 'Dữ liệu danh sách khách không hợp lệ.' }, 400);
    }

    const sanitized: SavedGuestRow[] = payload.guests.slice(0, 500).map((g) => ({
      id: String(g.id || `g-${Date.now()}`),
      slug: g.slug ? String(g.slug).trim().slice(0, 48) : undefined,
      guestName: String(g.guestName || '').trim().slice(0, 120),
      salutation: String(g.salutation || 'Thân mời').trim().slice(0, 60),
      pronoun: g.pronoun === 'con' || g.pronoun === 'be' ? g.pronoun : 'chau',
      customMessage: g.customMessage ? String(g.customMessage).trim().slice(0, 300) : undefined,
      copiedAt: Boolean(g.copiedAt),
    }));

    const storage = await writeGuests(sanitized);
    return jsonResponse({ guests: sanitized, storage });
  } catch (error) {
    return jsonResponse({ error: 'Không thể lưu danh sách khách.', detail: String(error) }, 500);
  }
}
