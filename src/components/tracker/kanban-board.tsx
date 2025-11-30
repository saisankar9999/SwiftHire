import { TRACKER_DATA } from "@/lib/data";
import { ApplicationStatus, type Application } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "../ui/badge";

const columns: ApplicationStatus[] = ['Saved', 'Applied', 'Interviewing', 'Offer'];

const KanbanCard = ({ application }: { application: Application }) => {
    return (
        <Card>
            <CardContent className="p-4">
                <div className="flex items-start gap-3">
                    <Image src={application.job.company.logo} alt={application.job.company.name} width={28} height={28} className="rounded-full mt-1" data-ai-hint="company logo" />
                    <div>
                        <p className="font-semibold text-sm leading-snug">{application.job.title}</p>
                        <p className="text-xs text-muted-foreground">{application.job.company.name}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default function KanbanBoard() {
    const applicationsByStatus = columns.reduce((acc, status) => {
        acc[status] = TRACKER_DATA.filter(app => app.status === status);
        return acc;
    }, {} as Record<ApplicationStatus, Application[]>);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {columns.map(status => (
                <div key={status} className="bg-muted/50 rounded-lg">
                    <div className="p-4 border-b">
                        <h3 className="font-semibold flex items-center gap-2">
                            {status}
                            <Badge variant="secondary" className="text-xs">{applicationsByStatus[status].length}</Badge>
                        </h3>
                    </div>
                    <div className="p-4 space-y-4 min-h-[200px]">
                        {applicationsByStatus[status].map(app => (
                            <KanbanCard key={app.id} application={app} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}
