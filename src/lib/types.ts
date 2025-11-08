import type { ImagePlaceholder } from './placeholder-images';

export type Project = {
  id: string;
  title: string;
  description: string;
  image: ImagePlaceholder;
  link?: string;
  tags: string[];
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  expertise: string;
  avatar: ImagePlaceholder;
  socials: {
    linkedin?: string;
    github?: string;
    email?: string;
  };
};

export type GalleryItem = {
  id: string;
  title: string;
  image: ImagePlaceholder;
  date: string;
};
