import React, { useEffect, useMemo, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { BaoMascot, HeartLineIcon, LinkLineIcon } from './components/Illustrations';
import { InvitationSection } from './components/InvitationSection';
import { InviteGeneratorPage } from './components/InviteGeneratorPage';
import { MilestonesSection } from './components/MilestonesSection';
import { RecentGallerySection } from './components/RecentGallerySection';
import { BABY_CONFIG } from './data/babyConfig';
import {
  InviteDetails,
  ShortInviteRecord,
  extractShortSlugFromPath,
  getLocalShortInvite,
  parseInviteFromLocation,
  shortRecordToInviteDetails,
} from './utils/inviteParams';
import { getGalleryPhotos, getHeroPhoto, getMilestones } from './utils/photoLoader';

function checkIsGeneratorRoute(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash;
  return path === '/tao-thiep' || path === '/invite' || hash === '#tao-thiep';
}

export const App: React.FC = () => {
  const [isGenerator, setIsGenerator] = useState<boolean>(() => checkIsGeneratorRoute());
  const [locationPath, setLocationPath] = useState<string>(() => window.location.pathname);
  const [locationSearch, setLocationSearch] = useState<string>(() => window.location.search);
  const [resolvedShortInvite, setResolvedShortInvite] = useState<InviteDetails | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setIsGenerator(checkIsGeneratorRoute());
      setLocationPath(window.location.pathname);
      setLocationSearch(window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const shortSlug = useMemo(() => extractShortSlugFromPath(locationPath), [locationPath]);

  useEffect(() => {
    if (!shortSlug) {
      setResolvedShortInvite(null);
      return;
    }

    const cached = getLocalShortInvite(shortSlug);
    if (cached) {
      setResolvedShortInvite(shortRecordToInviteDetails(cached));
    }

    let active = true;
    fetch(`/api/invites?slug=${encodeURIComponent(shortSlug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { invite?: ShortInviteRecord } | null) => {
        if (!active || !data?.invite) return;
        setResolvedShortInvite(shortRecordToInviteDetails(data.invite));
      })
      .catch(() => {
        // Giữ dữ liệu cache cục bộ nếu đang offline
      });

    return () => {
      active = false;
    };
  }, [shortSlug]);

  const heroPhoto = useMemo(() => getHeroPhoto(), []);
  const milestones = useMemo(() => getMilestones(), []);
  const galleryPhotos = useMemo(() => getGalleryPhotos(), []);

  const queryInvite = useMemo(
    () => parseInviteFromLocation(locationSearch),
    [locationSearch]
  );

  const invite = resolvedShortInvite || queryInvite.invite;
  const isPersonalized = Boolean(resolvedShortInvite) || queryInvite.isPersonalized;

  useEffect(() => {
    if (isGenerator) {
      document.title = `Tạo Thiệp Mời Thôi Nôi | Bé ${BABY_CONFIG.fullName} (${BABY_CONFIG.nickname})`;
    } else if (isPersonalized) {
      document.title = `${invite.salutation} ${invite.guestName} | Thôi Nôi Bé ${BABY_CONFIG.fullName} (01.01.2027)`;
    } else {
      document.title = `Mừng Thôi Nôi Bé ${BABY_CONFIG.fullName} (${BABY_CONFIG.nickname}) | 01.01.2027`;
    }
  }, [isGenerator, isPersonalized, invite.guestName, invite.salutation]);

  const navigateToGenerator = () => {
    window.history.pushState({}, '', '/tao-thiep');
    setLocationPath('/tao-thiep');
    setLocationSearch('');
    setIsGenerator(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (targetPath?: string) => {
    const dest = targetPath || '/';
    window.history.pushState({}, '', dest);
    const parsed = new URL(dest, window.location.origin);
    setLocationPath(parsed.pathname);
    setLocationSearch(parsed.search);
    setIsGenerator(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isGenerator) {
    return <InviteGeneratorPage onBackToHome={navigateToHome} />;
  }

  return (
    <div className="page-wrapper">
      <nav className="top-navbar" aria-label="Điều hướng trang kỷ niệm">
        <div className="container navbar-inner">
          <a
            href="#"
            className="brand-logo"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <BaoMascot variant="bow" size={38} />
            <div className="brand-text">
              <strong>{BABY_CONFIG.fullName}</strong>
              <span>{BABY_CONFIG.nickname} • 1 Tuổi</span>
            </div>
          </a>

          <div className="nav-links">
            <a href="#hanh-trinh">Qua từng tháng</a>
            <a href="#hinh-gan-day">Hình gần đây</a>
            <a href="#thiep-moi" className="nav-invite-pill">
              Thiệp mời 01.01.2027
            </a>
            {!isPersonalized && (
              <button
                type="button"
                className="nav-maker-btn"
                onClick={navigateToGenerator}
              >
                <LinkLineIcon size={15} />
                <span>Tạo link mời riêng</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      <main>
        <HeroSection
          heroPhoto={heroPhoto}
          invite={invite}
          isPersonalized={isPersonalized}
        />

        <MilestonesSection milestones={milestones} />

        <RecentGallerySection photos={galleryPhotos} />

        <InvitationSection
          invite={invite}
          isPersonalized={isPersonalized}
        />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <BaoMascot variant="bow" size={56} />
          <p className="footer-title">
            Kỷ niệm tròn một năm tuổi của bé {BABY_CONFIG.fullName} ({BABY_CONFIG.nickname})
          </p>
          <p className="footer-sub">
            <HeartLineIcon size={15} />
            <span>Hẹn gặp Quý khách vào lúc 11:00 Trưa, ngày 01.01.2027</span>
          </p>
          <div className="footer-family-link">
            <button type="button" onClick={navigateToGenerator}>
              Góc gia đình: Tạo đường link thiệp mời riêng cho từng khách
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
