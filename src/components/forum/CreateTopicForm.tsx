
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { PlusCircle, Send } from 'lucide-react';

const topicSchema = z.object({
  title: z.string().min(5, { message: "Başlık en az 5 karakter olmalıdır." }).max(100),
  categoryId: z.string({ required_error: "Lütfen bir kategori seçin." }),
  content: z.string().min(20, { message: "İçerik en az 20 karakter olmalıdır." }).max(10000),
  tags: z.string().optional().transform(val => val ? val.split(',').map(tag => tag.trim()).filter(tag => tag) : []),
});

type TopicFormValues = z.infer<typeof topicSchema>;

interface CreateTopicFormProps {
  categories: { id: string; name: string; depth: number }[];
  initialCategoryId?: string;
  initialTitle?: string; // Added to accept initialTitle
}

const CreateTopicForm = ({ categories, initialCategoryId, initialTitle }: CreateTopicFormProps) => {
  const { toast } = useToast();
  const router = useRouter();
  const currentUser = useCurrentUser();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<TopicFormValues>({
    resolver: zodResolver(topicSchema),
    defaultValues: {
      title: initialTitle || '', // Use initialTitle if provided
      categoryId: initialCategoryId || '',
      content: '',
      tags: [],
    },
  });

  const onSubmit = async (values: TopicFormValues) => {
     if (!currentUser) {
      toast({
        title: 'Giriş Gerekli',
        description: 'Konu oluşturmak için giriş yapmalısınız.',
        variant: 'destructive',
      });
      router.push('/login');
      return;
    }
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newTopicId = `topic${Math.floor(Math.random() * 1000)}`; // Mock ID
    console.log('Konu oluşturuldu (mock):', { ...values, topicId: newTopicId, authorId: currentUser.id });
    
    toast({
      title: 'Konu Oluşturuldu (Mock)',
      description: 'Yeni konunuz başarıyla oluşturuldu.',
    });
    router.push(`/topic/${newTopicId}`); // Navigate to the new topic (mock)
    setIsSubmitting(false);
  };

  if (!currentUser) {
    return (
      <div className="p-6 bg-card rounded-lg shadow text-center">
        <p className="text-muted-foreground">Lütfen konu oluşturmak için <a href="/login" className="text-primary hover:underline">giriş yapın</a> veya <a href="/signup" className="text-primary hover:underline">kayıt olun</a>.</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 p-8 bg-card rounded-lg shadow-lg">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="title" className="font-headline text-lg">Konu Başlığı</FormLabel>
              <FormControl>
                <Input id="title" placeholder="Açık ve öz bir başlık girin" {...field} className="text-base"/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="categoryId"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="category" className="font-headline text-lg">Kategori</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger id="category" className="text-base">
                    <SelectValue placeholder="Konunuz için bir kategori seçin" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id} style={{ paddingLeft: `${cat.depth * 1.5 + 1}rem` }}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="content" className="font-headline text-lg">İçerik</FormLabel>
              <FormControl>
                <Textarea
                  id="content"
                  placeholder="Konunuzu burada detaylandırın..."
                  className="min-h-[200px] text-base"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Temel Markdown desteklenir: **kalın**, *italik*, `kod satırı`, ```kod bloğu```, > alıntı, - liste, 1. sıralı liste, ![resim](resim-url), [bağlantı](url), ~~üstü çizili~~, --- (yatay çizgi).
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="tags"
          render={({ field : { onChange, ...rest } }) => ( 
            <FormItem>
              <FormLabel htmlFor="tags" className="font-headline text-lg">Etiketler (İsteğe Bağlı)</FormLabel>
              <FormControl>
                <Input 
                  id="tags" 
                  placeholder="örneğin, rehber, tartışma, hata (virgülle ayrılmış)" 
                  onChange={e => onChange(e.target.value)} 
                  {...rest} 
                  className="text-base"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting} className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-6 py-3">
             <Send className="h-5 w-5 mr-2" />
            {isSubmitting ? 'Gönderiliyor...' : 'Konu Oluştur'}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default CreateTopicForm;
