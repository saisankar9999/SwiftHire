'use client'

import { useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { explainJobMatch } from "@/ai/flows/explain-job-match";
import { CANDIDATE_PROFILE } from "@/lib/data";
import { type Job } from "@/lib/types";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type WhyMatchDialogProps = {
  job: Job;
  children: ReactNode;
}

export default function WhyMatchDialog({ job, children }: WhyMatchDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleOpenChange = async (open: boolean) => {
    setIsOpen(open);
    if (open && !explanation && !isLoading) {
      setIsLoading(true);
      try {
        const result = await explainJobMatch({
          candidateProfile: JSON.stringify(CANDIDATE_PROFILE),
          jobDescription: JSON.stringify(job),
        });
        setExplanation(result.explanation);
      } catch (error) {
        console.error("Failed to get explanation:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not generate match explanation. Please try again.",
        });
        setIsOpen(false);
      } finally {
        setIsLoading(false);
      }
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Why is this job a good match?</DialogTitle>
          <DialogDescription>
            AI-powered analysis of how your profile aligns with the role of {job.title} at {job.company.name}.
          </DialogDescription>
        </DialogHeader>
        <div className="prose prose-sm dark:prose-invert max-w-none">
          {isLoading && (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <p className="ml-4">Analyzing match...</p>
            </div>
          )}
          {explanation && (
            <div
                className="whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: explanation }}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
