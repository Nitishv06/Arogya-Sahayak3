'use client';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Stethoscope, LifeBuoy, FileText, Pill, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/use-translation';

export default function DashboardPage() {
  const { t } = useTranslation();

  const featureCards = [
    {
      title: t('featureSymptomCheckerTitle'),
      description: t('featureSymptomCheckerDescription'),
      icon: Stethoscope,
      href: '/symptom-checker',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      title: t('featureConsultDoctorTitle'),
      description: t('featureConsultDoctorDescription'),
      icon: LifeBuoy,
      href: '/consultations',
      color: 'text-green-500',
      bgColor: 'bg-green-50',
    },
    {
      title: t('featureHealthRecordsTitle'),
      description: t('featureHealthRecordsDescription'),
      icon: FileText,
      href: '/records',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
    },
    {
      title: t('featureMedicineAvailabilityTitle'),
      description: t('featureMedicineAvailabilityDescription'),
      icon: Pill,
      href: '/pharmacy',
      color: 'text-red-500',
      bgColor: 'bg-red-50',
    },
  ];

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline text-primary">
          {t('dashboardWelcome')}
        </h1>
        <p className="text-muted-foreground">
          {t('dashboardGreeting')}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
        {featureCards.map((feature) => (
          <Card
            key={feature.title}
            className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
          >
            <Link href={feature.href} className="block h-full">
              <CardHeader className="flex flex-col h-full justify-between">
                <div>
                  <div className="mb-4">
                    <feature.icon className={`w-10 h-10 ${feature.color} ${feature.bgColor} p-2 rounded-lg`} />
                  </div>
                  <CardTitle className="font-headline text-lg">{feature.title}</CardTitle>
                  <CardDescription className="mt-1 text-sm">{feature.description}</CardDescription>
                </div>
                <div className="mt-4 flex items-center text-sm font-medium text-primary">
                  {t('goTo')} {feature.title.split(' ')[0]} <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardHeader>
            </Link>
          </Card>
        ))}
      </div>
      
      <Card className="mt-8 bg-primary text-primary-foreground">
        <CardHeader>
            <div className="flex items-start justify-between">
                <div>
                    <CardTitle className="font-headline text-2xl">{t('bookConsultationTitle')}</CardTitle>
                    <CardDescription className="text-primary-foreground/80 mt-2">
                        {t('bookConsultationDescription')}
                    </CardDescription>
                </div>
                <Button asChild variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href="/consultations">{t('viewAllDoctors')}</Link>
                </Button>
            </div>
        </CardHeader>
      </Card>

    </div>
  );
}
