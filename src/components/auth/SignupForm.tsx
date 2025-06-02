
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox'; // Added Checkbox
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserPlus, MessageSquare, Twitch, Gamepad2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const signupSchema = z.object({
  username: z.string().min(3, { message: "Kullanıcı adı en az 3 karakter olmalıdır." }).max(20),
  email: z.string().email({ message: "Geçersiz e-posta adresi." }),
  password: z.string().min(8, { message: "Şifre en az 8 karakter olmalıdır." }),
  confirmPassword: z.string(),
  ageConfirmation: z.boolean().refine(value => value === true, {
    message: "Devam etmek için yaşınızı ve koşulları onaylamalısınız.",
  }),
}).refine(data => data.password === data.confirmPassword, {
  message: "Şifreler eşleşmiyor.",
  path: ["confirmPassword"],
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
      ageConfirmation: false,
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

  const handleSocialSignupClick = (platform: string) => {
    toast({
      title: `${platform} ile Kayıt Ol`,
      description: 'Bu özellik prototipte aktif değildir.',
      variant: 'default',
    });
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
        <FormField
          control={form.control}
          name="ageConfirmation"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm bg-background">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  id="ageConfirmation"
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel htmlFor="ageConfirmation" className="text-sm font-normal text-muted-foreground">
                  13 yaşından büyük olduğumu ve{' '}
                  <Link href="/terms-of-service" className="text-primary hover:underline" target="_blank">
                    Kullanım Koşullarını
                  </Link>{' '}
                  ile{' '}
                  <Link href="/privacy-policy" className="text-primary hover:underline" target="_blank">
                    Gizlilik Politikasını
                  </Link>{' '}
                  okuyup kabul ettiğimi onaylıyorum.
                </FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />
        <div>
          <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            <UserPlus className="mr-2 h-4 w-4" /> Hesap Oluştur
          </Button>
        </div>
        <div className="relative my-6">
          <Separator />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">
            VEYA ŞUNUNLA KAYIT OL
          </span>
        </div>
        <div className="space-y-3">
          <Button variant="outline" className="w-full" onClick={() => handleSocialSignupClick('Discord')}>
            <MessageSquare className="mr-2 h-4 w-4" /> Discord ile Kayıt Ol
          </Button>
          <Button variant="outline" className="w-full" onClick={() => handleSocialSignupClick('Twitch')}>
            <Twitch className="mr-2 h-4 w-4" /> Twitch ile Kayıt Ol
          </Button>
          <Button variant="outline" className="w-full" onClick={() => handleSocialSignupClick('Steam')}>
            <Gamepad2 className="mr-2 h-4 w-4" /> Steam ile Kayıt Ol
          </Button>
        </div>
        <p className="text-center text-sm text-muted-foreground pt-4">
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
