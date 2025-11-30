import { Job, Company, CandidateProfile, Application } from './types';

export const COMPANIES: Company[] = [
  { id: 'google', name: 'Google', logo: 'https://picsum.photos/seed/google/40/40' },
  { id: 'facebook', name: 'Meta', logo: 'https://picsum.photos/seed/facebook/40/40' },
  { id: 'amazon', name: 'Amazon', logo: 'https://picsum.photos/seed/amazon/40/40' },
  { id: 'netflix', name: 'Netflix', logo: 'https://picsum.photos/seed/netflix/40/40' },
  { id: 'apple', name: 'Apple', logo: 'https://picsum.photos/seed/apple/40/40' },
  { id: 'microsoft', name: 'Microsoft', logo: 'https://picsum.photos/seed/microsoft/40/40' },
];

export const JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Engineer',
    company: COMPANIES[0],
    location: 'Mountain View, CA',
    remote: true,
    seniority: 'Senior',
    skills: ['React', 'TypeScript', 'Next.js', 'GraphQL'],
    description: 'Lead the development of our next-generation user interfaces using modern web technologies. Collaborate with product and design teams to create a world-class user experience.',
    postedAt: new Date('2024-05-20'),
    matchScore: 92,
  },
  {
    id: '2',
    title: 'Backend Engineer (Python)',
    company: COMPANIES[1],
    location: 'Menlo Park, CA',
    remote: false,
    seniority: 'Mid-Level',
    skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
    description: 'Build and maintain scalable backend services and APIs that power our social networking features. Work with large-scale datasets and distributed systems.',
    postedAt: new Date('2024-05-18'),
    matchScore: 88,
  },
  {
    id: '3',
    title: 'Product Manager, AI/ML',
    company: COMPANIES[2],
    location: 'Seattle, WA',
    remote: true,
    seniority: 'Manager',
    skills: ['Product Management', 'AI/ML', 'Roadmap', 'Agile'],
    description: 'Define the product vision and strategy for our AI-powered recommendation engine. Drive the product lifecycle from concept to launch.',
    postedAt: new Date('2024-05-22'),
    matchScore: 85,
  },
  {
    id: '4',
    title: 'UX/UI Designer',
    company: COMPANIES[3],
    location: 'Los Gatos, CA',
    remote: false,
    seniority: 'Mid-Level',
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    description: 'Design intuitive and beautiful user experiences for our streaming platform. Conduct user research and translate insights into design solutions.',
    postedAt: new Date('2024-05-15'),
    matchScore: 82,
  },
  {
    id: '5',
    title: 'iOS Developer',
    company: COMPANIES[4],
    location: 'Cupertino, CA',
    remote: false,
    seniority: 'Senior',
    skills: ['Swift', 'SwiftUI', 'Core Data', 'XCode'],
    description: 'Develop cutting-edge features for our flagship iOS applications. Ensure high performance, quality, and responsiveness of the app.',
    postedAt: new Date('2024-05-21'),
    matchScore: 79,
  },
  {
    id: '6',
    title: 'Data Scientist',
    company: COMPANIES[5],
    location: 'Redmond, WA',
    remote: true,
    seniority: 'Entry-Level',
    skills: ['Python', 'R', 'SQL', 'Machine Learning', 'Statistics'],
    description: 'Analyze large datasets to extract actionable insights and build predictive models. Communicate findings to stakeholders across the company.',
    postedAt: new Date('2024-05-19'),
    matchScore: 75,
  },
];

export const CANDIDATE_PROFILE: CandidateProfile = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  skills: ['React', 'TypeScript', 'Node.js', 'Python', 'Product Management', 'Agile'],
  experience: [
    { title: 'Software Engineer', company: 'Tech Corp', years: 4 },
    { title: 'Product Manager', company: 'Innovate LLC', years: 2 },
  ],
  resume: `Alex Doe - Product-minded Software Engineer

Summary:
A versatile engineer with 6 years of experience spanning frontend development and product management. Passionate about building user-centric products with a focus on quality and performance.

Skills:
- Frontend: React, TypeScript, Next.js, Redux
- Backend: Node.js, Express, Python
- Databases: PostgreSQL, MongoDB
- Other: Agile, Scrum, Product Roadmapping, JIRA

Experience:
- Software Engineer, Tech Corp (4 years)
  - Led development of a new design system in React and TypeScript.
  - Improved page load performance by 30%.
- Product Manager, Innovate LLC (2 years)
  - Managed the roadmap for a B2B SaaS product.
  - Increased user engagement by 20% through new feature launches.
`,
};

export const TRACKER_DATA: Application[] = [
  { id: 'app-1', job: JOBS[0], status: 'Interviewing' },
  { id: 'app-2', job: JOBS[1], status: 'Applied' },
  { id: 'app-3', job: JOBS[2], status: 'Saved' },
  { id: 'app-4', job: JOBS[3], status: 'Applied' },
  { id: 'app-5', job: JOBS[4], status: 'Saved' },
  { id: 'app-6', job: JOBS[5], status: 'Offer' },
];

export const MOCK_RESUME_DATA_URI = 'data:text/plain;base64,' + btoa(CANDIDATE_PROFILE.resume);
