import { get, put } from '@vercel/blob';

export interface StoredShortInvite {
  slug: string;
  guestName: string;
  salutation: string;
  pronoun: 'chau' | 'con' | 'be';
  customMessage?: string;
  venueName?: string;
  venueAddress?: string;
  mapUrl?: string;
  updatedAt: string;
}

const BLOB_PATH = 'baouyen-data/invites.json';
let memoryMap: Record<string, StoredShortInvite> = {};

function hasBlobConfig(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

function normalizeSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'khach-moi';
}

async function readMap(): Promise<{
  map: Record<string, StoredShortInvite>;
  storage: 'blob' | 'memory';
}> {
  if (hasBlobConfig()) {
    try {
      const result = await get(BLOB_PATH, { access: 'private', useCache: false });
      if (result && result.statusCode === 200 && result.stream) {
        const text = await new Response(result.stream).text();
        const parsed = JSON.parse(text) as Record<string, StoredShortInvite>;
        if (parsed && typeof parsed === 'object') {
          return { map: parsed, storage: 'blob' };
        }
      }
      return { map: {}, storage: 'blob' };
    } catch {
      return { map: {}, storage: 'blob' };
    }
  }
  return { map: memoryMap, storage: 'memory' };
}

async function writeMap(map: Record<string, StoredShortInvite>): Promise<'blob' | 'memory'> {
  if (hasBlobConfig()) {
    await put(BLOB_PATH, JSON.stringify(map), {
      access: 'private',
      contentType: 'application/json',
      allowOverwrite: true,
      addRandomSuffix: false,
    });
    return 'blob';
  }
  memoryMap = map;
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

export async function GET(request: Request): Promise<Response> {
  try {
    const url = new URL(request.url);
    const rawSlug = url.searchParams.get('slug') || '';
    const slug = normalizeSlug(rawSlug);
    const { map, storage } = await readMap();

    if (!rawSlug) {
      return jsonResponse({ count: Object.keys(map).length, storage });
    }

    const found = map[slug];
    if (!found) {
      return jsonResponse({ error: 'Không tìm thấy thiệp mời này.', storage }, 404);
    }
    return jsonResponse({ invite: found, storage });
  } catch (error) {
    return jsonResponse({ error: 'Không thể tải thông tin thiệp.', detail: String(error) }, 500);
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as {
      invite?: Partial<StoredShortInvite>;
      invites?: Array<Partial<StoredShortInvite>>;
    };

    const incoming = Array.isArray(body.invites)
      ? body.invites
      : body.invite
      ? [body.invite]
      : [];

    if (incoming.length === 0) {
      return jsonResponse({ error: 'Thiếu thông tin khách mời.' }, 400);
    }

    const { map } = await readMap();
    const saved: StoredShortInvite[] = [];
    const now = new Date().toISOString();

    for (const item of incoming.slice(0, 200)) {
      const guestName = String(item.guestName || '').trim().slice(0, 120);
      if (!guestName) continue;

      const slug = normalizeSlug(String(item.slug || guestName));
      const record: StoredShortInvite = {
        slug,
        guestName,
        salutation: String(item.salutation || 'Thân mời').trim().slice(0, 60),
        pronoun: item.pronoun === 'con' || item.pronoun === 'be' ? item.pronoun : 'chau',
        customMessage: item.customMessage ? String(item.customMessage).trim().slice(0, 300) : undefined,
        venueName: item.venueName ? String(item.venueName).trim().slice(0, 180) : undefined,
        venueAddress: item.venueAddress ? String(item.venueAddress).trim().slice(0, 240) : undefined,
        mapUrl: item.mapUrl ? String(item.mapUrl).trim().slice(0, 500) : undefined,
        updatedAt: now,
      };
      map[slug] = record;
      saved.push(record);
    }

    const storage = await writeMap(map);
    return jsonResponse({ invites: saved, storage }, 201);
  } catch (error) {
    return jsonResponse({ error: 'Không thể lưu link thiệp ngắn.', detail: String(error) }, 500);
  }
}
