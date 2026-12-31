import React, { useEffect } from 'react';
import { ChevronIcon, CloseLineIcon, PlaceholderPhotoArt } from './Illustrations';

export interface LightboxItem {
  id: string;
  badge: string;
  title: string;
  subtitle?: string;
  story?: string;
  image?: string;
  seed?: number;
  aspect?: 'square' | 'portrait' | 'landscape';
}

interface LightboxModalProps {
  items: LightboxItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [currentIndex, items.length, onClose, onNavigate]);

  if (currentIndex === null || !items[currentIndex]) return null;

  const current = items[currentIndex];

  return (
    <div
      className="lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Đóng khung xem ảnh"
        >
          <CloseLineIcon size={20} />
        </button>

        {items.length > 1 && (
          <>
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
              aria-label="Ảnh trước"
            >
              <ChevronIcon direction="left" size={22} />
            </button>
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={() => onNavigate((currentIndex + 1) % items.length)}
              aria-label="Ảnh tiếp theo"
            >
              <ChevronIcon direction="right" size={22} />
            </button>
          </>
        )}

        <div className="lightbox-media">
          {current.image ? (
            <img src={current.image} alt={current.title} />
          ) : (
            <div className="lightbox-placeholder-wrap">
              <PlaceholderPhotoArt
                badge={current.badge}
                title={current.title}
                seed={current.seed ?? currentIndex}
                aspect={current.aspect ?? 'square'}
              />
            </div>
          )}
        </div>

        <div className="lightbox-caption">
          <div className="lightbox-meta-row">
            <span className="pill-badge">{current.badge}</span>
            <span className="lightbox-counter">
              {currentIndex + 1} / {items.length}
            </span>
          </div>
          <h3>{current.title}</h3>
          {current.subtitle && <p className="lightbox-subtitle">{current.subtitle}</p>}
          {current.story && <p className="lightbox-story">{current.story}</p>}
        </div>
      </div>
    </div>
  );
};
