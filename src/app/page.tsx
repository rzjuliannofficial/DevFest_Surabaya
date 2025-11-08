'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ProjectCard from '@/components/project-card';
import TeamMemberCard from '@/components/team-member-card';
import { useCollection, useFirestore, useMemoFirebase, FirebaseClientProvider } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Project, TeamMember, GalleryItem } from '@/lib/types';

function HomePageContent() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  const firestore = useFirestore();
  const projectsRef = useMemoFirebase(() => collection(firestore, 'projects'), [firestore]);
  const teamMembersRef = useMemoFirebase(() => collection(firestore, 'team_members'), [firestore]);
  const galleryItemsRef = useMemoFirebase(() => collection(firestore, 'gallery_items'), [firestore]);

  const { data: projects } = useCollection<Project>(projectsRef);
  const { data: teamMembers } = useCollection<TeamMember>(teamMembersRef);
  const { data: galleryItems } = useCollection<GalleryItem>(galleryItemsRef);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-center">
            <div className="container">
              <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 drop-shadow-md">
                Applied Informatics Lab
              </h1>
              <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto mb-8 drop-shadow-sm">
                Pioneering research and development in artificial intelligence, data science, and robotics.
              </p>
              <Button size="lg" asChild>
                <Link href="/projects">Explore Our Work</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="py-16 lg:py-24 bg-secondary">
          <div className="container">
            <h2 className="text-3xl font-headline font-bold text-center mb-12">Featured Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects?.slice(0, 3).map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Button variant="outline" asChild>
                <Link href="/projects">View All Projects</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Our Team Section */}
        <section className="py-16 lg:py-24">
          <div className="container">
            <h2 className="text-3xl font-headline font-bold text-center mb-12">Meet Our Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers?.slice(0, 4).map(member => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
             <div className="text-center mt-12">
              <Button variant="outline" asChild>
                <Link href="/team">See All Members</Link>
              </Button>
            </div>
          </div>
        </section>
        
        {/* Gallery Preview Section */}
        <section className="py-16 lg:py-24 bg-secondary">
          <div className="container">
            <h2 className="text-3xl font-headline font-bold text-center mb-12">Lab Life</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {galleryItems?.slice(0, 6).map(item => (
                <div key={item.id} className="relative aspect-video rounded-lg overflow-hidden group">
                  <Image src={item.image.imageUrl} alt={item.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={item.image.imageHint} />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                  <p className="absolute bottom-2 left-2 text-white text-sm font-bold drop-shadow-md">{item.title}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button variant="outline" asChild>
                <Link href="/gallery">Visit Gallery</Link>
              </Button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <FirebaseClientProvider>
      <HomePageContent />
    </FirebaseClientProvider>
  )
}
