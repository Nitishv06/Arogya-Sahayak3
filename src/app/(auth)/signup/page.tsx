import { SignUpForm } from '@/components/auth/signup-form';
import { AppLogo } from '@/components/icons';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';

export default function SignUpPage() {
  return (
    <Card className="bg-card">
      <CardHeader className="text-center">
        <div className="flex justify-center items-center mb-4">
          <AppLogo className="h-10 w-10 text-primary" />
        </div>
        <CardTitle className="font-headline">Create an Account</CardTitle>
        <CardDescription>Join Arogya Sahayak to take control of your health.</CardDescription>
      </CardHeader>
      <CardContent>
        <SignUpForm />
        <div className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link href="/login" className="underline text-primary">
            Sign in
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
