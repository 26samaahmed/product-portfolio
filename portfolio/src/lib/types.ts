export type Project = {
  slug: string;
  title: string;
  duration: string;
  role: string;
  impact?: string;
  preview: string;
  image?: string;
  category: string;
  type: 'case-study' | 'audio';
  caseStudy?: CaseStudySlide[];
};

export type Button = {
  name: string;
  link: string;
};

export type CaseStudySlide = {
  question: string;
  answer: string;
  image?: { src: string; alt: string };
};
