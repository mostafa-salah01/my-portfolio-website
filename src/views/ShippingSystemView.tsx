import React, { useState, useEffect } from 'react';
import {
  Truck, ShieldCheck, MessageCircle, ExternalLink, ArrowLeft, ArrowRight,
  AlertTriangle, MapPin, Calculator, Users, LayoutDashboard, Smartphone,
  Store, Map, Wallet, Building2, UserCheck, Package, RotateCcw, CheckCircle2,
  Bot, Clock, Sparkles, FileSpreadsheet, QrCode, ClipboardCheck, Layers,
  Briefcase, Headphones, CreditCard, Lock
} from 'lucide-react';
import { TEAM_CONTACTS, SOCIAL_CHANNELS } from '../data/projects';
import { YoutubeIcon, FacebookIcon, InstagramIcon } from '../components/SocialIcons';
import {
  AmbientBackgroundGlow,
  AlternatingCardReveal,
  TypewriterHeading,
  TypewriterText,
  useScrollIntersection
} from '../components/AnimatedVisuals';

interface ShippingSystemViewProps {
  lang: 'ar' | 'en';
  onNavigate: (tab: string, anchor?: string) => void;
}

interface SystemImageFrameProps {
  filename: string;
  altAr: string;
  altEn: string;
  isAr: boolean;
  eager?: boolean;
  aspectClass?: string;
  containerClass?: string;
  width?: number;
  height?: number;
  fallbackIcon: React.ReactNode;
}

