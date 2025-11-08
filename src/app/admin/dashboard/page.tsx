'use client';
import StatCard from "@/components/admin/stat-card";
import { FolderKanban, Users, GalleryHorizontal } from "lucide-react";
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Project, TeamMember, GalleryItem } from '@/lib/types';

export default function DashboardPage() {
    const firestore = useFirestore();
    
    const projectsRef = useMemoFirebase(() => collection(firestore, 'projects'), [firestore]);
    const { data: projects } = useCollection<Project>(projectsRef);

    const teamMembersRef = useMemoFirebase(() => collection(firestore, 'team_members'), [firestore]);
    const { data: teamMembers } = useCollection<TeamMember>(teamMembersRef);

    const galleryItemsRef = useMemoFirebase(() => collection(firestore, 'gallery_items'), [firestore]);
    const { data: galleryItems } = useCollection<GalleryItem>(galleryItemsRef);

    return (
        <div>
            <h1 className="text-3xl font-bold font-headline mb-8">Dashboard</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <StatCard 
                    title="Total Projects"
                    value={projects?.length ?? 0}
                    icon={FolderKanban}
                />
                <StatCard 
                    title="Team Members"
                    value={teamMembers?.length ?? 0}
                    icon={Users}
                />
                <StatCard 
                    title="Gallery Items"
                    value={galleryItems?.length ?? 0}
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
