import StatCard from "@/components/admin/stat-card";
import { projects, teamMembers, galleryItems } from "@/lib/data";
import { FolderKanban, Users, GalleryHorizontal } from "lucide-react";

export default function DashboardPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold font-headline mb-8">Dashboard</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <StatCard 
                    title="Total Projects"
                    value={projects.length}
                    icon={FolderKanban}
                />
                <StatCard 
                    title="Team Members"
                    value={teamMembers.length}
                    icon={Users}
                />
                <StatCard 
                    title="Gallery Items"
                    value={galleryItems.length}
                    icon={GalleryHorizontal}
                />
            </div>
            <div className="mt-8">
                <h2 className="text-2xl font-bold font-headline mb-4">Quick Actions</h2>
                <p className="text-muted-foreground">This is where quick actions or recent activities would be displayed.</p>
                {/* Placeholder for future components */}
            </div>
        </div>
    );
}
