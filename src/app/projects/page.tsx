'use client';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ProjectCard from '@/components/project-card';
import { useCollection, useFirestore, useMemoFirebase, FirebaseClientProvider } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Project } from '@/lib/types';

function ProjectsPageContent() {
  const firestore = useFirestore();
  const projectsRef = useMemoFirebase(() => collection(firestore, 'projects'), [firestore]);
  const { data: projects, isLoading, error } = useCollection<Project>(projectsRef);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <div className="container py-12 md:py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-headline font-bold">Our Projects</h1>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
              Discover the innovative projects developed at the Applied Informatics Lab.
            </p>
          </div>

          {isLoading && <p className="text-center">Loading projects...</p>}
          {error && <p className="text-center text-destructive">Could not load projects.</p>}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <FirebaseClientProvider>
      <ProjectsPageContent />
    </FirebaseClientProvider>
  )
}
