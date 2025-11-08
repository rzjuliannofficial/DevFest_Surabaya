
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import TeamMemberCard from '@/components/team-member-card';
import { TEAM_MEMBERS } from '@/lib/data';

export default function TeamPage() {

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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map(member => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
