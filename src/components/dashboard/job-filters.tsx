import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

export default function JobFilters() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
            <div className="relative md:col-span-2 lg:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search for jobs, companies, or skills..." className="pl-9" />
            </div>
            <Select>
                <SelectTrigger>
                    <SelectValue placeholder="Remote" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="remote-only">Remote Only</SelectItem>
                    <SelectItem value="office-only">Office Only</SelectItem>
                </SelectContent>
            </Select>
            <Select>
                <SelectTrigger>
                    <SelectValue placeholder="Seniority" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Seniorities</SelectItem>
                    <SelectItem value="entry">Entry-Level</SelectItem>
                    <SelectItem value="mid">Mid-Level</SelectItem>
                    <SelectItem value="senior">Senior</SelectItem>
                </SelectContent>
            </Select>
            {/* The following selects are commented out to fit a 4-column grid better */}
            {/* 
            <Select>
                <SelectTrigger>
                    <SelectValue placeholder="Posted Date" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="any">Any Time</SelectItem>
                    <SelectItem value="day">Past 24 hours</SelectItem>
                    <SelectItem value="week">Past week</SelectItem>
                    <SelectItem value="month">Past month</SelectItem>
                </SelectContent>
            </Select>
            <Select>
                <SelectTrigger>
                    <SelectValue placeholder="Visa Sponsorship" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                </SelectContent>
            </Select> 
            */}
        </div>
    )
}
