import React, { useMemo, useState } from 'react';
import { Milestone } from '../utils/photoLoader';
import { BaoMascot, PlaceholderPhotoArt } from './Illustrations';
import { LightboxItem, LightboxModal } from './LightboxModal';
import { Reveal } from './Reveal';

interface MilestonesSectionProps {
  milestones: Milestone[];
}

export const MilestonesSection: React.FC<MilestonesSectionProps> = ({ milestones }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Gộp toàn bộ ảnh theo thứ tự thời gian để xem lần lượt trong lightbox
  const { lightboxItems, startIndex } = useMemo(() => {
    const items: LightboxItem[] = [];
    const starts: number[] = [];
    milestones.forEach((m) => {
      starts.push(items.length);
      if (m.photos.length === 0) {
        items.push({ id: `m-${m.key}`, badge: m.badge, title: m.title, subtitle: m.subtitle, story: m.story, seed: m.key });
      } else {
        m.photos.forEach((p, i) => {
          items.push({
            id: `${m.key}-${p.file}`,
            badge: m.photos.length > 1 ? `${m.badge} • ${i + 1}/${m.photos.length}` : m.badge,
            title: p.caption,
            subtitle: m.subtitle,
            story: m.story,
            image: p.url,
          });
        });
      }
    });
    return { lightboxItems: items, startIndex: starts };
  }, [milestones]);

  return (
    <section id="hanh-trinh" className="milestones-section">
      <div className="container">
        <Reveal className="section-heading">
          <div className="heading-mascot">
            <BaoMascot variant="sleepy" size={64} />
          </div>
          <span className="section-kicker">Nhật ký khôn lớn</span>
          <h2>Hành Trình Từ Lúc Mới Sinh</h2>
          <p>
            Từ những ngày đầu tiên còn nằm gọn trong chăn cho đến khi cô gái nhỏ Bánh Bao biết
            cười, biết lẫy, chập chững những bước đầu tiên và tròn một năm tuổi.
          </p>
        </Reveal>

        <ol className="timeline">
          {milestones.map((m, idx) => {
            const side = idx % 2 === 0 ? 'left' : 'right';
            const cover = m.photos[0];
            const extra = m.photos.slice(1, 5);
            return (
              <li key={m.key} className={`timeline-item side-${side}`}>
                <span className="timeline-dot" aria-hidden="true">
                  <span>{m.key === 0 ? '0' : m.key}</span>
                </span>

                <Reveal variant={side === 'left' ? 'left' : 'right'} className="timeline-card">
                  <button
                    type="button"
                    className="timeline-photo"
                    onClick={() => setLightboxIdx(startIndex[idx])}
                    aria-label={`Xem ảnh ${m.badge}`}
                  >
                    {cover ? (
                      <img src={cover.url} alt={`${m.badge} - ${cover.caption}`} loading="lazy" />
                    ) : (
                      <PlaceholderPhotoArt badge={m.badge} title="Hẹn gặp ở tiệc thôi nôi" seed={m.key} aspect="portrait" />
                    )}
                    <span className="timeline-badge">{m.badge}</span>
                    {m.photos.length > 1 && <span className="photo-count-tag">{m.photos.length} ảnh</span>}
                  </button>

                  <div className="timeline-body">
                    <h3>{m.title}</h3>
                    <p className="timeline-sub">{m.subtitle}</p>
                    <p className="timeline-story">{m.story}</p>

                    {extra.length > 0 && (
                      <div className="timeline-thumbs">
                        {extra.map((p, i) => (
                          <button
                            key={p.file}
                            type="button"
                            className="thumb"
                            onClick={() => setLightboxIdx(startIndex[idx] + i + 1)}
                            aria-label={p.caption}
                          >
                            <img src={p.url} alt={p.caption} loading="lazy" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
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
