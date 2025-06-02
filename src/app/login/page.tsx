import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-py-12">
      <div className="max-w-md w-full space-y-8 p-10 bg-card shadow-xl rounded-xl">
        <div>
          <h1 className="text-center text-4xl font-headline font-bold text-primary">
            Login to Nexus Hub
          </h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Welcome back, gamer! Access your account.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Login - Nexus Hub',
};
