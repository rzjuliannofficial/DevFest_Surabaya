import type { Project, TeamMember, GalleryItem } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'AI-Powered Diagnostic Tool',
    description: 'A cutting-edge tool that uses machine learning to analyze medical images and assist in early disease detection.',
    image: PlaceHolderImages.find(p => p.id === 'project-1')!,
    link: '#',
    tags: ['AI', 'Healthcare', 'Machine Learning'],
  },
  {
    id: 'proj-2',
    title: 'Real-Time Data Visualization Platform',
    description: 'An interactive platform for visualizing complex datasets in real-time, helping businesses make data-driven decisions.',
    image: PlaceHolderImages.find(p => p.id === 'project-2')!,
    link: '#',
    tags: ['Data Science', 'Visualization', 'Big Data'],
  },
  {
    id: 'proj-3',
    title: 'Autonomous Robotics System',
    description: 'Development of an autonomous robot for warehouse logistics, capable of navigating and managing inventory.',
    image: PlaceHolderImages.find(p => p.id === 'project-3')!,
    link: '#',
    tags: ['Robotics', 'Automation', 'Logistics'],
  },
  {
    id: 'proj-4',
    title: 'Natural Language Processing Engine',
    description: 'A powerful NLP engine that understands and processes human language for applications like chatbots and sentiment analysis.',
    image: PlaceHolderImages.find(p => p.id === 'project-4')!,
    link: '#',
    tags: ['NLP', 'AI', 'Chatbots'],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Dr. Evelyn Reed',
    role: 'Lab Director',
    expertise: 'Machine Learning, AI Ethics',
    avatar: PlaceHolderImages.find(p => p.id === 'team-1')!,
    socials: {
      linkedin: '#',
      github: '#',
      email: 'mailto:evelyn.reed@ailab.com',
    },
  },
  {
    id: 'team-2',
    name: 'Dr. Kenji Tanaka',
    role: 'Principal Investigator',
    expertise: 'Robotics, Computer Vision',
    avatar: PlaceHolderImages.find(p => p.id === 'team-2')!,
    socials: {
      linkedin: '#',
      github: '#',
      email: 'mailto:kenji.tanaka@ailab.com',
    },
  },
  {
    id: 'team-3',
    name: 'Aisha Khan',
    role: 'Lead Data Scientist',
    expertise: 'Big Data Analytics, NLP',
    avatar: PlaceHolderImages.find(p => p.id === 'team-3')!,
    socials: {
      linkedin: '#',
      github: '#',
      email: 'mailto:aisha.khan@ailab.com',
    },
  },
  {
    id: 'team-4',
    name: 'Ben Carter',
    role: 'Robotics Engineer',
    expertise: 'Autonomous Systems',
    avatar: PlaceHolderImages.find(p => p.id === 'team-4')!,
    socials: {
      linkedin: '#',
      github: '#',
      email: 'mailto:ben.carter@ailab.com',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
    {
        id: 'gal-1',
        title: 'Team Collaboration Session',
        image: PlaceHolderImages.find(p => p.id === 'gallery-1')!,
        date: '2023-10-26',
    },
    {
        id: 'gal-2',
        title: 'Annual Tech Workshop',
        image: PlaceHolderImages.find(p => p.id === 'gallery-2')!,
        date: '2023-09-15',
    },
    {
        id: 'gal-3',
        title: 'Project Brainstorming',
        image: PlaceHolderImages.find(p => p.id === 'gallery-3')!,
        date: '2023-08-01',
    },
    {
        id: 'gal-4',
        title: 'Whiteboard Ideation',
        image: PlaceHolderImages.find(p => p.id === 'gallery-4')!,
        date: '2023-07-20',
    },
    {
        id: 'gal-5',
        title: 'Lab Equipment Upgrade',
        image: PlaceHolderImages.find(p => p.id === 'gallery-5')!,
        date: '2023-06-11',
    },
    {
        id: 'gal-6',
        title: 'Conference Group Photo',
        image: PlaceHolderImages.find(p => p.id === 'gallery-6')!,
        date: '2023-05-22',
    },
];
