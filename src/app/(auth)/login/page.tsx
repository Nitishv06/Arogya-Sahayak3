import { LoginForm } from '@/components/auth/login-form';
import { AppLogo } from '@/components/icons';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <Card className="bg-card">
      <CardHeader className="text-center">
        <div className="flex justify-center items-center mb-4">
          <AppLogo className="h-10 w-10 text-primary" />
        </div>
        <CardTitle className="font-headline">Welcome Back</CardTitle>
        <p className="text-muted-foreground">Sign in to your Arogya Sahayak account</p>
      </CardHeader>
      <CardContent>
        <LoginForm />
        <div className="mt-4 text-center text-sm">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="underline text-primary">
            Sign up
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
