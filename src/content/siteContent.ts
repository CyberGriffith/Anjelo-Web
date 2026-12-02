import heroCeylonHealthspanImg from '../assets/images/hero_ceylon_healthspan_1796180058954.jpg';
import heroStrengthVitalityImg from '../assets/images/hero_strength_vitality_1796184679807.jpg';
import heroPersonalizedCareImg from '../assets/images/hero_personalized_care_1796184676877.jpg';
import aboutClinicalResearchImg from '../assets/images/about_clinical_research_1796183463826.jpg';
import benefitsHealthyLivingImg from '../assets/images/benefits_healthy_living_1796183464740.jpg';

export type SectionKey = 'home' | 'about' | 'benefits' | 'team' | 'contact';

export interface NavLinkItem {
  id: SectionKey;
  label: string;
  to: string;
}

export const SITE_CONTENT = {
  brand: {
    name: 'Ceylon Healthspan',
    missionTagline: 'On a mission to give time back to life.',
  },

  navigation: [
    { id: 'home', label: 'Home', to: '/' },
    { id: 'about', label: 'About Us', to: '/about' },
    { id: 'benefits', label: 'Benefits', to: '/benefits' },
    { id: 'team', label: 'Team', to: '/team' },
    { id: 'contact', label: 'Contact', to: '/contact' },
  ] as NavLinkItem[],

  primaryCta: {
    label: 'Join the Study',
    to: '/join',
  },

  hero: {
    headline: 'Turn Back the Clock',
    subheadline: "Join Sri Lanka’s First Age Reversal Study.",
    locationLabel: 'Colombo, Sri Lanka',
  },

  heroSlides: [
    {
      id: 'turn-back-the-clock',
      headline: 'Turn Back the Clock',
      subheadline: "Join Sri Lanka’s First Age Reversal Study.",
      description:
        'A groundbreaking scientific study helping Sri Lankans enhance strength, memory and vitality through personalized nutrition, exercise and psychological care.',
      highlight: 'Completely free, with financial rewards for participants.',
      image: {
        src: heroCeylonHealthspanImg,
        alt: 'A joyful Sri Lankan couple in their late sixties sharing a sunlit morning together in a serene modern pavilion surrounded by tropical greenery',
        objectPosition: 'object-[58%_26%]',
      },
    },
    {
      id: 'strength-memory-vitality',
      headline: 'Strength, Memory and Vitality',
      subheadline:
        'Scientifically measuring and enhancing biological healthspan.',
      description:
        'Discover a personalized approach to healthy ageing through exercise, nutrition and lifestyle programmes designed to support physical and cognitive health.',
      highlight: 'A year-long scientific research programme.',
      image: {
        src: heroStrengthVitalityImg,
        alt: 'An active, smiling Sri Lankan couple in their late sixties enjoying a sunlit morning walk along a botanical garden pathway beside a glass pavilion',
        objectPosition: 'object-[56%_22%]',
      },
    },
    {
      id: 'personalized-care',
      headline: 'Personalized Care',
      subheadline:
        'Tailored nutrition, exercise and psychological guidance.',
      description:
        'Our multidisciplinary team brings together expertise in physical health, nutrition and psychological care to support participants throughout their research journey.',
      highlight: 'Personalized care from a multidisciplinary team.',
      image: {
        src: heroPersonalizedCareImg,
        alt: 'A warm Sri Lankan physician offering attentive one-on-one healthcare guidance to a smiling older Sri Lankan adult in a bright modern consultation pavilion',
        objectPosition: 'object-[58%_24%]',
      },
    },
  ],

  pages: {
    about: {
      kicker: 'About Us · Colombo, Sri Lanka',
      title: "Sri Lanka’s First Age Reversal Study",
      lead: 'On a mission to give time back to life. Ceylon Healthspan is dedicated to developing clinical research and solutions that help people age healthily and live longer.',
      paragraphs: [
        'Ceylon Healthspan is conducting Sri Lanka’s first year-long clinical age reversal study, designed to scientifically measure and enhance the biological healthspan of Sri Lankans aged 65 to 70.',
        'Participants take part in personalized nutrition, physical exercise, and lifestyle and psychological care programs crafted by local and international specialists, with a focus on strength, memory, and vitality.',
        'All clinical procedures are guided by experienced medical professionals under strict clinical and ethical approvals, with participation offered completely free of charge alongside financial rewards.',
      ],
      studyFacts: [
        { label: 'Study Duration', value: 'Year-long clinical study' },
        { label: 'Target Group', value: 'Sri Lankans aged 65 to 70' },
        {
          label: 'Core Programs',
          value: 'Personalized nutrition, exercise & psychological care',
        },
        {
          label: 'Clinical Oversight',
          value: 'Medical professionals & ethical approvals',
        },
      ],
    },

    benefits: {
      kicker: 'Participant Benefits · Ages 65–70',
      title: 'Comprehensive Care at No Cost',
      lead: 'Eligible participants receive a year-long, medically monitored program designed around physical, mental, and nutritional well-being — completely free of charge.',
      items: [
        {
          index: '01',
          title: 'Strength, Memory & Vitality',
          description:
            'A structured year-long clinical study aimed at scientifically measuring and enhancing biological healthspan, focusing on strength, memory, and overall vitality.',
        },
        {
          index: '02',
          title: 'Personalized Nutrition, Exercise & Psychological Care',
          description:
            'Access to tailored nutrition plans, physical exercise regimens, and psychological care programs crafted specifically for each participant.',
        },
        {
          index: '03',
          title: 'Dedicated Multidisciplinary Monitoring',
          description:
            'Close physical, mental, and nutritional monitoring throughout the study by local and international clinicians, geriatricians, psychologists, and nutritionists under ethical approvals.',
        },
        {
          index: '04',
          title: 'Free Participation & Financial Rewards',
          description:
            'All study programs and clinical oversight are conducted completely free of charge for participants, accompanied by financial rewards.',
        },
      ],
    },

    team: {
      kicker: 'Our Experts · Colombo, Sri Lanka',
      title: 'Multidisciplinary Research Team',
      lead: 'Local and international scientists, physicians, geriatricians, psychologists, and nutritionists overseeing participant health and study execution.',
      members: [
        {
          name: 'Ray R. Collins',
          role: 'Lead Scientist & Director',
          initials: 'RC',
          photoSrc: undefined as string | undefined,
        },
        {
          name: 'Dr. Dilshan Fernando',
          role: 'Principal Investigator',
          initials: 'DF',
          photoSrc: undefined as string | undefined,
        },
        {
          name: 'Dr. Sithira Senevirathne',
          role: 'Geriatrician',
          initials: 'SS',
          photoSrc: undefined as string | undefined,
        },
        {
          name: 'Ms. Tina Solomons',
          role: 'Psychologist',
          initials: 'TS',
          photoSrc: undefined as string | undefined,
        },
        {
          name: 'Ms. Wasundara Rathnaweera',
          role: 'Nutritionist',
          initials: 'WR',
          photoSrc: undefined as string | undefined,
        },
      ],
    },

    contact: {
      kicker: 'Colombo Research Office',
      title: 'Contact Ceylon Healthspan',
      lead: 'Reach our Colombo research coordinators directly with questions about Sri Lanka’s first age reversal study or participant eligibility.',
    },

    join: {
      kicker: 'Study Registration · Ages 65–70',
      title: 'Join the Study',
      lead: 'Register your interest in Sri Lanka’s first year-long clinical age reversal study for Sri Lankans aged 65 to 70.',
      highlights: [
        { label: 'Eligibility', value: 'Sri Lankans aged 65 to 70 years old' },
        { label: 'Duration', value: 'Year-long monitored clinical study' },
        {
          label: 'Program',
          value: 'Personalized nutrition, exercise & psychological care',
        },
        {
          label: 'Cost & Incentives',
          value: 'Completely free to join with financial rewards',
        },
      ],
    },
  },

  homeSections: {
    about: {
      kicker: 'About the Study',
      title: 'Advancing Healthy Aging in Sri Lanka',
      description:
        'On a mission to give time back to life, Ceylon Healthspan conducts Sri Lanka’s first year-long clinical age reversal study—scientifically measuring and enhancing biological healthspan for Sri Lankans aged 65 to 70 through personalized nutrition, exercise, and psychological care.',
      highlights: [
        'Sri Lankans aged 65–70',
        'Year-Long Clinical Study',
        'Medical & Ethical Oversight',
      ],
      ctaLabel: 'Explore More',
      image: {
        src: aboutClinicalResearchImg,
        alt: 'Sunlit modern clinical longevity research studio in Colombo framed by glass walls and lush tropical greenery',
      },
    },

    benefits: {
      kicker: 'Participant Benefits',
      title: 'Thoughtful, Medically Guided Support',
      description:
        'Participants receive a personalized year-long programme developed by local and international specialists at no cost.',
      linkLabel: 'View All Benefits',
      areas: [
        {
          id: 'vitality',
          title: 'Strength, Memory & Vitality',
          summary: 'Focused on measuring and enhancing biological healthspan.',
        },
        {
          id: 'personalized',
          title: 'Nutrition, Exercise & Care',
          summary: 'Individualized dietary, physical, and psychological plans.',
        },
        {
          id: 'oversight',
          title: 'Clinical & Ethical Oversight',
          summary: 'Continuous monitoring by multidisciplinary health experts.',
        },
        {
          id: 'rewards',
          title: 'Free with Financial Rewards',
          summary: 'No cost to participate, with financial incentives included.',
        },
      ],
      image: {
        src: benefitsHealthyLivingImg,
        alt: 'Two healthy Sri Lankan older adults sharing fresh fruit and herbal tea on a sunlit verandah surrounded by greenery',
      },
    },

    experts: {
      kicker: 'Our Experts',
      title: 'Guided by Multidisciplinary Specialists',
      description:
        'A dedicated local and international research team overseeing participant care and clinical execution.',
      linkLabel: 'Meet the Team',
    },

    join: {
      kicker: 'Now Enrolling · Ages 65–70',
      title: 'Take Part in Sri Lanka’s First Age Reversal Study',
      description:
        'Join a year-long clinical study designed to give time back to life—completely free for eligible Sri Lankans aged 65 to 70, with financial rewards and full medical oversight.',
      ctaLabel: 'Join the Study',
      secondaryLabel: 'Contact Our Office',
    },
  },

  contact: {
    phone: '+94 76 977 0017',
    email: 'Info@ceylonhealthspan.lk',
    address: 'Level 35, West Tower, World Trade Center, Colombo 01, Sri Lanka',
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} Ceylon Healthspan. All rights reserved.`,
  },
} as const;
