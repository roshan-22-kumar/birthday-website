export interface GalleryImage {
  src: string;
  alt: string;
  category: "birthdaygirl" | "family" | "friends";
  featured?: boolean;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  image?: string;
  emoji: string;
}

export interface Reason {
  id: number;
  emoji: string;
  title: string;
  description: string;
}

export interface Wish {
  id: number;
  emoji: string;
  title: string;
  message: string;
}

export interface VideoEntry {
  src: string;
  title: string;
  description: string;
  poster?: string;
}
