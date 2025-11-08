import type { Project, TeamMember, GalleryItem } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)!;

export const projects: Project[] = [
  {
    id: '1',
    title: 'AI-Powered Data Analyzer',
    description: 'A cutting-edge tool that leverages machine learning to provide deep insights from large datasets.',
    image: getImage('project-1'),
    link: '#',
    tags: ['AI', 'Machine Learning', 'Data Science'],
  },
  {
    id: '2',
    title: 'Interactive Data Visualizations',
    description: 'A web-based platform for creating stunning and interactive visualizations for complex data.',
    image: getImage('project-2'),
    link: '#',
    tags: ['Data Visualization', 'React', 'D3.js'],
  },
  {
    id: '3',
    title: 'Autonomous Robotics Navigation',
    description: 'Developing advanced algorithms for autonomous robot navigation in dynamic environments.',
    image: getImage('project-3'),
    link: '#',
    tags: ['Robotics', 'C++', 'ROS'],
  },
  {
    id: '4',
    title: 'Next-Gen NLP Engine',
    description: 'A powerful Natural Language Processing engine for sentiment analysis and text summarization.',
    image: getImage('project-4'),
    link: '#',
    tags: ['NLP', 'Python', 'Deep Learning'],
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    role: 'Lab Director',
    expertise: 'Artificial Intelligence, Machine Learning',
    avatar: getImage('team-1'),
    socials: {
      linkedin: '#',
      email: 'mailto:e.reed@lab.com',
    },
  },
  {
    id: '2',
    name: 'Johnathan Chen',
    role: 'Senior Researcher',
    expertise: 'Data Visualization, Human-Computer Interaction',
    avatar: getImage('team-2'),
    socials: {
      linkedin: '#',
      github: '#',
      email: 'mailto:j.chen@lab.com',
    },
  },
  {
    id: '3',
    name: 'Maria Garcia',
    role: 'PhD Candidate',
    expertise: 'Natural Language Processing',
    avatar: getImage('team-3'),
    socials: {
      linkedin: '#',
      github: '#',
    },
  },
  {
    id: '4',
    name: 'Leo Petrov',
    role: 'Robotics Engineer',
    expertise: 'Robotics, Embedded Systems',
    avatar: getImage('team-4'),
    socials: {
      github: '#',
      email: 'mailto:l.petrov@lab.com',
    },
  },
];

export const galleryItems: GalleryItem[] = [
  { id: '1', title: 'Team Collaboration Session', image: getImage('gallery-1'), date: '2023-10-26' },
  { id: '2', title: 'Annual Tech Workshop', image: getImage('gallery-2'), date: '2023-09-15' },
  { id: '3', title: 'Brainstorming new ideas', image: getImage('gallery-3'), date: '2023-08-02' },
  { id: '4', title: 'Whiteboard planning', image: getImage('gallery-4'), date: '2023-07-21' },
  { id: '5', title: 'Experimenting with new hardware', image: getImage('gallery-5'), date: '2023-06-30' },
  { id: '6', title: 'Presenting at a conference', image: getImage('gallery-6'), date: '2023-05-18' },
];
