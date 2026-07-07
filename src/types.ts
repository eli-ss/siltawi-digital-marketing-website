export interface StatItem {
  id: string;
  value: string;
  label: string;
  iconName: string;
}

export interface ServicePillar {
  id: string;
  name: string;
  description: string;
  details: string[];
  iconName: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  client: string;
  image: string;
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

export interface Testimonial {
  id: string;
  author: string;
  position: string;
  company: string;
  quote: string;
  rating: number;
  image: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
