import React from 'react';
import {
  ChevronRight,
  ArrowRight,
  MessageSquare,
  MessageCircle,
  Sparkles,
  Heart,
  HeartHandshake,
  Users,
  Home,
  Baby,
  Compass,
  Briefcase,
  TrendingUp,
  TrendingDown,
  Building,
  Building2,
  Coins,
  Plane,
  Globe,
  BookMarked,
  Sun,
  SunMedium,
  User,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  FileText,
  ShieldCheck,
  ShieldAlert,
  PhoneCall,
  Calendar,
  ChevronDown,
  ChevronUp,
  Award,
  Hash,
  Type,
  PenTool,
  Palette,
  AlertCircle,
  ShoppingBag,
  Hand,
  Brain,
  Activity,
  Layers,
  Flame,
  Truck,
} from 'lucide-react';
import { ServiceDetailData } from '../types';
import { SERVICE_DETAILS_MAP } from '../data/serviceDetailsData';
import { BLOG_POSTS_MAP } from '../data/blogData';
import { PANDIT_INFO } from '../data/astrologyData';
import { AppRoute } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import {
  BLOG_POST_TITLES_PA,
  CATEGORY_LABELS,
  SERVICE_DETAIL_UI_COPY,
  getLocalizedServiceDetail,
} from '../data/serviceTranslationsExpanded';

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (route: AppRoute, topic?: string) => void;
  onSelectServiceSlug: (slug: string) => void;
  onNavigateToBlog?: (slug: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  onNavigate,
  onSelectServiceSlug,
  onNavigateToBlog,
}) => {
  const { language } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(0);
  const rawService: ServiceDetailData =
    SERVICE_DETAILS_MAP[slug] || SERVICE_DETAILS_MAP['love-relationship'];
  const service = getLocalizedServiceDetail(rawService, language);
  const ui = SERVICE_DETAIL_UI_COPY[language];
  const categoryLabel =
    CATEGORY_LABELS[language][service.category] || service.category;

  const getTopicIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="w-5 h-5 text-[#B88A2A]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#B88A2A]" />;
      case 'MessageCircle':
        return <MessageCircle className="w-5 h-5 text-[#B88A2A]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#B88A2A]" />;
      case 'Home':
        return <Home className="w-5 h-5 text-[#B88A2A]" />;
      case 'Baby':
        return <Baby className="w-5 h-5 text-[#B88A2A]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#B88A2A]" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-[#B88A2A]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-[#B88A2A]" />;
      case 'TrendingDown':
        return <TrendingDown className="w-5 h-5 text-[#B88A2A]" />;
      case 'Building':
        return <Building className="w-5 h-5 text-[#B88A2A]" />;
      case 'Building2':
        return <Building2 className="w-5 h-5 text-[#B88A2A]" />;
      case 'Coins':
        return <Coins className="w-5 h-5 text-[#B88A2A]" />;
      case 'Plane':
        return <Plane className="w-5 h-5 text-[#B88A2A]" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-[#B88A2A]" />;
      case 'BookMarked':
        return <BookMarked className="w-5 h-5 text-[#B88A2A]" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-[#B88A2A]" />;
      case 'SunMedium':
        return <SunMedium className="w-5 h-5 text-[#B88A2A]" />;
      case 'User':
        return <User className="w-5 h-5 text-[#B88A2A]" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-[#B88A2A]" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-[#B88A2A]" />;
      case 'Calendar':
        return <Calendar className="w-5 h-5 text-[#B88A2A]" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#B88A2A]" />;
      case 'Award':
        return <Award className="w-5 h-5 text-[#B88A2A]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#B88A2A]" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-[#B88A2A]" />;
      case 'PhoneCall':
        return <PhoneCall className="w-5 h-5 text-[#B88A2A]" />;
      case 'Hash':
        return <Hash className="w-5 h-5 text-[#B88A2A]" />;
      case 'Type':
        return <Type className="w-5 h-5 text-[#B88A2A]" />;
      case 'PenTool':
        return <PenTool className="w-5 h-5 text-[#B88A2A]" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-[#B88A2A]" />;
      case 'AlertCircle':
        return <AlertCircle className="w-5 h-5 text-[#B88A2A]" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-5 h-5 text-[#B88A2A]" />;
      case 'Hand':
        return <Hand className="w-5 h-5 text-[#B88A2A]" />;
      case 'Brain':
        return <Brain className="w-5 h-5 text-[#B88A2A]" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-[#B88A2A]" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#B88A2A]" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-[#B88A2A]" />;
      case 'Truck':
        return <Truck className="w-5 h-5 text-[#B88A2A]" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-5 h-5 text-[#B88A2A]" />;
    }
  };

  const whatsappMessage = encodeURIComponent(ui.whatsappGreeting(service.title));

  const handleStartConsultation = () => {
    onNavigate('consultation', service.title);
  };

  // Resolve and localize all related service items across all 45 services
  const relatedServices = (service.relatedSlugs || [])
    .map((relSlug) => {
      const target = SERVICE_DETAILS_MAP[relSlug];
      if (!target) return null;
      return getLocalizedServiceDetail(target, language);
    })
    .filter((item): item is ServiceDetailData => Boolean(item));

  return (
    <div id="service-detail-root" className="min-h-screen bg-[#FAF8F3] text-[#241B2F] pb-20">
      {/* 1. Unified Full-Width Integrated Service Banner */}
      <section
        id="service-hero"
        className="relative w-full overflow-hidden bg-[#241B2F] border-b border-[#D8B45A]/40 text-[#FAF8F3] shadow-md"
      >
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src={service.imageUrl}
            alt={service.imageAlt}
            width={1200}
            height={670}
            className="w-full h-full object-cover object-[center_28%] brightness-[0.95] contrast-[1.06] saturate-[1.12]"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            referrerPolicy="no-referrer"
          />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#241B2F]/95 via-[#241B2F]/78 via-50% to-[#241B2F]/25" />
          <div className="sm:hidden absolute inset-0 bg-gradient-to-b from-[#241B2F]/88 via-[#241B2F]/78 to-[#241B2F]/92" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241B2F]/60 via-transparent to-[#241B2F]/35" />
          <AmbientBackdrop variant="dark" />
        </div>

        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B45A]/70 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#D8B45A]/80 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 lg:py-9">
          {/* Breadcrumbs inside banner */}
          <nav id="service-breadcrumb" aria-label="Breadcrumb" className="mb-3 sm:mb-3.5">
            <ol className="flex items-center flex-wrap gap-2 text-xs text-[#FAF8F3]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#FFDE82] transition-colors cursor-pointer"
                >
                  {ui.breadcrumbHome}
                </button>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-[#D8B45A]" />
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#FFDE82] transition-colors cursor-pointer"
                >
                  {ui.breadcrumbServices}
                </button>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-[#D8B45A]" />
              </li>
              <li className="font-semibold text-[#FFDE82] truncate max-w-[220px] sm:max-w-none">
                {language === 'hi' ? service.titleEn : service.title}
              </li>
            </ol>
          </nav>

          <div className="max-w-2xl flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3B246B]/85 backdrop-blur-md border border-[#D8B45A]/65 text-[#FFDE82] text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <span>{ui.noPrefix} {service.number}</span>
              <span className="w-1 h-1 rounded-full bg-[#D8B45A]" />
              <span>{categoryLabel}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[2.45rem] font-black font-vedic text-white leading-tight tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              {service.title}
            </h1>

            {language !== 'en' && (
              <p className="text-xs sm:text-sm font-cinzel font-bold text-[#FFDE82] tracking-wider mt-1.5 uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                {service.titleEn}
              </p>
            )}

            <p className="text-sm sm:text-base text-[#FAF8F3]/95 mt-2.5 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
              {service.heroDescription}
            </p>

            {/* Hero CTA Buttons */}
            <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                id="hero-primary-consult-btn"
                onClick={handleStartConsultation}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] border border-[#D8B45A]/50 text-white font-bold text-sm sm:text-[15px] shadow-lg shadow-black/30 transition-all cursor-pointer min-h-[46px]"
              >
                <span>{ui.heroConsultBtn}</span>
                <ArrowRight className="w-4 h-4 text-[#FFDE82]" />
              </button>

              <a
                id="hero-whatsapp-btn"
                href={`${PANDIT_INFO.whatsappUrl}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm sm:text-[15px] shadow-lg shadow-black/25 transition-all min-h-[46px]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{ui.heroWhatsappBtn}</span>
              </a>
            </div>

            {/* Quick Assurance Badges */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#FAF8F3]/90">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                <span>{ui.badgeExperience}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#FFDE82]" />
                <span>{ui.badgeConfidential}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About This Service Section */}
      <section id="service-about" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] p-6 sm:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D8B45A]/15 text-[#8C691B] text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>{ui.aboutBadge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F]">
            {ui.aboutHeading}
          </h2>

          <div className="w-12 h-1 bg-[#B88A2A] rounded-full mt-2 mb-6" />

          <p className="text-base sm:text-lg text-[#52485D] leading-relaxed">
            {service.aboutText}
          </p>

          {service.aboutHighlights && service.aboutHighlights.length > 0 && (
            <div className="mt-8 pt-6 border-t border-[#E7DED0] grid grid-cols-1 sm:grid-cols-3 gap-4">
              {service.aboutHighlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FAF8F3] border border-[#E7DED0]/80"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#5B3FA8] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#241B2F]">{highlight}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. What Can Be Discussed (Topic Cards) */}
      <section id="service-topics" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5B3FA8]/10 text-[#5B3FA8] text-xs font-bold uppercase tracking-wider mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>{ui.topicsBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F]">
            {ui.topicsHeading}
          </h2>
          <p className="text-sm text-[#6F6578] mt-2">
            {ui.topicsSub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {service.topics.map((topic, index) => (
            <div
              key={index}
              className="bg-[#FFFFFF] rounded-2xl border border-[#E7DED0] p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#FAF8F3] border border-[#D8B45A]/40 flex items-center justify-center mb-4">
                  {getTopicIcon(topic.icon)}
                </div>
                <h3 className="text-base font-bold text-[#241B2F] font-vedic mb-2">
                  {topic.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6F6578] leading-relaxed">
                  {topic.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E7DED0]/60 flex items-center text-[11px] font-semibold text-[#5B3FA8]">
                <span>{ui.topicCardTag}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Who May Consider & Information Needed (2 Columns) */}
      <section id="service-considerations" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Who Should Consider */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#5B3FA8]/10 text-[#5B3FA8] flex items-center justify-center">
                <Users className="w-5 h-5 text-[#5B3FA8]" />
              </div>
              <h3 className="text-xl font-bold font-vedic text-[#241B2F]">
                {ui.whoHeading}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#6F6578] mb-5">
              {ui.whoSub}
            </p>
            <ul className="space-y-3">
              {service.whoShouldConsider.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm text-[#52485D]">
                  <span className="w-2 h-2 rounded-full bg-[#B88A2A] mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Information Needed */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7DED0] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#B88A2A]/10 text-[#B88A2A] flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#B88A2A]" />
              </div>
              <h3 className="text-xl font-bold font-vedic text-[#241B2F]">
                {ui.infoHeading}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#6F6578] mb-5">
              {ui.infoSub}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
              {service.infoRequired.map((info, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAF8F3] border border-[#E7DED0]/80 text-xs font-medium text-[#241B2F]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span className="leading-snug">{info}</span>
                </div>
              ))}
            </div>
            <div className="p-3.5 rounded-xl bg-[#D8B45A]/10 border border-[#D8B45A]/30 text-xs text-[#8C691B] leading-relaxed">
              <span className="font-bold">{ui.infoNoteLabel}</span> {ui.infoNoteText}
            </div>
          </div>
        </div>
      </section>

      {/* 6. How Consultation Works (6 Steps) */}
      <section id="service-steps" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold text-[#5B3FA8] uppercase tracking-wider mb-2">
            {ui.stepsEyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-vedic text-[#241B2F]">
            {ui.stepsHeading}
          </h2>
          <p className="text-sm text-[#554961] mt-2">
            {ui.stepsSub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ui.steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] rounded-2xl border border-[#E7DED0] p-6 text-center shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5B3FA8] to-[#B88A2A]" />
              <div className="w-10 h-10 rounded-full bg-[#5B3FA8] text-white font-bold flex items-center justify-center mx-auto mb-4 text-sm shadow-sm">
                {step.step}
              </div>
              <h3 className="text-base font-bold text-[#241B2F] font-vedic mb-2">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#554961] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Related Services Section */}
      {relatedServices.length > 0 && (
        <section id="service-related" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold font-vedic text-[#241B2F]">
                {ui.relatedHeading}
              </h2>
              <p className="text-xs sm:text-sm text-[#6F6578] mt-1">
                {ui.relatedSub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="text-xs font-bold text-[#5B3FA8] hover:text-[#4A308E] inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{ui.allServicesBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedServices.slice(0, 3).map((rel) => (
              <button
                type="button"
                key={rel.slug}
                onClick={() => onSelectServiceSlug(rel.slug)}
                className="group text-left bg-[#FFFFFF] rounded-2xl border border-[#E7DED0] p-4 shadow-sm hover:shadow-md hover:border-[#5B3FA8]/40 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="w-full">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-[#FAF8F3]">
                    <img
                      src={rel.imageUrl}
                      alt={rel.imageAlt}
                      width={720}
                      height={540}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-[11px] font-bold text-[#B88A2A] uppercase tracking-wider mb-1">
                    {ui.noPrefix} {rel.number} • {CATEGORY_LABELS[language][rel.category] || rel.category}
                  </div>
                  <h3 className="text-base font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors leading-snug">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-[#6F6578] mt-1 line-clamp-2">
                    {rel.heroDescription}
                  </p>
                </div>
                <div className="w-full mt-4 pt-3 border-t border-[#E7DED0]/60 flex items-center justify-between text-xs font-bold text-[#5B3FA8]">
                  <span>{ui.readDetailsBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 8. Service FAQs Accordion Section */}
      {service.faqs && service.faqs.length > 0 && (
        <section id="service-faqs" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="w-5 h-5 text-[#B88A2A]" />
            <h2 className="text-xl sm:text-2xl font-extrabold font-vedic text-[#241B2F]">
              {ui.faqHeading}
            </h2>
          </div>

          <div className="space-y-3">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `service-faq-panel-${idx}`;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#E7DED0] bg-white overflow-hidden shadow-2xs transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-bold text-sm text-[#241B2F]">{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#5B3FA8] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#8C8295] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      className="px-5 pb-4 text-xs sm:text-sm text-[#6F6578] leading-relaxed border-t border-[#FAF8F3] pt-2"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. Related Knowledge / Blog Articles */}
      {service.relatedBlogSlugs && service.relatedBlogSlugs.length > 0 && onNavigateToBlog && (
        <section id="service-related-articles" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="p-6 rounded-3xl bg-white border border-[#E7DED0] shadow-2xs">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-[#B88A2A]" />
              <h3 className="text-base font-bold font-vedic text-[#241B2F]">
                {ui.articlesHeading}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.relatedBlogSlugs.map((blogSlug) => {
                const article = BLOG_POSTS_MAP[blogSlug];
                if (!article) return null;
                const articleTitle =
                  language === 'en'
                    ? article.titleEn
                    : language === 'pa'
                    ? BLOG_POST_TITLES_PA[blogSlug] || article.title
                    : article.title;
                return (
                  <button
                    type="button"
                    key={blogSlug}
                    onClick={() => onNavigateToBlog(blogSlug)}
                    className="group text-left p-3 rounded-xl border border-[#E7DED0] hover:border-[#5B3FA8] bg-[#FAF8F3] hover:bg-white transition-all cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="line-clamp-2 text-xs font-bold text-[#241B2F] group-hover:text-[#5B3FA8]">
                      {articleTitle}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#5B3FA8] shrink-0 group-hover:translate-x-1 transition-transform" />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 10. Big Final Action CTA Card */}
      <section id="service-final-cta" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#241B2F] via-[#35254A] to-[#1E1726] p-8 sm:p-12 text-center text-white shadow-xl relative overflow-hidden border border-[#D8B45A]/40">
          <div className="w-14 h-14 rounded-2xl bg-[#D8B45A]/20 border border-[#D8B45A]/40 flex items-center justify-center mx-auto text-[#D8B45A] mb-5 shadow-sm">
            <Sparkles className="w-7 h-7" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-vedic text-[#FAF8F3] leading-tight">
            {ui.ctaHeadingPrefix}
            {service.title}
            {ui.ctaHeadingSuffix}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#FAF8F3]/80 max-w-lg mx-auto leading-relaxed">
            {ui.ctaDesc}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              id="cta-consultation-button"
              onClick={handleStartConsultation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#D8B45A] hover:bg-[#B88A2A] text-[#241B2F] font-extrabold text-base shadow-lg transition-all cursor-pointer min-h-[50px]"
            >
              <span>{ui.ctaBookBtn}</span>
              <ArrowRight className="w-5 h-5 text-[#241B2F]" />
            </button>

            <a
              id="cta-whatsapp-button"
              href={`${PANDIT_INFO.whatsappUrl}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-base shadow-lg transition-all min-h-[50px]"
            >
              <MessageSquare className="w-5 h-5" />
              <span>{ui.ctaWhatsappBtn}</span>
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#FAF8F3]/60">
            <ShieldCheck className="w-4 h-4 text-[#D8B45A]" />
            <span>{ui.ctaConfidential}</span>
          </div>
        </div>
      </section>

      {/* 11. Ethical Vedic Disclaimer */}
      <footer id="service-disclaimer" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 text-center">
        <p className="text-xs text-[#8C8295] leading-relaxed border-t border-[#E7DED0] pt-6">
          <span className="font-semibold text-[#6F6578]">{ui.disclaimerLabel}</span>{' '}
          {service.disclaimer || ui.defaultDisclaimer}
        </p>
      </footer>
    </div>
  );
};
