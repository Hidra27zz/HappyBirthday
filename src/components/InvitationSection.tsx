import React, { useEffect, useState } from 'react';
import { BABY_CONFIG } from '../data/babyConfig';
import { InviteDetails, getPronounLabel } from '../utils/inviteParams';
import { Reveal } from './Reveal';
import {
  BaoMascot,
  BowDivider,
  CalendarLineIcon,
  CheckLineIcon,
  ClockLineIcon,
  FloralCorner,
  HeartLineIcon,
  MapPinLineIcon,
} from './Illustrations';

interface InvitationSectionProps {
  invite: InviteDetails;
  isPersonalized: boolean;
}

interface CountdownLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
}

interface WishEntry {
  id: string;
  sender: string;
  attending: string;
  message: string;
  createdAt: string;
}

const WISHES_STORAGE_KEY = 'baouyen_wishes_v2';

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

function computeCountdown(targetIso: string): CountdownLeft {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isReached: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isReached: false,
  };
}

export const InvitationSection: React.FC<InvitationSectionProps> = ({
  invite,
  isPersonalized,
}) => {
  const [countdown, setCountdown] = useState<CountdownLeft>(() =>
    computeCountdown(BABY_CONFIG.party.isoDateTime)
  );
  const [wishes, setWishes] = useState<WishEntry[]>(() => {
    try {
      const saved = localStorage.getItem(WISHES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_WISHES;
  });

  const [senderName, setSenderName] = useState<string>(isPersonalized ? invite.guestName : '');
  const [attending, setAttending] = useState<string>('Sẽ đến chung vui cùng bé Bánh Bao');
  const [wishText, setWishText] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    fetch('/api/wishes')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { wishes?: WishEntry[] } | null) => {
        if (!active || !data || !Array.isArray(data.wishes) || data.wishes.length === 0) return;
        setWishes(data.wishes);
        try {
          localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(data.wishes));
        } catch {
          // ignore
        }
      })
      .catch(() => {
        // Giữ dữ liệu localStorage khi chạy offline hoặc Vite dev chưa có /api
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (isPersonalized) {
      setSenderName(invite.guestName);
    }
  }, [invite.guestName, isPersonalized]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(BABY_CONFIG.party.isoDateTime));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pronounText = getPronounLabel(invite.pronoun);

  const googleCalendarUrl = (() => {
    const title = encodeURIComponent(
      `Tiệc Thôi Nôi Bé ${BABY_CONFIG.fullName} (${BABY_CONFIG.nickname})`
    );
    // 11:00 01/01/2027 GMT+7 -> 04:00Z to 07:00Z
    const dates = '20270101T040000Z/20270101T070000Z';
    const details = encodeURIComponent(
      `Dự tiệc mừng thôi nôi tròn 1 tuổi của bé ${BABY_CONFIG.fullName} (${BABY_CONFIG.nickname}).`
    );
    const location = encodeURIComponent(`${invite.venueName} - ${invite.venueAddress}`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  })();

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !senderName.trim() || !wishText.trim()) return;

    setSubmitting(true);
    setSubmitted(false);
    const payload = {
      sender: senderName.trim(),
      attending,
      message: wishText.trim(),
    };

    try {
      const res = await fetch('/api/wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = (await res.json()) as { wishes?: WishEntry[] };
        if (Array.isArray(data.wishes)) {
          setWishes(data.wishes);
          try {
            localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(data.wishes));
          } catch {
            // ignore
          }
          setWishText('');
          setSubmitted(true);
          return;
        }
      }
      throw new Error('fallback-local');
    } catch {
      const newEntry: WishEntry = {
        id: `wish-${Date.now()}`,
        sender: payload.sender,
        attending: payload.attending,
        message: payload.message,
        createdAt: 'Vừa gửi lời chúc',
      };
      const updated = [newEntry, ...wishes];
      setWishes(updated);
      try {
        localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      setWishText('');
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="thiep-moi" className="invitation-section">
      <div className="container">
        <Reveal variant="zoom" className="invitation-card-shell">
          <div className="invitation-card">
            <FloralCorner className="corner corner-tl" />
            <FloralCorner className="corner corner-tr" />
            <FloralCorner className="corner corner-bl" />
            <FloralCorner className="corner corner-br" />

            <div className="card-header">
              <BaoMascot variant="party" size={88} />
              <span className="card-kicker">Thiệp Mời Tiệc Thôi Nôi</span>
              <h2 className="card-baby-name">
                Bé {BABY_CONFIG.fullName}
                <span>({BABY_CONFIG.nickname})</span>
              </h2>
            </div>

            <div className="guest-honor-box">
              <span className="salutation-label">{invite.salutation}</span>
              <div className="guest-name-display">{invite.guestName}</div>
            </div>

            <p className="invitation-prose">
              Nhân dịp đầu năm mới và mừng kỷ niệm tròn một năm ngày{' '}
              <strong>{pronounText} {BABY_CONFIG.fullName} ({BABY_CONFIG.nickname})</strong> cất
              tiếng khóc chào đời, gia đình trân trọng kính mời{' '}
              <strong>{isPersonalized ? invite.guestName : 'Quý khách'}</strong> đến dự bữa tiệc
              thân mật mừng thôi nôi cùng gia đình và {pronounText}.
            </p>

            {invite.customMessage && (
              <blockquote className="personal-note-quote">
                “{invite.customMessage}”
              </blockquote>
            )}

            <div className="card-divider">
              <BowDivider />
            </div>

            <div className="event-datetime-showcase">
              <div className="datetime-col">
                <ClockLineIcon size={20} />
                <span className="dt-label">Vào lúc</span>
                <strong className="dt-value">{BABY_CONFIG.party.timeText}</strong>
              </div>

              <div className="datetime-center">
                <span className="dt-weekday">{BABY_CONFIG.party.dayOfWeek}</span>
                <strong className="dt-bigdate">{BABY_CONFIG.party.dateText}</strong>
                <span className="dt-lunar">{BABY_CONFIG.party.lunarNote}</span>
              </div>

              <div className="datetime-col">
                <CalendarLineIcon size={20} />
                <span className="dt-label">Dịp lễ</span>
                <strong className="dt-value">Tròn 1 Tuổi</strong>
              </div>
            </div>

            {/* Đồng hồ đếm ngược đến 11:00 ngày 01.01.2027 */}
            <div className="countdown-box" aria-label="Đếm ngược đến giờ khai tiệc">
              {countdown.isReached ? (
                <p className="countdown-live-msg">
                  Buổi tiệc thôi nôi của bé {BABY_CONFIG.nickname} đã bắt đầu, hân hạnh đón tiếp Quý khách!
                </p>
              ) : (
                <>
                  <span className="countdown-caption">Cùng đếm ngược đến giờ chung vui</span>
                  <div className="countdown-units">
                    <div className="cd-unit">
                      <strong>{String(countdown.days).padStart(2, '0')}</strong>
                      <span>Ngày</span>
                    </div>
                    <div className="cd-sep">:</div>
                    <div className="cd-unit">
                      <strong>{String(countdown.hours).padStart(2, '0')}</strong>
                      <span>Giờ</span>
                    </div>
                    <div className="cd-sep">:</div>
                    <div className="cd-unit">
                      <strong>{String(countdown.minutes).padStart(2, '0')}</strong>
                      <span>Phút</span>
                    </div>
                    <div className="cd-sep">:</div>
                    <div className="cd-unit">
                      <strong>{String(countdown.seconds).padStart(2, '0')}</strong>
                      <span>Giây</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="venue-box">
              <div className="venue-icon">
                <MapPinLineIcon size={22} />
              </div>
              <span className="venue-kicker">Địa điểm tổ chức</span>
              <h3 className="venue-title">{invite.venueName}</h3>
              <p className="venue-address">{invite.venueAddress}</p>

              <div className="venue-actions">
                <a
                  href={invite.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <MapPinLineIcon size={18} />
                  <span>Xem bản đồ chỉ đường</span>
                </a>
                <a
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-soft"
                >
                  <CalendarLineIcon size={18} />
                  <span>Lưu lịch hẹn 01.01.2027</span>
                </a>
              </div>
            </div>

            <p className="card-closing-note">{BABY_CONFIG.party.hostNote}</p>
          </div>
        </Reveal>

        {/* Sổ lưu bút & Xác nhận tham dự nhẹ nhàng */}
        <div className="guestbook-grid">
          <div className="guestbook-form-card">
            <div className="gb-head">
              <HeartLineIcon size={20} />
              <h3>Gửi Lời Chúc & Báo Tham Dự</h3>
            </div>
            <p className="gb-desc">
              Mỗi lời chúc của Ông Bà, Cô Chú, Anh Chị sẽ được gia đình lưu giữ làm kỷ niệm đầu đời
              cho bé {BABY_CONFIG.nickname}.
            </p>

            <form onSubmit={handleWishSubmit} className="wish-form">
              <label className="field-label">
                <span>Tên của Quý khách</span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Ví dụ: Cô Minh Anh, Gia đình Chú Tuấn..."
                  required
                />
              </label>

              <label className="field-label">
                <span>Xác nhận tham dự buổi tiệc (11:00 • 01.01.2027)</span>
                <select value={attending} onChange={(e) => setAttending(e.target.value)}>
                  <option value="Sẽ đến chung vui cùng bé Bánh Bao">
                    Sẽ đến chung vui cùng bé Bánh Bao
                  </option>
                  <option value="Đi cùng gia đình đến mừng thôi nôi bé">
                    Đi cùng gia đình đến mừng thôi nôi bé
                  </option>
                  <option value="Bận việc xa, xin gửi lời chúc yêu thương đến bé">
                    Bận việc xa, xin gửi lời chúc yêu thương đến bé
                  </option>
                </select>
              </label>

              <label className="field-label">
                <span>Lời chúc gửi đến bé {BABY_CONFIG.fullName}</span>
                <textarea
                  rows={3}
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  placeholder="Chúc chiếc Bánh Bao nhỏ tuổi mới hay ăn chóng lớn, luôn bình an..."
                  required
                />
              </label>

              <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
                {submitting ? 'Đang lưu lời chúc...' : `Gửi lời chúc đến bé ${BABY_CONFIG.nickname}`}
              </button>

              {submitted && (
                <div className="submit-toast">
                  <CheckLineIcon size={18} />
                  <span>Cảm ơn lời chúc ấm áp dành cho bé {BABY_CONFIG.nickname}!</span>
                </div>
              )}
            </form>
          </div>

          <div className="guestbook-list-card">
            <h3>Sổ Tay Yêu Thương Cho Bánh Bao</h3>
            <div className="wishes-stack">
              {wishes.map((w) => (
                <div key={w.id} className="wish-note">
                  <div className="wish-note-top">
                    <strong>{w.sender}</strong>
                    <span className="wish-attend-pill">{w.attending}</span>
                  </div>
                  <p>{w.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
