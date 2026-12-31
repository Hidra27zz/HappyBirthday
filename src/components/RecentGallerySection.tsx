import React, { useMemo, useState } from 'react';
import { BABY_CONFIG } from '../data/babyConfig';
import { GalleryItem } from '../utils/photoLoader';
import { BowDivider, CameraLineIcon } from './Illustrations';
import { LightboxItem, LightboxModal } from './LightboxModal';
import { Reveal } from './Reveal';

interface RecentGallerySectionProps {
  photos: GalleryItem[];
}

interface Group {
  label: string;
  items: Array<GalleryItem & { index: number }>;
}

export const RecentGallerySection: React.FC<RecentGallerySectionProps> = ({ photos }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Gom ảnh theo từng mốc, giữ đúng thứ tự từ lúc mới sinh tới bây giờ
  const groups: Group[] = useMemo(() => {
    const result: Group[] = [];
    photos.forEach((p, index) => {
      const last = result[result.length - 1];
      if (last && last.label === p.label) last.items.push({ ...p, index });
      else result.push({ label: p.label, items: [{ ...p, index }] });
    });
    return result;
  }, [photos]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      photos.map((p) => ({
        id: p.file,
        badge: p.label,
        title: p.caption,
        subtitle: `Album của bé ${BABY_CONFIG.fullName} (${BABY_CONFIG.nickname})`,
        image: p.url,
      })),
    [photos]
  );

  return (
    <section id="hinh-gan-day" className="recent-section">
      <div className="container">
        <Reveal className="section-heading">
          <div className="camera-icon-circle">
            <CameraLineIcon size={24} />
          </div>
          <span className="section-kicker">Album của Bánh Bao • {photos.length} tấm</span>
          <h2>Một Đống Hình Của Bé</h2>
          <p>
            Xếp theo thứ tự từ lúc mới chào đời đến đêm Giáng sinh vừa rồi — ngay trước thềm
            sinh nhật đầu tiên của {BABY_CONFIG.fullName}. Bấm vào hình để xem lớn.
          </p>
        </Reveal>

        <div className="album-groups">
          {groups.map((g) => (
            <div key={g.label} className="album-group">
              <Reveal className="album-group-head">
                <span className="album-group-pill">{g.label}</span>
                <span className="album-group-line" aria-hidden="true" />
                <span className="album-group-count">{g.items.length} ảnh</span>
              </Reveal>

              <div className={`album-grid count-${Math.min(g.items.length, 5)}`}>
                {g.items.map((item, i) => (
                  <Reveal
                    as="figure"
                    key={item.file}
                    variant="zoom"
                    delay={i * 90}
                    className="album-tile"
                    onClick={() => setLightboxIdx(item.index)}
                  >
                    <img src={item.url} alt={item.caption} loading="lazy" />
                    <figcaption>{item.caption}</figcaption>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="section-divider-wrap">
          <BowDivider />
        </div>
      </div>

      <LightboxModal
        items={lightboxItems}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </section>
  );
};
