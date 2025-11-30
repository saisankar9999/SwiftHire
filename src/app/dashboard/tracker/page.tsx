import KanbanBoard from "@/components/tracker/kanban-board";

export default function TrackerPage() {
    return (
        <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Application Tracker</h2>
            <p className="text-muted-foreground mb-6">
                Manage your job applications from "Saved" to "Offer".
            </p>
            <KanbanBoard />
        </div>
    );
}
