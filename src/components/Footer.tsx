import React from 'react';
import { MessageCircle, MapPin, ExternalLink, Phone } from 'lucide-react';
import { TEAM_CONTACTS } from '../data/projects';
import { SocialIconDock } from './SocialIcons';

interface FooterProps {
  lang: 'ar' | 'en';
  onNavigate: (tab: string, anchor?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const isAr = lang === 'ar';

  const serviceLinks = [
    { tab: 'ecommerce-store', ar: 'المتاجر الإلكترونية المخصصة', en: 'Custom E-Commerce Store' },
    { tab: 'corporate-website', ar: 'مواقع الشركات التعريفية', en: 'Corporate Websites' },
    { tab: 'shipping-system', ar: 'نظام إدارة الشحن', en: 'Shipping System' },
    { tab: 'whatsapp-ai-employee', ar: 'موظف الذكاء الاصطناعي', en: 'WhatsApp AI Employee' },
    { tab: 'mobile-retail-apps', ar: 'تطبيقات الموبايل وPOS', en: 'Mobile Apps & POS' },
    { tab: 'n8n-automation', ar: 'أتمتة العمليات n8n', en: 'n8n Automation' },
    { tab: 'other-services', ar: 'جميع الأنظمة والخدمات', en: 'All Systems & Services', highlight: true },
    { tab: 'partner-program', ar: 'برنامج شركاء المبيعات', en: 'Sales Partner Program' },
    { tab: 'privacy', ar: 'سياسة الخصوصية والأمان', en: 'Privacy Policy' },
    { tab: 'terms', ar: 'الشروط والأحكام', en: 'Terms of Service' }
  ];

  const livePortfolioLinks = [
    { url: 'https://larose.salah-logistics.uk/', ar: 'متجر لاروز (Larose)', en: 'Larose Live Store' },
    { url: 'https://kuwait-delivery-website.codix.uk/', ar: 'الشركة الكويتية للتوصيل', en: 'Kuwait Delivery Co.' },
    { url: 'https://jodimini-demo.codix.uk/', ar: 'متجر جودي ميني (JodiMini)', en: 'JodiMini Kids Store' },
    { url: 'https://voltedge-store.salah-logistics.uk/', ar: 'معرض VoltEdge للأثاث', en: 'VoltEdge Furniture' },
    { url: 'http://voltedge-fashion.codix.uk/', ar: 'متجر VoltEdge Fashion', en: 'VoltEdge Fashion' },
    { url: 'http://voltedge-atelier.codix.uk/', ar: 'فولت إيدج أتيليه (Atelier)', en: 'VoltEdge Atelier' },
    { url: 'https://alkemma.codix.uk/', ar: 'شركة القمة للديكور', en: 'Al Kemma Decor' },
    { url: 'https://egypt-builders.codix.uk/', ar: 'إيجيبت بيلدرز للمقاولات', en: 'Egypt Builders' },
    { url: 'https://alayyash.codix.uk/', ar: 'عياش للمقاولات (السعودية)', en: 'AYASH Contracting (KSA)' },
    { url: 'https://clean-almithalia.salah-logistics.uk/', ar: 'كلين المثالية (السعودية)', en: 'Clean Al-Mithalia (KSA)' },
    { url: 'http://nabd-clinic.codix.uk/', ar: 'مركز نبض للرعاية الطبية', en: 'Nabd Medical Clinics' },
    { url: 'https://voltedge-sports.codix.uk/', ar: 'متجر VoltEdge Sports', en: 'VoltEdge Sports' }
  ];

  return (
    <footer className="relative bg-[#05070B] border-t border-amber-500/20 text-slate-400 text-sm overflow-hidden z-10">
      {/* Decorative top ambient glow line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Balanced 12-Column Executive Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-10">
          
          {/* Column 1 (4 cols): Brand Identity, Location & Sleek Social Icons */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full p-0.5 flex items-center justify-center shadow-[0_0_18px_rgba(245,158,11,0.25)] shrink-0">
                <img
                  src="/webstack-circle-full.png"
                  alt="WebStack Circular Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <div dir="ltr" className="font-extrabold text-xl tracking-tight flex items-center gap-1">
                  <span className="font-sans text-white font-black">Web</span>
                  <span className="font-sans text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 font-black">Stack</span>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.9)] ml-0.5" />
                </div>
                <span className="text-[11px] text-amber-300 font-mono">
                  {isAr ? 'حلول البرمجيات والمتاجر المخصصة' : 'Custom Software & E-Commerce'}
                </span>
              </div>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {isAr
                ? 'شركة WebStack للحلول البرمجية: نبني لك متجرك الإلكتروني وموقع شركتك وأنظمتك مخصصة 100% من الصفر بدون قوالب جاهزة، مع ملكية تامة للكود و0% عمولات على مبيعاتك.'
                : 'WebStack Software Solutions: We build your custom e-commerce store, corporate website, and enterprise software from scratch with 100% code ownership and 0% sales commission.'}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{isAr ? 'كل عميل له نظامه الخاص' : 'Every client has their own dedicated system'}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{isAr ? 'القاهرة، مصر' : 'Cairo, Egypt'}</span>
              </div>
            </div>

            {/* Luxury Social Icon Dock */}
            <div className="pt-2 border-t border-slate-800/80">
              <div className="text-[11px] font-bold text-slate-400 mb-3">
                {isAr ? 'تواصل معنا وتابع شروحاتنا وأعمالنا:' : 'Connect & Follow Our Walkthroughs:'}
              </div>
              <SocialIconDock isAr={isAr} size="md" showCaptions={true} align="start" />
            </div>
          </div>

          {/* Column 2 (4 cols): Balanced 2-Subcolumn Links (Services + Live Work) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            {/* Sub-col A: Services & Pages */}
            <div>
              <h4 className="text-white font-bold text-xs sm:text-sm mb-4 font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                <span>{isAr ? 'الخدمات والأنظمة' : 'Services & Pages'}</span>
              </h4>
              <ul className="space-y-2.5 text-xs">
                {serviceLinks.map((item) => (
                  <li key={item.tab}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.tab)}
                      className={`text-start cursor-pointer transition-colors leading-snug ${
                        item.highlight
                          ? 'text-amber-300 hover:text-amber-200 font-bold'
                          : 'text-slate-300 hover:text-amber-300'
                      }`}
                    >
                      {isAr ? item.ar : item.en}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sub-col B: Live Projects */}
            <div>
              <h4 className="text-white font-bold text-xs sm:text-sm mb-4 font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0" />
                <span>{isAr ? 'سابقة الأعمال الحية' : 'Live Portfolio'}</span>
              </h4>
              <ul className="space-y-2.5 text-xs">
                {livePortfolioLinks.map((site) => (
                  <li key={site.url}>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-amber-300 transition-colors inline-flex items-center gap-1.5 leading-snug"
                    >
                      <span className="truncate">{isAr ? site.ar : site.en}</span>
                      <ExternalLink className="w-3 h-3 text-amber-400/80 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3 (4 cols): Compact Direct Team Contact Cards */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-white font-bold text-xs sm:text-sm mb-3 font-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>{isAr ? 'فريق العمل وأرقام التواصل المباشر' : 'Direct Team Contacts'}</span>
            </h4>

            {/* 1. Primary Sales Line */}
            <div className="p-3 rounded-xl bg-slate-900/90 border border-amber-500/35 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="truncate">{isAr ? TEAM_CONTACTS.sales.nameAr : TEAM_CONTACTS.sales.nameEn}</span>
                </div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                  {isAr ? TEAM_CONTACTS.sales.titleAr : TEAM_CONTACTS.sales.titleEn}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={TEAM_CONTACTS.sales.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg bg-gradient-to-r from-[#DC2626] to-[#D97706] hover:from-[#B91C1C] hover:to-[#B45309] text-white font-mono font-bold text-xs transition-transform hover:scale-105 shadow-sm"
                  title={isAr ? 'واتساب المبيعات (الخط الأساسي)' : 'WhatsApp Sales'}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span dir="ltr">01205798302</span>
                </a>
                <a
                  href={TEAM_CONTACTS.sales.telUrl}
                  className="inline-flex items-center justify-center p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 hover:text-white transition-colors"
                  title={isAr ? 'اتصال مباشر' : 'Call'}
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 2. Eng. Mostafa - Lead Software Engineer */}
            <div className="p-3 rounded-xl bg-slate-900/80 border border-cyan-500/30 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span className="truncate">{isAr ? TEAM_CONTACTS.engMostafa.nameAr : TEAM_CONTACTS.engMostafa.nameEn}</span>
                </div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                  {isAr ? TEAM_CONTACTS.engMostafa.titleAr : TEAM_CONTACTS.engMostafa.titleEn}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={TEAM_CONTACTS.engMostafa.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 font-mono font-bold text-xs transition-colors border border-cyan-500/30"
                  title={isAr ? 'واتساب م/ مصطفى' : 'WhatsApp Eng. Mostafa'}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span dir="ltr">01107787049</span>
                </a>
                <a
                  href={TEAM_CONTACTS.engMostafa.telUrl}
                  className="inline-flex items-center justify-center p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 hover:text-white transition-colors"
                  title={isAr ? 'اتصال مباشر' : 'Call'}
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 3. Eng. Ammar - Executive Management */}
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="truncate">{isAr ? TEAM_CONTACTS.engAmmar.nameAr : TEAM_CONTACTS.engAmmar.nameEn}</span>
                </div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                  {isAr ? TEAM_CONTACTS.engAmmar.titleAr : TEAM_CONTACTS.engAmmar.titleEn}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={TEAM_CONTACTS.engAmmar.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-mono font-bold text-xs transition-colors border border-slate-700/60"
                  title={isAr ? 'واتساب م/ عمار' : 'WhatsApp Eng. Ammar'}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span dir="ltr">01555668194</span>
                </a>
                <a
                  href={TEAM_CONTACTS.engAmmar.telUrl}
                  className="inline-flex items-center justify-center p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  title={isAr ? 'اتصال مباشر' : 'Call'}
                >
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} WebStack Software Solutions. {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </div>
          <div className="flex items-center gap-4 font-mono">
            <span>Clean Architecture</span>
            <span>·</span>
            <span>PHP 8+ & MySQL</span>
            <span>·</span>
            <span>0% Commission</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
