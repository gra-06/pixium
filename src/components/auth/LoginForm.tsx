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
import { mockLogin } from '@/hooks/useCurrentUser';
import { LogIn } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email({ message: "Geçersiz e-posta adresi." }),
  password: z.string().min(1, { message: "Şifre gereklidir." }), // In real app, more complex password rules
});

type LoginFormValues = z.infer<typeof loginSchema>;

const LoginForm = () => {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    // Simulate API call for login
    // For mock, let's try to log in user1 if email matches, otherwise fail
    let userToLogin = null;
    if (values.email === 'admin@nexushub.com' && values.password === 'password') { // Mock admin
        userToLogin = 'user1';
    } else if (values.email === 'mod@nexushub.com' && values.password === 'password') { // Mock moderator
        userToLogin = 'user2';
    } else if (values.email === 'user@nexushub.com' && values.password === 'password') { // Mock regular user
        userToLogin = 'user3';
    }

    if (userToLogin) {
        const loggedInUser = await mockLogin(userToLogin);
        if (loggedInUser) {
            toast({
                title: 'Giriş Başarılı (Mock)',
                description: `Tekrar hoş geldin, ${loggedInUser.username}!`,
            });
            router.push('/');
            router.refresh(); // Important to update currentUser state globally
        } else {
             toast({
                title: 'Giriş Başarısız (Mock)',
                description: 'Geçersiz kimlik bilgileri. Lütfen tekrar deneyin.',
                variant: 'destructive',
            });
        }
    } else {
        toast({
            title: 'Giriş Başarısız (Mock)',
            description: 'Geçersiz kimlik bilgileri. Lütfen tekrar deneyin.',
            variant: 'destructive',
        });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="email">E-posta Adresi</FormLabel>
              <FormControl>
                <Input id="email" type="email" placeholder="siz@ornek.com" {...field} />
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
              <FormLabel htmlFor="password">Şifre</FormLabel>
              <FormControl>
                <Input id="password" type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div>
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            <LogIn className="mr-2 h-4 w-4" /> Giriş Yap
          </Button>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Hesabın yok mu?{' '}
          <Button variant="link" asChild className="p-0 text-accent hover:underline">
            <Link href="/signup">Kayıt ol</Link>
          </Button>
        </p>
      </form>
    </Form>
  );
};

export default LoginForm;
