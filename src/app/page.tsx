import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import ShakaLogo from './ShakaLogo.png';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex justify-between items-center">
        <Link href="/">
            <Image
                src={ShakaLogo}
                alt="आरोग्य सहायक लोगो"
                width={120}
                height={30}
                data-ai-hint="logo lettering"
            />
        </Link>
        <nav>
          <Button asChild variant="ghost">
            <Link href="/login">लॉग इन करें</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">साइन अप करें</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary mb-4">
            आपका स्वास्थ्य साथी, हमेशा
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto mb-8">
            स्वास्थ्य सेवाओं तक पहुंचें, डॉक्टरों से जुड़ें, और अपने स्वास्थ्य रिकॉर्ड प्रबंधित करें, यहां तक ​​कि कम-कनेक्टिविटी वाले क्षेत्रों में भी।
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/signup">शुरू हो जाओ</Link>
          </Button>
        </section>
        <section className="container mx-auto px-4 py-16">
          <div className="relative w-full aspect-[16/9] md:aspect-[2/1] rounded-lg overflow-hidden shadow-2xl">
             <Image 
                src="https://picsum.photos/seed/health/1200/600" 
                alt="मुस्कुराते हुए डॉक्टर रोगी के साथ"
                fill
                className="object-cover"
                data-ai-hint="doctor patient"
              />
              <div className="absolute inset-0 bg-primary/30" />
          </div>
        </section>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} आरोग्य सहायक। सर्वाधिकार सुरक्षित।
      </footer>
    </div>
  );
}
