import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Image
            src="https://picsum.photos/seed/logo/40/40"
            alt="Arogya Sahayak Logo"
            width={40}
            height={40}
            className="rounded-full"
            data-ai-hint="logo"
          />
          <span className="text-xl font-bold text-primary">Arogya Sahayak</span>
        </div>
        <nav>
          <Button asChild variant="ghost">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary mb-4">
            Your Health Companion, Always
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto mb-8">
            Access healthcare services, connect with doctors, and manage your health records, even in low-connectivity areas.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/signup">Get Started</Link>
          </Button>
        </section>
        <section className="container mx-auto px-4 py-16">
          <div className="relative w-full aspect-[16/9] md:aspect-[2/1] rounded-lg overflow-hidden shadow-2xl">
             <Image 
                src="https://picsum.photos/seed/health/1200/600" 
                alt="Smiling doctor with patient"
                fill
                className="object-cover"
                data-ai-hint="doctor patient"
              />
              <div className="absolute inset-0 bg-primary/30" />
          </div>
        </section>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Arogya Sahayak. All rights reserved.
      </footer>
    </div>
  );
}
