'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { checkSymptoms } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Lightbulb, ShieldAlert, GitBranch } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Check Symptoms
    </Button>
  );
}

export default function SymptomCheckerPage() {
  const [state, formAction] = useFormState(checkSymptoms, null);

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">AI Symptom Checker</CardTitle>
            <CardDescription>
              Describe your symptoms below. This tool provides preliminary information and is not a substitute for professional medical advice.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <Textarea
                name="symptoms"
                placeholder="e.g., I have a headache, fever, and a sore throat..."
                rows={5}
                required
                className="text-base"
              />
              <SubmitButton />
            </form>
          </CardContent>
        </Card>

        {state && (
          <Card className="mt-8 animate-in fade-in-50 duration-500">
            <CardHeader>
              <CardTitle className="font-headline">Analysis Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {state.shouldSeekLiveConsultation && (
                <Alert variant="destructive" className="bg-accent text-accent-foreground border-accent">
                   <ShieldAlert className="h-4 w-4 !text-accent-foreground" />
                  <AlertTitle className="font-bold">Live Consultation Recommended</AlertTitle>
                  <AlertDescription>
                    Based on your symptoms, we strongly recommend you consult with a doctor.
                  </AlertDescription>
                </Alert>
              )}

              <div>
                <h3 className="font-semibold flex items-center mb-2"><GitBranch className="h-5 w-5 mr-2 text-primary" />Possible Ailments</h3>
                <p className="text-muted-foreground">{state.possibleAilments}</p>
              </div>

              <div>
                <h3 className="font-semibold flex items-center mb-2"><Lightbulb className="h-5 w-5 mr-2 text-primary" />Reasoning</h3>
                <p className="text-muted-foreground">{state.reasoning}</p>
              </div>
            </CardContent>
            <CardFooter>
                <p className="text-xs text-muted-foreground">
                    Disclaimer: This AI analysis is for informational purposes only and is not a medical diagnosis. Please consult a healthcare professional for accurate advice.
                </p>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}