const SystemImageFrame: React.FC<SystemImageFrameProps> = ({
  filename,
  altAr,
  altEn,
  isAr,
  eager = false,
  aspectClass = 'aspect-[16/10]',
  containerClass = 'w-full',
  width = 1280,
  height = 800,
  fallbackIcon
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative ${containerClass} ${aspectClass} rounded-2xl overflow-hidden border border-amber-500/25 bg-[#0B0F19] shadow-[0_20px_50px_rgba(0,0,0,0.65)] group`}
    >
      {!hasError ? (
        <img
          src={`/assets/images/${filename}`}
          alt={isAr ? altAr : altEn}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B0F19] via-[#0F1626] to-[#1A1215]"
          role="img"
          aria-label={isAr ? altAr : altEn}
        >
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3 shadow-inner">
            {fallbackIcon}
          </div>
          <p className="text-sm font-bold text-slate-200 max-w-md leading-relaxed">
            {isAr ? altAr : altEn}
          </p>
          <span className="mt-2 text-[11px] font-mono text-amber-300/80 dir-ltr">
            /assets/images/{filename}
          </span>
        </div>
      )}
    </div>
  );
};

export const ShippingSystemView: React.FC<ShippingSystemViewProps> = ({ lang, onNavigate }) => {
  const isAr = lang === 'ar';

  const [problemsRef, isProblemsVisible] = useScrollIntersection({ threshold: 0.1 });
  const [rolesRef, isRolesVisible] = useScrollIntersection({ threshold: 0.1 });
  const [lifecycleRef, isLifecycleVisible] = useScrollIntersection({ threshold: 0.1 });
  const [plansRef, isPlansVisible] = useScrollIntersection({ threshold: 0.1 });
  const [aiAssistantsRef, isAiAssistantsVisible] = useScrollIntersection({ threshold: 0.1 });

  const systemLiveUrl = 'https://shipping-system.codix.uk/';

  // Reuses the exact primary WhatsApp mechanism from Header.tsx & TEAM_CONTACTS.sales
  const baseWhatsappUrl = TEAM_CONTACTS.sales.whatsappUrl.split('?')[0];
  const shippingInquiryText = isAr
    ? 'أرغب في الحصول على نسخة من نظام إدارة الشحن من WebStack.'
    : 'I would like to get a copy of the WebStack Shipping Management System.';
  const contactTeamUrl = `${baseWhatsappUrl}?text=${encodeURIComponent(shippingInquiryText)}`;

  // SEO & Open Graph + JSON-LD Injection for this dedicated route
  useEffect(() => {
    const prevTitle = document.title;
    const descMeta = document.querySelector('meta[name="description"]');
    const prevDesc = descMeta?.getAttribute('content') || '';

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonicalLink?.getAttribute('href') || '';

    const ogUrlMeta = document.querySelector('meta[property="og:url"]');
    const prevOgUrl = ogUrlMeta?.getAttribute('content') || '';

    const ogTitleMeta = document.querySelector('meta[property="og:title"]');
    const prevOgTitle = ogTitleMeta?.getAttribute('content') || '';

    const ogDescMeta = document.querySelector('meta[property="og:description"]');
    const prevOgDesc = ogDescMeta?.getAttribute('content') || '';

    const ogImageMeta = document.querySelector('meta[property="og:image"]');
    const prevOgImage = ogImageMeta?.getAttribute('content') || '';

    const twitterUrlMeta = document.querySelector('meta[name="twitter:url"]');
    const prevTwitterUrl = twitterUrlMeta?.getAttribute('content') || '';

    const twitterTitleMeta = document.querySelector('meta[name="twitter:title"]');
    const prevTwitterTitle = twitterTitleMeta?.getAttribute('content') || '';

    const twitterDescMeta = document.querySelector('meta[name="twitter:description"]');
    const prevTwitterDesc = twitterDescMeta?.getAttribute('content') || '';

    const twitterImageMeta = document.querySelector('meta[name="twitter:image"]');
    const prevTwitterImage = twitterImageMeta?.getAttribute('content') || '';

    const originDomain = 'https://salah-logistics.uk';
    const pageCanonicalUrl = `${originDomain}/shipping-system`;
    const pageOgImageUrl = `${originDomain}/assets/images/og-share.png`;

    const pageTitle = isAr
      ? 'نظام إدارة الشحن والتوصيل | WebStack'
      : 'Shipping & Delivery Management System | WebStack';

    // Exact 156-char Arabic SEO description containing all required keywords
    const pageDescription = isAr
      ? 'نظام شحن وتوصيل متكامل من WebStack يضم لوحة تحكم للإدارة، بوابة للتاجر والمندوب، تتبع مباشر على الخريطة، محاسبة وعهد دقيقة، وإدارة فروع متعددة لشركات الشحن.'
      : 'Integrated WebStack shipping management system featuring an admin dashboard, courier and merchant portals, live map tracking, accounting and custody, and multi-branch operations.';

    document.title = pageTitle;
    if (descMeta) descMeta.setAttribute('content', pageDescription);
    if (canonicalLink) canonicalLink.setAttribute('href', pageCanonicalUrl);
    if (ogUrlMeta) ogUrlMeta.setAttribute('content', pageCanonicalUrl);
    if (ogTitleMeta) ogTitleMeta.setAttribute('content', pageTitle);
    if (ogDescMeta) ogDescMeta.setAttribute('content', pageDescription);
    if (ogImageMeta) ogImageMeta.setAttribute('content', pageOgImageUrl);
    if (twitterUrlMeta) twitterUrlMeta.setAttribute('content', pageCanonicalUrl);
    if (twitterTitleMeta) twitterTitleMeta.setAttribute('content', pageTitle);
    if (twitterDescMeta) twitterDescMeta.setAttribute('content', pageDescription);
    if (twitterImageMeta) twitterImageMeta.setAttribute('content', pageOgImageUrl);

    // Inject structured JSON-LD for SoftwareApplication
    const scriptId = 'shipping-system-jsonld';
    let jsonLdScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = scriptId;
      jsonLdScript.type = 'application/ld+json';
      document.head.appendChild(jsonLdScript);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: isAr ? 'نظام WebStack لإدارة الشحن والتوصيل' : 'WebStack Shipping & Delivery Management System',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: pageCanonicalUrl,
      image: pageOgImageUrl,
      description: pageDescription,
      provider: {
        '@type': 'Organization',
        name: 'WebStack Software Solutions',
        url: originDomain
      }
    };
    jsonLdScript.textContent = JSON.stringify(structuredData);

    return () => {
      document.title = prevTitle;
      if (descMeta && prevDesc) descMeta.setAttribute('content', prevDesc);
      if (canonicalLink && prevCanonical) canonicalLink.setAttribute('href', prevCanonical);
      if (ogUrlMeta && prevOgUrl) ogUrlMeta.setAttribute('content', prevOgUrl);
      if (ogTitleMeta && prevOgTitle) ogTitleMeta.setAttribute('content', prevOgTitle);
      if (ogDescMeta && prevOgDesc) ogDescMeta.setAttribute('content', prevOgDesc);
      if (ogImageMeta && prevOgImage) ogImageMeta.setAttribute('content', prevOgImage);
      if (twitterUrlMeta && prevTwitterUrl) twitterUrlMeta.setAttribute('content', prevTwitterUrl);
      if (twitterTitleMeta && prevTwitterTitle) twitterTitleMeta.setAttribute('content', prevTwitterTitle);
      if (twitterDescMeta && prevTwitterDesc) twitterDescMeta.setAttribute('content', prevTwitterDesc);
      if (twitterImageMeta && prevTwitterImage) twitterImageMeta.setAttribute('content', prevTwitterImage);
      const existingScript = document.getElementById(scriptId);
      if (existingScript) existingScript.remove();
    };
  }, [isAr]);

  const problems = [
    {
      icon: <Package className="w-6 h-6 text-rose-400" />,
      titleAr: 'ضياع الشحنات وعدم معرفة مكانها',
      titleEn: 'Lost Shipments & Unknown Location',
      descAr: 'فقدان التتبع الدقيق لمسار الشحنة بين المخازن والمناديب يؤدي إلى شكاوى متكررة وخسائر تشغيلية.',
      descEn: 'Losing accurate tracking across warehouses and couriers leads to repeated complaints and operational losses.'
    },
    {
      icon: <Calculator className="w-6 h-6 text-amber-400" />,
      titleAr: 'أخطاء حساب التحصيل وعهد المناديب',
      titleEn: 'Collection & Courier Custody Errors',
      descAr: 'الحسابات اليدوية لمبالغ التحصيل والعهد اليومية تسبب فروقات مالية وتأخرًا في تسويات التجار.',
      descEn: 'Manual calculations of daily collections and courier custody cause financial discrepancies and delayed merchant payouts.'
    },
    {
      icon: <Building2 className="w-6 h-6 text-amber-300" />,
      titleAr: 'صعوبة متابعة الفروع والموظفين',
      titleEn: 'Difficulty Monitoring Branches & Staff',
      descAr: 'غياب فصل البيانات وصلاحيات الفروع يجعل الرقابة المركزية على الأداء اليومي مهمة معقدة.',
      descEn: 'Lack of branch data isolation and clear staff permissions makes centralized daily monitoring complex.'
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-rose-400" />,
      titleAr: 'ضعف التواصل بين التاجر والمندوب والإدارة',
      titleEn: 'Weak Coordination Across Parties',
      descAr: 'كثرة الاتصالات الهاتفية للاستفسار عن حالة كل شحنة تستهلك وقت خدمة العملاء والإدارة.',
      descEn: 'Constant phone calls asking about shipment statuses consume customer service and management hours.'
    }
  ];

  const userRoles = [
    { titleAr: 'مدير النظام', titleEn: 'System Admin', icon: <ShieldCheck className="w-5 h-5 text-amber-400" /> },
    { titleAr: 'مدير الفرع', titleEn: 'Branch Manager', icon: <Building2 className="w-5 h-5 text-amber-400" /> },
    { titleAr: 'مسؤول العمليات', titleEn: 'Operations Officer', icon: <Layers className="w-5 h-5 text-amber-400" /> },
    { titleAr: 'المحاسب', titleEn: 'Accountant', icon: <Calculator className="w-5 h-5 text-amber-400" /> },
    { titleAr: 'خدمة العملاء', titleEn: 'Customer Service', icon: <Headphones className="w-5 h-5 text-amber-400" /> },
    { titleAr: 'المندوب', titleEn: 'Courier', icon: <Truck className="w-5 h-5 text-amber-400" /> },
    { titleAr: 'التاجر', titleEn: 'Merchant', icon: <Store className="w-5 h-5 text-amber-400" /> }
  ];

  const lifecycleStages = [
    { step: '01', titleAr: 'طلب الشحنة', titleEn: 'Shipment Request', isReturn: false },
    { step: '02', titleAr: 'الاستلام من التاجر', titleEn: 'Pickup From Merchant', isReturn: false },
    { step: '03', titleAr: 'المخزن', titleEn: 'Warehouse', isReturn: false },
    { step: '04', titleAr: 'الخروج مع المندوب', titleEn: 'Out With Courier', isReturn: false },
    { step: '05', titleAr: 'التسليم (مع دعم التسليم الجزئي)', titleEn: 'Delivery (Partial Delivery Supported)', isReturn: false },
    { step: '06', titleAr: 'عودة للمخزن (في حال المرتجع)', titleEn: 'Return to Warehouse (If Returned)', isReturn: true },
    { step: '07', titleAr: 'تسليم المرتجع للتاجر', titleEn: 'Return Handover to Merchant', isReturn: true }
  ];

  const aiAssistants = [
    {
      titleAr: 'مساعد المدير',
      titleEn: 'Manager Assistant',
      descAr: 'تنبيهات مبكرة بالمخاطر والشحنات المتأخرة، وتقارير عند الطلب.',
      descEn: 'Early alerts on operational risks and delayed shipments, plus on-demand reports.'
    },
    {
      titleAr: 'مساعد المحاسب',
      titleEn: 'Accountant Assistant',
      descAr: 'حسابات المناديب والمصروفات وتقارير التجار.',
      descEn: 'Courier balances, expenses tracking, and merchant financial reports.'
    },
    {
      titleAr: 'مساعد العمليات',
      titleEn: 'Operations Assistant',
      descAr: 'اقتراح توزيع الشحنات على المناديب بأقل تكلفة، وتنبيهات الصيانة.',
      descEn: 'Cost-optimized shipment dispatch suggestions for couriers and maintenance alerts.'
    },
    {
      titleAr: 'مساعد المندوب',
      titleEn: 'Courier Assistant',
      descAr: 'مهامه وخريطته وتوثيق التسليم من واتساب.',
      descEn: 'Assigned tasks, delivery route map, and delivery confirmation via WhatsApp.'
    },
    {
      titleAr: 'مساعد التاجر',
      titleEn: 'Merchant Assistant',
      descAr: 'تسجيل التجار الجدد ومتابعة حساباتهم.',
      descEn: 'Onboarding new merchants and following up on their account statements.'
    },
    {
      titleAr: 'مساعد المستلم',
      titleEn: 'Recipient Assistant',
      descAr: 'تأكيد العنوان وموقع التسليم قبل خروج الشحنة وإبلاغه بالحالة.',
      descEn: 'Confirming delivery address and location before dispatch and sending status updates.'
    },
    {
      titleAr: 'مساعد خدمة العملاء',
      titleEn: 'Customer Service Assistant',
      descAr: 'استقبال الشكاوى والرد عليها وتصعيدها للإدارة.',
      descEn: 'Receiving complaints, responding promptly, and escalating cases to management.'
    }
  ];

  return (
    <div className="relative z-10 pt-24 sm:pt-28 pb-20">
      <AmbientBackgroundGlow />

      {/* Back Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 mb-6">
        <button
          type="button"
          onClick={() => onNavigate('other-services')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{isAr ? 'العودة إلى الخدمات والأنظمة الأخرى' : 'Back to Other Systems & Services'}</span>
        </button>
      </div>

      {/* ====================================================================
          1) الواجهة الافتتاحية (hero-main.png)
          ==================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 text-start">
            <div className="badge-gold mb-4">
              <Truck className="w-3.5 h-3.5 text-amber-400" />
              <span>{isAr ? 'نظام متكامل للشركات' : 'Integrated Enterprise System'}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.25] mb-5">
              <span className="gold-gradient-text block">
                {isAr
                  ? 'أدر شركة الشحن والتوصيل كلها من نظام واحد'
                  : 'Manage Your Entire Shipping & Delivery Company From One System'}
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed mb-6">
              {isAr
                ? 'نظام WebStack لإدارة الشحن: لوحة تحكم للإدارة، وبوابة للمندوب، وبوابة للتاجر، وتتبع مباشر على الخريطة، وحسابات وعهد وتسويات، وإدارة فروع. مبني من الصفر بالكامل ليناسب طريقة عملك.'
                : 'WebStack Shipping Management System: Admin control panel, courier portal, merchant portal, live map tracking, accounting, custody & settlements, and branch management. Built completely from scratch to fit your workflow.'}
            </p>

            {/* Three key concise metrics */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-7">
              <div className="p-3 rounded-xl bg-slate-900/75 border border-amber-500/20 text-center sm:text-start">
                <div className="text-amber-300 font-extrabold text-xs sm:text-sm font-mono tabular-nums">
                  {isAr ? '7 أدوار وظيفية' : '7 User Roles'}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/75 border border-amber-500/20 text-center sm:text-start">
                <div className="text-amber-300 font-extrabold text-xs sm:text-sm font-mono tabular-nums">
                  {isAr ? '24 صلاحية قابلة للتخصيص' : '24 Custom Permissions'}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/75 border border-amber-500/20 text-center sm:text-start">
                <div className="text-amber-300 font-extrabold text-xs sm:text-sm font-mono tabular-nums">
                  {isAr ? '14 حالة لتتبع كل شحنة' : '14 Shipment Statuses'}
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={contactTeamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#DC2626] to-[#D97706] text-white font-extrabold text-sm sm:text-base shadow-[0_10px_30px_rgba(220,38,38,0.4)] ring-1 ring-amber-400/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>{isAr ? 'تواصل مع فريقنا' : 'Contact Our Team'}</span>
              </a>

              <a
                href={systemLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-amber-300 font-bold text-sm sm:text-base border border-amber-500/35 hover:border-amber-400 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:scale-[1.02]"
              >
                <span>{isAr ? 'ادخل على النظام' : 'Enter the System'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>

            <p className="text-xs text-slate-400 mt-4 leading-relaxed">
              {isAr
                ? 'للحصول على نسخة مخصصة لشركتك، تواصل مع فريق الدعم من خلال الموقع.'
                : 'To get a customized copy for your company, contact our support team through the website.'}
            </p>
          </div>

          <div className="lg:col-span-6">
            <SystemImageFrame
              filename="hero-main.png"
              altAr="الواجهة الرئيسية لنظام WebStack لإدارة الشحن والتوصيل للشركات"
              altEn="Main interface of the WebStack Enterprise Shipping & Delivery Management System"
              isAr={isAr}
              eager={true}
              width={2752}
              height={1536}
              aspectClass="aspect-[16/9]"
              fallbackIcon={<Truck className="w-7 h-7" />}
            />
          </div>
        </div>
      </section>

      {/* ====================================================================
          2) من نحن (قصير)
          ==================================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="card-luxury p-6 sm:p-8 text-center">
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl mx-auto">
            {isAr
              ? 'WebStack شركة حلول برمجية تبني أنظمة مخصصة من الصفر بدون قوالب جاهزة. هذا النظام هو واحد من أنظمتنا المتكاملة التي نبنيها للشركات، وكل نسخة منه تُجهَّز لتناسب طبيعة عمل العميل.'
              : 'WebStack is a software solutions company that builds custom systems from scratch without ready-made templates. This system is one of our integrated systems built for enterprises, and every copy is tailored to fit the client’s exact business workflow.'}
          </p>
        </div>
      </section>

      {/* ====================================================================
          3) المشاكل التي يحلها النظام (4 بطاقات بأيقونات)
          ==================================================================== */}
      <section ref={problemsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 section-lazy-contain">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <TypewriterHeading
            as="h2"
            text={isAr ? 'المشاكل التشغيلية التي يعالجها النظام' : 'Operational Challenges Solved by the System'}
            startTrigger={isProblemsVisible}
            className="text-2xl sm:text-3xl font-extrabold text-white mb-2"
            speed={28}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((item, idx) => (
            <AlternatingCardReveal
              key={idx}
              index={idx}
              isParentVisible={isProblemsVisible}
              staggerDelayMs={100}
            >
              <div className="card-luxury p-6 h-full flex flex-col gap-3">
                <div className="w-11 h-11 rounded-xl bg-slate-900 border border-amber-500/25 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-white leading-snug">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {isAr ? item.descAr : item.descEn}
                </p>
              </div>
            </AlternatingCardReveal>
          ))}
        </div>
      </section>

      {/* ====================================================================
          4) لوحة التحكم (admin-dashboard.png)
          ==================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 section-lazy-contain">
        <div className="card-luxury p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <SystemImageFrame
                filename="admin-dashboard.png"
                altAr="لوحة تحكم الإدارة في نظام WebStack للشحن لعرض الإحصائيات وإدارة الشحنات والتقارير"
                altEn="WebStack Shipping Admin Dashboard showing live statistics, shipments, and reports"
                isAr={isAr}
                width={2624}
                height={1632}
                aspectClass="aspect-[16/10]"
                fallbackIcon={<LayoutDashboard className="w-7 h-7" />}
              />
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="badge-gold">
                <LayoutDashboard className="w-3.5 h-3.5 text-amber-400" />
                <span>{isAr ? 'لوحة التحكم المركزية' : 'Central Admin Panel'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isAr ? 'لوحة تحكم تعطيك الصورة الكاملة' : 'A Control Panel That Gives You the Complete Picture'}
              </h2>

              <ul className="space-y-3 text-sm sm:text-base text-slate-200">
                {[
                  {
                    ar: 'إحصائيات الشحنات والحالات لحظيًا',
                    en: 'Real-time shipment statistics and statuses'
                  },
                  {
                    ar: 'قوائم الشحنات مع بحث وفلاتر وطباعة بوالص بباركود',
                    en: 'Shipment lists with search, filters, and barcode waybill printing'
                  },
                  {
                    ar: 'إدارة التجار والمناديب والموظفين',
                    en: 'Full management of merchants, couriers, and employees'
                  },
                  {
                    ar: 'تقارير وسجل مراجعة لكل عملية',
                    en: 'Comprehensive reports and an audit log for every operation'
                  },
                  {
                    ar: 'استيراد الشحنات من ملف Excel',
                    en: 'Bulk shipment import from Excel spreadsheets'
                  }
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <span>{isAr ? pt.ar : pt.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5) بوابة المندوب (courier-app.png)
          ==================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 section-lazy-contain">
        <div className="card-luxury p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="badge-red">
                <Smartphone className="w-3.5 h-3.5 text-rose-300" />
                <span>{isAr ? 'بوابة المندوب' : 'Courier Portal'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isAr ? 'المندوب يعمل من هاتفه بسهولة' : 'Couriers Work Effortlessly From Their Phones'}
              </h2>

              <ul className="space-y-3 text-sm sm:text-base text-slate-200">
                {[
                  { ar: 'عرض الشحنات المسندة', en: 'View assigned shipments clearly' },
                  { ar: 'خريطة التوصيل', en: 'Interactive delivery route map' },
                  {
                    ar: 'تحديث حالة الشحنة (تسليم، تأجيل، مرتجع)',
                    en: 'Update shipment status (delivered, postponed, returned)'
                  },
                  {
                    ar: 'استلام الشحنات من التاجر بالمسح بالباركود (QR)',
                    en: 'Receive shipments from merchants via QR barcode scanning'
                  },
                  {
                    ar: 'متابعة العهدة والعمولات',
                    en: 'Track financial custody and earned commissions'
                  }
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <span>{isAr ? pt.ar : pt.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <SystemImageFrame
                filename="courier-app.png"
                altAr="بوابة المندوب على الموبايل لعرض الشحنات وخريطة التوصيل ومسح QR ومتابعة العهدة"
                altEn="Mobile courier portal showing assigned deliveries, map, QR pickup scanning, and custody"
                isAr={isAr}
                width={1856}
                height={2304}
                aspectClass="aspect-[4/5]"
                containerClass="w-full max-w-sm mx-auto"
                fallbackIcon={<QrCode className="w-7 h-7" />}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6) بوابة التاجر (merchant-portal.png)
          ==================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 section-lazy-contain">
        <div className="card-luxury p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <SystemImageFrame
                filename="merchant-portal.png"
                altAr="بوابة التاجر لإضافة الشحنات يدويًا أو عبر Excel ومتابعة الخط الزمني والفواتير"
                altEn="Merchant portal for adding shipments manually or via Excel and viewing timelines and invoices"
                isAr={isAr}
                width={2624}
                height={1632}
                aspectClass="aspect-[16/10]"
                fallbackIcon={<FileSpreadsheet className="w-7 h-7" />}
              />
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="badge-gold">
                <Store className="w-3.5 h-3.5 text-amber-400" />
                <span>{isAr ? 'بوابة التاجر' : 'Merchant Portal'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isAr ? 'التاجر يتابع شحناته بنفسه' : 'Merchants Track Their Shipments Independently'}
              </h2>

              <ul className="space-y-3 text-sm sm:text-base text-slate-200">
                {[
                  {
                    ar: 'إضافة الشحنات يدويًا أو برفع ملف Excel',
                    en: 'Create shipments manually or via bulk Excel upload'
                  },
                  {
                    ar: 'تتبع الشحنة بخط زمني واضح',
                    en: 'Follow every shipment through a clear status timeline'
                  },
                  {
                    ar: 'الفواتير وكشف الحساب',
                    en: 'Access invoices and full financial account statements'
                  },
                  {
                    ar: 'لا حاجة للاتصال بالإدارة لكل استفسار',
                    en: 'No need to call management for routine shipment inquiries'
                  }
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <span>{isAr ? pt.ar : pt.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          7) التتبع المباشر (live-tracking-map.png)
          ==================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 section-lazy-contain">
        <div className="card-luxury p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="badge-gold">
                <Map className="w-3.5 h-3.5 text-amber-400" />
                <span>{isAr ? 'الخريطة والتتبع المباشر' : 'Live Map Tracking'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isAr ? 'تتبع المناديب والشحنات على الخريطة' : 'Track Couriers and Shipments Live on the Map'}
              </h2>

              <ul className="space-y-3 text-sm sm:text-base text-slate-200">
                {[
                  { ar: 'مواقع المناديب لحظيًا', en: 'Real-time live GPS locations of couriers' },
                  { ar: 'خريطة شاملة لجميع الفروع', en: 'Unified map overview across all company branches' },
                  {
                    ar: 'تحديد إحداثيات العناوين تلقائيًا',
                    en: 'Automatic address geocoding and coordinate detection'
                  }
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <span>{isAr ? pt.ar : pt.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <SystemImageFrame
                filename="live-tracking-map.png"
                altAr="خريطة التتبع المباشر لمواقع المناديب والشحنات وإحداثيات العناوين لجميع الفروع"
                altEn="Live tracking map displaying courier positions, shipments, and address coordinates across branches"
                isAr={isAr}
                width={2752}
                height={1536}
                aspectClass="aspect-[16/9]"
                fallbackIcon={<MapPin className="w-7 h-7" />}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          8) العهد والمحاسبة (accounting-custody.png)
          ==================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 section-lazy-contain">
        <div className="card-luxury p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <SystemImageFrame
                filename="accounting-custody.png"
                altAr="وحدة العهد والمحاسبة المتكاملة لإدارة الخزينة وتحصيل المناديب وتسوية التجار والقيود"
                altEn="Integrated accounting and custody module managing treasury, courier collection, merchant settlements, and ledger statements"
                isAr={isAr}
                width={2400}
                height={1792}
                aspectClass="aspect-[4/3]"
                fallbackIcon={<Wallet className="w-7 h-7" />}
              />
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="badge-red">
                <Calculator className="w-3.5 h-3.5 text-rose-300" />
                <span>{isAr ? 'العهد والمحاسبة' : 'Accounting & Custody'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isAr ? 'حسابات دقيقة وعهد تحت السيطرة' : 'Accurate Accounting and Custody Under Control'}
              </h2>

              <ul className="space-y-3 text-sm sm:text-base text-slate-200">
                {[
                  {
                    ar: 'الخزينة وحركات التوريد والصرف',
                    en: 'Treasury tracking with cash inflows and disbursements'
                  },
                  { ar: 'تحصيل عهدة المناديب', en: 'Courier cash custody collection and settlement' },
                  { ar: 'تسوية حسابات التجار', en: 'Automated merchant account settlements' },
                  { ar: 'فواتير', en: 'Structured billing and invoices management' },
                  {
                    ar: 'نظام محاسبي بقيود يومية وميزان مراجعة وقائمة دخل وميزانية',
                    en: 'Full accounting engine with journal entries, trial balance, income statement, and balance sheet'
                  }
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <span>{isAr ? pt.ar : pt.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          9) إدارة الفروع (multi-branch.png)
          ==================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 section-lazy-contain">
        <div className="card-luxury p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="badge-gold">
                <Building2 className="w-3.5 h-3.5 text-amber-400" />
                <span>{isAr ? 'إدارة الفروع المتعددة' : 'Multi-Branch Architecture'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {isAr
                  ? 'افتح أكثر من فرع وكل فرع بياناته منفصلة'
                  : 'Open Multiple Branches With Isolated Branch Data'}
              </h2>

              <ul className="space-y-3 text-sm sm:text-base text-slate-200">
                {[
                  {
                    ar: 'الفرع الرئيسي يرى كل الفروع',
                    en: 'Headquarter branch monitors operations across all branches'
                  },
                  {
                    ar: 'الفرع الفرعي يرى بياناته فقط',
                    en: 'Each sub-branch accesses only its own operational data'
                  },
                  {
                    ar: 'صلاحيات مدير الفرع',
                    en: 'Dedicated permissions tailored for each branch manager'
                  }
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <span>{isAr ? pt.ar : pt.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <SystemImageFrame
                filename="multi-branch.png"
                altAr="نظام الفروع المتعددة لعزل بيانات كل فرع ومنح الفرع الرئيسي رؤية شاملة"
                altEn="Multi-branch management view isolating branch data while giving headquarters full oversight"
                isAr={isAr}
                width={2752}
                height={1536}
                aspectClass="aspect-[16/9]"
                fallbackIcon={<Building2 className="w-7 h-7" />}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          10) الأدوار والصلاحيات
          ==================================================================== */}
      <section ref={rolesRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 section-lazy-contain">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="badge-gold mb-3">
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span>{isAr ? 'حوكمة الوصول والصلاحيات' : 'Role-Based Access Control'}</span>
          </div>
          <TypewriterHeading
            as="h2"
            text={isAr ? 'الأدوار والصلاحيات الوظيفية' : 'User Roles & Permissions'}
            startTrigger={isRolesVisible}
            className="text-2xl sm:text-3xl font-extrabold text-white mb-3"
            speed={28}
          />
          <p className="text-sm sm:text-base text-amber-300 font-bold">
            {isAr
              ? '24 صلاحية يمكن تفعيلها أو إيقافها لكل دور'
              : '24 permissions that can be enabled or disabled for each role'}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {userRoles.map((role, idx) => (
            <AlternatingCardReveal
              key={idx}
              index={idx}
              isParentVisible={isRolesVisible}
              staggerDelayMs={70}
            >
              <div className="card-luxury p-5 text-center h-full flex flex-col items-center justify-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-slate-900 border border-amber-500/25 flex items-center justify-center">
                  {role.icon}
                </div>
                <h3 className="text-sm font-bold text-white">
                  {isAr ? role.titleAr : role.titleEn}
                </h3>
              </div>
            </AlternatingCardReveal>
          ))}
        </div>
      </section>

      {/* ====================================================================
          11) رحلة الشحنة (shipment-lifecycle.png)
          ==================================================================== */}
      <section ref={lifecycleRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 section-lazy-contain">
        <div className="card-luxury p-6 sm:p-10">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="badge-gold mb-3">
              <ClipboardCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>{isAr ? 'دورة حياة الشحنة الكاملة' : 'Complete Shipment Lifecycle'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              {isAr ? 'من الاستلام إلى التسليم أو المرتجع' : 'From Pickup to Delivery or Return'}
            </h2>
            <p className="text-xs sm:text-sm text-amber-300 font-semibold">
              {isAr
                ? '14 حالة لتتبع كل شحنة بدقة · مع دعم التسليم الجزئي'
                : '14 precise shipment tracking statuses · with full partial delivery support'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              {lifecycleStages.map((stage, idx) => (
                <AlternatingCardReveal
                  key={stage.step}
                  index={idx}
                  isParentVisible={isLifecycleVisible}
                  staggerDelayMs={70}
                >
                  <div
                    className={`p-3.5 rounded-xl border flex items-center gap-3.5 transition-colors ${
                      stage.isReturn
                        ? 'bg-rose-950/20 border-rose-500/30'
                        : 'bg-slate-900/80 border-amber-500/20'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                        stage.isReturn
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {stage.isReturn ? <RotateCcw className="w-4 h-4" /> : stage.step}
                    </span>
                    <span className="text-sm font-bold text-slate-100">
                      {isAr ? stage.titleAr : stage.titleEn}
                    </span>
                  </div>
                </AlternatingCardReveal>
              ))}
            </div>

            <div className="lg:col-span-7">
              <SystemImageFrame
                filename="shipment-lifecycle.png"
                altAr="مخطط رحلة الشحنة من الاستلام من التاجر والمخزن وحتى التسليم أو المرتجع والتسليم الجزئي"
                altEn="Shipment lifecycle diagram from merchant pickup and warehouse to delivery, partial delivery, or return"
                isAr={isAr}
                width={3168}
                height={1344}
                aspectClass="aspect-[21/9]"
                fallbackIcon={<Truck className="w-7 h-7" />}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          12) طرق الحصول على النظام (بدون أي أسعار نهائيًا)
          ==================================================================== */}
      <section ref={plansRef} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 section-lazy-contain">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <TypewriterHeading
            as="h2"
            text={isAr ? 'طرق الحصول على النظام' : 'Ways to Acquire the System'}
            startTrigger={isPlansVisible}
            className="text-2xl sm:text-3xl font-extrabold text-white mb-2"
            speed={28}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <AlternatingCardReveal index={0} isParentVisible={isPlansVisible} staggerDelayMs={100}>
            <div className="card-luxury p-7 h-full flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black text-white">
                  {isAr ? 'اشتراك شهري' : 'Monthly Subscription'}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {isAr ? 'ابدأ باستخدام النظام باشتراك شهري.' : 'Start using the system with a monthly subscription.'}
                </p>
              </div>
            </div>
          </AlternatingCardReveal>

          <AlternatingCardReveal index={1} isParentVisible={isPlansVisible} staggerDelayMs={100}>
            <div className="card-peach p-7 h-full flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-300">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-black text-white">
                  {isAr ? 'نسخة مخصصة لشركتك (تمليك)' : 'Dedicated Company Copy (Licensed Ownership)'}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {isAr
                    ? 'احصل على نسخة مخصصة من النظام تعمل عليها شركتك.'
                    : 'Get a dedicated copy of the system tailored for your company.'}
                </p>
              </div>
            </div>
          </AlternatingCardReveal>
        </div>

        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <p className="text-xs text-slate-400 leading-relaxed">
            {isAr
              ? 'النسخة مخصصة للاستخدام الداخلي لشركتك، ولا تشمل الكود المصدري ولا حق إعادة بيع النظام.'
              : 'The copy is dedicated to your company’s internal use only and does not include the source code or the right to resell the system.'}
          </p>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            {isAr
              ? 'للحصول على النسخة، تواصل مع فريق الدعم أو خدمة العملاء من خلال الموقع.'
              : 'To obtain your copy, contact our support or customer service team through the website.'}
          </p>
          <div className="pt-2">
            <a
              href={contactTeamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#DC2626] to-[#D97706] text-white font-extrabold text-sm sm:text-base shadow-[0_10px_30px_rgba(220,38,38,0.35)] hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>{isAr ? 'تواصل مع فريقنا' : 'Contact Our Team'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ====================================================================
          13) قسم "قريبًا": وكلاء ذكاء اصطناعي عبر واتساب
          ==================================================================== */}
      <section ref={aiAssistantsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 section-lazy-contain">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="badge-peach mb-4">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span>{isAr ? 'قريبًا' : 'Coming Soon'}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white mb-4">
            {isAr ? 'مساعدون أذكياء يعملون عبر واتساب' : 'Smart Assistants Working Over WhatsApp'}
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {isAr
              ? 'نعمل على إضافة مساعدين آليين يعملون داخل واتساب ومرتبطين بنظامك مباشرة، ليختصروا وقت فريقك ويعطوك السيطرة من هاتفك.'
              : 'We are working on adding automated assistants that operate inside WhatsApp and connect directly to your system, saving your team’s time and giving you control from your phone.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {aiAssistants.map((assistant, idx) => (
            <AlternatingCardReveal
              key={idx}
              index={idx}
              isParentVisible={isAiAssistantsVisible}
              staggerDelayMs={80}
            >
              <div className="card-luxury p-5 h-full flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-900 border border-amber-500/25 flex items-center justify-center text-amber-400 shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <span className="badge-gold text-[11px] py-0.5 px-2.5">
                      {isAr ? 'قريبًا' : 'Coming Soon'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1.5">
                    {isAr ? assistant.titleAr : assistant.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {isAr ? assistant.descAr : assistant.descEn}
                  </p>
                </div>
              </div>
            </AlternatingCardReveal>
          ))}
        </div>

        <p className="text-center text-xs text-slate-400">
          {isAr
            ? 'المساعدون آليون ويعملون بصلاحيات محددة لكل دور.'
            : 'The assistants are automated and operate within role-specific permissions.'}
        </p>
      </section>

      {/* ====================================================================
          14) تواصل معنا (دعوة أخيرة)
          ==================================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 section-lazy-contain">
        <div className="rounded-3xl bg-[#0B0F19] border border-amber-500/30 p-8 sm:p-12 text-center shadow-2xl">
          <div className="badge-gold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>WebStack Shipping System</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white mb-6">
            <span className="gold-gradient-text">
              {isAr ? 'جاهز تشوف النظام على الطبيعة؟' : 'Ready to See the System in Action?'}
            </span>
          </h2>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 mb-5">
            <a
              href={contactTeamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#DC2626] to-[#D97706] text-white font-extrabold text-sm sm:text-base shadow-[0_10px_30px_rgba(220,38,38,0.4)] hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>{isAr ? 'تواصل مع فريقنا' : 'Contact Our Team'}</span>
            </a>

            <a
              href={systemLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-sm sm:text-base border border-amber-500/35 hover:border-amber-400 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:scale-[1.03]"
            >
              <span>{isAr ? 'ادخل على النظام' : 'Enter the System'}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>

          <p className="text-xs sm:text-sm text-slate-400">
            {isAr
              ? 'للحصول على نسخة مخصصة لشركتك، تواصل مع فريق الدعم من خلال الموقع.'
              : 'To get a customized copy for your company, contact our support team through the website.'}
          </p>

          <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={SOCIAL_CHANNELS.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-red-600/15 border border-red-500/30 hover:border-red-400/60 text-xs font-bold text-red-300 hover:text-white transition-colors"
            >
              <YoutubeIcon className="w-4 h-4 text-red-400" />
              <span>{isAr ? 'شاهد شروحات سيستم الشحن على يوتيوب' : 'Watch System Walkthroughs on YouTube'}</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>

            <a
              href={SOCIAL_CHANNELS.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600/15 border border-blue-500/30 hover:border-blue-400/60 text-xs font-bold text-blue-300 hover:text-white transition-colors"
            >
              <FacebookIcon className="w-3.5 h-3.5 text-blue-400" />
              <span>{isAr ? 'فيسبوك' : 'Facebook'}</span>
            </a>

            <a
              href={SOCIAL_CHANNELS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-pink-600/15 border border-pink-500/30 hover:border-pink-400/60 text-xs font-bold text-pink-300 hover:text-white transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
              <span>{isAr ? 'إنستجرام' : 'Instagram'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
