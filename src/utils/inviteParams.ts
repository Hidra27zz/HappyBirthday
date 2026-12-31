import { BABY_CONFIG } from '../data/babyConfig';

export type BabyPronoun = 'chau' | 'con' | 'be';

export interface InviteDetails {
  /** Tên khách mời hiển thị trên thiệp (VD: "Cô Minh Anh", "Gia đình Chú Tuấn") */
  guestName: string;
  /** Lời mở đầu trang trọng (VD: "Thân mời", "Kính mời", "Trân trọng kính mời") */
  salutation: string;
  /** Cách xưng hô của bé với khách mời */
  pronoun: BabyPronoun;
  /** Lời nhắn riêng (tùy chọn) cho khách mời đó */
  customMessage?: string;
  /** Địa điểm tổ chức tiệc */
  venueName: string;
  venueAddress: string;
  mapUrl: string;
}

export interface ShortInviteRecord {
  slug: string;
  guestName: string;
  salutation: string;
  pronoun: BabyPronoun;
  customMessage?: string;
  venueName?: string;
  venueAddress?: string;
  mapUrl?: string;
}

const STORAGE_VENUE_KEY = 'baouyen_venue_settings_v2';
const STORAGE_SHORT_INVITES_KEY = 'baouyen_short_invites_v1';

export interface SavedVenueSettings {
  venueName: string;
  venueAddress: string;
  mapUrl: string;
}

export function getSavedVenueSettings(): SavedVenueSettings {
  try {
    const raw = localStorage.getItem(STORAGE_VENUE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedVenueSettings>;
      return {
        venueName: parsed.venueName || BABY_CONFIG.party.venueName,
        venueAddress: parsed.venueAddress || BABY_CONFIG.party.venueAddress,
        mapUrl: parsed.mapUrl || BABY_CONFIG.party.mapUrl,
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    venueName: BABY_CONFIG.party.venueName,
    venueAddress: BABY_CONFIG.party.venueAddress,
    mapUrl: BABY_CONFIG.party.mapUrl,
  };
}

export function saveVenueSettings(settings: SavedVenueSettings): void {
  try {
    localStorage.setItem(STORAGE_VENUE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

export function getPronounLabel(pronoun: BabyPronoun): string {
  switch (pronoun) {
    case 'con':
      return 'con';
    case 'chau':
      return 'cháu';
    default:
      return 'bé';
  }
}

/** Chuyển tên tiếng Việt sang mã đường dẫn ngắn, sạch, không dấu (VD: "Bà Ngoại" -> "ba-ngoai") */
export function toVietnameseSlug(text: string): string {
  const cleaned = text
    .trim()
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36);
  return cleaned || 'khach-moi';
}

export function buildShortInviteUrl(baseOrigin: string, slug: string): string {
  const safeSlug = toVietnameseSlug(slug);
  return `${baseOrigin.replace(/\/+$/, '')}/m/${safeSlug}`;
}

export function extractShortSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/m\/([^/?#]+)\/?$/i);
  if (!match) return null;
  try {
    return toVietnameseSlug(decodeURIComponent(match[1]));
  } catch {
    return toVietnameseSlug(match[1]);
  }
}

export function saveLocalShortInvites(records: ShortInviteRecord[]): void {
  try {
    const raw = localStorage.getItem(STORAGE_SHORT_INVITES_KEY);
    const map: Record<string, ShortInviteRecord> = raw ? JSON.parse(raw) : {};
    for (const r of records) {
      map[toVietnameseSlug(r.slug)] = r;
    }
    localStorage.setItem(STORAGE_SHORT_INVITES_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function getLocalShortInvite(slug: string): ShortInviteRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_SHORT_INVITES_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, ShortInviteRecord>;
    return map[toVietnameseSlug(slug)] || null;
  } catch {
    return null;
  }
}

export function shortRecordToInviteDetails(record: ShortInviteRecord): InviteDetails {
  const fallbackVenue = getSavedVenueSettings();
  return {
    guestName: record.guestName,
    salutation: record.salutation || 'Thân mời',
    pronoun: record.pronoun || 'chau',
    customMessage: record.customMessage,
    venueName: record.venueName || fallbackVenue.venueName,
    venueAddress: record.venueAddress || fallbackVenue.venueAddress,
    mapUrl: record.mapUrl || fallbackVenue.mapUrl,
  };
}

export function parseInviteFromLocation(search: string): {
  invite: InviteDetails;
  isPersonalized: boolean;
} {
  const params = new URLSearchParams(search);
  const savedVenue = getSavedVenueSettings();

  const guestName = (params.get('khach') || params.get('to') || params.get('guest') || '').trim();
  const salutation = (params.get('loi') || params.get('s') || 'Thân mời').trim();
  const rawPronoun = (params.get('vai') || params.get('p') || 'chau').trim() as BabyPronoun;
  const pronoun: BabyPronoun = ['chau', 'con', 'be'].includes(rawPronoun) ? rawPronoun : 'chau';
  const customMessage = (params.get('nhan') || params.get('msg') || '').trim() || undefined;

  const venueName = (params.get('dd') || '').trim() || savedVenue.venueName;
  const venueAddress = (params.get('dc') || '').trim() || savedVenue.venueAddress;
  const mapUrl = (params.get('map') || '').trim() || savedVenue.mapUrl;

  return {
    isPersonalized: guestName.length > 0,
    invite: {
      guestName: guestName || 'Quý khách và Gia đình',
      salutation,
      pronoun,
      customMessage,
      venueName,
      venueAddress,
      mapUrl,
    },
  };
}

export function buildInviteUrl(
  baseOrigin: string,
  options: {
    guestName: string;
    salutation: string;
    pronoun: BabyPronoun;
    customMessage?: string;
    venueName?: string;
    venueAddress?: string;
    mapUrl?: string;
  }
): string {
  const url = new URL('/', baseOrigin);
  const cleanName = options.guestName.trim();
  if (cleanName) {
    url.searchParams.set('khach', cleanName);
  }
  if (options.salutation && options.salutation !== 'Thân mời') {
    url.searchParams.set('loi', options.salutation);
  }
  if (options.pronoun && options.pronoun !== 'chau') {
    url.searchParams.set('vai', options.pronoun);
  }
  if (options.customMessage && options.customMessage.trim()) {
    url.searchParams.set('nhan', options.customMessage.trim());
  }
  if (options.venueName && options.venueName.trim() && options.venueName.trim() !== BABY_CONFIG.party.venueName) {
    url.searchParams.set('dd', options.venueName.trim());
  }
  if (
    options.venueAddress &&
    options.venueAddress.trim() &&
    options.venueAddress.trim() !== BABY_CONFIG.party.venueAddress
  ) {
    url.searchParams.set('dc', options.venueAddress.trim());
  }
  if (options.mapUrl && options.mapUrl.trim() && options.mapUrl.trim() !== BABY_CONFIG.party.mapUrl) {
    url.searchParams.set('map', options.mapUrl.trim());
  }
  return url.toString();
}
