import { Language } from '../context/LanguageContext';

export interface LocalizedServiceFields {
  title: string;
  heroDescription: string;
  aboutText: string;
  aboutHighlights?: string[];
  topics: {
    title: string;
    description: string;
  }[];
  whoShouldConsider: string[];
  infoRequired: string[];
  faqs?: { question: string; answer: string }[];
  disclaimer?: string;
}

export type BilingualServiceTranslations = Record<
  string,
  {
    en: LocalizedServiceFields;
    pa: LocalizedServiceFields;
  }
>;

const DISCLAIMER_EN =
  'Astrological consultation is intended for personal guidance only. No guaranteed outcomes are claimed for any life matter.';
const DISCLAIMER_PA =
  'ਜੋਤਿਸ਼ ਸਲਾਹ ਸਿਰਫ਼ ਨਿੱਜੀ ਮਾਰਗਦਰਸ਼ਨ ਲਈ ਹੈ। ਕਿਸੇ ਵੀ ਵਿਸ਼ੇ ਵਿੱਚ ਪੱਕੇ ਨਤੀਜੇ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ ਦਿੱਤੀ ਜਾਂਦੀ।';

export const CORE_SERVICE_TRANSLATIONS: BilingualServiceTranslations = {
  'love-relationship': {
    en: {
      title: 'Love & Relationship Guidance',
      heroDescription:
        'Personalized Kundli-based guidance for love life, emotional connection, and relationship clarity.',
      aboutText:
        'Love and personal relationships are among the most delicate and meaningful areas of life. In Vedic astrology, the 5th house (affection, feelings), the 7th house (partnership), and Venus (love and harmony) help illuminate emotional compatibility and recurring challenges. Pandit Sarwan Ji studies planetary yogas in your Janam Kundli to offer calm guidance focused on mutual understanding, communication, and clarity.',
      aboutHighlights: [
        'Analysis of Venus, Jupiter, and the 5th House Lord',
        'Improving emotional harmony and healthy communication',
        'Understanding relationship ups and downs clearly',
      ],
      topics: [
        {
          title: 'Relationship Understanding',
          description: 'Dedicated consultation to understand relationship questions and mutual perspective.',
        },
        {
          title: 'Communication & Dynamics',
          description: 'Personal guidance on resolving communication gaps and emotional tension.',
        },
        {
          title: 'Marriage Possibility',
          description: 'Astrological combinations indicating long-term commitment and marriage prospects.',
        },
        {
          title: 'Personal Guidance',
          description: 'Calm, sattvic advice tailored to your situation and mental peace.',
        },
      ],
      whoShouldConsider: [
        'You feel uncertain or confused about the direction of your relationship',
        'Repeated misunderstandings or communication gaps are causing stress',
        'You wish to understand long-term compatibility and future prospects',
        'You want an astrological perspective before taking an important relationship step',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact or Approximate Birth Time',
        'Place of Birth (City & State)',
        'Your Specific Relationship Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਪਿਆਰ ਅਤੇ ਰਿਸ਼ਤਾ ਮਾਰਗਦਰਸ਼ਨ',
      heroDescription:
        'ਪਿਆਰ ਦੇ ਰਿਸ਼ਤੇ, ਭਾਵਨਾਤਮਕ ਸਾਂਝ ਅਤੇ ਰਿਸ਼ਤਿਆਂ ਨਾਲ ਜੁੜੇ ਸਵਾਲਾਂ ਲਈ ਕੁੰਡਲੀ ਅਨੁਸਾਰ ਨਿੱਜੀ ਸਲਾਹ।',
      aboutText:
        'ਪਿਆਰ ਅਤੇ ਨਿੱਜੀ ਰਿਸ਼ਤੇ ਮਨੁੱਖੀ ਜੀਵਨ ਦੇ ਸਭ ਤੋਂ ਸੰਵੇਦਨਸ਼ੀਲ ਪਹਿਲੂ ਹਨ। ਵੈਦਿਕ ਜੋਤਿਸ਼ ਵਿੱਚ ਪੰਜਵਾਂ ਭਾਵ (ਪਿਆਰ ਅਤੇ ਭਾਵਨਾਵਾਂ), ਸੱਤਵਾਂ ਭਾਵ (ਸਾਥੀ) ਅਤੇ ਸ਼ੁੱਕਰ ਗ੍ਰਹਿ ਰਾਹੀਂ ਰਿਸ਼ਤਿਆਂ ਦੀ ਊਰਜਾ, ਤਾਲਮੇਲ ਅਤੇ ਚੁਣੌਤੀਆਂ ਦਾ ਅਧਿਐਨ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਤੁਹਾਡੀ ਜਨਮ ਕੁੰਡਲੀ ਦੇ ਗ੍ਰਹਿ ਯੋਗ ਵੇਖ ਕੇ ਆਪਸੀ ਸਮਝ, ਗੱਲਬਾਤ ਅਤੇ ਮਾਨਸਿਕ ਸਪਸ਼ਟਤਾ ਲਈ ਸਹੀ ਮਾਰਗਦਰਸ਼ਨ ਦਿੰਦੇ ਹਨ।',
      aboutHighlights: [
        'ਸ਼ੁੱਕਰ, ਗੁਰੂ ਅਤੇ ਪੰਜਵੇਂ ਭਾਵ ਦੇ ਸੁਆਮੀ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ',
        'ਭਾਵਨਾਤਮਕ ਤਾਲਮੇਲ ਅਤੇ ਆਪਸੀ ਗੱਲਬਾਤ ਵਿੱਚ ਸੁਧਾਰ',
        'ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਆਉਣ ਵਾਲੇ ਉਤਰਾਅ-ਚੜ੍ਹਾਅ ਦੀ ਸਮਝ',
      ],
      topics: [
        {
          title: 'ਰਿਸ਼ਤੇ ਦੀ ਡੂੰਘੀ ਸਮਝ',
          description: 'ਰਿਸ਼ਤੇ ਨਾਲ ਜੁੜੇ ਸਵਾਲਾਂ ਅਤੇ ਆਪਸੀ ਭਾਵਨਾਵਾਂ ਨੂੰ ਸਮਝਣ ਲਈ ਵਿਸਥਾਰ ਸਹਿਤ ਸਲਾਹ।',
        },
        {
          title: 'ਗੱਲਬਾਤ ਅਤੇ ਤਾਲਮੇਲ',
          description: 'ਆਪਸੀ ਸੰਵਾਦ ਵਿੱਚ ਸਪਸ਼ਟਤਾ ਅਤੇ ਗਲਤਫਹਿਮੀਆਂ ਦੂਰ ਕਰਨ ਲਈ ਨਿੱਜੀ ਸਵਾਲ।',
        },
        {
          title: 'ਵਿਆਹ ਦੀਆਂ ਸੰਭਾਵਨਾਵਾਂ',
          description: 'ਪਿਆਰ ਦੇ ਰਿਸ਼ਤੇ ਦੇ ਵਿਆਹ ਵਿੱਚ ਬਦਲਣ ਸਬੰਧੀ ਕੁੰਡਲੀ ਦੇ ਗ੍ਰਹਿ ਯੋਗ।',
        },
        {
          title: 'ਨਿੱਜੀ ਮਾਰਗਦਰਸ਼ਨ',
          description: 'ਤੁਹਾਡੀ ਪਰਿਸਥਿਤੀ ਅਤੇ ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਨੂੰ ਧਿਆਨ ਵਿੱਚ ਰੱਖ ਕੇ ਸਾਤਵਿਕ ਸਲਾਹ।',
        },
      ],
      whoShouldConsider: [
        'ਰਿਸ਼ਤੇ ਨੂੰ ਲੈ ਕੇ ਮਨ ਵਿੱਚ ਸ਼ੰਕਾ ਜਾਂ ਦੁਵਿਧਾ ਹੋਵੇ',
        'ਆਪਸੀ ਗੱਲਬਾਤ ਅਤੇ ਸਮਝ ਵਿੱਚ ਵਾਰ-ਵਾਰ ਤਣਾਅ ਆ ਰਿਹਾ ਹੋਵੇ',
        'ਰਿਸ਼ਤੇ ਦੇ ਭਵਿੱਖ ਅਤੇ ਦਿਸ਼ਾ ਨੂੰ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਕੋਈ ਵੱਡਾ ਫ਼ੈਸਲਾ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਜੋਤਿਸ਼ ਦ੍ਰਿਸ਼ਟੀਕੋਣ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਜਨਮ ਸਮਾਂ (ਸਹੀ ਜਾਂ ਅੰਦਾਜ਼ਨ)',
        'ਜਨਮ ਸਥਾਨ (ਸ਼ਹਿਰ ਅਤੇ ਰਾਜ)',
        'ਮੁੱਖ ਸਵਾਲ (ਰਿਸ਼ਤੇ ਸਬੰਧੀ)',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  marriage: {
    en: {
      title: 'Marriage & Married Life Guidance',
      heroDescription:
        'Vedic astrology consultation for marriage timing, partner insights, and harmony in married life.',
      aboutText:
        'Marriage is considered a sacred commitment in Vedic tradition. The 7th house (marriage), 8th house (longevity of bond), Jupiter, and Venus shape marital fulfillment. With over 30 years of Vedic experience, Pandit Sarwan Ji offers clear, practical guidance on marriage delays, spouse temperament, planetary harmony, and domestic peace.',
      aboutHighlights: [
        'Study of the 7th house, 7th lord, Jupiter, and Venus',
        'Identifying astrological factors behind marriage delay',
        'Practical suggestions for harmony and stability in marriage',
      ],
      topics: [
        {
          title: 'Marriage Timing & Prospects',
          description: 'Detailed review of favorable dasha periods and planetary yogas for marriage.',
        },
        {
          title: 'Life Partner Compatibility',
          description: 'Insights into temperament, compatibility, and planetary alignment.',
        },
        {
          title: 'Married Life Harmony',
          description: 'Guidance to nurture mutual respect, peace, and stability after marriage.',
        },
        {
          title: 'Marital Challenges Guidance',
          description: 'Sensitive, sattvic counsel for resolving ongoing domestic misunderstandings.',
        },
      ],
      whoShouldConsider: [
        'You want to know favorable timing and dasha cycles for getting married',
        'You need planetary compatibility insights before finalizing a match',
        'You wish to strengthen harmony and peace in married life',
        'You seek traditional Vedic perspective for marriage-related decisions',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Main Marriage Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਵਿਆਹ ਅਤੇ ਵਿਆਹੁਤਾ ਜੀਵਨ ਸਲਾਹ',
      heroDescription:
        'ਵਿਆਹ ਦੇ ਸਮੇਂ, ਜੀਵਨਸਾਥੀ ਵਿਚਾਰ ਅਤੇ ਵਿਆਹੁਤਾ ਜੀਵਨ ਵਿੱਚ ਸੁੱਖ-ਸ਼ਾਂਤੀ ਲਈ ਵੈਦਿਕ ਸਲਾਹ।',
      aboutText:
        'ਵੈਦਿਕ ਪਰੰਪਰਾ ਵਿੱਚ ਵਿਆਹ ਇੱਕ ਪਵਿੱਤਰ ਸੰਸਕਾਰ ਹੈ। ਜਨਮ ਕੁੰਡਲੀ ਵਿੱਚ ਸੱਤਵਾਂ ਭਾਵ, ਅੱਠਵਾਂ ਭਾਵ, ਗੁਰੂ ਅਤੇ ਸ਼ੁੱਕਰ ਵਿਆਹੁਤਾ ਸੁੱਖ ਦੀ ਨੀਂਹ ਰੱਖਦੇ ਹਨ। ਵਿਆਹ ਵਿੱਚ ਦੇਰੀ, ਜੀਵਨਸਾਥੀ ਦੇ ਸੁਭਾਅ ਅਤੇ ਘਰੇਲੂ ਤਾਲਮੇਲ ਸਬੰਧੀ ਪੰਡਿਤ ਸਰਵਨ ਜੀ 30+ ਸਾਲਾਂ ਦੇ ਤਜਰਬੇ ਅਤੇ ਵੈਦਿਕ ਸ਼ਾਸਤਰਾਂ ਅਨੁਸਾਰ ਸਪਸ਼ਟ ਸਲਾਹ ਦਿੰਦੇ ਹਨ।',
      aboutHighlights: [
        'ਸੱਤਵੇਂ ਭਾਵ, ਸੱਤਵੇਂ ਸੁਆਮੀ ਅਤੇ ਕਾਰਕ ਗ੍ਰਹਿਆਂ ਦੀ ਸਥਿਤੀ',
        'ਵਿਆਹ ਵਿੱਚ ਦੇਰੀ ਦੇ ਜੋਤਿਸ਼ ਕਾਰਨਾਂ ਦੀ ਪਛਾਣ',
        'ਵਿਆਹੁਤਾ ਜੀਵਨ ਵਿੱਚ ਪਿਆਰ ਅਤੇ ਸ਼ਾਂਤੀ ਲਈ ਸੁਝਾਅ',
      ],
      topics: [
        {
          title: 'ਵਿਆਹ ਦਾ ਸਮਾਂ ਅਤੇ ਯੋਗ',
          description: 'ਵਿਆਹ ਲਈ ਅਨੁਕੂਲ ਸਮਾਂ, ਗ੍ਰਹਿ ਦਸ਼ਾ ਅਤੇ ਯੋਗਾਂ ਦਾ ਵਿਸਥਾਰ ਸਹਿਤ ਅਧਿਐਨ।',
        },
        {
          title: 'ਜੀਵਨਸਾਥੀ ਅਨੁਕੂਲਤਾ',
          description: 'ਜੀਵਨਸਾਥੀ ਦੇ ਸੰਭਾਵਿਤ ਸੁਭਾਅ ਅਤੇ ਗ੍ਰਹਿ ਤਾਲਮੇਲ ਦਾ ਵਿਚਾਰ।',
        },
        {
          title: 'ਵਿਆਹੁਤਾ ਜੀਵਨ ਦੀ ਸਾਂਝ',
          description: 'ਵਿਆਹ ਤੋਂ ਬਾਅਦ ਪਰਿਵਾਰਕ ਸੁੱਖ, ਸਮਝ ਅਤੇ ਸਥਿਰਤਾ ਲਈ ਮਾਰਗਦਰਸ਼ਨ।',
        },
        {
          title: 'ਵਿਆਹੁਤਾ ਉਲਝਣਾਂ ਦਾ ਹੱਲ',
          description: 'ਵਿਆਹੁਤਾ ਜੀਵਨ ਵਿੱਚ ਆਉਣ ਵਾਲੀਆਂ ਮੁਸ਼ਕਲਾਂ ਤੇ ਸਾਤਵਿਕ ਅਤੇ ਸੰਵੇਦਨਸ਼ੀਲ ਸਲਾਹ।',
        },
      ],
      whoShouldConsider: [
        'ਵਿਆਹ ਲਈ ਸਹੀ ਸਮਾਂ ਅਤੇ ਗ੍ਰਹਿ ਦਸ਼ਾ ਜਾਣਨਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਵਿਆਹ ਦੇ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚ ਗ੍ਰਹਿ ਅਨੁਕੂਲਤਾ ਵੇਖਣੀ ਹੋਵੇ',
        'ਵਿਆਹੁਤਾ ਜੀਵਨ ਵਿੱਚ ਬਿਹਤਰ ਤਾਲਮੇਲ ਅਤੇ ਸ਼ਾਂਤੀ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਰਿਸ਼ਤਾ ਤੈਅ ਕਰਨ ਸਮੇਂ ਜੋਤਿਸ਼ ਸਲਾਹ ਲੈਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਵਿਆਹ ਸਬੰਧੀ ਮੁੱਖ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'love-marriage': {
    en: {
      title: 'Love Marriage Guidance',
      heroDescription:
        'Kundli assessment for love marriage prospects, family acceptance dynamics, and long-term compatibility.',
      aboutText:
        'In Vedic astrology, love marriage is shaped by the connection between the 5th house (romance) and the 7th house (marriage). Studying the 4th house (family and parents) and the 9th house (fortune and dharma) also clarifies family acceptance. Pandit Sarwan Ji evaluates both birth charts objectively to guide patient dialogue and balanced decisions.',
      aboutHighlights: [
        'Connection and aspects between the 5th and 7th houses',
        'Assessment of family approval and social harmony',
        'Sattvic guidance for calm communication and patience',
      ],
      topics: [
        {
          title: 'Love Marriage Yoga',
          description: 'Evaluating planetary combinations linking love relationships to marriage.',
        },
        {
          title: 'Family Acceptance Dynamics',
          description: 'Astrological insight into parental consent and family conversation timing.',
        },
        {
          title: 'Long-term Compatibility',
          description: 'Checking temperament, values, and chart harmony after marriage.',
        },
        {
          title: 'Timing & Right Steps',
          description: 'Identifying favorable planetary periods to move discussions forward thoughtfully.',
        },
      ],
      whoShouldConsider: [
        'You want clarity before taking steps toward a love marriage',
        'You want to understand auspicious timing to speak with families',
        'You wish to verify horoscope compatibility between both partners',
        'You seek objective astrological clarity on a major marriage decision',
      ],
      infoRequired: [
        'Both Partners’ Full Names',
        'Both Dates of Birth',
        'Both Birth Times',
        'Both Birth Places',
        'Current Situation & Key Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਲਵ ਮੈਰਿਜ ਮਾਰਗਦਰਸ਼ਨ',
      heroDescription:
        'ਪ੍ਰੇਮ ਵਿਆਹ, ਪਰਿਵਾਰਕ ਸਹਿਮਤੀ ਅਤੇ ਰਿਸ਼ਤੇ ਦੀ ਮਜ਼ਬੂਤੀ ਨਾਲ ਜੁੜੇ ਜੋਤਿਸ਼ ਪਹਿਲੂਆਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ।',
      aboutText:
        'ਪ੍ਰੇਮ ਵਿਆਹ ਵਿੱਚ ਪੰਜਵੇਂ ਭਾਵ (ਪਿਆਰ) ਅਤੇ ਸੱਤਵੇਂ ਭਾਵ (ਵਿਆਹ) ਦੇ ਆਪਸੀ ਸਬੰਧ ਦੀ ਮੁੱਖ ਭੂਮਿਕਾ ਹੁੰਦੀ ਹੈ। ਇਸ ਦੇ ਨਾਲ ਹੀ ਚੌਥੇ ਭਾਵ (ਪਰਿਵਾਰ) ਅਤੇ ਨੌਵੇਂ ਭਾਵ (ਕਿਸਮਤ) ਦਾ ਅਧਿਐਨ ਪਰਿਵਾਰਕ ਸਹਿਮਤੀ ਨੂੰ ਸਮਝਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਦੋਵਾਂ ਕੁੰਡਲੀਆਂ ਦਾ ਨਿਰਪੱਖ ਅਧਿਐਨ ਕਰਕੇ ਸਹੀ ਦਿਸ਼ਾ ਅਤੇ ਸੰਜਮ ਨਾਲ ਫ਼ੈਸਲਾ ਲੈਣ ਲਈ ਸਲਾਹ ਦਿੰਦੇ ਹਨ।',
      aboutHighlights: [
        'ਪੰਜਵੇਂ ਅਤੇ ਸੱਤਵੇਂ ਭਾਵ ਦਾ ਸਬੰਧ ਅਤੇ ਗ੍ਰਹਿ ਦ੍ਰਿਸ਼ਟੀ',
        'ਪਰਿਵਾਰਕ ਸਹਿਮਤੀ ਅਤੇ ਸਮਾਜਿਕ ਤਾਲਮੇਲ ਦਾ ਵਿਚਾਰ',
        'ਸ਼ਾਂਤ ਗੱਲਬਾਤ ਅਤੇ ਸਬਰ ਲਈ ਸਾਤਵਿਕ ਉਪਾਅ',
      ],
      topics: [
        {
          title: 'ਲਵ ਮੈਰਿਜ ਯੋਗ',
          description: 'ਕੁੰਡਲੀ ਵਿੱਚ ਪ੍ਰੇਮ ਸਬੰਧ ਦੇ ਵਿਆਹ ਵਿੱਚ ਬਦਲਣ ਵਾਲੇ ਗ੍ਰਹਿ ਯੋਗਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ।',
        },
        {
          title: 'ਪਰਿਵਾਰਕ ਸਹਿਮਤੀ ਵਿਚਾਰ',
          description: 'ਪਰਿਵਾਰਕ ਮਨਜ਼ੂਰੀ ਅਤੇ ਆਪਸੀ ਗੱਲਬਾਤ ਵਿੱਚ ਆਉਣ ਵਾਲੀਆਂ ਚੁਣੌਤੀਆਂ ਦਾ ਅਧਿਐਨ।',
        },
        {
          title: 'ਲੰਬੇ ਸਮੇਂ ਦੀ ਅਨੁਕੂਲਤਾ',
          description: 'ਵਿਆਹ ਤੋਂ ਬਾਅਦ ਦੋਵਾਂ ਸਾਥੀਆਂ ਵਿੱਚ ਸੁਭਾਅ ਅਤੇ ਗ੍ਰਹਿ ਤਾਲਮੇਲ ਦੀ ਜਾਂਚ।',
        },
        {
          title: 'ਸਹੀ ਸਮਾਂ ਅਤੇ ਕਦਮ',
          description: 'ਪਰਿਵਾਰ ਵਿੱਚ ਗੱਲ ਅੱਗੇ ਵਧਾਉਣ ਅਤੇ ਫ਼ੈਸਲਾ ਲੈਣ ਲਈ ਅਨੁਕੂਲ ਗ੍ਰਹਿ ਸਮਾਂ।',
        },
      ],
      whoShouldConsider: [
        'ਲਵ ਮੈਰਿਜ ਵੱਲ ਕਦਮ ਵਧਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਸਲਾਹ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਪਰਿਵਾਰ ਵਿੱਚ ਗੱਲ ਰੱਖਣ ਲਈ ਸਹੀ ਸਮਾਂ ਅਤੇ ਤਰੀਕਾ ਸਮਝਣਾ ਹੋਵੇ',
        'ਦੋਵਾਂ ਸਾਥੀਆਂ ਦੀ ਕੁੰਡਲੀ ਵਿੱਚ ਆਪਸੀ ਤਾਲਮੇਲ ਵੇਖਣਾ ਹੋਵੇ',
        'ਵਿਆਹ ਦੇ ਅਹਿਮ ਫ਼ੈਸਲੇ ਵਿੱਚ ਸਪਸ਼ਟਤਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਤੁਹਾਡਾ ਅਤੇ ਸਾਥੀ ਦਾ ਨਾਮ',
        'ਦੋਵਾਂ ਦੀਆਂ ਜਨਮ ਤਾਰੀਖਾਂ',
        'ਦੋਵਾਂ ਦਾ ਜਨਮ ਸਮਾਂ',
        'ਦੋਵਾਂ ਦਾ ਜਨਮ ਸਥਾਨ',
        'ਮੁੱਖ ਸਵਾਲ ਅਤੇ ਪਰਿਸਥਿਤੀ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'marriage-match': {
    en: {
      title: 'Marriage Match & Kundli Milan Guidance',
      heroDescription:
        'Comprehensive 36-Guna Ashtakoot matching, Manglik Dosha evaluation, and partner compatibility analysis.',
      aboutText:
        'Vedic Ashtakoot Milan (evaluating 8 factors totaling 36 Gunas) goes far beyond simple score counting—it examines mental harmony, family balance, health, and mutual resilience. Pandit Sarwan Ji looks beyond surface Guna points to study planetary house strength, genuine Manglik cancellation rules, and overall compatibility.',
      aboutHighlights: [
        'Traditional 36-Guna Ashtakoot compatibility evaluation',
        'Objective Manglik Dosha assessment and cancellation review',
        'Emotional, mental temperament, and health alignment',
      ],
      topics: [
        {
          title: 'Ashtakoot Guna Analysis',
          description: 'Detailed evaluation of all 8 Ashtakoot factors from Varna to Nadi.',
        },
        {
          title: 'Manglik Dosha Assessment',
          description: 'Balanced analysis of Mars placement and classical cancellation conditions.',
        },
        {
          title: 'Temperament & Health Harmony',
          description: 'Reviewing partner nature, vitality, and family adjustment.',
        },
        {
          title: 'Muhurat & Auspicious Guidance',
          description: 'Selecting auspicious dates, tithi, and lagna for wedding ceremonies.',
        },
      ],
      whoShouldConsider: [
        'You want to evaluate marriage proposals with Kundli matching',
        'You need clarity to remove confusion or fear around Manglik Dosha',
        'You want a deeper assessment of partner compatibility before commitment',
        'You seek balanced guidance on mental harmony between both families',
      ],
      infoRequired: [
        'Full Names of Bride & Groom',
        'Both Dates of Birth',
        'Both Exact Birth Times',
        'Both Birth Places',
        'Specific Questions or Concerns',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਵਿਆਹ ਅਤੇ ਕੁੰਡਲੀ ਮਿਲਾਨ ਸਲਾਹ',
      heroDescription:
        'ਅਸ਼ਟਕੂਟ ਗੁਣ ਮਿਲਾਨ, ਮਾਂਗਲਿਕ ਵਿਚਾਰ ਅਤੇ ਜੀਵਨਸਾਥੀ ਤਾਲਮੇਲ ਦਾ ਪੂਰਾ ਵਿਸ਼ਲੇਸ਼ਣ।',
      aboutText:
        'ਵੈਦਿਕ ਅਸ਼ਟਕੂਟ ਮਿਲਾਨ (36 ਗੁਣ) ਸਿਰਫ਼ ਅੰਕਾਂ ਦਾ ਜੋੜ ਨਹੀਂ, ਸਗੋਂ ਦੋ ਵਿਅਕਤੀਆਂ ਦੇ ਮਨ, ਪਰਿਵਾਰ ਅਤੇ ਸੁਭਾਅ ਦਾ ਡੂੰਘਾ ਮੇਲ ਹੈ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਸਿਰਫ਼ ਗੁਣਾਂ ਦੀ ਗਿਣਤੀ ਤੱਕ ਸੀਮਤ ਨਾ ਰਹਿ ਕੇ ਗ੍ਰਹਿਆਂ ਦੀ ਤਾਕਤ, ਮਾਂਗਲਿਕ ਦੋਸ਼ ਦੇ ਅਸਲ ਪ੍ਰਭਾਵ, ਪਰਿਹਾਰ ਅਤੇ ਸਿਹਤ-ਸੁਭਾਅ ਦੇ ਤਾਲਮੇਲ ਦਾ ਪੂਰਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦੇ ਹਨ।',
      aboutHighlights: [
        '36 ਗੁਣ ਅਸ਼ਟਕੂਟ ਮਿਲਾਨ ਦਾ ਸ਼ਾਸਤਰੀ ਅਧਿਐਨ',
        'ਮੰਗਲ ਦੋਸ਼ ਦਾ ਅਸਲ ਪ੍ਰਭਾਵ ਅਤੇ ਪਰਿਹਾਰ ਵਿਚਾਰ',
        'ਮਾਨਸਿਕ, ਭਾਵਨਾਤਮਕ ਅਤੇ ਸਿਹਤ ਅਨੁਕੂਲਤਾ',
      ],
      topics: [
        {
          title: 'ਅਸ਼ਟਕੂਟ ਗੁਣ ਵਿਸ਼ਲੇਸ਼ਣ',
          description: 'ਵਰਣ ਤੋਂ ਲੈ ਕੇ ਨਾੜੀ ਤੱਕ 8 ਕੂਟਾਂ ਦਾ ਵਿਸਥਾਰ ਸਹਿਤ ਪ੍ਰਮਾਣਿਕ ਅਧਿਐਨ।',
        },
        {
          title: 'ਮਾਂਗਲਿਕ ਦੋਸ਼ ਜਾਂਚ',
          description: 'ਮਾਂਗਲਿਕ ਸਥਿਤੀ ਦਾ ਨਿਰਪੱਖ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਦੋਸ਼ ਰੱਦ ਹੋਣ ਦੇ ਯੋਗਾਂ ਦੀ ਸਮਝ।',
        },
        {
          title: 'ਸੁਭਾਅ ਅਤੇ ਸਿਹਤ ਤਾਲਮੇਲ',
          description: 'ਜੀਵਨਸਾਥੀ ਦੇ ਸੁਭਾਅ, ਸਿਹਤ ਅਤੇ ਪਰਿਵਾਰਕ ਤਾਲਮੇਲ ਦਾ ਵਿਚਾਰ।',
        },
        {
          title: 'ਮੁਹੂਰਤ ਅਤੇ ਸ਼ੁਭ ਮਾਰਗਦਰਸ਼ਨ',
          description: 'ਵਿਆਹ ਲਈ ਸ਼ੁਭ ਲਗਨ, ਤਿਥੀ ਅਤੇ ਨਕਸ਼ੱਤਰ ਦੀ ਚੋਣ।',
        },
      ],
      whoShouldConsider: [
        'ਵਿਆਹ ਲਈ ਆਏ ਰਿਸ਼ਤਿਆਂ ਵਿੱਚ ਗੁਣ ਮਿਲਾਨ ਕਰਵਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਮਾਂਗਲਿਕ ਦੋਸ਼ ਨੂੰ ਲੈ ਕੇ ਕਿਸੇ ਭਰਮ ਜਾਂ ਡਰ ਨੂੰ ਦੂਰ ਕਰਨਾ ਹੋਵੇ',
        'ਕੁੰਡਲੀ ਦੇ ਆਧਾਰ ਤੇ ਜੀਵਨਸਾਥੀ ਦੀ ਅਨੁਕੂਲਤਾ ਸਮਝਣੀ ਹੋਵੇ',
        'ਵਿਆਹ ਤੋਂ ਪਹਿਲਾਂ ਦੋਵਾਂ ਪਰਿਵਾਰਾਂ ਵਿੱਚ ਤਾਲਮੇਲ ਵਿਚਾਰਨਾ ਹੋਵੇ',
      ],
      infoRequired: [
        'ਮੁੰਡੇ ਅਤੇ ਕੁੜੀ ਦਾ ਨਾਮ',
        'ਦੋਵਾਂ ਦੀਆਂ ਜਨਮ ਤਾਰੀਖਾਂ',
        'ਦੋਵਾਂ ਦਾ ਜਨਮ ਸਮਾਂ',
        'ਦੋਵਾਂ ਦਾ ਜਨਮ ਸਥਾਨ',
        'ਖ਼ਾਸ ਸਵਾਲ ਜਾਂ ਸ਼ੰਕਾ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  family: {
    en: {
      title: 'Family & Home Life Guidance',
      heroDescription:
        'Consultation for domestic harmony, resolving household tension, and improving family understanding.',
      aboutText:
        'The 4th house represents home, comfort, and maternal warmth, while the Moon governs emotional balance within a household. When challenging planetary influences affect these areas, domestic tension or frequent misunderstandings may arise. Pandit Sarwan Ji offers Kundli-based Vedic suggestions to restore calm dialogue and peaceful household energy.',
      aboutHighlights: [
        'Study of the 4th house and Moon placement',
        'Improving mutual respect and communication among family members',
        'Simple, sattvic home harmony remedies',
      ],
      topics: [
        {
          title: 'Domestic Peace & Harmony',
          description: 'Guidance to maintain warmth, calm, and mutual balance at home.',
        },
        {
          title: 'Inter-family Dynamics',
          description: 'Understanding planetary influences between parents, siblings, and elders.',
        },
        {
          title: 'Stress & Conflict Resolution',
          description: 'Identifying recurring astrological triggers behind household friction.',
        },
        {
          title: 'Vedic Remedies for Home',
          description: 'Positive daily practices, charity, and peaceful prayers for household calm.',
        },
      ],
      whoShouldConsider: [
        'Your household experiences recurring stress or frequent arguments',
        'Distance or communication gaps are growing between family members',
        'You seek perspective on family home or property matters',
        'You wish to cultivate calm, positive atmosphere at home',
      ],
      infoRequired: [
        'Applicant / Key Family Member Name',
        'Birth Details (Date, Time & Place)',
        'Brief Summary of Family Situation',
        'Main Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਪਰਿਵਾਰ ਅਤੇ ਗ੍ਰਹਿਸਥ ਜੀਵਨ',
      heroDescription:
        'ਪਰਿਵਾਰਕ ਸਾਂਝ, ਘਰੇਲੂ ਕਲੇਸ਼ ਸ਼ਾਂਤੀ ਅਤੇ ਪਰਿਵਾਰਕ ਮੈਂਬਰਾਂ ਵਿੱਚ ਤਾਲਮੇਲ ਲਈ ਸਲਾਹ।',
      aboutText:
        'ਚੌਥੇ ਭਾਵ ਨੂੰ ਵੈਦਿਕ ਜੋਤਿਸ਼ ਵਿੱਚ ਸੁੱਖ ਭਾਵ ਅਤੇ ਗ੍ਰਹਿਸਥ ਜੀਵਨ ਦਾ ਕੇਂਦਰ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ। ਚੰਦਰ ਗ੍ਰਹਿ ਮਨ ਅਤੇ ਪਰਿਵਾਰਕ ਭਾਵਨਾਵਾਂ ਦਾ ਕਾਰਕ ਹੈ। ਜਦੋਂ ਚੌਥੇ ਭਾਵ ਜਾਂ ਚੰਦਰਮਾ ਤੇ ਕਠੋਰ ਗ੍ਰਹਿਆਂ ਦਾ ਪ੍ਰਭਾਵ ਹੋਵੇ ਤਾਂ ਘਰ ਵਿੱਚ ਅਸ਼ਾਂਤੀ ਜਾਂ ਮਨਮੁਟਾਵ ਪੈਦਾ ਹੋ ਸਕਦਾ ਹੈ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਘਰ ਵਿੱਚ ਸਕਾਰਾਤਮਕ ਮਾਹੌਲ ਅਤੇ ਆਪਸੀ ਸਮਝ ਵਧਾਉਣ ਲਈ ਕੁੰਡਲੀ ਅਨੁਸਾਰ ਸੌਖੇ ਉਪਾਅ ਦੱਸਦੇ ਹਨ।',
      aboutHighlights: [
        'ਚੌਥੇ ਭਾਵ ਅਤੇ ਚੰਦਰ ਗ੍ਰਹਿ ਦੀ ਸਥਿਤੀ ਦਾ ਅਧਿਐਨ',
        'ਪਰਿਵਾਰਕ ਮੈਂਬਰਾਂ ਵਿੱਚ ਆਪਸੀ ਤਾਲਮੇਲ ਅਤੇ ਸਤਿਕਾਰ',
        'ਘਰੇਲੂ ਸ਼ਾਂਤੀ ਅਤੇ ਸਕਾਰਾਤਮਕ ਮਾਹੌਲ ਦੇ ਸੌਖੇ ਉਪਾਅ',
      ],
      topics: [
        {
          title: 'ਘਰੇਲੂ ਸ਼ਾਂਤੀ ਅਤੇ ਸੁੱਖ',
          description: 'ਘਰ ਵਿੱਚ ਸੁੱਖ-ਸ਼ਾਂਤੀ ਅਤੇ ਪਿਆਰ ਭਰਿਆ ਮਾਹੌਲ ਬਣਾਈ ਰੱਖਣ ਲਈ ਮਾਰਗਦਰਸ਼ਨ।',
        },
        {
          title: 'ਪਰਿਵਾਰਕ ਰਿਸ਼ਤਿਆਂ ਦਾ ਤਾਲਮੇਲ',
          description: 'ਮਾਤਾ-ਪਿਤਾ, ਭੈਣ-ਭਰਾ ਅਤੇ ਪਰਿਵਾਰ ਦੇ ਹੋਰ ਮੈਂਬਰਾਂ ਨਾਲ ਰਿਸ਼ਤੇ ਸੁਧਾਰਨ ਦਾ ਵਿਚਾਰ।',
        },
        {
          title: 'ਤਣਾਅ ਅਤੇ ਮਨਮੁਟਾਵ ਦਾ ਹੱਲ',
          description: 'ਪਰਿਵਾਰਕ ਖਿੱਚੋਤਾਣ ਅਤੇ ਬੇਚੈਨੀ ਦੇ ਜੋਤਿਸ਼ ਕਾਰਨਾਂ ਨੂੰ ਸਮਝਣਾ।',
        },
        {
          title: 'ਘਰ ਲਈ ਵੈਦਿਕ ਉਪਾਅ',
          description: 'ਸਾਤਵਿਕ ਦਾਨ, ਮੰਤਰ ਅਤੇ ਪੂਜਾ ਰਾਹੀਂ ਘਰ ਵਿੱਚ ਸ਼ਾਂਤ ਊਰਜਾ ਦਾ ਸੰਚਾਰ।',
        },
      ],
      whoShouldConsider: [
        'ਘਰ ਵਿੱਚ ਬਿਨਾਂ ਕਾਰਨ ਤਣਾਅ ਜਾਂ ਕਲੇਸ਼ ਮਹਿਸੂਸ ਹੋ ਰਿਹਾ ਹੋਵੇ',
        'ਪਰਿਵਾਰਕ ਮੈਂਬਰਾਂ ਦੀ ਆਪਸੀ ਗੱਲਬਾਤ ਵਿੱਚ ਦੂਰੀ ਆ ਰਹੀ ਹੋਵੇ',
        'ਘਰ ਦੇ ਸੁੱਖ ਅਤੇ ਜਾਇਦਾਦ ਸਬੰਧੀ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚ ਸਲਾਹ ਚਾਹੀਦੀ ਹੋਵੇ',
        'ਘਰ ਵਿੱਚ ਸ਼ਾਂਤ ਅਤੇ ਸਕਾਰਾਤਮਕ ਮਾਹੌਲ ਬਣਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਮੁੱਖ ਪਰਿਵਾਰਕ ਮੈਂਬਰ ਦਾ ਨਾਮ',
        'ਜਨਮ ਵੇਰਵੇ (ਤਾਰੀਖ, ਸਮਾਂ ਅਤੇ ਸਥਾਨ)',
        'ਪਰਿਵਾਰਕ ਹਾਲਾਤਾਂ ਦਾ ਸੰਖੇਪ ਵੇਰਵਾ',
        'ਮੁੱਖ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  santan: {
    en: {
      title: 'Child / Santan Guidance',
      heroDescription:
        'Astrological study regarding childbirth prospects, children’s temperament, focus, and education path.',
      aboutText:
        'In Vedic astrology, the 5th house governs children, intellect, and creative potential, with Jupiter serving as the natural significator. Reviewing the 5th house, its lord, and Jupiter across parents’ and children’s charts offers valuable perspective on childbirth questions, study focus, and nurturing a child’s natural strengths.',
      aboutHighlights: [
        'Analysis of the 5th house, 5th lord, and Jupiter',
        'Understanding children’s temperament, focus, and academic leanings',
        'Calm, sattvic Vedic remedies for family well-being',
      ],
      topics: [
        {
          title: 'Santan Yoga Analysis',
          description: 'Traditional assessment of the 5th house and favorable planetary dashas.',
        },
        {
          title: 'Child Education & Focus',
          description: 'Insights into concentration, learning style, and academic growth.',
        },
        {
          title: 'Temperament & Strengths',
          description: 'Understanding innate talents and supportive fields for your child.',
        },
        {
          title: 'Spiritual Well-being',
          description: 'Gentle Vedic mantras and charitable practices for mental balance.',
        },
      ],
      whoShouldConsider: [
        'You have questions about Santan Yoga and planetary timing',
        'You want to understand your child’s study focus or career direction',
        'You wish to support positive habits and emotional calm in your child',
        'You seek traditional Vedic guidance for your child’s future',
      ],
      infoRequired: [
        'Parents’ or Child’s Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Main Question Regarding Child / Santan',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਸੰਤਾਨ ਸਬੰਧੀ ਮਾਰਗਦਰਸ਼ਨ',
      heroDescription:
        'ਸੰਤਾਨ ਸੁੱਖ, ਬੱਚਿਆਂ ਦੇ ਸੁਭਾਅ, ਪੜ੍ਹਾਈ ਅਤੇ ਭਵਿੱਖ ਦੀ ਦਿਸ਼ਾ ਲਈ ਜੋਤਿਸ਼ ਅਧਿਐਨ।',
      aboutText:
        'ਵੈਦਿਕ ਜੋਤਿਸ਼ ਵਿੱਚ ਪੰਜਵਾਂ ਭਾਵ ਸੰਤਾਨ, ਬੁੱਧੀ ਅਤੇ ਗਿਆਨ ਦਾ ਭਾਵ ਹੈ ਅਤੇ ਗੁਰੂ (ਬ੍ਰਹਸਪਤੀ) ਸੰਤਾਨ ਦੇ ਮੁੱਖ ਕਾਰਕ ਗ੍ਰਹਿ ਹਨ। ਮਾਤਾ-ਪਿਤਾ ਜਾਂ ਬੱਚੇ ਦੀ ਕੁੰਡਲੀ ਵਿੱਚ ਪੰਜਵੇਂ ਭਾਵ ਅਤੇ ਗੁਰੂ ਦੀ ਸਥਿਤੀ ਦਾ ਅਧਿਐਨ ਸੰਤਾਨ ਸਬੰਧੀ ਸਵਾਲਾਂ, ਬੱਚਿਆਂ ਦੀ ਪੜ੍ਹਾਈ, ਇਕਾਗਰਤਾ ਅਤੇ ਸੁਭਾਅ ਨੂੰ ਸਮਝਣ ਵਿੱਚ ਬਹੁਤ ਸਹਾਇਕ ਹੁੰਦਾ ਹੈ।',
      aboutHighlights: [
        'ਪੰਜਵੇਂ ਭਾਵ, ਪੰਜਵੇਂ ਸੁਆਮੀ ਅਤੇ ਗੁਰੂ ਗ੍ਰਹਿ ਦਾ ਅਧਿਐਨ',
        'ਬੱਚਿਆਂ ਦੇ ਸੁਭਾਅ, ਰੁਚੀ ਅਤੇ ਪੜ੍ਹਾਈ ਦੀ ਦਿਸ਼ਾ',
        'ਸੰਤਾਨ ਪੱਖ ਲਈ ਸਾਤਵਿਕ ਵੈਦਿਕ ਉਪਾਅ',
      ],
      topics: [
        {
          title: 'ਸੰਤਾਨ ਯੋਗ ਵਿਸ਼ਲੇਸ਼ਣ',
          description: 'ਕੁੰਡਲੀ ਵਿੱਚ ਸੰਤਾਨ ਭਾਵ, ਗ੍ਰਹਿ ਦਸ਼ਾ ਅਤੇ ਸ਼ੁਭ ਸਮੇਂ ਦਾ ਸ਼ਾਸਤਰੀ ਅਧਿਐਨ।',
        },
        {
          title: 'ਬੱਚਿਆਂ ਦੀ ਪੜ੍ਹਾਈ ਅਤੇ ਧਿਆਨ',
          description: 'ਬੱਚਿਆਂ ਦੀ ਇਕਾਗਰਤਾ, ਵਿੱਦਿਆ ਅਤੇ ਬੌਧਿਕ ਵਿਕਾਸ ਲਈ ਸਹੀ ਦਿਸ਼ਾ।',
        },
        {
          title: 'ਸੁਭਾਅ ਅਤੇ ਖੂਬੀਆਂ',
          description: 'ਬੱਚੇ ਦੇ ਸੁਭਾਅ, ਅੰਦਰੂਨੀ ਪ੍ਰਤਿਭਾ ਅਤੇ ਅਨੁਕੂਲ ਖੇਤਰਾਂ ਦੀ ਪਛਾਣ।',
        },
        {
          title: 'ਮਾਨਸਿਕ ਅਤੇ ਅਧਿਆਤਮਿਕ ਸੁੱਖ',
          description: 'ਬੱਚਿਆਂ ਦੀ ਸਿਹਤ ਅਤੇ ਮਾਨਸਿਕ ਸੰਤੁਲਨ ਲਈ ਸੌਖੇ ਵੈਦਿਕ ਮੰਤਰ ਅਤੇ ਦਾਨ।',
        },
      ],
      whoShouldConsider: [
        'ਸੰਤਾਨ ਸੁੱਖ ਅਤੇ ਗ੍ਰਹਿ ਅਨੁਕੂਲਤਾ ਨਾਲ ਜੁੜੇ ਸਵਾਲ ਵਿਚਾਰਨੇ ਹੋਣ',
        'ਬੱਚੇ ਦੀ ਪੜ੍ਹਾਈ, ਇਕਾਗਰਤਾ ਜਾਂ ਕਰੀਅਰ ਦੀ ਦਿਸ਼ਾ ਸਮਝਣੀ ਹੋਵੇ',
        'ਬੱਚੇ ਦੇ ਸੁਭਾਅ ਅਤੇ ਆਦਤਾਂ ਵਿੱਚ ਸਕਾਰਾਤਮਕ ਸੁਧਾਰ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਸੰਤਾਨ ਦੇ ਭਵਿੱਖ ਲਈ ਸਹੀ ਸਮੇਂ ਤੇ ਸਹੀ ਸਲਾਹ ਦੇ ਇੱਛੁਕ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਮਾਤਾ-ਪਿਤਾ ਜਾਂ ਬੱਚੇ ਦਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਸੰਤਾਨ ਸਬੰਧੀ ਮੁੱਖ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  career: {
    en: {
      title: 'Career Guidance',
      heroDescription:
        'Janam Kundli consultation for career direction, choosing the right field, and long-term professional planning.',
      aboutText:
        'The 10th house (Karma Bhava) governs profession and public recognition, working together with the 1st, 6th, and 11th houses as well as the Sun, Saturn, and Mercury. Pandit Sarwan Ji studies your Rashi and Dashamsha (D10) chart to identify natural career strengths and suitable professional transitions.',
      aboutHighlights: [
        'In-depth analysis of the 10th house, 10th lord, and D10 chart',
        'Comparing suitability for salaried employment vs. independent business',
        'Understanding favorable planetary cycles for career growth',
      ],
      topics: [
        {
          title: 'Career Stream Selection',
          description: 'Identifying fields aligned with your innate strengths and planetary placements.',
        },
        {
          title: 'Growth & Advancement',
          description: 'Astrological outlook for stability, recognition, and steady progression.',
        },
        {
          title: 'Career Switch / Transition',
          description: 'Evaluating planetary dashas before changing industry or starting anew.',
        },
        {
          title: 'Overcoming Obstacles',
          description: 'Practical guidance to address recurring workplace stagnation.',
        },
      ],
      whoShouldConsider: [
        'You feel unsure about choosing the right career stream or industry',
        'You are considering a career switch or shift to business',
        'You feel stuck or unfulfilled in your current professional path',
        'You want to plan long-term career steps around favorable periods',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Current Role & Career Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਕਰੀਅਰ ਮਾਰਗਦਰਸ਼ਨ',
      heroDescription:
        'ਕਰੀਅਰ ਦੀ ਦਿਸ਼ਾ, ਸਹੀ ਕਾਰਜ-ਖੇਤਰ ਦੀ ਚੋਣ ਅਤੇ ਭਵਿੱਖ ਦੀ ਯੋਜਨਾ ਲਈ ਜਨਮ ਕੁੰਡਲੀ ਅਨੁਸਾਰ ਸਲਾਹ।',
      aboutText:
        'ਦਸਵੇਂ ਭਾਵ ਨੂੰ ਕਰਮ ਭਾਵ (ਕਰੀਅਰ ਅਤੇ ਇੱਜ਼ਤ) ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ। ਸੂਰਜ, ਸ਼ਨੀ ਅਤੇ ਬੁੱਧ ਗ੍ਰਹਿ ਕਰੀਅਰ ਦੇ ਮੁੱਖ ਸੰਚਾਲਕ ਹਨ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਤੁਹਾਡੀ ਜਨਮ ਕੁੰਡਲੀ ਅਤੇ ਦਸ਼ਮਾਂਸ਼ (D10) ਚਾਰਟ ਦੇ ਆਧਾਰ ਤੇ ਤੁਹਾਡੀ ਕੁਦਰਤੀ ਪ੍ਰਤਿਭਾ ਅਨੁਸਾਰ ਸਭ ਤੋਂ ਢੁਕਵਾਂ ਕਾਰਜ-ਖੇਤਰ ਚੁਣਨ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਨ।',
      aboutHighlights: [
        'ਦਸਵੇਂ ਭਾਵ, ਦਸ਼ਮਾਂਸ਼ (D10) ਅਤੇ ਕਰਮੇਸ਼ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ',
        'ਨੌਕਰੀ ਅਤੇ ਵਪਾਰ ਵਿੱਚੋਂ ਢੁਕਵੇਂ ਵਿਕਲਪ ਦਾ ਵਿਚਾਰ',
        'ਕਰੀਅਰ ਵਿੱਚ ਤਰੱਕੀ ਲਈ ਅਨੁਕੂਲ ਸਮਾਂ ਚੱਕਰ',
      ],
      topics: [
        {
          title: 'ਕਰੀਅਰ ਖੇਤਰ ਦੀ ਚੋਣ',
          description: 'ਤੁਹਾਡੀ ਪ੍ਰਤਿਭਾ ਅਤੇ ਗ੍ਰਹਿ ਸਥਿਤੀ ਅਨੁਸਾਰ ਸਭ ਤੋਂ ਵਧੀਆ ਕਾਰਜ-ਖੇਤਰ ਦੀ ਪਛਾਣ।',
        },
        {
          title: 'ਤਰੱਕੀ ਅਤੇ ਸਥਿਰਤਾ',
          description: 'ਕਰੀਅਰ ਵਿੱਚ ਸਥਿਰਤਾ, ਮਾਨ-ਸਨਮਾਨ ਅਤੇ ਅੱਗੇ ਵਧਣ ਦੇ ਜੋਤਿਸ਼ ਮੌਕੇ।',
        },
        {
          title: 'ਕਰੀਅਰ ਬਦਲਾਅ ਵਿਚਾਰ',
          description: 'ਖੇਤਰ ਬਦਲਣ ਜਾਂ ਨਵੀਂ ਸ਼ੁਰੂਆਤ ਕਰਨ ਲਈ ਅਨੁਕੂਲ ਗ੍ਰਹਿ ਦਸ਼ਾ ਦਾ ਵਿਚਾਰ।',
        },
        {
          title: 'ਰੁਕਾਵਟਾਂ ਦੂਰ ਕਰਨ ਦੀ ਸਲਾਹ',
          description: 'ਕੰਮਕਾਜ ਵਿੱਚ ਆਉਣ ਵਾਲੀਆਂ ਮੁਸ਼ਕਲਾਂ ਨੂੰ ਸਮਝਣ ਅਤੇ ਸੁਲਝਾਉਣ ਦੇ ਉਪਾਅ।',
        },
      ],
      whoShouldConsider: [
        'ਕਰੀਅਰ ਦੇ ਸਹੀ ਖੇਤਰ ਦੀ ਚੋਣ ਨੂੰ ਲੈ ਕੇ ਦੁਵਿਧਾ ਵਿੱਚ ਹੋਵੋ',
        'ਨੌਕਰੀ ਜਾਂ ਵਪਾਰ ਵਿੱਚ ਬਦਲਾਅ ਕਰਨ ਬਾਰੇ ਸੋਚ ਰਹੇ ਹੋਵੋ',
        'ਮੌਜੂਦਾ ਕੰਮ ਵਿੱਚ ਸੰਤੁਸ਼ਟੀ ਜਾਂ ਤਰੱਕੀ ਦੀ ਕਮੀ ਮਹਿਸੂਸ ਹੋ ਰਹੀ ਹੋਵੇ',
        'ਭਵਿੱਖ ਦੀ ਯੋਜਨਾ ਲਈ ਸਹੀ ਸਮਾਂ ਅਤੇ ਦਿਸ਼ਾ ਜਾਣਨਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਮੌਜੂਦਾ ਕੰਮ ਅਤੇ ਕਰੀਅਰ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  job: {
    en: {
      title: 'Job & Employment Consultation',
      heroDescription:
        'Astrological guidance for new job opportunities, workplace stability, transfers, and interviews.',
      aboutText:
        'The 6th house represents service and daily employment, while the 10th house represents role and responsibility, with Saturn acting as the key planet of steady work. Analyzing dasha and transit periods helps clarify delays in securing a job, workplace stress, and auspicious windows for interviews or transitions.',
      aboutHighlights: [
        'Analysis of the 6th and 10th house planetary combinations',
        'Favorable transit timings for job search and transitions',
        'Harmony with seniors, colleagues, and workplace stability',
      ],
      topics: [
        {
          title: 'New Job Prospects',
          description: 'Identifying supportive windows for applications, offers, and interviews.',
        },
        {
          title: 'Job Change Timing',
          description: 'Assessing dasha cycles before switching from your current organization.',
        },
        {
          title: 'Workplace Stability',
          description: 'Guidance on job security, consistency, and reducing day-to-day stress.',
        },
        {
          title: 'Government / Private Sector',
          description: 'Evaluating chart inclinations toward public service or corporate roles.',
        },
      ],
      whoShouldConsider: [
        'You are actively seeking a new job or waiting for an offer',
        'You are planning a job switch, relocation, or transfer',
        'You experience stress or instability at your current workplace',
        'You want to check favorable timing for exams or interviews',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Specific Job-Related Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਨੌਕਰੀ ਅਤੇ ਰੁਜ਼ਗਾਰ ਸਲਾਹ',
      heroDescription:
        'ਨਵੀਂ ਨੌਕਰੀ ਪ੍ਰਾਪਤੀ, ਕੰਮਕਾਜ ਵਿੱਚ ਸਥਿਰਤਾ, ਤਬਾਦਲੇ ਅਤੇ ਇੰਟਰਵਿਊ ਲਈ ਜੋਤਿਸ਼ ਸਲਾਹ।',
      aboutText:
        'ਛੇਵਾਂ ਭਾਵ ਸੇਵਾ ਅਤੇ ਨੌਕਰੀ ਦਾ ਪ੍ਰਤੀਕ ਹੈ, ਜਦਕਿ ਦਸਵਾਂ ਭਾਵ ਅਹੁਦੇ ਅਤੇ ਜ਼ਿੰਮੇਵਾਰੀ ਦਾ। ਸ਼ਨੀ ਗ੍ਰਹਿ ਨੌਕਰੀ ਅਤੇ ਮਿਹਨਤ ਦਾ ਮੁੱਖ ਕਾਰਕ ਹੈ। ਨੌਕਰੀ ਮਿਲਣ ਵਿੱਚ ਦੇਰੀ, ਕੰਮਕਾਜ ਵਿੱਚ ਤਣਾਅ ਜਾਂ ਨੌਕਰੀ ਬਦਲਣ ਦੇ ਸਹੀ ਸਮੇਂ ਨੂੰ ਸਮਝਣ ਲਈ ਦਸ਼ਾ ਅਤੇ ਗੋਚਰ ਦਾ ਅਧਿਐਨ ਬਹੁਤ ਸਹਾਇਕ ਹੁੰਦਾ ਹੈ।',
      aboutHighlights: [
        'ਛੇਵੇਂ ਅਤੇ ਦਸਵੇਂ ਭਾਵ ਦੇ ਗ੍ਰਹਿ ਯੋਗਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ',
        'ਨੌਕਰੀ ਪ੍ਰਾਪਤੀ ਅਤੇ ਬਦਲਾਅ ਲਈ ਅਨੁਕੂਲ ਗੋਚਰ ਸਮਾਂ',
        'ਕੰਮ ਵਾਲੀ ਥਾਂ ਤੇ ਅਧਿਕਾਰੀਆਂ ਅਤੇ ਸਾਥੀਆਂ ਨਾਲ ਤਾਲਮੇਲ',
      ],
      topics: [
        {
          title: 'ਨਵੀਂ ਨੌਕਰੀ ਦੇ ਮੌਕੇ',
          description: 'ਨਵੀਂ ਨੌਕਰੀ ਮਿਲਣ, ਅਰਜ਼ੀ ਦੇਣ ਅਤੇ ਇੰਟਰਵਿਊ ਲਈ ਅਨੁਕੂਲ ਸਮੇਂ ਦੀ ਪਛਾਣ।',
        },
        {
          title: 'ਨੌਕਰੀ ਬਦਲਣ ਦਾ ਸਮਾਂ',
          description: 'ਮੌਜੂਦਾ ਨੌਕਰੀ ਛੱਡ ਕੇ ਨਵੀਂ ਥਾਂ ਜਾਣ ਦਾ ਸਹੀ ਸਮਾਂ ਅਤੇ ਗ੍ਰਹਿ ਦਸ਼ਾ।',
        },
        {
          title: 'ਕੰਮਕਾਜ ਵਿੱਚ ਸਥਿਰਤਾ',
          description: 'ਕੰਮ ਵਾਲੀ ਥਾਂ ਤੇ ਸੁਰੱਖਿਆ, ਸਥਿਰਤਾ ਅਤੇ ਤਣਾਅ ਘਟਾਉਣ ਲਈ ਸਲਾਹ।',
        },
        {
          title: 'ਸਰਕਾਰੀ / ਪ੍ਰਾਈਵੇਟ ਖੇਤਰ',
          description: 'ਸਰਕਾਰੀ ਅਤੇ ਨਿੱਜੀ ਖੇਤਰ ਵਿੱਚ ਮੌਕਿਆਂ ਦਾ ਕੁੰਡਲੀ ਅਨੁਸਾਰ ਮੁਲਾਂਕਣ।',
        },
      ],
      whoShouldConsider: [
        'ਨਵੀਂ ਨੌਕਰੀ ਦੀ ਤਲਾਸ਼ ਵਿੱਚ ਹੋਵੋ ਅਤੇ ਢੁਕਵਾਂ ਸਮਾਂ ਜਾਣਨਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਮੌਜੂਦਾ ਨੌਕਰੀ ਵਿੱਚ ਤਬਾਦਲੇ ਜਾਂ ਬਦਲਾਅ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਹੇ ਹੋਵੋ',
        'ਕੰਮ ਵਾਲੀ ਥਾਂ ਤੇ ਤਣਾਅ ਜਾਂ ਅਸਥਿਰਤਾ ਦਾ ਸਾਹਮਣਾ ਕਰ ਰਹੇ ਹੋਵੋ',
        'ਇੰਟਰਵਿਊ ਜਾਂ ਪ੍ਰੀਖਿਆ ਲਈ ਅਨੁਕੂਲ ਸਮਾਂ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਨੌਕਰੀ ਸਬੰਧੀ ਖ਼ਾਸ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  promotion: {
    en: {
      title: 'Promotion & Professional Growth',
      heroDescription:
        'Guidance for stalled promotions, salary increments, leadership opportunities, and workplace recognition.',
      aboutText:
        'Workplace advancement and leadership depend significantly on the strength of the Sun (authority and recognition), Jupiter (wisdom), and the 10th house lord. When dedicated hard work does not bring expected promotions, reviewing planetary transits and Rahu/Saturn influences on the 10th house offers clarity and sattvic guidance.',
      aboutHighlights: [
        'Close study of Sun, Jupiter, and 10th house lord strength',
        'Planetary periods supportive of promotion and appraisals',
        'Building workplace recognition and leadership confidence',
      ],
      topics: [
        {
          title: 'Promotion Timing',
          description: 'Analyzing favorable dasha periods for advancement and senior roles.',
        },
        {
          title: 'Leadership & Recognition',
          description: 'Practical Vedic guidance to strengthen authority and professional presence.',
        },
        {
          title: 'Appraisal & Increment',
          description: 'Understanding planetary yogas linked to compensation and rewards.',
        },
        {
          title: 'Managing Office Politics',
          description: 'Maintaining constructive rapport with seniors and colleagues.',
        },
      ],
      whoShouldConsider: [
        'You have waited long for a promotion or overdue appraisal',
        'Your efforts are frequently overlooked at work',
        'You want to check timing for higher leadership responsibility',
        'You wish to understand recurring delays in career advancement',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Promotion & Career Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਤਰੱਕੀ ਅਤੇ ਪੇਸ਼ੇਵਰ ਵਾਧਾ',
      heroDescription:
        'ਪਦਉੱਨਤੀ (Promotion), ਤਨਖ਼ਾਹ ਵਾਧੇ, ਅਗਵਾਈ ਦੇ ਮੌਕੇ ਅਤੇ ਕੰਮਕਾਜ ਵਿੱਚ ਮਾਨ-ਸਨਮਾਨ ਲਈ ਸਲਾਹ।',
      aboutText:
        'ਕੰਮਕਾਜ ਵਿੱਚ ਤਰੱਕੀ ਅਤੇ ਅਧਿਕਾਰ ਸੂਰਜ (ਸਨਮਾਨ), ਗੁਰੂ (ਗਿਆਨ) ਅਤੇ ਦਸਵੇਂ ਭਾਵ ਦੇ ਸੁਆਮੀ ਦੀ ਅਨੁਕੂਲਤਾ ਤੇ ਨਿਰਭਰ ਕਰਦੇ ਹਨ। ਜੇਕਰ ਸਖ਼ਤ ਮਿਹਨਤ ਦੇ ਬਾਵਜੂਦ ਪਦਉੱਨਤੀ ਜਾਂ ਸਹੀ ਕਦਰ ਨਾ ਮਿਲ ਰਹੀ ਹੋਵੇ, ਤਾਂ ਕੁੰਡਲੀ ਵਿੱਚ ਸੂਰਜ ਅਤੇ ਦਸਵੇਂ ਭਾਵ ਦਾ ਅਧਿਐਨ ਕਰਕੇ ਸਾਤਵਿਕ ਉਪਾਅ ਕੀਤੇ ਜਾ ਸਕਦੇ ਹਨ।',
      aboutHighlights: [
        'ਸੂਰਜ, ਗੁਰੂ ਅਤੇ ਦਸਵੇਂ ਭਾਵ ਦੇ ਸੁਆਮੀ ਦੀ ਤਾਕਤ ਦਾ ਅਧਿਐਨ',
        'ਤਰੱਕੀ ਅਤੇ ਇਨਕ੍ਰੀਮੈਂਟ ਲਈ ਅਨੁਕੂਲ ਗ੍ਰਹਿ ਯੋਗ',
        'ਕੰਮਕਾਜ ਵਿੱਚ ਪਛਾਣ ਅਤੇ ਅਗਵਾਈ ਸਮਰੱਥਾ ਦਾ ਵਿਕਾਸ',
      ],
      topics: [
        {
          title: 'ਤਰੱਕੀ ਦਾ ਸਮਾਂ',
          description: 'ਪਦਉੱਨਤੀ ਅਤੇ ਉੱਚ ਅਹੁਦਾ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਅਨੁਕੂਲ ਗ੍ਰਹਿ ਦਸ਼ਾ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ।',
        },
        {
          title: 'ਅਗਵਾਈ ਅਤੇ ਮਾਨ-ਸਨਮਾਨ',
          description: 'ਕੰਮ ਵਾਲੀ ਥਾਂ ਤੇ ਅਗਵਾਈ ਸਮਰੱਥਾ, ਇੱਜ਼ਤ ਅਤੇ ਪ੍ਰਭਾਵ ਵਧਾਉਣ ਦੇ ਉਪਾਅ।',
        },
        {
          title: 'ਤਨਖ਼ਾਹ ਅਤੇ ਅਪ੍ਰੇਜ਼ਲ',
          description: 'ਤਨਖ਼ਾਹ ਵਾਧੇ ਅਤੇ ਵਿੱਤੀ ਲਾਭ ਨਾਲ ਜੁੜੇ ਗ੍ਰਹਿ ਯੋਗਾਂ ਦੀ ਸਮਝ।',
        },
        {
          title: 'ਦਫ਼ਤਰੀ ਸਿਆਸਤ ਤੋਂ ਬਚਾਅ',
          description: 'ਉੱਚ ਅਧਿਕਾਰੀਆਂ ਅਤੇ ਸਾਥੀਆਂ ਨਾਲ ਸਕਾਰਾਤਮਕ ਸਬੰਧ ਬਣਾਈ ਰੱਖਣਾ।',
        },
      ],
      whoShouldConsider: [
        'ਲੰਬੇ ਸਮੇਂ ਤੋਂ ਤਰੱਕੀ ਜਾਂ ਤਨਖ਼ਾਹ ਵਾਧੇ ਦੀ ਉਡੀਕ ਕਰ ਰਹੇ ਹੋਵੋ',
        'ਕੰਮ ਵਾਲੀ ਥਾਂ ਤੇ ਆਪਣੀ ਮਿਹਨਤ ਦਾ ਸਹੀ ਫਲ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਉੱਚ ਅਹੁਦਾ ਜਾਂ ਨਵੀਂ ਜ਼ਿੰਮੇਵਾਰੀ ਸੰਭਾਲਣ ਲਈ ਸਹੀ ਸਮਾਂ ਜਾਣਨਾ ਹੋਵੇ',
        'ਕਰੀਅਰ ਵਿੱਚ ਆ ਰਹੀਆਂ ਰੁਕਾਵਟਾਂ ਨੂੰ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਤਰੱਕੀ ਅਤੇ ਕਰੀਅਰ ਸਬੰਧੀ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  business: {
    en: {
      title: 'Business Consultation',
      heroDescription:
        'Vedic astrology guidance for business decisions, new ventures, partnerships, and commercial expansion.',
      aboutText:
        'In Vedic astrology, the 7th house (partnerships and trade), 11th house (gains and network), and Mercury (commercial acumen and communication) influence enterprise success. Checking favorable timing before launching a venture, evaluating partner compatibility, and reviewing expansion periods helps reduce unnecessary risk.',
      aboutHighlights: [
        'Study of the 7th & 11th houses along with Mercury and Jupiter',
        'Chart compatibility assessment for business partnerships',
        'Favorable timing for new launches, expansion, and investments',
      ],
      topics: [
        {
          title: 'New Venture Feasibility',
          description: 'Assessing chart alignment for starting a business and selecting the right field.',
        },
        {
          title: 'Partnership Compatibility',
          description: 'Evaluating planetary trust and alignment between business partners.',
        },
        {
          title: 'Business Expansion Timing',
          description: 'Identifying supportive dasha periods for scaling operations.',
        },
        {
          title: 'Strategic Decision Clarity',
          description: 'Thoughtful guidance through market fluctuations and operational choices.',
        },
      ],
      whoShouldConsider: [
        'You plan to launch a new venture or independent business',
        'You want to evaluate horoscope alignment with a potential business partner',
        'You are considering expanding your existing business or opening a branch',
        'You seek clarity during recurring business ups and downs',
      ],
      infoRequired: [
        'Full Name & Business Type',
        'Birth Details (Date, Time & Place)',
        'Partner’s Birth Details (if partnership)',
        'Main Business Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਵਪਾਰ ਸਲਾਹ (Business Consultation)',
      heroDescription:
        'ਵਪਾਰਕ ਫ਼ੈਸਲਿਆਂ, ਨਵੇਂ ਉੱਦਮ, ਭਾਈਵਾਲੀ ਅਤੇ ਵਪਾਰ ਵਧਾਉਣ ਲਈ ਵੈਦਿਕ ਮਾਰਗਦਰਸ਼ਨ।',
      aboutText:
        'ਸੱਤਵਾਂ ਭਾਵ (ਭਾਈਵਾਲੀ ਅਤੇ ਗਾਹਕ), ਗਿਆਰ੍ਹਵਾਂ ਭਾਵ (ਲਾਭ) ਅਤੇ ਬੁੱਧ ਗ੍ਰਹਿ (ਵਪਾਰਕ ਸੂਝ) ਮਿਲ ਕੇ ਵਪਾਰ ਦੀ ਦਿਸ਼ਾ ਤੈਅ ਕਰਦੇ ਹਨ। ਨਵਾਂ ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਦਾ ਸ਼ੁਭ ਸਮਾਂ, ਭਾਈਵਾਲੀ ਦੀ ਅਨੁਕੂਲਤਾ ਅਤੇ ਵਪਾਰ ਵਧਾਉਣ ਦੇ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚ ਜੋਤਿਸ਼ ਦ੍ਰਿਸ਼ਟੀਕੋਣ ਜੋਖਮ ਘਟਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।',
      aboutHighlights: [
        'ਸੱਤਵੇਂ, ਗਿਆਰ੍ਹਵੇਂ ਭਾਵ ਅਤੇ ਬੁੱਧ-ਗੁਰੂ ਦਾ ਵਿਸਥਾਰਤ ਵਿਸ਼ਲੇਸ਼ਣ',
        'ਵਪਾਰਕ ਭਾਈਵਾਲੀ ਵਿੱਚ ਕੁੰਡਲੀ ਮਿਲਾਨ ਅਤੇ ਤਾਲਮੇਲ',
        'ਨਵੇਂ ਕੰਮ, ਵਿਸਤਾਰ ਅਤੇ ਨਿਵੇਸ਼ ਦਾ ਅਨੁਕੂਲ ਸਮਾਂ',
      ],
      topics: [
        {
          title: 'ਨਵੇਂ ਵਪਾਰ ਦੀ ਸੰਭਾਵਨਾ',
          description: 'ਨਵਾਂ ਵਪਾਰ ਸ਼ੁਰੂ ਕਰਨ ਅਤੇ ਸਹੀ ਖੇਤਰ ਚੁਣਨ ਦਾ ਜੋਤਿਸ਼ ਅਧਿਐਨ।',
        },
        {
          title: 'ਭਾਈਵਾਲੀ ਅਨੁਕੂਲਤਾ',
          description: 'ਬਿਜ਼ਨਸ ਪਾਰਟਨਰ ਨਾਲ ਗ੍ਰਹਿ ਤਾਲਮੇਲ ਅਤੇ ਭਰੋਸੇ ਦੀ ਪਰਖ।',
        },
        {
          title: 'ਵਪਾਰ ਵਿਸਤਾਰ ਦਾ ਸਮਾਂ',
          description: 'ਵਪਾਰ ਨੂੰ ਵੱਡੇ ਪੱਧਰ ਤੇ ਲਿਜਾਣ ਲਈ ਢੁਕਵਾਂ ਗ੍ਰਹਿ ਦਸ਼ਾ ਚੱਕਰ।',
        },
        {
          title: 'ਰਣਨੀਤਕ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚ ਸਪਸ਼ਟਤਾ',
          description: 'ਵਪਾਰਕ ਚੁਣੌਤੀਆਂ ਅਤੇ ਉਤਰਾਅ-ਚੜ੍ਹਾਅ ਵਿੱਚ ਸਹੀ ਮਾਰਗਦਰਸ਼ਨ।',
        },
      ],
      whoShouldConsider: [
        'ਨਵਾਂ ਵਪਾਰ ਸ਼ੁਰੂ ਕਰਨ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਹੇ ਹੋਵੋ',
        'ਭਾਈਵਾਲੀ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸਾਥੀ ਦੀ ਅਨੁਕੂਲਤਾ ਵੇਖਣੀ ਹੋਵੇ',
        'ਮੌਜੂਦਾ ਵਪਾਰ ਵਿੱਚ ਵਿਸਤਾਰ ਜਾਂ ਨਵੀਂ ਸ਼ਾਖਾ ਖੋਲ੍ਹਣ ਦਾ ਵਿਚਾਰ ਹੋਵੇ',
        'ਵਪਾਰ ਦੇ ਉਤਰਾਅ-ਚੜ੍ਹਾਅ ਨੂੰ ਸਮਝ ਕੇ ਬਿਹਤਰ ਯੋਜਨਾ ਬਣਾਉਣੀ ਹੋਵੇ',
      ],
      infoRequired: [
        'ਨਾਮ ਅਤੇ ਵਪਾਰ ਦੀ ਕਿਸਮ',
        'ਜਨਮ ਵੇਰਵੇ (ਤਾਰੀਖ, ਸਮਾਂ ਅਤੇ ਸਥਾਨ)',
        'ਪਾਰਟਨਰ ਦੇ ਜਨਮ ਵੇਰਵੇ (ਜੇਕਰ ਭਾਈਵਾਲੀ ਹੋਵੇ)',
        'ਵਪਾਰ ਸਬੰਧੀ ਮੁੱਖ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  finance: {
    en: {
      title: 'Wealth & Financial Guidance',
      heroDescription:
        'Astrological study of savings, financial discipline, investment timing, and money management.',
      aboutText:
        'The 2nd house governs accumulated savings and assets, while the 11th house indicates regular income and gains, influenced heavily by Jupiter and Venus. Reviewing Dhana Yogas and expenditure cycles in your Kundli supports wiser financial habits, steady savings, and long-term balance.',
      aboutHighlights: [
        'Study of 2nd and 11th house Dhana Yogas',
        'Guidance for managing unexpected expenses and improving savings',
        'Careful perspective on long-term investments and asset decisions',
      ],
      topics: [
        {
          title: 'Wealth Accumulation Yoga',
          description: 'Reviewing planetary combinations related to savings and asset building.',
        },
        {
          title: 'Managing Financial Stability',
          description: 'Insights into controlling avoidable expenses and financial volatility.',
        },
        {
          title: 'Investment Timing',
          description: 'Favorable planetary periods for long-term commitments and property plans.',
        },
        {
          title: 'Debt & Obligation Relief',
          description: 'Understanding debt cycles and adopting steady financial discipline.',
        },
      ],
      whoShouldConsider: [
        'You struggle to save despite steady income or face frequent sudden expenses',
        'You want to check favorable timing for property or long-term investments',
        'You wish to bring greater stability and discipline to your finances',
        'You seek an astrological viewpoint before key financial decisions',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Financial Query & Current Situation',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਧਨ ਅਤੇ ਵਿੱਤੀ ਮਾਰਗਦਰਸ਼ਨ',
      heroDescription:
        'ਧਨ ਬਚਤ, ਆਰਥਿਕ ਸੰਤੁਲਨ, ਨਿਵੇਸ਼ ਯੋਜਨਾ ਅਤੇ ਵਿੱਤੀ ਫ਼ੈਸਲਿਆਂ ਲਈ ਜੋਤਿਸ਼ ਵਿਚਾਰ।',
      aboutText:
        'ਦੂਜੇ ਭਾਵ ਨੂੰ ਧਨ ਭਾਵ (ਬਚਤ ਤੇ ਜਾਇਦਾਦ) ਅਤੇ ਗਿਆਰ੍ਹਵੇਂ ਭਾਵ ਨੂੰ ਆਮਦਨ ਦਾ ਭਾਵ ਕਿਹਾ ਜਾਂਦਾ ਹੈ। ਗੁਰੂ ਅਤੇ ਸ਼ੁੱਕਰ ਖੁਸ਼ਹਾਲੀ ਦੇ ਕਾਰਕ ਹਨ। ਕੁੰਡਲੀ ਵਿੱਚ ਧਨ ਯੋਗ ਅਤੇ ਖਰਚਿਆਂ ਦੇ ਕਾਰਨਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਕੇ ਆਰਥਿਕ ਆਦਤਾਂ ਨੂੰ ਸੰਤੁਲਿਤ ਕਰਨ ਅਤੇ ਲੰਬੇ ਸਮੇਂ ਦੀ ਸਥਿਰਤਾ ਲਈ ਸਲਾਹ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।',
      aboutHighlights: [
        'ਦੂਜੇ ਅਤੇ ਗਿਆਰ੍ਹਵੇਂ ਭਾਵ ਦੇ ਧਨ ਯੋਗਾਂ ਦਾ ਅਧਿਐਨ',
        'ਧਨ ਦੀ ਬਚਤ ਅਤੇ ਫ਼ਜ਼ੂਲ ਖਰਚਿਆਂ ਨੂੰ ਸੰਤੁਲਿਤ ਕਰਨ ਦੇ ਉਪਾਅ',
        'ਲੰਬੇ ਸਮੇਂ ਦੇ ਨਿਵੇਸ਼ ਅਤੇ ਆਰਥਿਕ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚ ਸਾਵਧਾਨੀ',
      ],
      topics: [
        {
          title: 'ਧਨ ਸੰਚਯ ਯੋਗ',
          description: 'ਕੁੰਡਲੀ ਵਿੱਚ ਬਚਤ ਅਤੇ ਜਾਇਦਾਦ ਵਾਧੇ ਦੇ ਗ੍ਰਹਿ ਯੋਗਾਂ ਦਾ ਅਧਿਐਨ।',
        },
        {
          title: 'ਆਰਥਿਕ ਸਥਿਰਤਾ ਪ੍ਰਬੰਧ',
          description: 'ਬੇਲੋੜੇ ਖਰਚਿਆਂ ਅਤੇ ਆਰਥਿਕ ਅਸਥਿਰਤਾ ਨੂੰ ਕਾਬੂ ਕਰਨ ਦੇ ਸੁਝਾਅ।',
        },
        {
          title: 'ਨਿਵੇਸ਼ ਦਾ ਸਹੀ ਸਮਾਂ',
          description: 'ਲੰਬੇ ਸਮੇਂ ਦੇ ਨਿਵੇਸ਼ ਅਤੇ ਜਾਇਦਾਦ ਖਰੀਦਣ ਲਈ ਅਨੁਕੂਲ ਗ੍ਰਹਿ ਸਮਾਂ।',
        },
        {
          title: 'ਕਰਜ਼ ਅਤੇ ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਤੋਂ ਰਾਹਤ',
          description: 'ਕਰਜ਼ੇ ਸਬੰਧੀ ਉਲਝਣਾਂ ਨੂੰ ਸਮਝਣ ਅਤੇ ਆਰਥਿਕ ਅਨੁਸ਼ਾਸਨ ਦਾ ਮਾਰਗਦਰਸ਼ਨ।',
        },
      ],
      whoShouldConsider: [
        'ਧਨ ਦੀ ਬਚਤ ਵਿੱਚ ਮੁਸ਼ਕਲ ਜਾਂ ਵਾਰ-ਵਾਰ ਅਚਾਨਕ ਖਰਚਿਆਂ ਤੋਂ ਚਿੰਤਤ ਹੋਵੋ',
        'ਜਾਇਦਾਦ ਜਾਂ ਲੰਬੇ ਸਮੇਂ ਦੇ ਨਿਵੇਸ਼ ਲਈ ਸਹੀ ਸਮਾਂ ਜਾਣਨਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਆਰਥਿਕ ਸਥਿਤੀ ਵਿੱਚ ਸਥਿਰਤਾ ਅਤੇ ਅਨੁਸ਼ਾਸਨ ਲਿਆਉਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਵਿੱਤੀ ਫ਼ੈਸਲੇ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਜੋਤਿਸ਼ ਦ੍ਰਿਸ਼ਟੀਕੋਣ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਵਿੱਤੀ ਸਵਾਲ ਅਤੇ ਮੌਜੂਦਾ ਸਥਿਤੀ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'foreign-travel': {
    en: {
      title: 'Foreign Travel Guidance',
      heroDescription:
        'Analysis of overseas travel yogas, international journeys, and favorable travel periods.',
      aboutText:
        'In Vedic astrology, the 9th house represents long-distance journeys and higher opportunities, while the 12th house signifies overseas lands and distant travel alongside Rahu and the Moon. Pandit Sarwan Ji studies your horoscope to assess foreign travel prospects, auspicious timing, and remedies for smooth journeys.',
      aboutHighlights: [
        'Study of 9th and 12th house foreign travel combinations',
        'Favorable planetary dashas and transits for international travel',
        'Sattvic guidance for safe and obstacle-free journeys',
      ],
      topics: [
        {
          title: 'Travel Yoga Analysis',
          description: 'Examining horoscope combinations for overseas travel and international journeys.',
        },
        {
          title: 'Auspicious Travel Timing',
          description: 'Selecting favorable windows for departure planning and booking.',
        },
        {
          title: 'Purpose of Travel (Study/Work)',
          description: 'Evaluating prospects whether traveling for education, employment, or leisure.',
        },
        {
          title: 'Smooth Travel Remedies',
          description: 'Traditional Vedic guidance for clarity around recurring travel delays.',
        },
      ],
      whoShouldConsider: [
        'You are planning an international trip and want favorable timing',
        'You are considering traveling abroad for work or education',
        'You face repeated hurdles or postponements in travel plans',
        'You want to review planetary support before important travel',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Foreign Travel Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਵਿਦੇਸ਼ ਯਾਤਰਾ ਮਾਰਗਦਰਸ਼ਨ',
      heroDescription:
        'ਵਿਦੇਸ਼ ਯਾਤਰਾ, ਅੰਤਰਰਾਸ਼ਟਰੀ ਸਫ਼ਰ ਅਤੇ ਵਿਦੇਸ਼ ਜਾਣ ਦੇ ਅਨੁਕੂਲ ਯੋਗਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ।',
      aboutText:
        'ਨੌਵਾਂ ਭਾਵ ਲੰਬੀ ਦੂਰੀ ਦੀਆਂ ਯਾਤਰਾਵਾਂ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ, ਜਦਕਿ ਬਾਰ੍ਹਵਾਂ ਭਾਵ ਵਿਦੇਸ਼ ਗਮਨ ਅਤੇ ਦੂਰ ਦੇਸ਼ਾਂ ਦਾ ਕਾਰਕ ਹੈ। ਰਾਹੂ ਅਤੇ ਚੰਦਰ ਗ੍ਰਹਿ ਵੀ ਯਾਤਰਾ ਅਤੇ ਸਥਾਨ ਬਦਲਾਅ ਦੇ ਅਹਿਮ ਸੂਚਕ ਹਨ। ਵਿਦੇਸ਼ ਜਾਣ ਦੇ ਯੋਗ ਅਤੇ ਅਨੁਕੂਲ ਸਮੇਂ ਦਾ ਕੁੰਡਲੀ ਅਧਾਰਤ ਅਧਿਐਨ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
      aboutHighlights: [
        'ਨੌਵੇਂ ਅਤੇ ਬਾਰ੍ਹਵੇਂ ਭਾਵ ਦੇ ਵਿਦੇਸ਼ ਯੋਗਾਂ ਦਾ ਅਧਿਐਨ',
        'ਵਿਦੇਸ਼ ਯਾਤਰਾ ਲਈ ਅਨੁਕੂਲ ਗ੍ਰਹਿ ਦਸ਼ਾ ਅਤੇ ਗੋਚਰ',
        'ਯਾਤਰਾ ਦੌਰਾਨ ਸੁਰੱਖਿਆ ਅਤੇ ਸਾਤਵਿਕ ਉਪਾਅ',
      ],
      topics: [
        {
          title: 'ਯਾਤਰਾ ਯੋਗ ਵਿਸ਼ਲੇਸ਼ਣ',
          description: 'ਕੁੰਡਲੀ ਵਿੱਚ ਵਿਦੇਸ਼ ਜਾਣ ਅਤੇ ਅੰਤਰਰਾਸ਼ਟਰੀ ਸਫ਼ਰ ਦੇ ਗ੍ਰਹਿ ਯੋਗ।',
        },
        {
          title: 'ਸ਼ੁਭ ਯਾਤਰਾ ਸਮਾਂ',
          description: 'ਯਾਤਰਾ ਸ਼ੁਰੂ ਕਰਨ ਅਤੇ ਟਿਕਟ ਜਾਂ ਯੋਜਨਾ ਲਈ ਅਨੁਕੂਲ ਮੁਹੂਰਤ ਅਤੇ ਸਮਾਂ।',
        },
        {
          title: 'ਯਾਤਰਾ ਦਾ ਉਦੇਸ਼ (ਪੜ੍ਹਾਈ/ਕੰਮ)',
          description: 'ਸਿੱਖਿਆ, ਨੌਕਰੀ ਜਾਂ ਸੈਰ-ਸਪਾਟੇ ਲਈ ਵਿਦੇਸ਼ ਜਾਣ ਦੀਆਂ ਸੰਭਾਵਨਾਵਾਂ।',
        },
        {
          title: 'ਸੁਖਦ ਯਾਤਰਾ ਦੇ ਉਪਾਅ',
          description: 'ਯਾਤਰਾ ਵਿੱਚ ਆਉਣ ਵਾਲੀਆਂ ਰੁਕਾਵਟਾਂ ਦੂਰ ਕਰਨ ਲਈ ਵੈਦਿਕ ਉਪਾਅ।',
        },
      ],
      whoShouldConsider: [
        'ਵਿਦੇਸ਼ ਜਾਣ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਹੇ ਹੋਵੋ ਅਤੇ ਸਹੀ ਸਮਾਂ ਜਾਣਨਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਪੜ੍ਹਾਈ ਜਾਂ ਨੌਕਰੀ ਦੇ ਉਦੇਸ਼ ਨਾਲ ਵਿਦੇਸ਼ ਯਾਤਰਾ ਦਾ ਵਿਚਾਰ ਹੋਵੇ',
        'ਵਿਦੇਸ਼ ਯਾਤਰਾ ਵਿੱਚ ਵਾਰ-ਵਾਰ ਆ ਰਹੀਆਂ ਰੁਕਾਵਟਾਂ ਨੂੰ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਯਾਤਰਾ ਲਈ ਗ੍ਰਹਿ ਅਨੁਕੂਲਤਾ ਦਾ ਵਿਚਾਰ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਵਿਦੇਸ਼ ਯਾਤਰਾ ਸਬੰਧੀ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'visa-relocation': {
    en: {
      title: 'Visa & Relocation Guidance',
      heroDescription:
        'Astrological study for overseas settlement (PR), visa filing timing, and international relocation.',
      aboutText:
        'Long-term relocation abroad or permanent residency (PR) involves the 4th house (residence), 9th house (fortune), and 12th house (foreign settlement). When Rahu, Saturn, or the 12th lord form supportive links with the 4th house, settling away from one’s birthplace often brings progress. Pandit Sarwan Ji reviews visa timing and direction alignment.',
      aboutHighlights: [
        'Combined assessment of the 4th, 9th, and 12th houses',
        'Favorable planetary timing for visa filing and interviews',
        'Clarity on direction and adaptation abroad',
      ],
      topics: [
        {
          title: 'Overseas Settlement Yoga',
          description: 'Evaluating chart combinations for long-term residence and work abroad.',
        },
        {
          title: 'Visa Application Timing',
          description: 'Identifying supportive cycles for submitting visa files and interviews.',
        },
        {
          title: 'Direction & Country Alignment',
          description: 'Traditional direction insights aligned with your horoscope.',
        },
        {
          title: 'Overcoming Documentation Delays',
          description: 'Understanding planetary delays and practicing calm patience during processing.',
        },
      ],
      whoShouldConsider: [
        'You are applying for PR, a work permit, or a student visa abroad',
        'You are facing unexplained delays or hurdles in visa processing',
        'You want clarity before deciding on permanent international relocation',
        'You wish to check auspicious dates and dashas before filing',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Target Country & Visa Query',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਵੀਜ਼ਾ ਅਤੇ ਵਿਦੇਸ਼ ਵਸੇਬਾ (Relocation)',
      heroDescription:
        'ਵਿਦੇਸ਼ ਵਿੱਚ ਪੱਕੇ ਵਸੇਬੇ (PR), ਵੀਜ਼ਾ ਅਰਜ਼ੀ ਅਤੇ ਵਿਦੇਸ਼ ਵਸਣ ਦੇ ਗ੍ਰਹਿ ਯੋਗਾਂ ਦਾ ਅਧਿਐਨ।',
      aboutText:
        'ਜਨਮ ਸਥਾਨ ਤੋਂ ਦੂਰ ਵਸਣਾ ਜਾਂ ਵਿਦੇਸ਼ ਵਿੱਚ ਪੱਕਾ ਨਿਵਾਸ (PR) ਚੌਥੇ ਭਾਵ, ਨੌਵੇਂ ਭਾਵ ਅਤੇ ਬਾਰ੍ਹਵੇਂ ਭਾਵ ਦੇ ਸਬੰਧਾਂ ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ। ਜਦੋਂ ਚੌਥੇ ਭਾਵ ਤੇ ਰਾਹੂ, ਸ਼ਨੀ ਜਾਂ ਬਾਰ੍ਹਵੇਂ ਸੁਆਮੀ ਦਾ ਅਨੁਕੂਲ ਪ੍ਰਭਾਵ ਹੋਵੇ, ਤਾਂ ਜਨਮ ਭੂਮੀ ਤੋਂ ਦੂਰ ਸਫਲਤਾ ਦੇ ਯੋਗ ਬਣਦੇ ਹਨ। ਵੀਜ਼ਾ ਅਰਜ਼ੀ ਦਾ ਸਮਾਂ ਅਤੇ ਦਿਸ਼ਾ ਦਾ ਜੋਤਿਸ਼ ਅਧਿਐਨ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
      aboutHighlights: [
        'ਚੌਥੇ, ਨੌਵੇਂ ਅਤੇ ਬਾਰ੍ਹਵੇਂ ਭਾਵ ਦਾ ਸਾਂਝਾ ਅਧਿਐਨ',
        'ਵੀਜ਼ਾ ਅਰਜ਼ੀ ਅਤੇ ਇੰਟਰਵਿਊ ਲਈ ਅਨੁਕੂਲ ਸਮਾਂ ਚੱਕਰ',
        'ਵਿਦੇਸ਼ ਵਿੱਚ ਨਿਵਾਸ ਅਤੇ ਅਨੁਕੂਲਤਾ ਦਾ ਵਿਚਾਰ',
      ],
      topics: [
        {
          title: 'ਵਿਦੇਸ਼ ਵਸੇਬਾ ਯੋਗ',
          description: 'ਵਿਦੇਸ਼ ਵਿੱਚ ਪੱਕੇ ਤੌਰ ਤੇ ਵਸਣ ਅਤੇ ਕਰੀਅਰ ਬਣਾਉਣ ਦੇ ਗ੍ਰਹਿ ਯੋਗ।',
        },
        {
          title: 'ਵੀਜ਼ਾ ਅਰਜ਼ੀ ਦਾ ਸਮਾਂ',
          description: 'ਵੀਜ਼ਾ ਫਾਈਲਿੰਗ ਅਤੇ ਇੰਟਰਵਿਊ ਲਈ ਸਭ ਤੋਂ ਅਨੁਕੂਲ ਸਮੇਂ ਦੀ ਚੋਣ।',
        },
        {
          title: 'ਦਿਸ਼ਾ ਅਤੇ ਦੇਸ਼ ਅਨੁਕੂਲਤਾ',
          description: 'ਤੁਹਾਡੀ ਕੁੰਡਲੀ ਅਨੁਸਾਰ ਅਨੁਕੂਲ ਦਿਸ਼ਾ ਅਤੇ ਖੇਤਰ ਦਾ ਵਿਚਾਰ।',
        },
        {
          title: 'ਦਸਤਾਵੇਜ਼ਾਂ ਵਿੱਚ ਦੇਰੀ ਦਾ ਹੱਲ',
          description: 'ਪ੍ਰਕਿਰਿਆ ਵਿੱਚ ਆਉਣ ਵਾਲੀ ਦੇਰੀ ਨੂੰ ਸਮਝਣ ਅਤੇ ਸਬਰ ਬਣਾਈ ਰੱਖਣ ਦੇ ਉਪਾਅ।',
        },
      ],
      whoShouldConsider: [
        'ਵਿਦੇਸ਼ ਵਿੱਚ PR, ਵਰਕ ਪਰਮਿਟ ਜਾਂ ਸਟੂਡੈਂਟ ਵੀਜ਼ਾ ਲਈ ਕੋਸ਼ਿਸ਼ ਕਰ ਰਹੇ ਹੋਵੋ',
        'ਵੀਜ਼ਾ ਪ੍ਰਕਿਰਿਆ ਵਿੱਚ ਆ ਰਹੀਆਂ ਰੁਕਾਵਟਾਂ ਨੂੰ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਵਿਦੇਸ਼ ਵਿੱਚ ਵਸਣ ਦੇ ਫ਼ੈਸਲੇ ਨੂੰ ਲੈ ਕੇ ਸਪਸ਼ਟਤਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਅਰਜ਼ੀ ਦੇਣ ਲਈ ਸ਼ੁਭ ਸਮਾਂ ਅਤੇ ਗ੍ਰਹਿ ਦਸ਼ਾ ਜਾਣਨਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਵੀਜ਼ਾ/ਦੇਸ਼ ਅਤੇ ਖ਼ਾਸ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'home-vastu': {
    en: {
      title: 'Home Vastu Consultation',
      heroDescription:
        'Non-demolition Vedic Vastu guidance for positive home energy, peace, health, and family well-being.',
      aboutText:
        'Vedic Vastu Shastra harmonizes the five natural elements (Earth, Water, Fire, Air, Space) across the eight cardinal and intercardinal directions. Placement of the main entrance, North-East prayer area, South-East kitchen, and South-West master bedroom shapes household tranquility. Pandit Sarwan Ji offers practical, non-destructive remedies without structural demolition.',
      aboutHighlights: [
        'Balancing the five elements and directional energy flow',
        'Guidance for main door, kitchen, temple, and bedrooms',
        'Simple sattvic Vastu adjustments without demolition',
      ],
      topics: [
        {
          title: 'Residential Energy Flow',
          description: 'Enhancing natural positivity and reducing stagnant corners at home.',
        },
        {
          title: 'Room Placement & Direction',
          description: 'Evaluating directions for puja room, kitchen, bedrooms, and study space.',
        },
        {
          title: 'Vastu Dosha Remedies',
          description: 'Practical color, lighting, and directional remedies for existing homes.',
        },
        {
          title: 'Health & Peace Enhancement',
          description: 'Creating a restorative, calm domestic environment for your family.',
        },
      ],
      whoShouldConsider: [
        'You are buying a new house, flat, or planning home construction',
        'Your home feels heavy, restless, or strained despite best efforts',
        'You want to check ideal directions for key rooms and the home mandir',
        'You want effective Vastu harmony without any structural demolition',
      ],
      infoRequired: [
        'Full Name',
        'Property Facing Direction (North / East / South / West)',
        'Simple Floor Sketch or Room Positions',
        'Main Concern or Question About Home',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਘਰ ਵਾਸਤੂ ਸਲਾਹ (Home Vastu)',
      heroDescription:
        'ਘਰ ਵਿੱਚ ਸਕਾਰਾਤਮਕ ਊਰਜਾ, ਸੁੱਖ-ਸ਼ਾਂਤੀ ਅਤੇ ਸਿਹਤ ਲਈ ਬਿਨਾਂ ਤੋੜ-ਭੰਨ ਸੌਖੀ ਵੈਦਿਕ ਵਾਸਤੂ ਸਲਾਹ।',
      aboutText:
        'ਵੈਦਿਕ ਵਾਸਤੂ ਸ਼ਾਸਤਰ ਕੁਦਰਤ ਦੇ ਪੰਜ ਤੱਤਾਂ ਅਤੇ ਅੱਠ ਦਿਸ਼ਾਵਾਂ ਦੇ ਸੰਤੁਲਨ ਦਾ ਵਿਗਿਆਨ ਹੈ। ਘਰ ਦਾ ਮੁੱਖ ਦਰਵਾਜ਼ਾ, ਈਸ਼ਾਨ ਕੋਣ (ਪੂਜਾ ਸਥਾਨ), ਰਸੋਈ ਅਤੇ ਬੈੱਡਰੂਮ ਦੀ ਸਹੀ ਦਿਸ਼ਾ ਪਰਿਵਾਰ ਦੀ ਸਿਹਤ ਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਤੇ ਸਿੱਧਾ ਅਸਰ ਪਾਉਂਦੀ ਹੈ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਬਿਨਾਂ ਕਿਸੇ ਤੋੜ-ਭੰਨ ਦੇ ਸੌਖੇ ਵਾਸਤੂ ਉਪਾਅ ਦੱਸਦੇ ਹਨ।',
      aboutHighlights: [
        'ਪੰਜ ਤੱਤਾਂ ਦਾ ਸੰਤੁਲਨ ਅਤੇ ਦਿਸ਼ਾ ਊਰਜਾ ਸ਼ੁੱਧੀ',
        'ਮੁੱਖ ਦਰਵਾਜ਼ਾ, ਰਸੋਈ, ਮੰਦਰ ਅਤੇ ਕਮਰਿਆਂ ਦੀ ਸਹੀ ਵਿਵਸਥਾ',
        'ਬਿਨਾਂ ਤੋੜ-ਭੰਨ ਸੌਖੇ ਸਾਤਵਿਕ ਵਾਸਤੂ ਉਪਾਅ',
      ],
      topics: [
        {
          title: 'ਘਰੇਲੂ ਊਰਜਾ ਦਾ ਪ੍ਰਵਾਹ',
          description: 'ਘਰ ਵਿੱਚ ਸਕਾਰਾਤਮਕ ਊਰਜਾ ਵਧਾਉਣ ਅਤੇ ਨਕਾਰਾਤਮਕ ਪ੍ਰਭਾਵ ਘਟਾਉਣ ਦੀ ਸਲਾਹ।',
        },
        {
          title: 'ਕਮਰੇ ਅਤੇ ਦਿਸ਼ਾ ਨਿਰਧਾਰਣ',
          description: 'ਪੂਜਾ ਘਰ, ਰਸੋਈ, ਬੈੱਡਰੂਮ ਅਤੇ ਪੜ੍ਹਾਈ ਦੇ ਕਮਰੇ ਦੀ ਸਹੀ ਦਿਸ਼ਾ।',
        },
        {
          title: 'ਵਾਸਤੂ ਦੋਸ਼ ਦੇ ਉਪਾਅ',
          description: 'ਮੌਜੂਦਾ ਵਾਸਤੂ ਦੋਸ਼ਾਂ ਲਈ ਰੰਗ, ਰੋਸ਼ਨੀ ਅਤੇ ਦਿਸ਼ਾ ਅਧਾਰਤ ਸੌਖੇ ਉਪਾਅ।',
        },
        {
          title: 'ਸਿਹਤ ਅਤੇ ਸ਼ਾਂਤੀ ਵਿੱਚ ਵਾਧਾ',
          description: 'ਪਰਿਵਾਰ ਦੇ ਮੈਂਬਰਾਂ ਦੀ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਅਤੇ ਚੰਗੀ ਸਿਹਤ ਲਈ ਪ੍ਰਬੰਧ।',
        },
      ],
      whoShouldConsider: [
        'ਨਵਾਂ ਘਰ ਖਰੀਦ ਰਹੇ ਹੋਵੋ ਜਾਂ ਨਿਰਮਾਣ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਹੇ ਹੋਵੋ',
        'ਘਰ ਵਿੱਚ ਲਗਾਤਾਰ ਅਸ਼ਾਂਤੀ, ਭਾਰੀਪਣ ਜਾਂ ਸਿਹਤ ਸਮੱਸਿਆਵਾਂ ਲੱਗ ਰਹੀਆਂ ਹੋਣ',
        'ਘਰ ਦੇ ਮੁੱਖ ਕਮਰਿਆਂ ਅਤੇ ਮੰਦਰ ਦੀ ਸਹੀ ਦਿਸ਼ਾ ਜਾਣਨਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਬਿਨਾਂ ਕਿਸੇ ਤੋੜ-ਭੰਨ ਦੇ ਘਰ ਦਾ ਵਾਸਤੂ ਠੀਕ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਘਰ ਦਾ ਮੁੱਖ (Facing Direction)',
        'ਘਰ ਦਾ ਸਧਾਰਨ ਨਕਸ਼ਾ ਜਾਂ ਕਮਰਿਆਂ ਦੀ ਸਥਿਤੀ',
        'ਘਰ ਵਿੱਚ ਆ ਰਹੀ ਮੁੱਖ ਸਮੱਸਿਆ ਜਾਂ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'office-vastu': {
    en: {
      title: 'Office & Business Vastu',
      heroDescription:
        'Commercial Vastu guidance for offices, shops, and workplaces to support productivity and stability.',
      aboutText:
        'Vastu alignment in commercial spaces aims to encourage clear focus, team productivity, and welcoming customer energy. Proper seating for key decision-makers (South-West), cash counter orientation (North — Kuber zone), reception layout, and entry alignment support workplace stability and orderly growth.',
      aboutHighlights: [
        'Cash counter, safe placement, and decision-maker seating alignment',
        'Improving team productivity and positive workplace energy',
        'Practical Vastu suggestions tailored for offices and commercial spaces',
      ],
      topics: [
        {
          title: 'Commercial Space Alignment',
          description: 'Direction audit for your office, studio, warehouse, or workplace layout.',
        },
        {
          title: 'Owner & Key Personnel Seating',
          description: 'Seating orientations supporting leadership clarity and steadiness.',
        },
        {
          title: 'Cash Counter & Finance Corner',
          description: 'Vastu guidance for the North financial zone and billing/safe placement.',
        },
        {
          title: 'Productivity & Growth Flow',
          description: 'Reducing workplace friction and encouraging collaborative team energy.',
        },
      ],
      whoShouldConsider: [
        'You are setting up a new office, studio, or commercial property',
        'Your workplace experiences team friction or sluggish workflow',
        'You want to optimize reception, cabin, and finance area alignment',
        'You are evaluating Vastu compatibility of a commercial space',
      ],
      infoRequired: [
        'Name & Business Type',
        'Main Facing Direction of Office / Premises',
        'Brief Layout of Seating & Cash / Finance Desk',
        'Specific Business or Workplace Concern',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਦਫ਼ਤਰ ਅਤੇ ਵਪਾਰਕ ਵਾਸਤੂ',
      heroDescription:
        'ਦੁਕਾਨ, ਦਫ਼ਤਰ ਅਤੇ ਫੈਕਟਰੀ ਵਿੱਚ ਗਾਹਕ ਖਿੱਚ, ਵਿੱਤੀ ਸਥਿਰਤਾ ਅਤੇ ਕਾਰਜ-ਕੁਸ਼ਲਤਾ ਲਈ ਵਾਸਤੂ ਸਲਾਹ।',
      aboutText:
        'ਵਪਾਰਕ ਥਾਂ ਵਿੱਚ ਵਾਸਤੂ ਦਾ ਮੁੱਖ ਉਦੇਸ਼ ਸਕਾਰਾਤਮਕ ਊਰਜਾ, ਕਰਮਚਾਰੀਆਂ ਦੀ ਕੁਸ਼ਲਤਾ ਅਤੇ ਗਾਹਕਾਂ ਦਾ ਭਰੋਸਾ ਵਧਾਉਣਾ ਹੈ। ਮਾਲਕ ਦੇ ਬੈਠਣ ਦੀ ਦਿਸ਼ਾ, ਕੈਸ਼ ਕਾਊਂਟਰ (ਉੱਤਰ ਦਿਸ਼ਾ), ਰਿਸੈਪਸ਼ਨ ਅਤੇ ਮੁੱਖ ਦਰਵਾਜ਼ੇ ਦਾ ਸਹੀ ਤਾਲਮੇਲ ਵਪਾਰ ਵਿੱਚ ਸਥਿਰਤਾ ਅਤੇ ਤਰੱਕੀ ਦਿੰਦਾ ਹੈ।',
      aboutHighlights: [
        'ਕੈਸ਼ ਕਾਊਂਟਰ, ਮਾਲਕ ਦੇ ਬੈਠਣ ਦੀ ਦਿਸ਼ਾ ਅਤੇ ਤਿਜੋਰੀ ਸਥਾਨ',
        'ਕਰਮਚਾਰੀਆਂ ਦੀ ਕੰਮ ਕਰਨ ਦੀ ਸਮਰੱਥਾ ਅਤੇ ਸਕਾਰਾਤਮਕ ਮਾਹੌਲ',
        'ਦੁਕਾਨ, ਸ਼ੋਅਰੂਮ ਅਤੇ ਦਫ਼ਤਰ ਲਈ ਵਿਹਾਰਕ ਵਾਸਤੂ ਉਪਾਅ',
      ],
      topics: [
        {
          title: 'ਵਪਾਰਕ ਥਾਂ ਦਾ ਤਾਲਮੇਲ',
          description: 'ਦਫ਼ਤਰ, ਦੁਕਾਨ ਜਾਂ ਫੈਕਟਰੀ ਦੇ ਲੇਆਉਟ ਅਤੇ ਦਿਸ਼ਾਵਾਂ ਦਾ ਵਾਸਤੂ ਵਿਸ਼ਲੇਸ਼ਣ।',
        },
        {
          title: 'ਮਾਲਕ ਅਤੇ ਪ੍ਰਮੁੱਖ ਸਟਾਫ ਦੀ ਸੀਟਿੰਗ',
          description: 'ਫ਼ੈਸਲੇ ਲੈਣ ਵਾਲਿਆਂ ਲਈ ਅਗਵਾਈ ਅਤੇ ਸਥਿਰਤਾ ਦੇਣ ਵਾਲੀ ਦਿਸ਼ਾ ਵਿਵਸਥਾ।',
        },
        {
          title: 'ਕੈਸ਼ ਕਾਊਂਟਰ ਅਤੇ ਵਿੱਤੀ ਕੋਨਾ',
          description: 'ਉੱਤਰ ਦਿਸ਼ਾ (ਕੁਬੇਰ ਸਥਾਨ) ਅਤੇ ਤਿਜੋਰੀ ਲਈ ਸ਼ੁਭ ਵਾਸਤੂ ਪ੍ਰਬੰਧ।',
        },
        {
          title: 'ਕੰਮ ਅਤੇ ਤਰੱਕੀ ਦਾ ਪ੍ਰਵਾਹ',
          description: 'ਕੰਮ ਵਾਲੀ ਥਾਂ ਤੇ ਤਣਾਅ ਘਟਾਉਣ ਅਤੇ ਟੀਮ-ਵਰਕ ਵਧਾਉਣ ਵਾਲੇ ਉਪਾਅ।',
        },
      ],
      whoShouldConsider: [
        'ਨਵਾਂ ਦਫ਼ਤਰ, ਦੁਕਾਨ ਜਾਂ ਸ਼ੋਅਰੂਮ ਸ਼ੁਰੂ ਕਰਨ ਜਾ ਰਹੇ ਹੋਵੋ',
        'ਕੰਮ ਵਾਲੀ ਥਾਂ ਤੇ ਸਟਾਫ ਵਿੱਚ ਮਨਮੁਟਾਵ ਜਾਂ ਕੰਮ ਵਿੱਚ ਰੁਕਾਵਟ ਹੋਵੇ',
        'ਦੁਕਾਨ ਵਿੱਚ ਗਾਹਕਾਂ ਦੀ ਆਵਾਜਾਈ ਅਤੇ ਵਿਕਰੀ ਵਧਾਉਣ ਦੇ ਤਰੀਕੇ ਸਮਝਣੇ ਹੋਣ',
        'ਵਪਾਰਕ ਜਾਇਦਾਦ ਵਿੱਚ ਵਾਸਤੂ ਅਨੁਕੂਲਤਾ ਵੇਖਣੀ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਨਾਮ ਅਤੇ ਵਪਾਰ ਦੀ ਕਿਸਮ',
        'ਦਫ਼ਤਰ/ਦੁਕਾਨ ਦੀ ਮੁੱਖ ਦਿਸ਼ਾ',
        'ਬੈਠਣ ਦੀ ਥਾਂ ਅਤੇ ਕੈਸ਼ ਕਾਊਂਟਰ ਦਾ ਵੇਰਵਾ',
        'ਵਪਾਰਕ ਸਮੱਸਿਆ ਜਾਂ ਖ਼ਾਸ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'kundli-analysis': {
    en: {
      title: 'Complete Janam Kundli Analysis',
      heroDescription:
        'Detailed Vedic study of all 12 houses, 9 planets, Ascendant, and Mahadasha cycles in your birth chart.',
      aboutText:
        'Your Janam Kundli is an astronomical map of planetary positions at the moment of your birth—reflecting temperament, core strengths, opportunities, and timing cycles. Drawing on over 30 years of Vedic study, Pandit Sarwan Ji evaluates Lagna, Rashi, Nakshatras, house lords, Mahadasha, and transits to provide well-rounded guidance across all major areas of life.',
      aboutHighlights: [
        'Classical study of all 12 Bhavas, Ascendant, and Moon sign',
        'Accurate review of Vimshottari Mahadasha and Antardasha cycles',
        'Clear perspective across career, marriage, family, and well-being',
      ],
      topics: [
        {
          title: 'Complete Chart Breakdown',
          description: 'Comprehensive explanation of Lagna, Rashi, Nakshatra, and planetary strengths.',
        },
        {
          title: 'Dasha & Timing Cycles',
          description: 'Understanding current and upcoming planetary periods and life phases.',
        },
        {
          title: 'Strengths & Hidden Potential',
          description: 'Identifying auspicious yogas and natural talents present in your horoscope.',
        },
        {
          title: 'Holistic Life Direction',
          description: 'Balanced guidance covering career, relationships, health, and personal decisions.',
        },
      ],
      whoShouldConsider: [
        'You want an authentic, complete reading of your birth horoscope',
        'You want to understand your active Mahadasha and its real impact',
        'You stand at a crossroads and seek grounded Vedic perspective',
        'You wish to know both supportive yogas and cautions in your Kundli',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time (Hour, Minute, AM/PM)',
        'Place of Birth (City, State, Country)',
        'Specific Questions for Your Kundli',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਸੰਪੂਰਨ ਜਨਮ ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ',
      heroDescription:
        '12 ਭਾਵਾਂ, 9 ਗ੍ਰਹਿਆਂ, ਲਗਨ ਅਤੇ ਮਹਾਂਦਸ਼ਾ ਚੱਕਰ ਦਾ ਪੂਰਾ ਵੈਦਿਕ ਅਧਿਐਨ ਅਤੇ ਮਾਰਗਦਰਸ਼ਨ।',
      aboutText:
        'ਜਨਮ ਕੁੰਡਲੀ ਤੁਹਾਡੇ ਜਨਮ ਸਮੇਂ ਆਕਾਸ਼ ਵਿੱਚ ਗ੍ਰਹਿਆਂ ਦੀ ਅਸਲ ਸਥਿਤੀ ਦਾ ਨਕਸ਼ਾ ਹੈ। ਇਹ ਤੁਹਾਡੇ ਸੁਭਾਅ, ਸਮਰੱਥਾ, ਅਨੁਕੂਲ-ਪ੍ਰਤਿਕੂਲ ਸਮੇਂ ਅਤੇ ਜੀਵਨ ਯਾਤਰਾ ਦਾ ਸ਼ੀਸ਼ਾ ਹੈ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ 30+ ਸਾਲਾਂ ਦੇ ਤਜਰਬੇ ਨਾਲ ਲਗਨ, ਰਾਸ਼ੀ, ਨਕਸ਼ੱਤਰ, 12 ਭਾਵ, ਮਹਾਂਦਸ਼ਾ ਅਤੇ ਗੋਚਰ ਦਾ ਡੂੰਘਾ ਅਧਿਐਨ ਕਰਕੇ ਜੀਵਨ ਦੇ ਹਰ ਖੇਤਰ ਲਈ ਸਪਸ਼ਟ ਸਲਾਹ ਦਿੰਦੇ ਹਨ।',
      aboutHighlights: [
        '12 ਭਾਵਾਂ, ਲਗਨ ਅਤੇ ਰਾਸ਼ੀ ਦਾ ਪੂਰਾ ਸ਼ਾਸਤਰੀ ਅਧਿਐਨ',
        'ਵਿੰਸ਼ੋਤਰੀ ਮਹਾਂਦਸ਼ਾ ਅਤੇ ਅੰਤਰਦਸ਼ਾ ਦਾ ਸਹੀ ਵਿਸ਼ਲੇਸ਼ਣ',
        'ਕਰੀਅਰ, ਵਿਆਹ, ਸਿਹਤ ਅਤੇ ਜੀਵਨ ਦੇ ਮੁੱਖ ਪਹਿਲੂਆਂ ਤੇ ਦਿਸ਼ਾ',
      ],
      topics: [
        {
          title: 'ਪੂਰੇ ਚਾਰਟ ਦੀ ਜਾਣ-ਪਛਾਣ',
          description: 'ਲਗਨ, ਰਾਸ਼ੀ, ਨਕਸ਼ੱਤਰ ਅਤੇ ਗ੍ਰਹਿਆਂ ਦੀ ਤਾਕਤ ਦਾ ਵਿਸਥਾਰਤ ਵੇਰਵਾ।',
        },
        {
          title: 'ਦਸ਼ਾ ਅਤੇ ਸਮਾਂ ਚੱਕਰ',
          description: 'ਮੌਜੂਦਾ ਅਤੇ ਆਉਣ ਵਾਲੀ ਮਹਾਂਦਸ਼ਾ ਦਾ ਜੀਵਨ ਤੇ ਪੈਣ ਵਾਲੇ ਪ੍ਰਭਾਵ ਦਾ ਵਿਚਾਰ।',
        },
        {
          title: 'ਤਾਕਤ ਅਤੇ ਲੁਕਵੀਂ ਸਮਰੱਥਾ',
          description: 'ਕੁੰਡਲੀ ਵਿੱਚ ਮੌਜੂਦ ਸ਼ੁਭ ਯੋਗਾਂ ਅਤੇ ਨਿੱਜੀ ਖੂਬੀਆਂ ਦੀ ਪਛਾਣ।',
        },
        {
          title: 'ਸੰਪੂਰਨ ਜੀਵਨ ਦਿਸ਼ਾ',
          description: 'ਕਰੀਅਰ, ਪਰਿਵਾਰ, ਸਿਹਤ ਅਤੇ ਨਿੱਜੀ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚ ਸੰਤੁਲਿਤ ਮਾਰਗਦਰਸ਼ਨ।',
        },
      ],
      whoShouldConsider: [
        'ਆਪਣੀ ਜਨਮ ਕੁੰਡਲੀ ਦਾ ਪ੍ਰਮਾਣਿਕ ਅਤੇ ਵਿਸਥਾਰਤ ਅਧਿਐਨ ਕਰਵਾਉਣਾ ਹੋਵੇ',
        'ਮੌਜੂਦਾ ਗ੍ਰਹਿ ਦਸ਼ਾ ਅਤੇ ਉਸ ਦੇ ਪ੍ਰਭਾਵ ਨੂੰ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਜੀਵਨ ਦੇ ਅਹਿਮ ਮੋੜ ਤੇ ਸਹੀ ਫ਼ੈਸਲਾ ਲੈਣ ਲਈ ਸਲਾਹ ਚਾਹੀਦੀ ਹੋਵੇ',
        'ਆਪਣੀ ਕੁੰਡਲੀ ਦੇ ਸ਼ੁਭ-ਅਸ਼ੁਭ ਯੋਗਾਂ ਦੀ ਸਹੀ ਜਾਣਕਾਰੀ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ (ਘੰਟਾ, ਮਿੰਟ, AM/PM)',
        'ਜਨਮ ਸਥਾਨ (ਸ਼ਹਿਰ, ਰਾਜ, ਦੇਸ਼)',
        'ਕੁੰਡਲੀ ਸਬੰਧੀ ਮੁੱਖ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'grah-analysis': {
    en: {
      title: 'Planetary & Grah Analysis',
      heroDescription:
        'Objective Vedic study of Shani Sade Sati, Dhaiya, Rahu-Ketu, Manglik, and Kaal Sarp yogas with sattvic guidance.',
      aboutText:
        'The nine Navagrahas govern distinct facets of human experience, yet widespread fear surrounds periods like Sade Sati, Dhaiya, Rahu-Ketu transits, or debilitated planets. Pandit Sarwan Ji offers a fear-free, classical Vedic analysis of planetary placements and recommends practical, sattvic practices such as mantras, charity, and balanced daily discipline.',
      aboutHighlights: [
        'Realistic evaluation of Shani Sade Sati, Dhaiya, and dasha cycles',
        'Fear-free assessment of Rahu-Ketu, Manglik, and Kaal Sarp yogas',
        'Simple sattvic mantras, charity, and daily routine adjustments',
      ],
      topics: [
        {
          title: 'Planetary Strength Assessment',
          description: 'Classical evaluation of all 9 planets, exaltation, debilitation, and conjunctions.',
        },
        {
          title: 'Shani Sade Sati / Dhaiya',
          description: 'Understanding Saturn transits, timing phases, and steady, patient conduct.',
        },
        {
          title: 'Rahu-Ketu & Shadow Planets',
          description: 'Removing confusion around lunar nodes and restoring mental clarity.',
        },
        {
          title: 'Vedic Shanti & Mantras',
          description: 'Authentic Vedic prayers, planetary peace methods, and charitable guidance.',
        },
      ],
      whoShouldConsider: [
        'You want to understand the real impact of Shani Sade Sati or Dhaiya',
        'You seek clarity to remove fear around Rahu, Ketu, or Mars placements',
        'You want sattvic ways to harmonize weaker planets in your chart',
        'You seek planetary peace and steadier daily mental balance',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Specific Planetary / Grah Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਗ੍ਰਹਿ ਅਤੇ ਜੋਤਿਸ਼ ਵਿਸ਼ਲੇਸ਼ਣ',
      heroDescription:
        'ਸ਼ਨੀ ਸਾੜ੍ਹਸਤੀ, ਢਈਆ, ਰਾਹੂ-ਕੇਤੂ, ਮਾਂਗਲਿਕ ਅਤੇ ਕਾਲਸਰਪ ਯੋਗ ਦਾ ਸ਼ਾਸਤਰੀ ਅਧਿਐਨ ਅਤੇ ਸਾਤਵਿਕ ਹੱਲ।',
      aboutText:
        'ਨਵਗ੍ਰਹਿ ਮਨੁੱਖੀ ਜੀਵਨ ਦੇ ਵੱਖ-ਵੱਖ ਖੇਤਰਾਂ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਦੇ ਹਨ। ਸ਼ਨੀ ਦੀ ਸਾੜ੍ਹਸਤੀ, ਢਈਆ ਜਾਂ ਰਾਹੂ-ਕੇਤੂ ਦੀ ਸਥਿਤੀ ਬਾਰੇ ਸਮਾਜ ਵਿੱਚ ਕਈ ਵਹਿਮ ਹਨ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਬਿਨਾਂ ਡਰ ਅਤੇ ਵਹਿਮ-ਭਰਮ ਦੇ ਵੈਦਿਕ ਦ੍ਰਿਸ਼ਟੀਕੋਣ ਨਾਲ ਗ੍ਰਹਿਆਂ ਦੀ ਸਥਿਤੀ ਪਰਖ ਕੇ ਸਾਤਵਿਕ ਮੰਤਰ, ਦਾਨ ਅਤੇ ਜੀਵਨ ਸ਼ੈਲੀ ਦੇ ਸੌਖੇ ਉਪਾਅ ਦੱਸਦੇ ਹਨ।',
      aboutHighlights: [
        'ਸ਼ਨੀ ਸਾੜ੍ਹਸਤੀ, ਢਈਆ ਅਤੇ ਮਹਾਂਦਸ਼ਾ ਦਾ ਅਸਲ ਪ੍ਰਭਾਵ',
        'ਰਾਹੂ-ਕੇਤੂ, ਕਾਲਸਰਪ ਅਤੇ ਮਾਂਗਲਿਕ ਵਿਚਾਰ ਦਾ ਨਿਰਪੱਖ ਅਧਿਐਨ',
        'ਸਾਤਵਿਕ ਵੈਦਿਕ ਮੰਤਰ, ਦਾਨ ਅਤੇ ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਸੁਧਾਰ ਦੇ ਉਪਾਅ',
      ],
      topics: [
        {
          title: 'ਗ੍ਰਹਿਆਂ ਦੀ ਤਾਕਤ ਦਾ ਮੁਲਾਂਕਣ',
          description: 'ਕੁੰਡਲੀ ਵਿੱਚ 9 ਗ੍ਰਹਿਆਂ ਦੇ ਬਲ, ਉੱਚ-ਨੀਚ ਅਤੇ ਯੁਤੀ ਦਾ ਸ਼ਾਸਤਰੀ ਅਧਿਐਨ।',
        },
        {
          title: 'ਸ਼ਨੀ ਸਾੜ੍ਹਸਤੀ / ਢਈਆ',
          description: 'ਸ਼ਨੀ ਦੇ ਗੋਚਰ, ਸਾੜ੍ਹਸਤੀ ਦੀ ਮਿਆਦ ਅਤੇ ਸੰਜਮ ਭਰੀ ਜੀਵਨਸ਼ੈਲੀ ਦਾ ਮਾਰਗਦਰਸ਼ਨ।',
        },
        {
          title: 'ਰਾਹੂ-ਕੇਤੂ ਅਤੇ ਛਾਇਆ ਗ੍ਰਹਿ',
          description: 'ਰਾਹੂ ਅਤੇ ਕੇਤੂ ਦੀ ਸਥਿਤੀ, ਭਰਮ ਦੂਰ ਕਰਨਾ ਅਤੇ ਮਾਨਸਿਕ ਸਪਸ਼ਟਤਾ ਦੇ ਉਪਾਅ।',
        },
        {
          title: 'ਵੈਦਿਕ ਸ਼ਾਂਤੀ ਅਤੇ ਮੰਤਰ',
          description: 'ਪ੍ਰਮਾਣਿਕ ਵੈਦਿਕ ਮੰਤਰ, ਗ੍ਰਹਿ ਸ਼ਾਂਤੀ ਅਤੇ ਸਾਤਵਿਕ ਦਾਨ ਦੇ ਨਿਯਮ।',
        },
      ],
      whoShouldConsider: [
        'ਸ਼ਨੀ ਸਾੜ੍ਹਸਤੀ ਜਾਂ ਢਈਆ ਦੇ ਅਸਲ ਪ੍ਰਭਾਵ ਨੂੰ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਰਾਹੂ, ਕੇਤੂ ਜਾਂ ਮੰਗਲ ਨਾਲ ਜੁੜੇ ਕਿਸੇ ਡਰ ਜਾਂ ਭਰਮ ਨੂੰ ਦੂਰ ਕਰਨਾ ਹੋਵੇ',
        'ਕੁੰਡਲੀ ਵਿੱਚ ਕਮਜ਼ੋਰ ਗ੍ਰਹਿਆਂ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰਨ ਦੇ ਸਾਤਵਿਕ ਉਪਾਅ ਜਾਣਨੇ ਹੋਣ',
        'ਗ੍ਰਹਿ ਸ਼ਾਂਤੀ ਅਤੇ ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਵਿੱਚ ਸਕਾਰਾਤਮਕ ਊਰਜਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਗ੍ਰਹਿ ਸਬੰਧੀ ਖ਼ਾਸ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'life-guidance': {
    en: {
      title: 'Life Guidance & Direction',
      heroDescription:
        'Personal Vedic consultation for pivotal life decisions, mental clarity, self-understanding, and inner peace.',
      aboutText:
        'At turning points in life, people often face confusion, heaviness, or uncertainty about what comes next. Vedic astrology serves not merely as prediction, but as a mirror for personal dharma and natural rhythm. Pandit Sarwan Ji studies your Lagna, 9th house, and Moon placement to offer calm, thoughtful direction.',
      aboutHighlights: [
        'Astrological clarity for mental peace and grounded thinking',
        'Balanced perspective during major personal crossroads',
        'Recognizing personal strengths and cultivating positive outlook',
      ],
      topics: [
        {
          title: 'Life Decision Clarity',
          description: 'Gaining perspective and steadiness when facing major turning points.',
        },
        {
          title: 'Mental Peace & Balance',
          description: 'Gentle Moon-aligned mindfulness and sattvic routines to ease worry.',
        },
        {
          title: 'Life Purpose & Potential',
          description: 'Recognizing your natural temperament, abilities, and supportive direction.',
        },
        {
          title: 'Overcoming Life Transitions',
          description: 'Maintaining resilience, patience, and optimism during challenging phases.',
        },
      ],
      whoShouldConsider: [
        'You feel overwhelmed or uncertain about a pivotal life decision',
        'You seek peace of mind and a steadier sense of direction',
        'You want to understand your personal temperament and strengths more deeply',
        'You value wise, experienced guidance during a demanding phase',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Current Situation & Key Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਜੀਵਨ ਮਾਰਗਦਰਸ਼ਨ ਅਤੇ ਦਿਸ਼ਾ',
      heroDescription:
        'ਜੀਵਨ ਦੇ ਅਹਿਮ ਫ਼ੈਸਲਿਆਂ, ਮਾਨਸਿਕ ਸਪਸ਼ਟਤਾ, ਸਵੈ-ਪਛਾਣ ਅਤੇ ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਲਈ ਨਿੱਜੀ ਸਲਾਹ।',
      aboutText:
        'ਜੀਵਨ ਵਿੱਚ ਕਈ ਵਾਰ ਅਜਿਹਾ ਮੋੜ ਆਉਂਦਾ ਹੈ ਜਦੋਂ ਇਨਸਾਨ ਦੁਵਿਧਾ ਜਾਂ ਮਾਨਸਿਕ ਤਣਾਅ ਮਹਿਸੂਸ ਕਰਦਾ ਹੈ। ਵੈਦਿਕ ਜੋਤਿਸ਼ ਸਿਰਫ਼ ਭਵਿੱਖਬਾਣੀ ਨਹੀਂ, ਸਗੋਂ ਜੀਵਨ ਦੀ ਸਹੀ ਦਿਸ਼ਾ ਸਮਝਣ ਦਾ ਜ਼ਰੀਆ ਹੈ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਤੁਹਾਡੀ ਕੁੰਡਲੀ ਦੇ ਲਗਨ, ਨੌਵੇਂ ਭਾਵ ਅਤੇ ਚੰਦਰਮਾ ਦੀ ਸਥਿਤੀ ਵੇਖ ਕੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਲਈ ਸਾਤਵਿਕ ਮਾਰਗਦਰਸ਼ਨ ਦਿੰਦੇ ਹਨ।',
      aboutHighlights: [
        'ਮਾਨਸਿਕ ਸਪਸ਼ਟਤਾ ਅਤੇ ਅੰਦਰੂਨੀ ਸ਼ਾਂਤੀ ਲਈ ਜੋਤਿਸ਼ ਦ੍ਰਿਸ਼ਟੀ',
        'ਜੀਵਨ ਦੇ ਅਹਿਮ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚ ਸੂਝ-ਬੂਝ ਅਤੇ ਸੰਤੁਲਨ',
        'ਸੁਭਾਅ, ਸਵੈ-ਵਿਕਾਸ ਅਤੇ ਸਕਾਰਾਤਮਕ ਸੋਚ ਦਾ ਨਿਰਮਾਣ',
      ],
      topics: [
        {
          title: 'ਜੀਵਨ ਦੇ ਫ਼ੈਸਲਿਆਂ ਵਿੱਚ ਸਪਸ਼ਟਤਾ',
          description: 'ਮਹੱਤਵਪੂਰਨ ਜੀਵਨ ਫ਼ੈਸਲਿਆਂ ਵੇਲੇ ਸਹੀ ਦ੍ਰਿਸ਼ਟੀਕੋਣ ਅਤੇ ਸਪਸ਼ਟਤਾ ਪ੍ਰਾਪਤ ਕਰਨਾ।',
        },
        {
          title: 'ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਅਤੇ ਸੰਤੁਲਨ',
          description: 'ਤਣਾਅ ਅਤੇ ਚਿੰਤਾ ਘਟਾਉਣ ਲਈ ਚੰਦਰ ਗ੍ਰਹਿ ਅਤੇ ਧਿਆਨ ਅਧਾਰਤ ਸਾਤਵਿਕ ਸਲਾਹ।',
        },
        {
          title: 'ਜੀਵਨ ਦਾ ਉਦੇਸ਼ ਅਤੇ ਸਮਰੱਥਾ',
          description: 'ਆਪਣੀ ਅੰਦਰੂਨੀ ਪ੍ਰਤਿਭਾ ਅਤੇ ਜੀਵਨ ਦੀ ਅਸਲ ਦਿਸ਼ਾ ਦੀ ਪਛਾਣ।',
        },
        {
          title: 'ਮੁਸ਼ਕਲ ਦੌਰ ਤੋਂ ਪਾਰ ਪਾਉਣਾ',
          description: 'ਔਖੇ ਸਮੇਂ ਵਿੱਚ ਸਬਰ, ਆਤਮ-ਬਲ ਅਤੇ ਸਕਾਰਾਤਮਕਤਾ ਬਣਾਈ ਰੱਖਣਾ।',
        },
      ],
      whoShouldConsider: [
        'ਜੀਵਨ ਦੇ ਕਿਸੇ ਵੱਡੇ ਫ਼ੈਸਲੇ ਨੂੰ ਲੈ ਕੇ ਬਹੁਤ ਭਰਮ ਜਾਂ ਚਿੰਤਾ ਵਿੱਚ ਹੋਵੋ',
        'ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਅਤੇ ਜੀਵਨ ਵਿੱਚ ਨਵੀਂ ਦਿਸ਼ਾ ਦੀ ਭਾਲ ਕਰ ਰਹੇ ਹੋਵੋ',
        'ਆਪਣੇ ਸੁਭਾਅ ਅਤੇ ਸਮਰੱਥਾਵਾਂ ਨੂੰ ਡੂੰਘਾਈ ਨਾਲ ਸਮਝਣਾ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਔਖੇ ਸਮੇਂ ਵਿੱਚ ਇੱਕ ਤਜਰਬੇਕਾਰ ਅਤੇ ਵਿਦਵਾਨ ਮਾਰਗਦਰਸ਼ਕ ਦੀ ਸਲਾਹ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਮੌਜੂਦਾ ਪਰਿਸਥਿਤੀ ਅਤੇ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'personal-consultation': {
    en: {
      title: 'Personal Consultation (1-on-1)',
      heroDescription:
        'If your questions span multiple areas, book a dedicated 1-on-1 private consultation directly with Pandit Ji.',
      aboutText:
        'Every person’s life context is unique, and real concerns often overlap across career, marriage, family, and emotional well-being. In a Personal Consultation, Pandit Sarwan Ji listens attentively to your full situation, examines all relevant factors in your chart, and offers sensitive guidance in strict privacy.',
      aboutHighlights: [
        'Dedicated 1-on-1 session directly with Pandit Sarwan Ji',
        'Strictly confidential, respectful, and empathetic environment',
        'Holistic evaluation across overlapping life questions',
      ],
      topics: [
        {
          title: 'Direct 1-on-1 Guidance',
          description: 'Focused personal discussion centered entirely around your situation.',
        },
        {
          title: 'Complete Confidentiality',
          description: 'Your birth information and personal conversation remain private.',
        },
        {
          title: 'Multi-topic Inquiries',
          description: 'Addressing combined questions on career, marriage, family, and peace of mind.',
        },
        {
          title: 'Customized Remedies',
          description: 'Thoughtful, manageable Vedic suggestions suited to your daily routine.',
        },
      ],
      whoShouldConsider: [
        'Your situation spans several different categories at once',
        'You prefer discussing matters privately 1-on-1 with Pandit Ji',
        'You are navigating a sensitive or complex personal topic',
        'You want an unhurried, comprehensive consultation session',
      ],
      infoRequired: [
        'Full Name',
        'Date of Birth',
        'Exact Birth Time',
        'Place of Birth',
        'Detailed Summary of Your Questions',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਨਿੱਜੀ ਸਲਾਹ (Personal Consultation)',
      heroDescription:
        'ਜੇਕਰ ਤੁਹਾਡਾ ਸਵਾਲ ਕਿਸੇ ਇੱਕ ਸ਼੍ਰੇਣੀ ਤੱਕ ਸੀਮਤ ਨਹੀਂ ਹੈ, ਤਾਂ ਸਿੱਧੇ ਪੰਡਿਤ ਜੀ ਤੋਂ 1-on-1 ਨਿੱਜੀ ਸਲਾਹ ਲਓ।',
      aboutText:
        'ਹਰ ਵਿਅਕਤੀ ਦੀ ਜੀਵਨ ਸਥਿਤੀ ਵੱਖਰੀ ਹੁੰਦੀ ਹੈ। ਕਈ ਵਾਰ ਸਵਾਲ ਕਰੀਅਰ, ਵਿਆਹ, ਪਰਿਵਾਰ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਦਾ ਮਿਲਿਆ-ਜੁਲਿਆ ਰੂਪ ਹੁੰਦੇ ਹਨ। ਪਰਸਨਲ ਕੰਸਲਟੇਸ਼ਨ ਵਿੱਚ ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਤੁਹਾਡੀ ਪੂਰੀ ਗੱਲ ਧਿਆਨ ਨਾਲ ਸੁਣ ਕੇ ਕੁੰਡਲੀ ਦੇ ਸਾਰੇ ਪਹਿਲੂਆਂ ਦਾ ਅਧਿਐਨ ਕਰਦੇ ਹਨ ਅਤੇ ਪੂਰੀ ਤਰ੍ਹਾਂ ਗੁਪਤ ਮਾਹੌਲ ਵਿੱਚ ਸਲਾਹ ਦਿੰਦੇ ਹਨ।',
      aboutHighlights: [
        'ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਵੱਲੋਂ ਸਮਰਪਿਤ 1-on-1 ਨਿੱਜੀ ਸਮਾਂ',
        'ਪੂਰੀ ਤਰ੍ਹਾਂ ਗੁਪਤ, ਸੰਵੇਦਨਸ਼ੀਲ ਅਤੇ ਸਤਿਕਾਰਯੋਗ ਮਾਹੌਲ',
        'ਵੱਖ-ਵੱਖ ਅਤੇ ਗੁੰਝਲਦਾਰ ਸਵਾਲਾਂ ਤੇ ਸੰਪੂਰਨ ਵਿਚਾਰ',
      ],
      topics: [
        {
          title: 'ਸਿੱਧਾ 1-on-1 ਮਾਰਗਦਰਸ਼ਨ',
          description: 'ਪੰਡਿਤ ਜੀ ਨਾਲ ਆਪਣੇ ਨਿੱਜੀ ਸਵਾਲਾਂ ਤੇ ਡੂੰਘੀ ਅਤੇ ਇਕਾਂਤ ਗੱਲਬਾਤ।',
        },
        {
          title: 'ਪੂਰੀ ਗੁਪਤਤਾ',
          description: 'ਤੁਹਾਡੀ ਜਨਮ ਜਾਣਕਾਰੀ ਅਤੇ ਗੱਲਬਾਤ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੁਰੱਖਿਅਤ ਤੇ ਗੁਪਤ ਰਹਿੰਦੀ ਹੈ।',
        },
        {
          title: 'ਬਹੁ-ਪੱਖੀ ਸਵਾਲਾਂ ਦਾ ਹੱਲ',
          description: 'ਕਰੀਅਰ, ਵਿਆਹ, ਪਰਿਵਾਰ ਅਤੇ ਸਿਹਤ ਨਾਲ ਜੁੜੇ ਸਾਂਝੇ ਸਵਾਲਾਂ ਦਾ ਹੱਲ।',
        },
        {
          title: 'ਵਿਸ਼ੇਸ਼ ਸਾਤਵਿਕ ਉਪਾਅ',
          description: 'ਤੁਹਾਡੀ ਪਰਿਸਥਿਤੀ ਅਨੁਸਾਰ ਖ਼ਾਸ ਅਤੇ ਸੌਖੇ ਵੈਦਿਕ ਉਪਾਅ।',
        },
      ],
      whoShouldConsider: [
        'ਤੁਹਾਡੇ ਸਵਾਲ ਕਈ ਵੱਖ-ਵੱਖ ਵਿਸ਼ਿਆਂ ਨਾਲ ਜੁੜੇ ਹੋਏ ਹੋਣ',
        'ਸਿੱਧੇ ਪੰਡਿਤ ਜੀ ਨਾਲ ਇਕਾਂਤ ਵਿੱਚ ਗੱਲ ਕਰਨੀ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਕਿਸੇ ਅਤਿ ਸੰਵੇਦਨਸ਼ੀਲ ਜਾਂ ਨਿੱਜੀ ਵਿਸ਼ੇ ਤੇ ਸਲਾਹ ਚਾਹੀਦੀ ਹੋਵੇ',
        'ਵਿਸਥਾਰਤ ਅਤੇ ਬਹੁ-ਪੱਖੀ ਸਲਾਹ ਦੇ ਇੱਛੁਕ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਤਾਰੀਖ',
        'ਸਹੀ ਜਨਮ ਸਮਾਂ',
        'ਜਨਮ ਸਥਾਨ',
        'ਆਪਣਾ ਮੁੱਖ ਸਵਾਲ ਵਿਸਥਾਰ ਨਾਲ ਸਾਂਝਾ ਕਰੋ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },

  'general-astrology': {
    en: {
      title: 'General Astrology Consultation',
      heroDescription:
        'Traditional guidance for Shubh Muhurat, baby naming (Namkaran), Panchang queries, and general Vedic questions.',
      aboutText:
        'Vedanga Jyotisha is an integral part of India’s timeless wisdom tradition. Whether selecting auspicious timing for Griha Pravesh, naming ceremonies, or business openings, checking the five limbs of the Panchang (Tithi, Vara, Nakshatra, Yoga, Karana), or clarifying general spiritual traditions, Pandit Sarwan Ji provides authentic classical guidance.',
      aboutHighlights: [
        'Shubh Muhurat selection for Griha Pravesh, business launch, and ceremonies',
        'Baby naming (Namkaran) initials based on Janam Nakshatra and Pada',
        'Authentic Panchang queries and practical Vedic principles',
      ],
      topics: [
        {
          title: 'Shubh Muhurat Selection',
          description: 'Auspicious dates and lagnas for Griha Pravesh, Bhoomi Pujan, and milestones.',
        },
        {
          title: 'Naming (Namkaran) Guidance',
          description: 'Traditional Nakshatra-based syllables and auspicious naming guidance.',
        },
        {
          title: 'Panchang & Tithi Consultation',
          description: 'Clarifying Tithi, Nakshatra, fasting days, and ceremonial calendars.',
        },
        {
          title: 'General Astrological Queries',
          description: 'Scholarly answers to general Vedic astrology and tradition questions.',
        },
      ],
      whoShouldConsider: [
        'You need an auspicious Muhurat for Griha Pravesh, business launch, or ceremonies',
        'You want Janam Nakshatra syllables for a newborn baby’s naming',
        'You have questions regarding Panchang, Tithi, or family rituals',
        'You seek clarity on traditional Vedic astrology concepts',
      ],
      infoRequired: [
        'Full Name',
        'Birth Details (if applicable)',
        'Type of Ceremony or Occasion (e.g., Griha Pravesh, Naming)',
        'Preferred Timeframe & Main Question',
      ],
      disclaimer: DISCLAIMER_EN,
    },
    pa: {
      title: 'ਆਮ ਜੋਤਿਸ਼ ਸਲਾਹ (General Astrology)',
      heroDescription:
        'ਸ਼ੁਭ ਮੁਹੂਰਤ, ਨਾਮਕਰਨ ਸੰਸਕਾਰ, ਪੰਚਾਂਗ ਵਿਚਾਰ ਅਤੇ ਆਮ ਜੋਤਿਸ਼ ਸਵਾਲਾਂ ਲਈ ਸਲਾਹ।',
      aboutText:
        'ਵੈਦਿਕ ਜੋਤਿਸ਼ ਭਾਰਤੀ ਗਿਆਨ ਪਰੰਪਰਾ ਦਾ ਇੱਕ ਅਨਿੱਖੜਵਾਂ ਅੰਗ ਹੈ। ਸ਼ੁਭ ਕਾਰਜਾਂ ਦੀ ਸ਼ੁਰੂਆਤ ਲਈ ਮੁਹੂਰਤ ਵਿਚਾਰ (ਗ੍ਰਹਿ ਪ੍ਰਵੇਸ਼, ਨਾਮਕਰਨ, ਨਵਾਂ ਵਪਾਰ), ਪੰਚਾਂਗ ਦੇ ਪੰਜ ਅੰਗਾਂ ਦਾ ਅਧਿਐਨ ਅਤੇ ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਵਿੱਚ ਸਕਾਰਾਤਮਕ ਵੈਦਿਕ ਨਿਯਮਾਂ ਲਈ ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਪ੍ਰਮਾਣਿਕ ਮਾਰਗਦਰਸ਼ਨ ਦਿੰਦੇ ਹਨ।',
      aboutHighlights: [
        'ਸ਼ੁਭ ਮੁਹੂਰਤ ਚੋਣ (ਗ੍ਰਹਿ ਪ੍ਰਵੇਸ਼, ਵਪਾਰ ਸ਼ੁਰੂਆਤ, ਸੰਸਕਾਰ)',
        'ਨਾਮਕਰਨ, ਨਕਸ਼ੱਤਰ ਅੱਖਰ ਅਤੇ ਪੰਚਾਂਗ ਸ਼ੁੱਧੀ',
        'ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਵਿੱਚ ਵੈਦਿਕ ਨਿਯਮਾਂ ਅਤੇ ਸਾਤਵਿਕਤਾ ਦਾ ਸ਼ਾਮਿਲ ਹੋਣਾ',
      ],
      topics: [
        {
          title: 'ਸ਼ੁਭ ਮੁਹੂਰਤ ਚੋਣ',
          description: 'ਗ੍ਰਹਿ ਪ੍ਰਵੇਸ਼, ਭੂਮੀ ਪੂਜਨ, ਵਿਆਹ ਅਤੇ ਵਪਾਰ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਸ਼ੁਭ ਲਗਨ ਅਤੇ ਮੁਹੂਰਤ।',
        },
        {
          title: 'ਨਾਮਕਰਨ ਮਾਰਗਦਰਸ਼ਨ',
          description: 'ਨਵਜੰਮੇ ਬੱਚੇ ਦੇ ਜਨਮ ਨਕਸ਼ੱਤਰ ਅਤੇ ਚਰਨ ਅਨੁਸਾਰ ਸ਼ੁਭ ਨਾਮ ਅੱਖਰ ਦੀ ਚੋਣ।',
        },
        {
          title: 'ਪੰਚਾਂਗ ਅਤੇ ਤਿਥੀ ਸਲਾਹ',
          description: 'ਧਾਰਮਿਕ ਸਮਾਗਮਾਂ, ਵਰਤ ਅਤੇ ਤਿਉਹਾਰਾਂ ਲਈ ਪੰਚਾਂਗ ਦਾ ਸ਼ਾਸਤਰੀ ਵਿਚਾਰ।',
        },
        {
          title: 'ਆਮ ਜੋਤਿਸ਼ ਸਵਾਲ',
          description: 'ਜੋਤਿਸ਼ ਅਤੇ ਸ਼ਾਸਤਰਾਂ ਨਾਲ ਜੁੜੇ ਕਿਸੇ ਵੀ ਆਮ ਸਵਾਲ ਤੇ ਵਿਦਵਾਨ ਮਾਰਗਦਰਸ਼ਨ।',
        },
      ],
      whoShouldConsider: [
        'ਗ੍ਰਹਿ ਪ੍ਰਵੇਸ਼, ਵਪਾਰ ਸ਼ੁਰੂਆਤ ਜਾਂ ਨਵੇਂ ਕੰਮ ਲਈ ਸ਼ੁਭ ਮੁਹੂਰਤ ਕਢਵਾਉਣਾ ਹੋਵੇ',
        'ਬੱਚੇ ਦੇ ਨਾਮਕਰਨ ਲਈ ਨਕਸ਼ੱਤਰ ਅਤੇ ਸ਼ੁਭ ਅੱਖਰ ਜਾਣਨੇ ਚਾਹੁੰਦੇ ਹੋਵੋ',
        'ਪੰਚਾਂਗ, ਤਿਥੀ ਜਾਂ ਧਾਰਮਿਕ ਸੰਸਕਾਰਾਂ ਨਾਲ ਜੁੜਿਆ ਸਵਾਲ ਹੋਵੇ',
        'ਜੋਤਿਸ਼ ਦੇ ਆਮ ਨਿਯਮਾਂ ਅਤੇ ਉਪਾਵਾਂ ਦੀ ਜਾਣਕਾਰੀ ਚਾਹੁੰਦੇ ਹੋਵੋ',
      ],
      infoRequired: [
        'ਪੂਰਾ ਨਾਮ',
        'ਜਨਮ ਵੇਰਵੇ (ਜੇਕਰ ਲਾਗੂ ਹੋਣ)',
        'ਕੰਮ ਦੀ ਕਿਸਮ (ਗ੍ਰਹਿ ਪ੍ਰਵੇਸ਼, ਨਾਮਕਰਨ ਆਦਿ)',
        'ਸੰਭਾਵਿਤ ਸਮਾਂ ਜਾਂ ਮੁੱਖ ਸਵਾਲ',
      ],
      disclaimer: DISCLAIMER_PA,
    },
  },
};
