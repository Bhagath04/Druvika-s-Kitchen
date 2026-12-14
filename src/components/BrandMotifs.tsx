import { useState } from 'react';

interface IconProps {
  className?: string;
}

/** Hand-drawn turmeric star inspired by the Druvika's Kitchen emblem */
export function HandDrawnStar({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12.2 2.4c.4-.1.8.1 1 .5l2.3 4.8c.2.4.5.6.9.7l5.2.8c.5.1.8.6.5 1.1l-3.8 3.6c-.3.3-.4.7-.4 1.1l.9 5.2c.1.6-.4 1-1 .8l-4.7-2.5c-.4-.2-.8-.2-1.2 0l-4.7 2.5c-.5.3-1.1-.2-1-.8l.9-5.2c.1-.4-.1-.8-.4-1.1L2.9 10.3c-.4-.4-.2-1 .4-1.1l5.2-.8c.4-.1.8-.3.9-.7l2.3-4.8c.1-.2.3-.4.5-.5Z"
        fill="#FFC815"
        stroke="#4A250A"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Subtle light orange flavor-splash SVG accent echoing the brand logo */
export function FlavorSplash({ className = 'w-14 h-10' }: IconProps) {
  return (
    <svg
      viewBox="0 0 80 56"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 48C14 33 7 18 13 11C19 4 27 20 26 45C26 48 22 50 20 48Z"
        fill="#FF9900"
        fillOpacity="0.28"
      />
      <path
        d="M40 46C39 27 38 6 46 5C54 4 53 26 47 45C46 48 40 49 40 46Z"
        fill="#FF9900"
        fillOpacity="0.42"
      />
      <path
        d="M57 49C62 36 69 22 74 26C79 30 70 43 62 50C60 52 56 51 57 49Z"
        fill="#FFC815"
        fillOpacity="0.45"
      />
    </svg>
  );
}

/** Small crimson heart motif for "Made in Small Batches" */
export function BatchHeart({ className = 'w-3.5 h-3.5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 17.2s-6.3-4-7.6-7.6C1.4 6.9 3.1 4 6 4c1.6 0 3 .9 4 2.2C11 4.9 12.4 4 14 4c2.9 0 4.6 2.9 3.6 5.6-1.3 3.6-7.6 7.6-7.6 7.6Z"
        fill="#B81D18"
      />
    </svg>
  );
}

/** Visual chili icon for the 1-5 Spice Meter */
export function ChiliIcon({
  filled,
  className = 'w-3.5 h-3.5',
}: {
  filled: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14.3 4.2c.8-.9 1.9-1.2 2.9-1-.3.8-.5 1.5-.3 2.3"
        stroke={filled ? '#4A250A' : '#C8B08E'}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M13.6 5.2c1.4.8 1.9 2.5 1.1 4.4-1.2 2.9-4.1 6-8.7 7.1-1.2.3-2.2-.6-1.8-1.7.7-2 2.2-3.5 3.6-4.8 1.5-1.3 2.5-3.1 3.2-4.4.5-.9 1.6-1.2 2.6-.6Z"
        fill={filled ? '#B81D18' : '#EDE1CA'}
        stroke={filled ? '#8A1310' : '#D5C3A5'}
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Resilient product visual supporting photography plus artisanal podi/snack bowl artwork */
export function PickleImage({
  src,
  alt,
  fallbackTitle,
  subtitle,
  visualKind = 'photo',
  bowlColor = '#B86E35',
  bowlAccent = '#E09D60',
  className = 'w-full h-full object-cover',
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
  subtitle?: string;
  visualKind?: 'photo' | 'podi-bowl' | 'snack-bowl';
  bowlColor?: string;
  bowlAccent?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (visualKind === 'podi-bowl' || visualKind === 'snack-bowl') {
    const isSnack = visualKind === 'snack-bowl';
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full relative flex flex-col items-center justify-center bg-gradient-to-br from-[#FBF1DA] via-[#F6E6C4] to-[#EED7A9] p-5 overflow-hidden select-none transition-transform duration-300 ease-out group-hover:scale-105"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#D8BC8B]/45 to-transparent"
        />

        {/* Hand-crafted terracotta bowl with spice podi mound or crispy snack pearls */}
        <svg
          viewBox="0 0 220 150"
          fill="none"
          aria-hidden="true"
          className="w-44 h-30 drop-shadow-[0_10px_14px_rgba(74,37,10,0.18)]"
        >
          {/* Soft table shadow */}
          <ellipse cx="110" cy="134" rx="68" ry="10" fill="#4A250A" fillOpacity="0.14" />

          {/* Spice mound or snack pile */}
          {isSnack ? (
            <g>
              <path
                d="M46 82 C62 42, 158 42, 174 82 Z"
                fill={bowlColor}
              />
              <circle cx="80" cy="68" r="6.5" fill="#FFD35A" />
              <circle cx="96" cy="58" r="7" fill="#FFBE2E" />
              <circle cx="114" cy="54" r="6.5" fill="#FFD86B" />
              <circle cx="131" cy="60" r="7" fill="#F5A61C" />
              <circle cx="146" cy="70" r="6.5" fill="#FFD35A" />
              <circle cx="90" cy="74" r="6" fill={bowlAccent} />
              <circle cx="110" cy="70" r="6.5" fill="#FFE082" />
              <circle cx="128" cy="75" r="6" fill={bowlAccent} />
              <ellipse cx="104" cy="62" rx="7" ry="3.5" transform="rotate(-22 104 62)" fill="#4D7A38" />
              <ellipse cx="136" cy="68" rx="6" ry="3" transform="rotate(18 136 68)" fill="#4D7A38" />
            </g>
          ) : (
            <g>
              <path
                d="M45 84 C65 34, 155 34, 175 84 Z"
                fill={bowlColor}
              />
              <path
                d="M62 78 C80 46, 140 46, 158 78 Z"
                fill={bowlAccent}
                fillOpacity="0.45"
              />
              {/* Subtle spice grain texture */}
              <circle cx="92" cy="62" r="2.2" fill="#FFF9E6" fillOpacity="0.45" />
              <circle cx="112" cy="52" r="2.5" fill="#4A250A" fillOpacity="0.25" />
              <circle cx="126" cy="64" r="2.2" fill="#FFF9E6" fillOpacity="0.4" />
              <circle cx="104" cy="70" r="2" fill="#4A250A" fillOpacity="0.25" />
              <circle cx="136" cy="72" r="2.2" fill="#FFF9E6" fillOpacity="0.35" />
              {/* Brass spoon handle resting */}
              <path
                d="M140 60 L190 36"
                stroke="#B8893E"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d="M140 60 L190 36"
                stroke="#E4BE74"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Glazed terracotta bowl */}
          <path
            d="M36 80 H184 C180 116, 154 132, 110 132 C66 132, 40 116, 36 80 Z"
            fill="#8D3B1B"
          />
          <path
            d="M36 80 H184 C184 86, 152 91, 110 91 C68 91, 36 86, 36 80 Z"
            fill="#A94E29"
          />
          {/* Decorative folk wave motif on bowl */}
          <path
            d="M52 103 Q64 96 76 103 T100 103 T124 103 T148 103 T168 103"
            stroke="#F5D59E"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
        </svg>

        <div className="relative z-10 text-center mt-1">
          <p className="font-display font-bold text-[#4A250A] text-sm tracking-tight">
            {fallbackTitle}
          </p>
          {subtitle && (
            <p className="text-xs font-medium text-[#7C4F2C] mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF3D1] via-[#FBE9BF] to-[#F6DDB0] p-6 text-center">
        <FlavorSplash className="w-12 h-9 mb-2" />
        <span className="font-display font-semibold text-[#4A250A] text-base">
          {fallbackTitle}
        </span>
        <span className="text-xs text-[#7C4F2C] mt-1">
          Small-Batch Artisanal Jar
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
