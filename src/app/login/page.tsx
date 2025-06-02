import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="flex flex-col items-center justify-center min-py-12">
        <div className="max-w-md w-full space-y-8 p-10 bg-card shadow-xl rounded-xl">
          <div>
            <h1 className="text-center text-4xl font-headline font-bold text-primary">
              PixiumGame'e Giriş Yap
            </h1>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Tekrar hoş geldin oyuncu! Hesabına eriş.
            </p>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Giriş Yap - PixiumGame',
};
