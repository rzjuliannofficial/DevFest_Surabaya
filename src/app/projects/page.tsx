
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ProjectCard from '@/components/project-card';
import { PROJECTS } from '@/lib/data';

export default function ProjectsPage() {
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
