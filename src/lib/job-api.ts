import { JOBS } from './data';
import type { Job } from './types';

// This is a mock API. In a real application, this would fetch data from a server.
export const getJobs = async (): Promise<Job[]> => {
  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return JOBS;
};
