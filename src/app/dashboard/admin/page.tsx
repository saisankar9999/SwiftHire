import AdminDashboard from "@/components/admin/admin-dashboard";

export default function AdminPage() {
    return (
        <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Admin Console</h2>
            <p className="text-muted-foreground mb-6">
                System health, content management, and user oversight.
            </p>
            <AdminDashboard />
        </div>
    )
}
