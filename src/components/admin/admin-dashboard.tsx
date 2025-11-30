import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { List, Server, ShieldX, Workflow } from "lucide-react"

const stats = [
    { title: "Crawl Health", value: "99.8%", icon: Server, status: "success" },
    { title: "Queue Depth", value: "1,204", icon: Workflow, status: "warning" },
    { title: "Spam Review", value: "12", icon: ShieldX, status: "error" },
    { title: "Domains Tracked", value: "4,582", icon: List, status: "info" },
]

const domains = [
    { domain: "careers.google.com", status: "Allow", lastCrawled: "2 hours ago" },
    { domain: "linkedin.com/jobs", status: "Deny", lastCrawled: "N/A" },
    { domain: "lever.co", status: "Allow", lastCrawled: "5 minutes ago" },
    { domain: "indeed.com", status: "Deny", lastCrawled: "N/A" },
]

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map(stat => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Domain Allow/Deny List</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Domain</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Last Crawled</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {domains.map(item => (
                                <TableRow key={item.domain}>
                                    <TableCell className="font-medium">{item.domain}</TableCell>
                                    <TableCell>
                                        <Badge variant={item.status === 'Allow' ? 'default' : 'destructive'} className={item.status === 'Allow' ? 'bg-green-500/80 hover:bg-green-500' : ''}>{item.status}</Badge>
                                    </TableCell>
                                    <TableCell>{item.lastCrawled}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">Edit</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
