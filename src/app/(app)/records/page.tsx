import { healthRecords } from '@/lib/placeholder-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Download, FlaskConical, Stethoscope, FileImage } from 'lucide-react';
import { Badge } from '@/components/ui/badge';


const RecordIcon = ({ type }: { type: string }) => {
    switch (type) {
        case 'Prescription':
            return <Stethoscope className="h-5 w-5" />;
        case 'Lab Report':
            return <FlaskConical className="h-5 w-5" />;
        case 'Imaging':
            return <FileImage className="h-5 w-5" />;
        default:
            return <FileText className="h-5 w-5" />;
    }
}

export default function RecordsPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline text-primary">
          Digital Health Records
        </h1>
        <p className="text-muted-foreground">
          Your complete medical history, accessible anytime, even offline.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {healthRecords.map((record) => (
              <div key={record.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg">
                    <RecordIcon type={record.type} />
                  </div>
                  <div>
                    <p className="font-semibold">{record.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {record.date} &bull; {record.doctor}
                    </p>
                  </div>
                </div>
                <div className='flex items-center gap-2'>
                    <Badge variant="outline">{record.type}</Badge>
                    <Button variant="ghost" size="icon">
                        <Download className="h-5 w-5 text-muted-foreground" />
                        <span className="sr-only">Download</span>
                    </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
