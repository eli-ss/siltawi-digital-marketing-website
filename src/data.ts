import { StatItem, ServicePillar, PortfolioProject, TeamMember, Testimonial, CoreValue } from './types';

export const COMPANY_NAME = "Siltawi Digital Marketing";
export const COMPANY_LOCATION = "Addis Ababa, Ethiopia";
export const COMPANY_PHONE = "+251 900 000 000";
export const COMPANY_EMAIL = "info@siltawi.com";
export const COMPANY_LOGO_URL = "https://workshop.siltawi.com/siltawi_logo_normal_eng_v2.svg";

export const MISSION = "To empower businesses with innovative digital marketing solutions that drive growth, enhance brand visibility, and create meaningful customer connections.";
export const VISION = "To become one of Africa's leading digital marketing agencies by delivering creative, data-driven, and results-oriented digital solutions.";

export const CORE_VALUES: CoreValue[] = [
  {
    id: "v1",
    title: "Innovation",
    description: "Embracing cutting-edge digital trends and technologies to keep our clients ahead of the curve.",
    iconName: "Lightbulb"
  },
  {
    id: "v2",
    title: "Creativity",
    description: "Crafting original, memorable, and visually arresting campaigns that make brands truly stand out.",
    iconName: "Palette"
  },
  {
    id: "v3",
    title: "Transparency",
    description: "Fostering open communication and providing clear, measurable analytics and honest reporting.",
    iconName: "Eye"
  },
  {
    id: "v4",
    title: "Excellence",
    description: "Committing to the highest quality standards in every website we develop and campaign we launch.",
    iconName: "Award"
  },
  {
    id: "v5",
    title: "Customer Success",
    description: "Aligning our strategies closely with our clients' business goals to ensure high return on investment.",
    iconName: "TrendingUp"
  },
  {
    id: "v6",
    title: "Continuous Learning",
    description: "Constantly upgrading our skills to master search engine algorithms and the latest digital platforms.",
    iconName: "BookOpen"
  }
];

export const STATS: StatItem[] = [
  {
    id: "s1",
    value: "100+",
    label: "Projects Completed",
    iconName: "CheckCircle"
  },
  {
    id: "s2",
    value: "50+",
    label: "Active Clients",
    iconName: "Users"
  },
  {
    id: "s3",
    value: "15",
    label: "Team Members",
    iconName: "Briefcase"
  },
  {
    id: "s4",
    value: "3+",
    label: "Years of Experience",
    iconName: "Calendar"
  },
  {
    id: "s5",
    value: "95%",
    label: "Client Satisfaction",
    iconName: "Smile"
  }
];

