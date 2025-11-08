import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t bg-secondary">
      <div className="container py-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-2">
            <Link href="/" className="flex items-center space-x-2">
              <Code2 className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline">Applied Informatics Lab</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Exploring the frontiers of technology and innovation.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/projects" className="text-sm text-muted-foreground hover:text-primary">Projects</Link></li>
              <li><Link href="/team" className="text-sm text-muted-foreground hover:text-primary">Our Team</Link></li>
              <li><Link href="/gallery" className="text-sm text-muted-foreground hover:text-primary">Gallery</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Contact Us</h3>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary"><Github /></a>
              <a href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></a>
              <a href="mailto:info@ailab.com" className="text-muted-foreground hover:text-primary"><Mail /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Applied Informatics Lab. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
