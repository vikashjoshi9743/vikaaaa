import { ServiceItem } from '../types';

import serviceLoveRelImg from '../assets/images/service_love_rel.webp';
import serviceMarriageImg from '../assets/images/service_marriage.webp';
import serviceCareerImg from '../assets/images/service_career.webp';
import serviceBusinessImg from '../assets/images/service_business.webp';
import serviceHomeVastuImg from '../assets/images/service_home_vastu.webp';
import serviceKundliChartImg from '../assets/images/service_kundli_chart.webp';

export const WEBSITE_INFO = {
  brandName: "Love Astro Guide",
  brandNameUpper: "LOVE ASTRO GUIDE",
  domain: "https://loveastroguide.com",
  tagline: "Love, Marriage, Career & Astrology Guidance",
  taglineSubtitle: "Love • Marriage • Career • Life Guidance",
  copyright: "© 2026 Love Astro Guide. All rights reserved.",
};

export const PANDIT_INFO = {
  name: "पंडित सरवन जी",
  nameEn: "PANDIT SARWAN JI",
  location: "HARIDWAR",
  locationHindi: "हरिद्वार, उत्तराखंड",
  spiritualGreeting: "🙏 ॐ नमः शिवाय 🙏",
  tagline: "Astro-Love, Career & Life Solution",
  taglineCompact: "Astro-Love • Career • Life",
  experienceBadge: "30+ YEARS OF EXPERIENCE",
  experienceHindi: "30+ वर्षों का प्रामाणिक अनुभव",
  phone: "7986877465",
  whatsappUrl: "https://wa.me/917986877465",
  email: "panditsarwan.11@gmail.com",
  instagramHandle: "@pandit.sarwan.11",
  instagramUrl: "https://www.instagram.com/pandit.sarwan.11",
};

export const HOME_SERVICES_PREVIEW: ServiceItem[] = [
  {
    id: "love-relationship",
    number: "01",
    icon: "Heart",
    label: "RELATIONSHIP",
    category: "RELATIONSHIP",
    imageUrl: serviceLoveRelImg,
    imageAlt: "Love and relationship consultation",
    title: "प्रेम एवं Relationship",
    titleEn: "Love & Relationship Guidance",
    description: "प्रेम संबंध, emotional connection और relationship से जुड़े प्रश्नों पर व्यक्तिगत मार्गदर्शन।",
    features: [
      "आपसी समझ और भावनात्मक जुड़ाव",
      "कुंडली अनुसार प्रेम योग का विश्लेषण",
      "संवाद और तालमेल सुधारने के उपाय"
    ],
  },
  {
    id: "marriage",
    number: "02",
    icon: "Sparkles",
    label: "MARRIAGE",
    category: "MARRIAGE",
    imageUrl: serviceMarriageImg,
    imageAlt: "Marriage and married life consultation",
    title: "विवाह एवं Married Life",
    titleEn: "Marriage & Married Life",
    description: "विवाह, relationship और married life से जुड़े प्रश्नों पर ज्योतिषीय consultation।",
    features: [
      "गुण मिलान एवं ग्रह मैत्री विश्लेषण",
      "विवाह में विलंब के कारण व विचार",
      "वैवाहिक सुख व स्थिरता हेतु परामर्श"
    ],
  },
  {
    id: "career",
    number: "07",
    icon: "Compass",
    label: "CAREER",
    category: "CAREER",
    imageUrl: serviceCareerImg,
    imageAlt: "Career guidance",
    title: "Career Guidance",
    titleEn: "Career Guidance",
    description: "Career direction, professional growth और future planning से जुड़े प्रश्नों पर guidance।",
    features: [
      "दशम भाव अनुसार सही क्षेत्र का चयन",
      "करियर में स्थिरता व उन्नति की संभावना",
      "भविष्य की योजनाओं के लिए अनुकूल समय"
    ],
  },
  {
    id: "business",
    number: "10",
    icon: "Building",
    label: "BUSINESS",
    category: "BUSINESS",
    imageUrl: serviceBusinessImg,
    imageAlt: "Business consultation",
    title: "Business Consultation",
    titleEn: "Business Consultation",
    description: "व्यापार और business decisions से जुड़े प्रश्नों को ज्योतिषीय दृष्टिकोण से समझने के लिए consultation।",
    features: [
      "नए व्यापार व साझेदारी के ग्रह योग",
      "सप्तम व एकादश भाव का विश्लेषण",
      "व्यापारिक विस्तार का उचित समय"
    ],
  },
  {
    id: "kundli-analysis",
    number: "16",
    icon: "BookMarked",
    label: "KUNDLI",
    category: "KUNDLI",
    imageUrl: serviceKundliChartImg,
    imageAlt: "Kundli analysis",
    title: "Kundli Analysis",
    titleEn: "Kundli Analysis",
    description: "जन्म कुंडली और ग्रहों की स्थिति को समझने के लिए detailed consultation।",
    features: [
      "12 भावों एवं 9 ग्रहों का समग्र अध्ययन",
      "दशा, अंतर्दशा व महादशा विश्लेषण",
      "जीवन के विभिन्न पहलुओं पर स्पष्ट मार्गदर्शन"
    ],
  },
  {
    id: "home-vastu",
    number: "14",
    icon: "Home",
    label: "VASTU",
    category: "VASTU",
    imageUrl: serviceHomeVastuImg,
    imageAlt: "Home vastu consultation",
    title: "Home Vastu",
    titleEn: "Home Vastu",
    description: "घर और living space से जुड़े वास्तु consultation।",
    features: [
      "गृह ऊर्जा संतुलन व दिशा शुद्धि",
      "मुख्य द्वार, रसोई व शयनकक्ष व्यवस्था",
      "बिना तोड़फोड़ सरल वैदिक वास्तु उपाय"
    ],
  },
];
