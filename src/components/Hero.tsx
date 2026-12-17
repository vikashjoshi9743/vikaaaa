import React, { useState, useEffect } from 'react';
import { ArrowRight, MessageSquare, Award, Sparkles, ShieldCheck, BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { PANDIT_INFO } from '../data/homeServicesData';
import { useLanguage } from '../context/LanguageContext';
import { AmbientBackdrop } from './AmbientBackdrop';
import heroHd1_640 from '../assets/images/hero_hd_1_640.webp';
import heroHd1_960 from '../assets/images/hero_hd_1_960.webp';
import heroHd1_1200 from '../assets/images/hero_hd_1_1200.webp';
import heroHd2_640 from '../assets/images/hero_hd_2_640.webp';
import heroHd2_960 from '../assets/images/hero_hd_2_960.webp';
import heroHd2_1200 from '../assets/images/hero_hd_2_1200.webp';
import heroHd3_640 from '../assets/images/hero_hd_3_640.webp';
import heroHd3_960 from '../assets/images/hero_hd_3_960.webp';
import heroHd3_1200 from '../assets/images/hero_hd_3_1200.webp';

const HERO_HARIDWAR_BANNERS = [
  { src: heroHd1_1200, srcSet: `${heroHd1_640} 640w, ${heroHd1_960} 960w, ${heroHd1_1200} 1200w` },
  { src: heroHd2_1200, srcSet: `${heroHd2_640} 640w, ${heroHd2_960} 960w, ${heroHd2_1200} 1200w` },
  { src: heroHd3_1200, srcSet: `${heroHd3_640} 640w, ${heroHd3_960} 960w, ${heroHd3_1200} 1200w` },
];

interface HeroProps {
  onOpenConsultation?: () => void;
  onExploreServices?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onExploreServices }) => {
  const [activeBannerIdx, setActiveBannerIdx] = useState(0);
  const [portraitError, setPortraitError] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBannerIdx((prev) => (prev + 1) % HERO_HARIDWAR_BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleExploreClick = () => {
    const el = document.getElementById('services-preview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (onExploreServices) {
      onExploreServices();
    } else if (onOpenConsultation) {
      onOpenConsultation();
    }
  };

  return (
    <section
      id="home"
      className="relative bg-[#FAF8F3] pb-4 lg:pb-6"
    >
      {/* Top Hero Split Banner — Compact & Balanced Above-the-Fold Presence */}
      <div className="relative pt-5 pb-8 sm:pt-6 sm:pb-9 lg:pt-8 lg:pb-10 lg:max-h-[clamp(420px,58vh,510px)] overflow-hidden flex items-center">
        {/* Rotating Haridwar Background Banners */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {HERO_HARIDWAR_BANNERS.map((banner, idx) => (
            <img
              key={idx}
              src={banner.src}
              srcSet={banner.srcSet}
              sizes="100vw"
              alt=""
              width={1200}
              height={670}
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : undefined}
              decoding={idx === 0 ? 'sync' : 'async'}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
                idx === activeBannerIdx ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#160D24]/92 via-[#160D24]/80 to-[#160D24]/65" />
          <AmbientBackdrop variant="dark" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column: Introduction, Headline & Conversion CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center items-start text-left">
              {/* Refined Editorial Kicker (Zero-Pill) */}
              <div
                id="hero-spiritual-badge"
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#FFE699] mb-2.5"
              >
                <span className="font-vedic font-semibold text-[#FFF4CC]">ॐ नमः शिवाय</span>
                <span className="text-[#D8B45A]" aria-hidden="true">·</span>
                <span className="font-cinzel font-semibold text-[#FFD97D] tracking-wider">Pandit Sarwan Ji</span>
                <span className="text-[#D8B45A]" aria-hidden="true">·</span>
                <span className="text-white/90">{t.hero.ashramTag}</span>
              </div>

              {/* Fluid Editorial H1 */}
              <h1
                id="hero-main-heading"
                className="text-[clamp(1.75rem,3.35vw,2.85rem)] font-extrabold text-white font-vedic leading-[1.15] tracking-tight text-balance max-w-2xl"
              >
                {t.hero.headingLine1}{' '}
                <span className="text-[#FFD97D]">{t.hero.headingHighlight}</span>
              </h1>

              {/* Supporting Line */}
              <p
                id="hero-supporting-line"
                className="mt-2 text-xs sm:text-sm lg:text-[15px] font-cinzel font-semibold text-[#FFE699] tracking-wide"
              >
                {t.hero.subtitle}
              </p>

              {/* Concise Description */}
              <p
                id="hero-main-description"
                className="mt-3 text-sm sm:text-[15px] lg:text-base text-white/90 leading-relaxed max-w-xl"
              >
                {t.hero.description}
              </p>

              {/* High-Contrast Primary WhatsApp CTA + Secondary Explore Services CTA */}
              <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <a
                  href={PANDIT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-primary-whatsapp-cta"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-sm sm:text-[15px] font-bold text-[#FFFFFF] bg-[#15803D] hover:bg-[#166534] border border-[#86EFAC]/40 shadow-lg transition-colors min-h-[46px] whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-white shrink-0" />
                  <span>{t.hero.whatsappCta}</span>
                  <span className="text-[11px] font-medium text-emerald-100 hidden sm:inline">{t.hero.whatsappReply}</span>
                </a>

                <button
                  type="button"
                  id="hero-secondary-explore-cta"
                  onClick={handleExploreClick}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-[15px] font-bold text-[#241B2F] bg-[#FAF8F3] hover:bg-white border border-[#D8B45A] shadow-md transition-colors min-h-[46px] cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 text-[#5B3FA8] shrink-0" />
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 text-[#5B3FA8] shrink-0" />
                </button>
              </div>
            </div>

            {/* Right Column: Pandit Sarwan Ji Portrait Card (Bounded Height + Subtle GPU Float) */}
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
              <div
                id="hero-portrait-card"
                className="ambient-float-card w-full max-w-sm lg:max-w-[360px] xl:max-w-[390px] bg-[#1F1432]/90 backdrop-blur-md border border-[#D8B45A]/60 rounded-2xl p-3 sm:p-4 flex flex-col justify-between shadow-xl"
              >
                <div className="relative w-full h-[210px] sm:h-[245px] lg:h-[clamp(215px,28vh,260px)] rounded-xl overflow-hidden bg-[#160D24] border border-[#D8B45A]/30">
                  {!portraitError ? (
                    <img
                      src="/images/pandit-sarwan-ji.webp"
                      alt="Representation visual of Pandit Sarwan Ji — Haridwar Vedic Astrologer"
                      width={720}
                      height={600}
                      loading="eager"
                      decoding="sync"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#2E1853] to-[#160D24]">
                      <span className="text-4xl mb-2" aria-hidden="true">🕉️</span>
                      <span className="font-cinzel font-bold text-[#FFD97D] text-lg">PANDIT SARWAN JI</span>
                      <span className="text-xs text-white/80 mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#D8B45A]" />
                        Haridwar, Uttarakhand
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-2.5 pt-2.5 border-t border-white/15 flex flex-col gap-0.5 text-left">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#FFD97D]">
                    <span className="font-cinzel tracking-wide">{PANDIT_INFO.nameEn}</span>
                    <span className="text-white/80 font-normal">Vedic Astrology Tradition</span>
                  </div>
                  <p className="text-[11px] text-[#FAF8F3]/80 leading-snug">
                    {t.founder.photoNotice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Verified Trust Pillars Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full -mt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] shadow-sm">
            <div className="p-2.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] text-[#B88A2A] shrink-0">
              <BookOpen className="w-5 h-5 text-[#B88A2A]" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm sm:text-base text-[#241B2F] leading-tight">{t.hero.trust.ratingTitle}</div>
              <div className="text-xs text-[#6F6578] mt-0.5">{t.hero.trust.ratingSub}</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] shadow-sm">
            <div className="p-2.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] text-[#5B3FA8] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm sm:text-base text-[#241B2F] leading-tight tabular-nums">{t.hero.trust.expTitle}</div>
              <div className="text-xs text-[#6F6578] mt-0.5">{t.hero.trust.expSub}</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] shadow-sm">
            <div className="p-2.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0] text-[#B88A2A] shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm sm:text-base text-[#241B2F] leading-tight">{t.hero.trust.phdTitle}</div>
              <div className="text-xs text-[#6F6578] mt-0.5">{t.hero.trust.phdSub}</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] shadow-sm">
            <div className="p-2.5 rounded-xl bg-[#F0FDF4] border border-emerald-200 text-[#15803D] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm sm:text-base text-[#241B2F] leading-tight">{t.hero.trust.privTitle}</div>
              <div className="text-xs text-[#6F6578] mt-0.5">{t.hero.trust.privSub}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
