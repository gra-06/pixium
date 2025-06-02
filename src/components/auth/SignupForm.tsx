'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserPlus } from 'lucide-react';

const signupSchema = z.object({
  username: z.string().min(3, { message: "Kullanıcı adı en az 3 karakter olmalıdır." }).max(20),
  email: z.string().email({ message: "Geçersiz e-posta adresi." }),
  password: z.string().min(8, { message: "Şifre en az 8 karakter olmalıdır." }),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Şifreler eşleşmiyor.",
  path: ["confirmPassword"], // path of error
});

type SignupFormValues = z.infer<typeof signupSchema>;

const SignupForm = () => {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: SignupFormValues) => {
    // Simulate API call for signup
    console.log('Kayıt gönderildi (mock):', values);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: 'Kayıt Başarılı (Mock)',
      description: 'Hesabınız oluşturuldu. Lütfen giriş yapın.',
    });
    router.push('/login');
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="username">Kullanıcı Adı</FormLabel>
              <FormControl>
                <Input id="username" placeholder="Havalı bir kullanıcı adı seçin" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="email-signup">E-posta Adresi</FormLabel>
              <FormControl>
                <Input id="email-signup" type="email" placeholder="siz@ornek.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="password-signup">Şifre</FormLabel>
              <FormControl>
                <Input id="password-signup" type="password" placeholder="Güçlü bir şifre oluşturun" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="confirmPassword">Şifreyi Onayla</FormLabel>
              <FormControl>
                <Input id="confirmPassword" type="password" placeholder="Şifrenizi tekrar girin" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div>
          <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            <UserPlus className="mr-2 h-4 w-4" /> Hesap Oluştur
          </Button>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Zaten bir hesabın var mı?{' '}
          <Button variant="link" asChild className="p-0 text-accent hover:underline">
            <Link href="/login">Giriş yap</Link>
          </Button>
        </p>
      </form>
    </Form>
  );
};

export default SignupForm;
