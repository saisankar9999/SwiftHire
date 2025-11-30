import type { Job } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bot, EyeOff, Save } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import ApplicationPackDialog from "./application-pack-dialog";
import WhyMatchDialog from "./why-match-dialog";

type JobCardProps = {
  job: Job;
};

export default function JobCard({ job }: JobCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row items-start gap-4 space-y-0 pb-4">
        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
          <Image src={job.company.logo} alt={`${job.company.name} logo`} width={48} height={48} data-ai-hint="company logo" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">{job.company.name}</p>
          <h3 className="text-lg font-semibold leading-tight">{job.title}</h3>
          <p className="text-sm text-muted-foreground">{job.location}</p>
        </div>
        <Badge variant="secondary" className="whitespace-nowrap">{job.matchScore}% Match</Badge>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
            {job.remote && <Badge variant="outline">Remote</Badge>}
            <Badge variant="outline">{job.seniority}</Badge>
            {job.skills.slice(0, 3).map(skill => (
                <Badge key={skill} variant="outline">{skill}</Badge>
            ))}
            {job.skills.length > 3 && <Badge variant="outline">+{job.skills.length - 3}</Badge>}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Posted {formatDistanceToNow(job.postedAt, { addSuffix: true })}
        </p>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-2">
        <ApplicationPackDialog job={job}>
          <Button>Prepare Application</Button>
        </ApplicationPackDialog>
        <div className="grid grid-cols-3 gap-2">
          <WhyMatchDialog job={job}>
            <Button variant="outline"><Bot /> Why?</Button>
          </WhyMatchDialog>
          <Button variant="outline"><Save /> Save</Button>
          <Button variant="outline"><EyeOff /> Hide</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