export const SERVICES: ServicePillar[] = [
  {
    id: "srv1",
    name: "Digital Marketing",
    description: "Accelerate your lead generation and conversion rates with highly targetable, multi-channel marketing campaigns.",
    iconName: "Megaphone",
    details: [
      "Social Media Ads (Facebook, Instagram, LinkedIn, Telegram)",
      "High-converting Pay-Per-Click (PPC) and Google Ads Campaigns",
      "Influencer Marketing & Strategic Brand Partnerships",
      "Targeted Email Campaigns & Interactive Funnel Building"
    ]
  },
  {
    id: "srv2",
    name: "Website Development",
    description: "Deliver immaculate, high-speed, and secure web solutions designed to render beautifully across any device screen.",
    iconName: "Code",
    details: [
      "Responsive Single Page Web Applications",
      "Custom E-Commerce Storefronts & Stripe/Chapa Integrations",
      "Corporate Portals & High-End Landing Pages",
      "Robust Admin Dashboards & CMS Management"
    ]
  },
  {
    id: "srv3",
    name: "Branding & Design",
    description: "Define your visual language with professional branding collateral that tells a compelling story and builds instant trust.",
    iconName: "Palette",
    details: [
      "Custom Logo Design & Cohesive Corporate Brand Manuals",
      "Aesthetic Interface Designs (UI/UX Wireframing & Prototyping)",
      "Social Media Content Kits & Presentation Design",
      "Print and Digital Stationery & Merchandising Design"
    ]
  },
  {
    id: "srv4",
    name: "Content Creation",
    description: "Engage your audience with rich, persuasive media assets that amplify your authority and articulate your value proposition.",
    iconName: "FileText",
    details: [
      "Professional Copywriting for Blogs, Websites & Sales Copies",
      "Creative Short-Form Videos for TikTok, Reels & Youtube Shorts",
      "Highly Visual Graphic Assets & Infographics",
      "Strategic Editorial Calendars & Post Scheduling"
    ]
  },
  {
    id: "srv5",
    name: "SEO Services",
    description: "Dominate search engine results, drive qualified organic traffic, and secure premium rankings on Google and Bing.",
    iconName: "Search",
    details: [
      "Comprehensive On-Page Keyword & Structural Optimization",
      "Advanced Off-Page Link Building & Public Relations",
      "In-Depth Competitor Organic Keywords Analysis",
      "Technical Website Audits & Core Web Vitals Optimization"
    ]
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "p1",
    title: "Abyssinia Craft Coffee Storefront",
    category: "Web Dev",
    description: "A fast, responsive, and secure custom e-commerce solution with localized payment integration and interactive shipping selectors.",
    client: "Abyssinia Premium Export Coffee",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=800",
    tags: ["React", "Vite", "Tailwind CSS", "E-Commerce"]
  },
  {
    id: "p2",
    title: "Sheger City Ride Social Campaign",
    category: "Marketing",
    description: "An intensive digital marketing sprint that generated over 25,000+ downloads and a 300% surge in monthly active users.",
    client: "Sheger Rides Co.",
    image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=800",
    tags: ["SMM", "Influencer Ads", "Conversion Ads"]
  },
  {
    id: "p3",
    title: "Zoma Cultural Museum Revamp",
    category: "Branding",
    description: "A comprehensive brand identity overhaul celebrating Ethiopian heritage through premium typography and minimal visual layout.",
    client: "Zoma Arts Council",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    tags: ["Logo Design", "Brand Guidelines", "UI/UX Sketch"]
  },
  {
    id: "p4",
    title: "Gara Luxury Real Estate SEO Growth",
    category: "SEO",
    description: "Advanced search engine optimization resulting in a top-3 ranking for competitive local keywords and a 180% organic leads boost.",
    client: "Gara Development Plc",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
    tags: ["Keywords SEO", "Backlink Building", "Technical Audit"]
  },
  {
    id: "p5",
    title: "Lucy Specialty Beans Content Suite",
    category: "Content",
    description: "A visual media production package featuring stunning 4K shorts and professional copy targeting international markets.",
    client: "Lucy Specialty Exports",
    image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=800",
    tags: ["Videography", "Storytelling", "Social Strategy"]
  },
  {
    id: "p6",
    title: "Ethio Fintech Wallet Portal",
    category: "Web Dev",
    description: "A highly secure corporate dashboard for real-time transaction monitoring and customer analytics visualizations.",
    client: "Fintech East Africa Plc",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    tags: ["Dashboard", "React Charts", "API Integration"]
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "t1",
    name: "Yared Siltawi",
    role: "CEO & Founder",
    bio: "Visionary leader with a passion for driving Africa's digital transformation. Ex-marketing director with 10+ years of local and international experience.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "yared@siltawi.com"
    }
  },
  {
    id: "t2",
    name: "Selamawit Kebede",
    role: "Digital Marketing Manager",
    bio: "Strategist specializing in high-converting paid social campaigns and growth-hacking formulas for startups and established enterprises alike.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    socials: {
      linkedin: "https://linkedin.com",
      email: "selamawit@siltawi.com"
    }
  },
  {
    id: "t3",
    name: "Brook Tesfaye",
    role: "Lead Full-Stack Developer",
    bio: "Passionate about clean code, robust performance, and responsive architectures. Crafting seamless user experiences using modern technologies.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "brook@siltawi.com"
    }
  },
  {
    id: "t4",
    name: "Helena Girma",
    role: "Lead UI/UX Designer",
    bio: "Creative mind turning complex workflows into user-friendly and aesthetically striking visual journeys that amplify user engagement.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    socials: {
      linkedin: "https://linkedin.com",
      email: "helena@siltawi.com"
    }
  },
  {
    id: "t5",
    name: "Nathaniel Assefa",
    role: "Senior Content Creator",
    bio: "Copywriter and video storyteller with a unique talent for writing engaging narratives that resonate with diverse audiences.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "nathaniel@siltawi.com"
    }
  },
  {
    id: "t6",
    name: "Marta Hailu",
    role: "SEO & Analytics Specialist",
    bio: "Data-driven specialist on a mission to decoding search algorithms and boosting organic search visibility for complex platforms.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
    socials: {
      linkedin: "https://linkedin.com",
      email: "marta@siltawi.com"
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "tm1",
    author: "Almaz Demissie",
    position: "Managing Director",
    company: "Abyssinia Premium Exports",
    quote: "Siltawi redesigned our online storefront and launched a highly targeted digital campaign. In just 3 months, our direct international sales inquiries grew by over 200%. Their transparency and detailed analytical dashboards keep us fully informed.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "tm2",
    author: "Dawit Wolde",
    position: "Operations Director",
    company: "Sheger City Ride Plc",
    quote: "The digital campaign designed by Siltawi exceeded our performance goals. Their lead generation and paid marketing strategy drove huge numbers of new driver and rider registrations. Truly the most professional marketing agency in Ethiopia.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "tm3",
    author: "Tigist Amare",
    position: "Marketing Lead",
    company: "Gara Luxury Developments",
    quote: "Working with Siltawi on our search engine optimization strategy has been a massive win. We now occupy top search spots for competitive real estate queries, bringing highly qualified corporate leads straight to our sales inbox.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  }
];
