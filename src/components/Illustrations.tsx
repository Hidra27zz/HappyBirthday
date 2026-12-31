import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

/**
 * Linh vật chiếc Bánh Bao nhỏ đội nơ hồng dành riêng cho bé Bảo Uyên (Bánh Bao)
 * Thiết kế nét vẽ tay mềm mại, ấm áp, thay thế hoàn toàn việc dùng emoji.
 */
export const BaoMascot: React.FC<{
  variant?: 'bow' | 'party' | 'sleepy';
  size?: number;
  className?: string;
}> = ({ variant = 'bow', size = 96, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Bóng đổ mềm dưới đáy bánh bao */}
    <ellipse cx="60" cy="101" rx="36" ry="7" fill="#F3DCE2" opacity="0.7" />

    {/* Thân bánh bao mũm mĩm */}
    <path
      d="M20 76C20 51 37 33 60 30C83 33 100 51 100 76C100 92 86 100 60 100C34 100 20 92 20 76Z"
      fill="#FFFDFB"
      stroke="#C98A86"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Nếp gấp bánh bao nhỏ trên đỉnh */}
    <path
      d="M52 34C54 39 56 42 56 44M60 31C60 37 60 41 60 44M68 34C66 39 64 42 64 44"
      stroke="#DFB2AE"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Hai má hồng phúng phính */}
    <ellipse cx="38" cy="75" rx="7.5" ry="4.8" fill="#FAD2DC" />
    <ellipse cx="82" cy="75" rx="7.5" ry="4.8" fill="#FAD2DC" />

    {/* Đôi mắt tùy biến theo trạng thái */}
    {variant === 'sleepy' ? (
      <>
        <path
          d="M40 67C42.5 70 46.5 70 49 67"
          stroke="#6A4E4B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M71 67C73.5 70 77.5 70 80 67"
          stroke="#6A4E4B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </>
    ) : (
      <>
        <path
          d="M40 68C42.5 64 46.5 64 49 68"
          stroke="#6A4E4B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M71 68C73.5 64 77.5 64 80 68"
          stroke="#6A4E4B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </>
    )}

    {/* Miệng cười chúm chím */}
    <path
      d="M56 73C57.5 76 62.5 76 64 73"
      stroke="#6A4E4B"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* Phụ kiện: Nơ hồng hoặc Mũ tiệc thôi nôi số 1 */}
    {variant === 'party' ? (
      <g>
        <path
          d="M48 31L60 8L72 31C65 33 55 33 48 31Z"
          fill="#F7C6D2"
          stroke="#C86D85"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="7" r="4" fill="#FCE6A8" stroke="#C86D85" strokeWidth="1.8" />
        <path
          d="M58.5 25V18L56.5 19.5"
          stroke="#9F4861"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    ) : (
      <g transform="translate(68, 24) rotate(12)">
        <path
          d="M0 8C-9 0 -15 2 -14 9C-13 15 -7 14 0 8Z"
          fill="#F5B8C7"
          stroke="#C86D85"
          strokeWidth="2"
        />
        <path
          d="M0 8C9 0 15 2 14 9C13 15 7 14 0 8Z"
          fill="#F5B8C7"
          stroke="#C86D85"
          strokeWidth="2"
        />
        <circle cx="0" cy="8" r="3.2" fill="#FCE5EC" stroke="#C86D85" strokeWidth="1.8" />
      </g>
    )}
  </svg>
);

export const BowDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="180"
    height="32"
    viewBox="0 0 180 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 16H70" stroke="#E7BDC8" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="3 4" />
    <path d="M110 16H168" stroke="#E7BDC8" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="3 4" />
    <path
      d="M90 15C81 7 74 9 75 16C76 22 83 21 90 15Z"
      fill="#FADCE4"
      stroke="#CE768E"
      strokeWidth="1.6"
    />
    <path
      d="M90 15C99 7 106 9 105 16C104 22 97 21 90 15Z"
      fill="#FADCE4"
      stroke="#CE768E"
      strokeWidth="1.6"
    />
    <path
      d="M88 17L82 26M92 17L98 26"
      stroke="#CE768E"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="90" cy="15" r="2.6" fill="#FFFDFB" stroke="#CE768E" strokeWidth="1.6" />
  </svg>
);

