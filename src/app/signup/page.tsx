import SignupForm from '@/components/auth/SignupForm';

export default function SignupPage() {
  return (
    <div className="container mx-auto px-4 py-8"> {/* Added container */}
      <div className="flex flex-col items-center justify-center min-py-12">
        <div className="max-w-md w-full space-y-8 p-10 bg-card shadow-xl rounded-xl">
          <div>
            <h1 className="text-center text-4xl font-headline font-bold text-primary">
              PixiumGame'e Katıl
            </h1>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Hesabını oluştur ve topluluğun bir parçası ol!
            </p>
          </div>
          <SignupForm />
        </div>
      </div>
    </div>
  );
}

export const metadata = {
  title: 'Kayıt Ol - PixiumGame',
};
