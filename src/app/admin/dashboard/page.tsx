'use client';
import StatCard from "@/components/admin/stat-card";
import { FolderKanban, Users, GalleryHorizontal } from "lucide-react";
import { PROJECTS, TEAM_MEMBERS, GALLERY_ITEMS } from "@/lib/data";

export default function DashboardPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold font-headline mb-8">Dashboard</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <StatCard 
                    title="Total Projects"
                    value={PROJECTS.length}
                    icon={FolderKanban}
                />
                <StatCard 
                    title="Team Members"
                    value={TEAM_MEMBERS.length}
                    icon={Users}
                />
                <StatCard 
                    title="Gallery Items"
                    value={GALLERY_ITEMS.length}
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
