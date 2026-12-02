import React from 'react';
import { SOCIAL_CHANNELS } from '../data/projects';

interface IconProps {
  className?: string;
}

export const YoutubeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export const FacebookIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

interface SocialIconDockProps {
  isAr: boolean;
  size?: 'sm' | 'md' | 'lg';
  showCaptions?: boolean;
  align?: 'start' | 'center';
}

export const SocialIconDock: React.FC<SocialIconDockProps> = ({
  isAr,
  size = 'md',
  showCaptions = false,
  align = 'start'
}) => {
  const sizeClasses = {
    sm: 'w-9 h-9 rounded-xl',
    md: 'w-11 h-11 rounded-2xl',
    lg: 'w-12 h-12 sm:w-13 sm:h-13 rounded-2xl'
  }[size];

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }[size];

  const items = [
    {
      key: 'youtube',
      url: SOCIAL_CHANNELS.youtube.url,
      label: isAr ? 'يوتيوب' : 'YouTube',
      caption: isAr ? 'شروحات السيستم والمنصات' : 'System Walkthroughs',
      title: isAr ? `${SOCIAL_CHANNELS.youtube.nameAr} — ${SOCIAL_CHANNELS.youtube.descAr}` : `${SOCIAL_CHANNELS.youtube.nameEn} — ${SOCIAL_CHANNELS.youtube.descEn}`,
      icon: <YoutubeIcon className={iconSizes} />,
      baseClass:
        'bg-[#131824] border border-red-500/30 text-[#FF3B3B] hover:text-white hover:bg-gradient-to-br hover:from-[#FF0000] hover:to-[#B91C1C] hover:border-red-400 hover:shadow-[0_10px_25px_rgba(239,68,68,0.45)]'
    },
    {
      key: 'instagram',
      url: SOCIAL_CHANNELS.instagram.url,
      label: isAr ? 'إنستجرام' : 'Instagram',
      caption: isAr ? 'الموقع والمتاجر والأعمال' : 'Stores & Showcase',
      title: isAr ? `${SOCIAL_CHANNELS.instagram.nameAr} — ${SOCIAL_CHANNELS.instagram.descAr}` : `${SOCIAL_CHANNELS.instagram.nameEn} — ${SOCIAL_CHANNELS.instagram.descEn}`,
      icon: <InstagramIcon className={iconSizes} />,
      baseClass:
        'bg-[#131824] border border-pink-500/30 text-[#F472B6] hover:text-white hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-pink-400 hover:shadow-[0_10px_25px_rgba(221,42,123,0.45)]'
    },
    {
      key: 'facebook',
      url: SOCIAL_CHANNELS.facebook.url,
      label: isAr ? 'فيسبوك' : 'Facebook',
      caption: isAr ? 'الصفحة الرسمية والتواصل' : 'Official Updates',
      title: isAr ? `${SOCIAL_CHANNELS.facebook.nameAr} — ${SOCIAL_CHANNELS.facebook.descAr}` : `${SOCIAL_CHANNELS.facebook.nameEn} — ${SOCIAL_CHANNELS.facebook.descEn}`,
      icon: <FacebookIcon className={iconSizes} />,
      baseClass:
        'bg-[#131824] border border-blue-500/30 text-[#3B82F6] hover:text-white hover:bg-gradient-to-br hover:from-[#1877F2] hover:to-[#1D4ED8] hover:border-blue-400 hover:shadow-[0_10px_25px_rgba(24,119,242,0.45)]'
    }
  ];

  return (
    <div
      className={`flex flex-wrap items-center gap-3.5 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      }`}
    >
      {items.map((item) => (
        <a
          key={item.key}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          title={item.title}
          aria-label={item.title}
          className="group flex flex-col items-center gap-1.5 focus:outline-none"
        >
          <span
            className={`${sizeClasses} ${item.baseClass} flex items-center justify-center shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105`}
          >
            {item.icon}
          </span>
          {showCaptions && (
            <span className="text-[11px] font-bold text-slate-300 group-hover:text-amber-300 transition-colors whitespace-nowrap">
              {item.label}
            </span>
          )}
        </a>
      ))}
    </div>
  );
};
