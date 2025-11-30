export interface Company {
  id: string;
  name: string;
  logo: string;
}

export interface Job {
  id: string;
  title: string;
  company: Company;
  location: string;
  remote: boolean;
  seniority: 'Entry-Level' | 'Mid-Level' | 'Senior' | 'Manager';
  skills: string[];
  description: string;
  postedAt: Date;
  matchScore: number;
}

export interface CandidateProfile {
  name: string;
  email: string;
  skills: string[];
  experience: {
    title: string;
    company: string;
    years: number;
  }[];
  resume: string; // Plain text or markdown
}

export type ApplicationStatus = 'Saved' | 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';

export interface Application {
  id: string;
  job: Job;
  status: ApplicationStatus;
}
