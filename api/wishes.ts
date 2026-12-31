import { get, put } from '@vercel/blob';

export interface WishEntry {
  id: string;
  sender: string;
  attending: string;
  message: string;
  createdAt: string;
}

const BLOB_PATH = 'baouyen-data/wishes.json';

const DEFAULT_WISHES: WishEntry[] = [
  {
    id: 'w-1',
    sender: 'Bà Ngoại',
    attending: 'Chắc chắn có mặt cùng cháu',
    message:
      'Mừng cháu gái Bảo Uyên tròn một tuổi. Chúc chiếc Bánh Bao nhỏ của cả nhà luôn mạnh khỏe, bình an, hay ăn chóng lớn và cười tươi mỗi ngày.',
    createdAt: 'Gia đình thương chúc',
  },
  {
    id: 'w-2',
    sender: 'Dì 3 và Dì Út',
    attending: 'Sẽ đến chung vui đúng giờ',
    message:
      'Chúc mừng thôi nôi bé Bảo Uyên đáng yêu. Mong con tuổi mới thật nhiều niềm vui và luôn là cô công chúa ngọt ngào của ba mẹ.',
    createdAt: 'Lời chúc đầu năm mới',
  },
];

// Fallback bộ nhớ tạm khi chưa gắn Vercel Blob
let memoryWishes: WishEntry[] | null = null;

function hasBlobConfig(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

async function readWishes(): Promise<{ wishes: WishEntry[]; storage: 'blob' | 'memory' }> {
  if (hasBlobConfig()) {
    try {
      const result = await get(BLOB_PATH, { access: 'private', useCache: false });
      if (result && result.statusCode === 200 && result.stream) {
        const text = await new Response(result.stream).text();
        const parsed = JSON.parse(text) as WishEntry[];
        if (Array.isArray(parsed)) {
          return { wishes: parsed, storage: 'blob' };
        }
      }
      return { wishes: DEFAULT_WISHES, storage: 'blob' };
    } catch {
      // Nếu file chưa tồn tại lần đầu hoặc chưa có quyền, trả về mặc định
      return { wishes: DEFAULT_WISHES, storage: 'blob' };
    }
  }
  return { wishes: memoryWishes ?? DEFAULT_WISHES, storage: 'memory' };
}

async function writeWishes(wishes: WishEntry[]): Promise<'blob' | 'memory'> {
  if (hasBlobConfig()) {
    await put(BLOB_PATH, JSON.stringify(wishes), {
      access: 'private',
      contentType: 'application/json',
      allowOverwrite: true,
      addRandomSuffix: false,
    });
    return 'blob';
  }
  memoryWishes = wishes;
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
    const data = await readWishes();
    return jsonResponse(data);
  } catch (error) {
    return jsonResponse(
      { wishes: DEFAULT_WISHES, storage: 'memory', error: String(error) },
      200
    );
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    const payload = (await request.json()) as Partial<WishEntry>;
    const sender = (payload.sender || '').trim().slice(0, 120);
    const attending = (payload.attending || 'Sẽ đến chung vui cùng bé Bánh Bao').trim().slice(0, 160);
    const message = (payload.message || '').trim().slice(0, 1000);

    if (!sender || !message) {
      return jsonResponse({ error: 'Vui lòng nhập tên và lời chúc cho bé.' }, 400);
    }

    const { wishes } = await readWishes();
    const newEntry: WishEntry = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender,
      attending,
      message,
      createdAt: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
    };

    const updated = [newEntry, ...wishes].slice(0, 200);
    const storage = await writeWishes(updated);
    return jsonResponse({ wish: newEntry, wishes: updated, storage }, 201);
  } catch (error) {
    return jsonResponse({ error: 'Không thể lưu lời chúc lúc này.', detail: String(error) }, 500);
  }
}
