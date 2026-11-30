export interface AboutImage {
  image: string;
}

export interface Founder {
  title: string;
  description: string;
  name: string;
  position: string;
  image: string;
  linkedin_url?: string;
  instagram_url?: string;
}

export interface ProgramItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface XSchoolData {
  banner_title: string;
  banner_image: string;
  about_title: string;
  about_description: string;
  about_images: AboutImage[];
  founders: Founder[];
  programs: ProgramItem[];
  faq_title: string;
  xschool_faq: FaqItem[];
  text_slider: Record<string, string>;
}