export const FloralCorner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="76"
    height="76"
    viewBox="0 0 76 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 62C12 36 28 16 60 12"
      stroke="#D8A7B3"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M24 34C18 32 15 26 19 22C23 18 28 24 24 34Z"
      fill="#EAF3EC"
      stroke="#9BB8A2"
      strokeWidth="1.3"
    />
    <path
      d="M42 19C40 13 44 8 49 10C54 12 50 18 42 19Z"
      fill="#EAF3EC"
      stroke="#9BB8A2"
      strokeWidth="1.3"
    />
    <circle cx="29" cy="24" r="6" fill="#FADCE4" stroke="#CE768E" strokeWidth="1.3" />
    <circle cx="29" cy="24" r="2" fill="#FCE6A8" />
    <circle cx="15" cy="46" r="4" fill="#FDECEF" stroke="#D891A5" strokeWidth="1.2" />
  </svg>
);

export const CrownOneBadge: React.FC<{ size?: number; className?: string }> = ({
  size = 44,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 35L13 17L21 24L24 13L27 24L35 17L38 35H10Z"
      fill="#FCE9B5"
      stroke="#C9964B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="13" cy="15" r="2" fill="#F5B8C7" />
    <circle cx="24" cy="11" r="2.4" fill="#F5B8C7" />
    <circle cx="35" cy="15" r="2" fill="#F5B8C7" />
    <path
      d="M24 23V31M22 25L24 23M22 31H26"
      stroke="#8C6229"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkleDoodle: React.FC<IconProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 3C12.6 8.2 15.8 11.4 21 12C15.8 12.6 12.6 15.8 12 21C11.4 15.8 8.2 12.6 3 12C8.2 11.4 11.4 8.2 12 3Z"
      fill="#FCE9B5"
      stroke="#D5A25A"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeartLineIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 20.2C12 20.2 4.5 15.4 4.5 9.4C4.5 6.8 6.6 4.8 9.1 4.8C10.6 4.8 11.5 5.5 12 6.4C12.5 5.5 13.4 4.8 14.9 4.8C17.4 4.8 19.5 6.8 19.5 9.4C19.5 15.4 12 20.2 12 20.2Z"
      fill="#FADCE4"
      stroke="#C8647F"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

export const CalendarLineIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" stroke="currentColor" strokeWidth="1.7" />
    <path d="M3.5 9.5H20.5" stroke="currentColor" strokeWidth="1.7" />
    <path d="M8 3.5V6.5M16 3.5V6.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="12" cy="14.8" r="2" fill="#F4B8C8" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export const ClockLineIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
    <path d="M12 7.5V12L15 13.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MapPinLineIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 20.5C16 16.4 18.5 13.1 18.5 9.7C18.5 6.1 15.6 3.5 12 3.5C8.4 3.5 5.5 6.1 5.5 9.7C5.5 13.1 8 16.4 12 20.5Z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="9.7" r="2.5" fill="#FADCE4" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const CameraLineIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 8.5C4 7.4 4.9 6.5 6 6.5H7.6L9 4.7C9.3 4.3 9.8 4 10.3 4H13.7C14.2 4 14.7 4.3 15 4.7L16.4 6.5H18C19.1 6.5 20 7.4 20 8.5V17.5C20 18.6 19.1 19.5 18 19.5H6C4.9 19.5 4 18.6 4 17.5V8.5Z"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <circle cx="12" cy="12.8" r="3.4" fill="#FADCE4" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export const LinkLineIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 14L14 10M8.5 11.5L6.8 13.2C5.2 14.8 5.2 17.3 6.8 18.8C8.3 20.4 10.8 20.4 12.4 18.8L14.1 17.1M15.5 12.5L17.2 10.8C18.8 9.2 18.8 6.7 17.2 5.2C15.7 3.6 13.2 3.6 11.6 5.2L9.9 6.9"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const CopyLineIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="8.5" y="8.5" width="11" height="11" rx="2.2" stroke="currentColor" strokeWidth="1.7" />
    <path
      d="M15.5 8.5V6.7C15.5 5.5 14.5 4.5 13.3 4.5H6.7C5.5 4.5 4.5 5.5 4.5 6.7V13.3C4.5 14.5 5.5 15.5 6.7 15.5H8.5"
      stroke="currentColor"
      strokeWidth="1.7"
    />
  </svg>
);

export const CheckLineIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M5 12.5L9.5 17L19 7.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CloseLineIcon: React.FC<IconProps> = ({ size = 22, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const ChevronIcon: React.FC<IconProps & { direction: 'left' | 'right' }> = ({
  size = 22,
  direction,
  className = '',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    {direction === 'left' ? (
      <path d="M14.5 6L8.5 12L14.5 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M9.5 6L15.5 12L9.5 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    )}
  </svg>
);

/**
 * Minh họa khung ảnh pastel nghệ thuật dùng làm ảnh mẫu khi gia đình chưa chép ảnh thật vào.
 * Mỗi khung có bảng màu pastel dịu nhẹ, hình minh họa bánh bao nhỏ / hoa / mây riêng biệt.
 */
export const PlaceholderPhotoArt: React.FC<{
  badge: string;
  title: string;
  seed?: number;
  aspect?: 'square' | 'portrait' | 'landscape';
}> = ({ badge, title, seed = 0, aspect = 'square' }) => {
  const palettes = [
    { bg1: '#FCECEF', bg2: '#FFF8F2', accent: '#E89EB2', dot: '#F7D2DC' },
    { bg1: '#FDF3E7', bg2: '#FFFDF9', accent: '#E2AC7E', dot: '#F7DFC6' },
    { bg1: '#F7EAF2', bg2: '#FFF9FB', accent: '#CF92B8', dot: '#EED3E4' },
    { bg1: '#EDF5EE', bg2: '#FCFDFB', accent: '#93B89A', dot: '#D6E8D9' },
  ];
  const palette = palettes[seed % palettes.length];
  const viewBox =
    aspect === 'portrait' ? '0 0 320 400' : aspect === 'landscape' ? '0 0 400 290' : '0 0 340 340';
  const cx = aspect === 'landscape' ? 200 : aspect === 'portrait' ? 160 : 170;
  const cy = aspect === 'landscape' ? 132 : aspect === 'portrait' ? 182 : 155;

  return (
    <svg
      viewBox={viewBox}
      className="placeholder-art-svg"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={`grad-${seed}-${badge}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.bg1} />
          <stop offset="100%" stopColor={palette.bg2} />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#grad-${seed}-${badge})`} />

      {/* Họa tiết chấm tròn mềm và khung viền trong */}
      <circle cx="44" cy="46" r="24" fill={palette.dot} opacity="0.45" />
      <circle cx={cx * 2 - 42} cy={cy * 2 - 30} r="34" fill={palette.dot} opacity="0.38" />
      <rect
        x="16"
        y="16"
        width={cx * 2 - 32}
        height={aspect === 'portrait' ? 368 : aspect === 'landscape' ? 258 : 308}
        rx="14"
        fill="none"
        stroke={palette.accent}
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeDasharray="5 5"
      />

      {/* Minh họa Bánh Bao mini ở tâm ảnh mẫu */}
      <g transform={`translate(${cx - 46}, ${cy - 54}) scale(0.78)`}>
        <ellipse cx="60" cy="98" rx="34" ry="6" fill={palette.dot} opacity="0.7" />
        <path
          d="M22 76C22 52 38 35 60 32C82 35 98 52 98 76C98 91 85 98 60 98C35 98 22 91 22 76Z"
          fill="#FFFDFB"
          stroke="#C98A86"
          strokeWidth="2.4"
        />
        <path
          d="M53 36C55 40 56 43 56 45M60 33V45M67 36C65 40 64 43 64 45"
          stroke="#DFB2AE"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="39" cy="75" rx="7" ry="4.5" fill="#FAD2DC" />
        <ellipse cx="81" cy="75" rx="7" ry="4.5" fill="#FAD2DC" />
        <path d="M41 68C43.5 64.5 47 64.5 49.5 68" stroke="#6A4E4B" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M70.5 68C73 64.5 76.5 64.5 79 68" stroke="#6A4E4B" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M56.5 73.5C58 76 62 76 63.5 73.5" stroke="#6A4E4B" strokeWidth="2.2" strokeLinecap="round" />
        <g transform="translate(68, 26) rotate(12)">
          <path d="M0 8C-8 1 -14 3 -13 9C-12 14 -6 13 0 8Z" fill="#F5B8C7" stroke="#C86D85" strokeWidth="2" />
          <path d="M0 8C8 1 14 3 13 9C12 14 6 13 0 8Z" fill="#F5B8C7" stroke="#C86D85" strokeWidth="2" />
          <circle cx="0" cy="8" r="3" fill="#FCE5EC" stroke="#C86D85" strokeWidth="1.8" />
        </g>
      </g>

      {/* Nhãn cột mốc trong ảnh */}
      <text
        x={cx}
        y={cy + 46}
        textAnchor="middle"
        fill="#7C5E5B"
        fontFamily="Quicksand, sans-serif"
        fontWeight="700"
        fontSize="14"
      >
        {badge}
      </text>
      <text
        x={cx}
        y={cy + 68}
        textAnchor="middle"
        fill="#A48581"
        fontFamily="Nunito, sans-serif"
        fontWeight="500"
        fontSize="11.5"
      >
        {title}
      </text>
    </svg>
  );
};
