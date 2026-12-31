import React, { useEffect, useMemo, useState } from 'react';
import { BABY_CONFIG } from '../data/babyConfig';
import {
  BabyPronoun,
  ShortInviteRecord,
  buildShortInviteUrl,
  getPronounLabel,
  getSavedVenueSettings,
  saveLocalShortInvites,
  saveVenueSettings,
  toVietnameseSlug,
} from '../utils/inviteParams';
import {
  BaoMascot,
  BowDivider,
  CheckLineIcon,
  CopyLineIcon,
  FloralCorner,
  LinkLineIcon,
} from './Illustrations';

interface SavedGuestRow {
  id: string;
  slug?: string;
  guestName: string;
  salutation: string;
  pronoun: BabyPronoun;
  customMessage?: string;
  copiedAt?: boolean;
}

const GUEST_LIST_STORAGE_KEY = 'baouyen_guest_links_v1';

interface InviteGeneratorPageProps {
  onBackToHome: (targetPath?: string) => void;
}

export const InviteGeneratorPage: React.FC<InviteGeneratorPageProps> = ({ onBackToHome }) => {
  const initialVenue = useMemo(() => getSavedVenueSettings(), []);

  const [venueName, setVenueName] = useState(initialVenue.venueName);
  const [venueAddress, setVenueAddress] = useState(initialVenue.venueAddress);
  const [mapUrl, setMapUrl] = useState(initialVenue.mapUrl);
  const [venueSavedToast, setVenueSavedToast] = useState(false);

  // Form tạo từng khách
  const [guestName, setGuestName] = useState('Cô Minh Anh & Gia đình');
  const [customSlug, setCustomSlug] = useState('');
  const [salutation, setSalutation] = useState('Thân mời');
  const [pronoun, setPronoun] = useState<BabyPronoun>('chau');
  const [customMessage, setCustomMessage] = useState('');

  // Form tạo hàng loạt nhiều khách
  const [bulkInput, setBulkInput] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [savingShortLink, setSavingShortLink] = useState(false);

  const [guestList, setGuestList] = useState<SavedGuestRow[]>(() => {
    try {
      const raw = localStorage.getItem(GUEST_LIST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedGuestRow[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const syncGuestsToCloud = (nextList: SavedGuestRow[]) => {
    try {
      localStorage.setItem(GUEST_LIST_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // ignore
    }
    fetch('/api/guests', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ guests: nextList }),
    }).catch(() => {
      // Giữ đồng bộ cục bộ nếu đang chạy offline
    });
  };

  const persistShortInvites = async (records: ShortInviteRecord[]): Promise<void> => {
    if (records.length === 0) return;
    saveLocalShortInvites(records);
    try {
      await fetch('/api/invites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invites: records }),
      });
    } catch {
      // Đã lưu cục bộ nếu đang chạy offline
    }
  };

  useEffect(() => {
    let active = true;
    fetch('/api/guests')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { guests?: SavedGuestRow[] } | null) => {
        if (!active || !data || !Array.isArray(data.guests)) return;
        if (data.guests.length > 0) {
          setGuestList(data.guests);
          try {
            localStorage.setItem(GUEST_LIST_STORAGE_KEY, JSON.stringify(data.guests));
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {
        // ignore
      });
    return () => {
      active = false;
    };
  }, []);

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://bao-uyen-thoi-noi.vercel.app';

  const activeSlug = useMemo(
    () => toVietnameseSlug(customSlug.trim() || guestName.trim() || 'khach-moi'),
    [customSlug, guestName]
  );

  const currentShortUrl = useMemo(
    () => buildShortInviteUrl(origin, activeSlug),
    [origin, activeSlug]
  );

  const buildShortRecord = (row: {
    slug: string;
    guestName: string;
    salutation: string;
    pronoun: BabyPronoun;
    customMessage?: string;
  }): ShortInviteRecord => ({
    slug: toVietnameseSlug(row.slug),
    guestName: row.guestName.trim(),
    salutation: row.salutation,
    pronoun: row.pronoun,
    customMessage: row.customMessage?.trim() || undefined,
    venueName: venueName.trim() || BABY_CONFIG.party.venueName,
    venueAddress: venueAddress.trim() || BABY_CONFIG.party.venueAddress,
    mapUrl: mapUrl.trim() || BABY_CONFIG.party.mapUrl,
  });

  const buildShareMessage = (row: {
    guestName: string;
    salutation: string;
    pronoun: BabyPronoun;
    url: string;
  }) => {
    const p = getPronounLabel(row.pronoun);
    return `Gia đình ${row.salutation.toLowerCase()} ${row.guestName} đến dự bữa tiệc thân mật mừng thôi nôi tròn 1 tuổi của ${p} ${BABY_CONFIG.fullName} (${BABY_CONFIG.nickname}) vào lúc ${BABY_CONFIG.party.timeText}, ${BABY_CONFIG.party.dayOfWeek} ngày ${BABY_CONFIG.party.dateText} tại nhà (${venueAddress}).\n\nThiệp mời dành riêng cho ${row.guestName}: ${row.url}`;
  };

  const copyText = async (
    text: string,
    key: string,
    options?: { rowId?: string; ensureRecord?: ShortInviteRecord }
  ) => {
    if (options?.ensureRecord) {
      setSavingShortLink(true);
      await persistShortInvites([options.ensureRecord]);
      setSavingShortLink(false);
    }

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    if (options?.rowId) {
      setGuestList((prev) => {
        const next = prev.map((item) =>
          item.id === options.rowId ? { ...item, copiedAt: true } : item
        );
        syncGuestsToCloud(next);
        return next;
      });
    }
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 2400);
  };

  const handleSaveVenue = async (e: React.FormEvent) => {
    e.preventDefault();
    saveVenueSettings({ venueName, venueAddress, mapUrl });
    // Cập nhật lại địa điểm cho các link ngắn đã lưu
    if (guestList.length > 0) {
      const records = guestList.map((g) =>
        buildShortRecord({
          slug: g.slug || g.guestName,
          guestName: g.guestName,
          salutation: g.salutation,
          pronoun: g.pronoun,
          customMessage: g.customMessage,
        })
      );
      await persistShortInvites(records);
    }
    setVenueSavedToast(true);
    window.setTimeout(() => setVenueSavedToast(false), 2500);
  };

  const handleAddSingleToList = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = guestName.trim();
    if (!clean) return;

    const slug = toVietnameseSlug(customSlug.trim() || clean);
    const newRow: SavedGuestRow = {
      id: `g-${Date.now()}`,
      slug,
      guestName: clean,
      salutation,
      pronoun,
      customMessage: customMessage.trim() || undefined,
    };

    const record = buildShortRecord({
      slug,
      guestName: clean,
      salutation,
      pronoun,
      customMessage: newRow.customMessage,
    });
    await persistShortInvites([record]);

    setGuestList((prev) => {
      const next = [newRow, ...prev.filter((item) => (item.slug || toVietnameseSlug(item.guestName)) !== slug)];
      syncGuestsToCloud(next);
      return next;
    });
    setGuestName('');
    setCustomSlug('');
    setCustomMessage('');
  };

  const handleBulkGenerate = async () => {
    const lines = bulkInput
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const now = Date.now();
    const usedSlugs = new Set(guestList.map((g) => g.slug || toVietnameseSlug(g.guestName)));

    const newRows: SavedGuestRow[] = lines.map((name, index) => {
      const baseSlug = toVietnameseSlug(name);
      let finalSlug = baseSlug;
      let counter = 2;
      while (usedSlugs.has(finalSlug)) {
        finalSlug = `${baseSlug}-${counter}`;
        counter += 1;
      }
      usedSlugs.add(finalSlug);

      return {
        id: `bulk-${now}-${index}`,
        slug: finalSlug,
        guestName: name,
        salutation,
        pronoun,
      };
    });

    const records = newRows.map((row) =>
      buildShortRecord({
        slug: row.slug || row.guestName,
        guestName: row.guestName,
        salutation: row.salutation,
        pronoun: row.pronoun,
      })
    );
    await persistShortInvites(records);

    setGuestList((prev) => {
      const next = [...newRows, ...prev];
      syncGuestsToCloud(next);
      return next;
    });
    setBulkInput('');
  };

  const handleRemoveGuest = (id: string) => {
    setGuestList((prev) => {
      const next = prev.filter((g) => g.id !== id);
      syncGuestsToCloud(next);
      return next;
    });
  };

  const handlePreviewShortLink = async (record: ShortInviteRecord) => {
    await persistShortInvites([record]);
    onBackToHome(`/m/${record.slug}`);
  };

  const currentRecord = useMemo(
    () =>
      buildShortRecord({
        slug: activeSlug,
        guestName: guestName.trim() || 'Quý khách',
        salutation,
        pronoun,
        customMessage,
      }),
    [activeSlug, guestName, salutation, pronoun, customMessage, venueName, venueAddress, mapUrl]
  );

  return (
    <div className="generator-page">
      <div className="container">
        <div className="generator-topbar">
          <button type="button" className="btn btn-soft" onClick={() => onBackToHome('/')}>
            Quay lại trang kỷ niệm của bé
          </button>
          <span className="generator-pill">Trang dành riêng cho gia đình tạo thiệp</span>
        </div>

        <div className="section-heading">
          <BaoMascot variant="bow" size={76} />
          <span className="section-kicker">Link ngắn chính chủ • Không cảnh báo giả mạo</span>
          <h1>Tạo Đường Link Thiệp Mời Ngắn Gọn</h1>
          <p>
            Mỗi khách mời có một đường link ngắn gọn ngay trên tên miền chính thức (dạng{' '}
            <code>/m/ten-khach</code>), không dùng dịch vụ rút gọn bên thứ ba nên gửi qua Zalo hay
            Messenger đều hiện rõ ràng, an toàn và không bị báo link lạ.
          </p>
        </div>

        <div className="generator-layout">
          {/* Cột trái: Điền tên & Cấu hình */}
          <div className="generator-forms-col">
            <div className="gen-panel">
              <h2>1. Tạo Link Ngắn Cho Khách Mời</h2>
              <form onSubmit={handleAddSingleToList} className="gen-form">
                <label className="field-label">
                  <span>Tên người được mời (hiển thị chính giữa thiệp)</span>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Ví dụ: Bà Ngoại, Dì 3 và Dì Út, Cô Thảo..."
                  />
                </label>

                <label className="field-label">
                  <span>Đuôi link ngắn (tự động tạo từ tên, có thể sửa ngắn hơn nữa)</span>
                  <input
                    type="text"
                    value={customSlug}
                    onChange={(e) => setCustomSlug(e.target.value)}
                    placeholder={toVietnameseSlug(guestName || 'khach-moi')}
                  />
                </label>

                <div className="two-col-fields">
                  <label className="field-label">
                    <span>Lời mở đầu</span>
                    <select value={salutation} onChange={(e) => setSalutation(e.target.value)}>
                      <option value="Thân mời">Thân mời</option>
                      <option value="Kính mời">Kính mời</option>
                      <option value="Trân trọng kính mời">Trân trọng kính mời</option>
                      <option value="Thương mời">Thương mời</option>
                    </select>
                  </label>

                  <label className="field-label">
                    <span>Cách gọi bé trong thiệp</span>
                    <select
                      value={pronoun}
                      onChange={(e) => setPronoun(e.target.value as BabyPronoun)}
                    >
                      <option value="chau">Cháu Bảo Uyên (mời Ông Bà, Cô Chú, Dì, Bác)</option>
                      <option value="con">Con Bảo Uyên (mời người thân thiết)</option>
                      <option value="be">Bé Bảo Uyên (mời Anh Chị, Bạn bè)</option>
                    </select>
                  </label>
                </div>

                <label className="field-label">
                  <span>Lời nhắn riêng thêm trên thiệp (không bắt buộc)</span>
                  <input
                    type="text"
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Ví dụ: Hôm đó Cô ghé sớm chụp hình cùng Bánh Bao nha!"
                  />
                </label>

                <div className="generated-url-box">
                  <div className="url-label-row">
                    <LinkLineIcon size={16} />
                    <span>Đường link ngắn chính chủ cho {guestName.trim() || 'khách mời'}:</span>
                  </div>
                  <div className="url-code">{currentShortUrl}</div>

                  <div className="url-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled={savingShortLink}
                      onClick={() =>
                        copyText(currentShortUrl, 'single-url', { ensureRecord: currentRecord })
                      }
                    >
                      {copiedKey === 'single-url' ? (
                        <>
                          <CheckLineIcon size={17} />
                          <span>Đã lưu & chép link ngắn</span>
                        </>
                      ) : (
                        <>
                          <CopyLineIcon size={17} />
                          <span>{savingShortLink ? 'Đang lưu link...' : 'Sao chép đường link ngắn'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="btn btn-soft"
                      disabled={savingShortLink}
                      onClick={() =>
                        copyText(
                          buildShareMessage({
                            guestName: guestName.trim() || 'Quý khách',
                            salutation,
                            pronoun,
                            url: currentShortUrl,
                          }),
                          'single-msg',
                          { ensureRecord: currentRecord }
                        )
                      }
                    >
                      {copiedKey === 'single-msg' ? (
                        <>
                          <CheckLineIcon size={17} />
                          <span>Đã chép câu mời + link</span>
                        </>
                      ) : (
                        <>
                          <CopyLineIcon size={17} />
                          <span>Chép câu mời gửi Zalo</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="secondary-url-actions">
                    <button type="submit" className="text-action-btn">
                      + Lưu khách này vào danh sách bên dưới
                    </button>
                    <button
                      type="button"
                      className="text-action-btn"
                      onClick={() => handlePreviewShortLink(currentRecord)}
                    >
                      Mở xem trang thiệp của khách này
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <div className="gen-panel">
              <h2>2. Tạo Nhanh Hàng Loạt Nhiều Khách</h2>
              <p className="panel-note">
                Nhập mỗi dòng một tên khách mời, hệ thống sẽ tự tạo sẵn link ngắn{' '}
                <code>/m/ten-khach</code> cho từng người và lưu đồng bộ trên đám mây.
              </p>
              <label className="field-label">
                <span>Danh sách tên khách (mỗi dòng 1 người/gia đình)</span>
                <textarea
                  rows={4}
                  value={bulkInput}
                  onChange={(e) => setBulkInput(e.target.value)}
                  placeholder={'Bà Ngoại\nDì 3 và Dì Út\nGia đình Cô Hương\nVợ chồng Chú Nam'}
                />
              </label>
              <button type="button" className="btn btn-soft" onClick={handleBulkGenerate}>
                Tạo danh sách đường link ngắn
              </button>
            </div>

            <div className="gen-panel">
              <h2>3. Cập Nhật Địa Điểm Tiệc Trên Thiệp</h2>
              <p className="panel-note">
                Địa điểm dưới đây sẽ tự động cập nhật cho các đường link thiệp mời.
              </p>
              <form onSubmit={handleSaveVenue} className="gen-form">
                <label className="field-label">
                  <span>Tên địa điểm / Nhà hàng / Tư gia</span>
                  <input
                    type="text"
                    value={venueName}
                    onChange={(e) => setVenueName(e.target.value)}
                  />
                </label>
                <label className="field-label">
                  <span>Địa chỉ cụ thể</span>
                  <input
                    type="text"
                    value={venueAddress}
                    onChange={(e) => setVenueAddress(e.target.value)}
                  />
                </label>
                <label className="field-label">
                  <span>Link Google Maps chỉ đường</span>
                  <input type="text" value={mapUrl} onChange={(e) => setMapUrl(e.target.value)} />
                </label>
                <button type="submit" className="btn btn-soft">
                  Lưu thông tin địa điểm
                </button>
                {venueSavedToast && (
                  <div className="submit-toast">
                    <CheckLineIcon size={17} />
                    <span>Đã cập nhật địa điểm cho các đường link thiệp mời!</span>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Cột phải: Xem trước trực tiếp tấm thiệp */}
          <div className="generator-preview-col">
            <div className="sticky-preview">
              <span className="preview-label">Xem trước thiệp khách sẽ nhận được</span>
              <div className="mini-invite-preview">
                <FloralCorner className="corner corner-tl" />
                <FloralCorner className="corner corner-tr" />
                <BaoMascot variant="party" size={68} />
                <span className="card-kicker">Thiệp Mời Thôi Nôi</span>
                <h3>
                  Bé {BABY_CONFIG.fullName} ({BABY_CONFIG.nickname})
                </h3>

                <div className="guest-honor-box compact">
                  <span className="salutation-label">{salutation}</span>
                  <div className="guest-name-display">
                    {guestName.trim() || 'Tên người được mời'}
                  </div>
                </div>

                <p className="mini-prose">
                  Gia đình trân trọng kính mời{' '}
                  <strong>{guestName.trim() || 'Quý khách'}</strong> đến dự bữa tiệc mừng tròn 1
                  tuổi của {getPronounLabel(pronoun)} {BABY_CONFIG.fullName} ({BABY_CONFIG.nickname}
                  ).
                </p>

                {customMessage.trim() && (
                  <blockquote className="personal-note-quote compact">
                    “{customMessage.trim()}”
                  </blockquote>
                )}

                <BowDivider />

                <div className="mini-time-badge">
                  <strong>{BABY_CONFIG.party.timeText}</strong> • {BABY_CONFIG.party.dayOfWeek},{' '}
                  <strong>{BABY_CONFIG.party.dateText}</strong>
                </div>

                <div className="mini-venue-text">
                  <strong>{venueName}</strong>
                  <span>{venueAddress}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Danh sách các đường link riêng đã tạo */}
        {guestList.length > 0 && (
          <div className="saved-guests-panel">
            <div className="saved-guests-header">
              <div>
                <h2>Danh Sách Link Ngắn Khách Mời Đã Tạo ({guestList.length})</h2>
                <p>Mỗi khách có một đường link ngắn gọn ngay trên tên miền chính thức của bé.</p>
              </div>
            </div>

            <div className="guest-rows">
              {guestList.map((row) => {
                const rowSlug = row.slug || toVietnameseSlug(row.guestName);
                const rowUrl = buildShortInviteUrl(origin, rowSlug);
                const rowRecord = buildShortRecord({
                  slug: rowSlug,
                  guestName: row.guestName,
                  salutation: row.salutation,
                  pronoun: row.pronoun,
                  customMessage: row.customMessage,
                });

                return (
                  <div
                    key={row.id}
                    className={`guest-row-card ${row.copiedAt ? 'is-copied' : ''}`}
                  >
                    <div className="guest-row-info">
                      <div className="guest-row-title">
                        <span className="row-salutation">{row.salutation}:</span>
                        <strong>{row.guestName}</strong>
                        <span className="row-pronoun-tag">
                          xưng &ldquo;{getPronounLabel(row.pronoun)}&rdquo;
                        </span>
                        {row.copiedAt && <span className="copied-badge">Đã chép gửi</span>}
                      </div>
                      <div className="guest-row-url">{rowUrl}</div>
                    </div>

                    <div className="guest-row-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() =>
                          copyText(rowUrl, `url-${row.id}`, {
                            rowId: row.id,
                            ensureRecord: rowRecord,
                          })
                        }
                      >
                        {copiedKey === `url-${row.id}` ? 'Đã chép link' : 'Copy Link'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-soft btn-sm"
                        onClick={() =>
                          copyText(
                            buildShareMessage({
                              guestName: row.guestName,
                              salutation: row.salutation,
                              pronoun: row.pronoun,
                              url: rowUrl,
                            }),
                            `msg-${row.id}`,
                            { rowId: row.id, ensureRecord: rowRecord }
                          )
                        }
                      >
                        {copiedKey === `msg-${row.id}` ? 'Đã chép tin nhắn' : 'Copy câu mời'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => handlePreviewShortLink(rowRecord)}
                      >
                        Xem thiệp
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm danger-text"
                        onClick={() => handleRemoveGuest(row.id)}
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
