import React from 'react';
import { BABY_CONFIG } from '../data/babyConfig';
import { InviteDetails, getPronounLabel } from '../utils/inviteParams';
import {
  BaoMascot,
  BowDivider,
  CalendarLineIcon,
  ClockLineIcon,
  CrownOneBadge,
  HeartLineIcon,
  SparkleDoodle,
} from './Illustrations';

interface HeroSectionProps {
  heroPhoto?: string;
  invite: InviteDetails;
  isPersonalized: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroPhoto,
  invite,
  isPersonalized,
}) => {
  const pronounText = getPronounLabel(invite.pronoun);

  return (
    <header className="hero-section">
      <div className="floaty-bg" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className={`floaty floaty-${i}`}>
            {i % 2 === 0 ? <HeartLineIcon size={14 + (i % 3) * 6} /> : <SparkleDoodle size={12 + (i % 3) * 5} />}
          </span>
        ))}
      </div>
      <div className="container">
        {isPersonalized && (
          <div className="personal-welcome-banner">
            <HeartLineIcon size={17} />
            <span>
              Thiệp mời thôi nôi gửi riêng đến <strong>{invite.guestName}</strong>
            </span>
            <a href="#thiep-moi" className="banner-jump-link">
              Mở thiệp ngay
            </a>
          </div>
        )}

        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow-badge">
              <CrownOneBadge size={26} />
              <span>Kỷ niệm thôi nôi • Tròn 1 tuổi</span>
            </div>

            <h1 className="hero-title">
              Bé {BABY_CONFIG.fullName}
              <span className="hero-nickname">
                ({BABY_CONFIG.nickname})
              </span>
            </h1>

            <p className="hero-lead">{BABY_CONFIG.heroTagline}</p>
            <p className="hero-desc">{BABY_CONFIG.heroDescription}</p>

            <div className="hero-event-strip">
              <div className="event-chip">
                <ClockLineIcon size={18} />
                <span>{BABY_CONFIG.party.timeText}</span>
              </div>
              <span className="chip-dot" aria-hidden="true" />
              <div className="event-chip">
                <CalendarLineIcon size={18} />
                <span>
                  {BABY_CONFIG.party.dayOfWeek}, {BABY_CONFIG.party.dateText}
                </span>
              </div>
            </div>

            <div className="hero-actions">
              <a href="#thiep-moi" className="btn btn-primary">
                {isPersonalized
                  ? `Xem thiệp mời của ${invite.guestName}`
                  : `Xem thiệp mời thôi nôi ${pronounText}`}
              </a>
              <a href="#hanh-trinh" className="btn btn-soft">
                Ngắm hình {BABY_CONFIG.nickname} lớn lên
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-card">
                <strong>365</strong>
                <span>Ngày đầu đời</span>
              </div>
              <div className="stat-card">
                <strong>12</strong>
                <span>Tháng khôn lớn</span>
              </div>
              <div className="stat-card">
                <strong>01.01</strong>
                <span>Ngày tiệc thôi nôi</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="arch-frame-outer">
              <SparkleDoodle size={24} className="floating-sparkle sparkle-top-left" />
              <SparkleDoodle size={18} className="floating-sparkle sparkle-bottom-right" />

              <div className="arch-frame-inner">
                {heroPhoto ? (
                  <img
                    src={heroPhoto}
                    alt={`Bé ${BABY_CONFIG.fullName} (${BABY_CONFIG.nickname})`}
                    className="hero-portrait-img"
                    style={{ objectPosition: BABY_CONFIG.heroPhotoPosition }}
                  />
                ) : (
                  <div className="hero-illustrated-stage">
                    <div className="stage-cloud" />
                    <BaoMascot variant="party" size={168} className="hero-bao-mascot" />
                    <p className="stage-caption">Chiếc Bánh Bao nhỏ tròn 1 tuổi</p>
                    <span className="stage-subcaption">
                      {BABY_CONFIG.fullName} • 01.01.2027
                    </span>
                  </div>
                )}
              </div>

              <div className="floating-ribbon-tag">
                <span>Bánh Bao • 1 Tuổi</span>
              </div>
            </div>
          </div>
        </div>

        <div className="section-divider-wrap">
          <BowDivider />
        </div>
      </div>
    </header>
  );
};
