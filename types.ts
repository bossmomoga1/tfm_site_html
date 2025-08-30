export interface TimelineItem {
  period: string;
  title: string;
  tasks: string[];
}

export interface PlanData {
  title: string;
  description: string;
  timeline: TimelineItem[];
  milestone: {
    title: string;
    goals: string[];
  };
}

export interface Resource {
  icon: string;
  title: string;
  description: string;
  linkText: string;
  link: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

export interface Product {
  name: string;
  description: string;
  image: string;
}

export interface Benefit {
  icon: string;
  title: string;
}

export interface QualityStandard {
    name: string;
    logoUrl: string;
}

export interface SubNavLink {
    href: string;
    label: string;
}

export interface NavLink {
    href: string;
    label: string;
    subMenu?: SubNavLink[];
}

export interface ContactPerson {
    icon: string;
    category: string;
    topics: string[];
    name: string;
    email: string;
}

export interface GalleryLink {
    href: string;
    label: string;
    description: string;
    icon: string;
}