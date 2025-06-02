import SignupForm from '@/components/auth/SignupForm';

export default function SignupPage() {
  return (
    <div className="flex flex-col items-center justify-center min-py-12">
      <div className="max-w-md w-full space-y-8 p-10 bg-card shadow-xl rounded-xl">
        <div>
          <h1 className="text-center text-4xl font-headline font-bold text-primary">
            Join Nexus Hub
          </h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Create your account and become part of the community!
          </p>
        </div>
        <SignupForm />
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Sign Up - Nexus Hub',
};
