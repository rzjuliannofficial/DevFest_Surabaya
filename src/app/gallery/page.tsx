'use client';
import Image from 'next/image';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Card, CardContent } from '@/components/ui/card';
import { useCollection, useFirestore, useMemoFirebase, FirebaseClientProvider } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { GalleryItem } from '@/lib/types';


function GalleryPageContent() {
  const firestore = useFirestore();
  const galleryItemsRef = useMemoFirebase(() => collection(firestore, 'gallery_items'), [firestore]);
  const { data: galleryItems, isLoading, error } = useCollection<GalleryItem>(galleryItemsRef);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <div className="container py-12 md:py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-headline font-bold">Activity Gallery</h1>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
              A glimpse into our workshops, events, and day-to-day life at the lab.
            </p>
          </div>

          {isLoading && <p className="text-center">Loading gallery...</p>}
          {error && <p className="text-center text-destructive">Could not load gallery.</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems?.map(item => (
              <Card key={item.id} className="overflow-hidden group">
                <CardContent className="p-0">
                  <div className="relative aspect-video">
                    <Image 
                      src={item.image.imageUrl} 
                      alt={item.title} 
                      fill 
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      data-ai-hint={item.image.imageHint}
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-4">
                     <h3 className="font-semibold text-lg">{item.title}</h3>
                     <p className="text-sm text-muted-foreground">{new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}


export default function GalleryPage() {
  return (
    <FirebaseClientProvider>
      <GalleryPageContent />
    </FirebaseClientProvider>
  )
}
