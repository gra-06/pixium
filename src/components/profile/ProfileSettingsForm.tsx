
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { User } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Save } from 'lucide-react';
import { useEffect } from 'react';

const profileSettingsSchema = z.object({
  avatarUrl: z.string().url({ message: "Lütfen geçerli bir avatar URL'si girin." }).optional().or(z.literal('')),
  coverImageUrl: z.string().url({ message: "Lütfen geçerli bir kapak fotoğrafı URL'si girin." }).optional().or(z.literal('')),
  description: z.string().max(300, { message: "Açıklama en fazla 300 karakter olabilir." }).optional().or(z.literal('')),
});

type ProfileSettingsFormValues = z.infer<typeof profileSettingsSchema>;

interface ProfileSettingsFormProps {
  currentUser: User;
}

const ProfileSettingsForm = ({ currentUser }: ProfileSettingsFormProps) => {
  const { toast } = useToast();
  const form = useForm<ProfileSettingsFormValues>({
    resolver: zodResolver(profileSettingsSchema),
    defaultValues: {
      avatarUrl: currentUser.avatarUrl || '',
      coverImageUrl: currentUser.coverImageUrl || '',
      description: currentUser.description || '',
    },
  });

  useEffect(() => {
    form.reset({
      avatarUrl: currentUser.avatarUrl || '',
      coverImageUrl: currentUser.coverImageUrl || '',
      description: currentUser.description || '',
    });
  }, [currentUser, form]);


  const onSubmit = async (values: ProfileSettingsFormValues) => {
    console.log('Profil ayarları gönderildi (Prototip):', { userId: currentUser.id, ...values });
    
    toast({
      title: 'Profil Güncellendi (Prototip)',
      description: 'Ayarlarınız kaydedildi. Değişiklikler bu prototipte kalıcı değildir ve sayfa yenilendiğinde sıfırlanacaktır.',
    });
  };

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl text-primary">Profil Ayarları</CardTitle>
        <CardDescription>Profil bilgilerinizi buradan güncelleyebilirsiniz.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="avatarUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="avatarUrl">Avatar URL</FormLabel>
                  <FormControl>
                    <Input id="avatarUrl" placeholder="https://ornek.com/avatar.png" {...field} />
                  </FormControl>
                  <FormDescription>Yeni avatarınız için bir resim URL'si girin.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="coverImageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="coverImageUrl">Kapak Fotoğrafı URL</FormLabel>
                  <FormControl>
                    <Input id="coverImageUrl" placeholder="https://ornek.com/kapak.png" {...field} />
                  </FormControl>
                  <FormDescription>Profil sayfanız için yeni bir kapak fotoğrafı URL'si girin.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="description">Hakkımda</FormLabel>
                  <FormControl>
                    <Textarea
                      id="description"
                      placeholder="Kendinizden kısaca bahsedin..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>Profilinizde görünecek kısa bir açıklama (en fazla 300 karakter).</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end">
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Save className="mr-2 h-4 w-4" /> Ayarları Kaydet
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default ProfileSettingsForm;
