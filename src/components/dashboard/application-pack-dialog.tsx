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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { tailorResume } from "@/ai/flows/tailor-resume-to-job-description";
import { generateCoverLetterAndTalkingPoints } from "@/ai/flows/generate-cover-letter-talking-points";
import { CANDIDATE_PROFILE, MOCK_RESUME_DATA_URI } from "@/lib/data";
import { type Job } from "@/lib/types";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "../ui/button";

type ApplicationPackDialogProps = {
  job: Job;
  children: ReactNode;
}

type AIOutput = {
  tailoredResume: string | null;
  coverLetter: string | null;
  talkingPoints: string[] | null;
}

export default function ApplicationPackDialog({ job, children }: ApplicationPackDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [aiOutput, setAIOutput] = useState<AIOutput>({
    tailoredResume: null,
    coverLetter: null,
    talkingPoints: null,
  });
  const [isLoading, setIsLoading] = useState<Record<keyof AIOutput, boolean>>({
    tailoredResume: false,
    coverLetter: false,
    talkingPoints: false,
  });
  const { toast } = useToast();

  const generateContent = async (type: keyof AIOutput) => {
    if (aiOutput[type] || isLoading[type]) return;

    setIsLoading(prev => ({ ...prev, [type]: true }));
    try {
      if (type === 'tailoredResume') {
        const result = await tailorResume({
          resume: MOCK_RESUME_DATA_URI,
          jobDescription: job.description,
        });
        setAIOutput(prev => ({ ...prev, tailoredResume: result.tailoredResume }));
      } else if (type === 'coverLetter' || type === 'talkingPoints') {
        const result = await generateCoverLetterAndTalkingPoints({
          candidateProfile: JSON.stringify(CANDIDATE_PROFILE),
          jobDescription: job.description,
          companyInformation: `Information about ${job.company.name}`,
        });
        setAIOutput(prev => ({
          ...prev,
          coverLetter: result.coverLetter,
          talkingPoints: result.talkingPoints,
        }));
      }
    } catch (error) {
      console.error(`Failed to generate ${type}:`, error);
      toast({
        variant: "destructive",
        title: "Error",
        description: `Could not generate ${type}. Please try again.`,
      });
    } finally {
      setIsLoading(prev => ({ ...prev, [type]: false }));
    }
  };

  const onTabChange = (value: string) => {
    generateContent(value as keyof AIOutput);
  }

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if(open) {
      // Pre-load the first tab
      generateContent('tailoredResume');
    }
  }

  const LoadingState = () => (
    <div className="flex items-center justify-center p-8 min-h-[200px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        <p className="ml-4">Generating...</p>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Application Pack for {job.title}</DialogTitle>
          <DialogDescription>
            AI-generated materials to help you stand out. Review and edit before submitting.
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="tailoredResume" className="w-full" onValueChange={onTabChange}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tailoredResume">Tailored Resume</TabsTrigger>
            <TabsTrigger value="coverLetter">Cover Letter</TabsTrigger>
            <TabsTrigger value="talkingPoints">Talking Points</TabsTrigger>
          </TabsList>
          <div className="mt-4 max-h-[60vh] overflow-y-auto p-1">
            <TabsContent value="tailoredResume">
              {isLoading.tailoredResume ? <LoadingState/> : <pre className="text-sm whitespace-pre-wrap font-body bg-muted/50 p-4 rounded-md">{aiOutput.tailoredResume}</pre>}
            </TabsContent>
            <TabsContent value="coverLetter">
              {(isLoading.coverLetter && !aiOutput.coverLetter) ? <LoadingState/> : <pre className="text-sm whitespace-pre-wrap font-body bg-muted/50 p-4 rounded-md">{aiOutput.coverLetter}</pre>}
            </TabsContent>
            <TabsContent value="talkingPoints">
              {(isLoading.talkingPoints && !aiOutput.talkingPoints) ? <LoadingState/> : (
                  <ul className="space-y-4">
                      {aiOutput.talkingPoints?.map((point, index) => (
                          <li key={index} className="flex items-start gap-3 p-4 bg-muted/50 rounded-md">
                              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold mt-1">{index + 1}</div>
                              <p className="text-sm">{point}</p>
                          </li>
                      ))}
                  </ul>
              )}
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
