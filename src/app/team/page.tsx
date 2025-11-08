'use client';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import TeamMemberCard from '@/components/team-member-card';
import { useCollection, useFirestore, useMemoFirebase, FirebaseClientProvider } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { TeamMember } from '@/lib/types';


function TeamPageContent() {
  const firestore = useFirestore();
  const teamMembersRef = useMemoFirebase(() => collection(firestore, 'team_members'), [firestore]);
  const { data: teamMembers, isLoading, error } = useCollection<TeamMember>(teamMembersRef);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <div className="container py-12 md:py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-headline font-bold">Meet the Team</h1>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
              The brilliant minds behind our research and innovations.
            </p>
          </div>

          {isLoading && <p className="text-center">Loading team members...</p>}
          {error && <p className="text-center text-destructive">Could not load team members.</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers?.map(member => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function TeamPage() {
  return (
    <FirebaseClientProvider>
      <TeamPageContent />
    </FirebaseClientProvider>
  )
}
