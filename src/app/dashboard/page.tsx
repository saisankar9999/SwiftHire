import JobCard from "@/components/dashboard/job-card";
import JobFilters from "@/components/dashboard/job-filters";
import { JOBS } from "@/lib/data";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <JobFilters />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {JOBS.map((job) => (
                    <JobCard key={job.id} job={job} />
                ))}
            </div>
        </div>
    );
}
