import { BABY_CONFIG, MILESTONES, MilestoneConfig, PHOTO_CAPTIONS, PhotoGroupKey } from '../data/babyConfig';

// Đọc tự động toàn bộ ảnh trong thư mục /pic ở gốc dự án
const picGlob = import.meta.glob('/pic/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export interface PhotoItem {
  file: string;
  url: string;
  group: PhotoGroupKey | null;
  /** Thứ tự trong cùng nhóm (1month-1 -> 1, 2month -> 0) */
  order: number;
  caption: string;
}

export interface Milestone extends MilestoneConfig {
  photos: PhotoItem[];
}

function parseGroup(baseName: string): { group: PhotoGroupKey | null; order: number } {
  const name = baseName.toLowerCase();

  const newbornMatch = name.match(/^(?:moi[-_ ]?sinh|newborn)(?:[-_ ]?(\d+))?$/);
  if (newbornMatch) {
    return { group: 0, order: newbornMatch[1] ? parseInt(newbornMatch[1], 10) : 0 };
  }

  const noelMatch = name.match(/^(?:noel|giang[-_ ]?sinh|christmas)(?:[-_ ]?(\d+))?$/);
  if (noelMatch) {
    return { group: 'noel', order: noelMatch[1] ? parseInt(noelMatch[1], 10) : 0 };
  }

  const gradMatch = name.match(/^(?:tot[-_ ]?nghiep|graduation)(?:[-_ ]?(\d+))?$/);
  if (gradMatch) {
    return { group: 'totnghiep', order: gradMatch[1] ? parseInt(gradMatch[1], 10) : 0 };
  }

  const monthMatch = name.match(/^(\d+)\s*[-_ ]?(?:month|thang)(?:[-_ ]?(\d+))?$/);
  if (monthMatch) {
    return {
      group: parseInt(monthMatch[1], 10),
      order: monthMatch[2] ? parseInt(monthMatch[2], 10) : 0,
    };
  }

  return { group: null, order: 0 };
}

const ALL_PHOTOS: PhotoItem[] = Object.entries(picGlob).map(([path, url]) => {
  const file = path.split('/').pop() || path;
  const base = file.replace(/\.[^/.]+$/, '');
  const { group, order } = parseGroup(base);
  return { file, url, group, order, caption: PHOTO_CAPTIONS[file] || '' };
});

function byOrder(a: PhotoItem, b: PhotoItem) {
  return a.order - b.order || a.file.localeCompare(b.file, undefined, { numeric: true });
}

export function getHeroPhoto(): string | undefined {
  const exact = ALL_PHOTOS.find((p) => p.file === BABY_CONFIG.heroPhotoFile);
  return exact?.url;
}

export function getMilestones(): Milestone[] {
  return MILESTONES.map((m) => ({
    ...m,
    photos: ALL_PHOTOS.filter((p) => {
      if (m.key === 11) return p.group === 11 || p.group === 'totnghiep';
      if (m.key === 12) return p.group === 12 || p.group === 'noel';
      return p.group === m.key;
    })
      .sort(byOrder)
      .map((p) => ({ ...p, caption: p.caption || m.title })),
  }));
}

export type GalleryTag = 'noel' | 'gan-day' | 'nua-nam-dau';

export interface GalleryItem extends PhotoItem {
  tag: GalleryTag;
  label: string;
}

/** Thứ tự hiển thị trong album: từ lúc mới sinh tới bây giờ */
function rank(group: PhotoGroupKey | null): number {
  if (group === 'noel') return 100;
  if (group === 'totnghiep') return 11.5;
  if (group === null) return 99;
  return group;
}

export function getGalleryPhotos(): GalleryItem[] {
  return [...ALL_PHOTOS]
    .sort((a, b) => rank(a.group) - rank(b.group) || byOrder(a, b))
    .map((p) => {
      const milestone = MILESTONES.find((m) => m.key === p.group);
      let tag: GalleryTag = 'nua-nam-dau';
      let label = milestone?.badge || 'Khoảnh khắc';
      if (p.group === 'noel') {
        tag = 'noel';
        label = 'Giáng sinh 2026';
      } else if (p.group === 'totnghiep') {
        tag = 'gan-day';
        label = 'Lễ tốt nghiệp 2026';
      } else if (typeof p.group === 'number' && p.group >= 7) {
        tag = 'gan-day';
      } else if (p.group === null) {
        tag = 'gan-day';
      }
      return {
        ...p,
        tag,
        label,
        caption: p.caption || milestone?.title || 'Khoảnh khắc đáng yêu của Bánh Bao',
      };
    });
}
