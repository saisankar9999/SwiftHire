'use client';

import { useEffect, useState } from 'react';
import JobCard from "@/components/dashboard/job-card";
import JobFilters from "@/components/dashboard/job-filters";
import { getJobs } from '@/lib/job-api';
import type { Job } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function JobSkeleton() {
    return (
        <div className="flex flex-col space-y-3">
            <Skeleton className="h-[125px] w-full rounded-xl" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </div>
        </div>
    )
}

export default function DashboardPage() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setLoading(true);
                const fetchedJobs = await getJobs();
                setJobs(fetchedJobs);
            } catch (error) {
                console.error("Failed to fetch jobs:", error);
                // Optionally, set an error state and show a message to the user
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    return (
        <div className="space-y-6">
            <JobFilters />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {loading ? (
                    <>
                        <JobSkeleton />
                        <JobSkeleton />
                        <JobSkeleton />
                        <JobSkeleton />
                        <JobSkeleton />
                        <JobSkeleton />
                    </>
                ) : (
                    jobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))
                )}
            </div>
        </div>
    );
}
