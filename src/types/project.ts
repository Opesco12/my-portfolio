export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  images: string[];
  featured?: boolean;
  status?: string;
  cardImage?: string;
  theme?: "night" | "navy";
  stores?: ("app-store" | "google-play")[];
  mobileApp?: boolean;
  expoUrl?: string;
  url?: string;
  caseStudy?: {
    category: string;
    role: string;
    overview: string;
    outcome: string;
    features: string[];
  };
};
