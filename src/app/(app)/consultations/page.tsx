import { doctors } from '@/lib/placeholder-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Video, Phone, CheckCircle, XCircle, Clock } from 'lucide-react';

const AvailabilityIndicator = ({ status }: { status: string }) => {
  if (status === 'Available') {
    return <div className="flex items-center gap-2 text-green-600"><CheckCircle className="h-4 w-4" /> Available</div>;
  }
  if (status === 'Busy') {
    return <div className="flex items-center gap-2 text-orange-500"><Clock className="h-4 w-4" /> Busy</div>;
  }
  return <div className="flex items-center gap-2 text-red-600"><XCircle className="h-4 w-4" /> Offline</div>;
};

export default function ConsultationsPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline text-primary">
          Consult a Doctor
        </h1>
        <p className="text-muted-foreground">
          Find and connect with specialists in real-time.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => (
          <Card key={doctor.id} className="flex flex-col">
            <CardHeader className="flex-row items-center gap-4">
              <Image
                src={doctor.avatar}
                alt={`Photo of ${doctor.name}`}
                width={80}
                height={80}
                className="rounded-full border-2 border-primary"
                data-ai-hint={doctor.aiHint}
              />
              <div className="flex-1">
                <CardTitle className="font-headline text-xl">{doctor.name}</CardTitle>
                <CardDescription>{doctor.specialty}</CardDescription>
                <div className="mt-2 text-sm font-semibold">
                  <AvailabilityIndicator status={doctor.availability} />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {doctor.languages.map((lang) => (
                    <Badge key={lang} variant="secondary">{lang}</Badge>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <Button disabled={doctor.availability !== 'Available'} variant="outline">
                  <Phone className="mr-2 h-4 w-4" /> Voice Call
                </Button>
                <Button disabled={doctor.availability !== 'Available'}>
                  <Video className="mr-2 h-4 w-4" /> Video Call
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
