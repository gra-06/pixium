
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import { useCurrentUser } from '@/hooks/useCurrentUser'; 

const replySchema = z.object({
  content: z.string().min(10, { message: "Cevap en az 10 karakter uzunluğunda olmalıdır." }).max(5000),
});

type ReplyFormValues = z.infer<typeof replySchema>;

interface ReplyFormProps {
  topicId: string;
  initialQuotedText?: string;
  onReplySubmitted?: () => void;
}

const ReplyForm = ({ topicId, initialQuotedText, onReplySubmitted }: ReplyFormProps) => {
  const { toast } = useToast();
  const currentUser = useCurrentUser();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ReplyFormValues>({
    resolver: zodResolver(replySchema),
    defaultValues: {
      content: initialQuotedText || '',
    },
  });

  useEffect(() => {
    if (initialQuotedText) {
      // Check if the current content is empty or already the quote to avoid overwriting user input
      const currentContent = form.getValues('content');
      if (!currentContent || currentContent === initialQuotedText.substring(0, currentContent.length)) { // basic check
         form.setValue('content', initialQuotedText, { shouldValidate: true });
      } else if (currentContent !== initialQuotedText) {
         // If user started typing something else, append the new quote
         form.setValue('content', `${currentContent}\n\n${initialQuotedText}`, { shouldValidate: true });
      }
      // Focus the textarea
      const textarea = document.getElementById('reply-content') as HTMLTextAreaElement;
      textarea?.focus();
      textarea?.setSelectionRange(textarea.value.length, textarea.value.length); // Move cursor to end
    }
  }, [initialQuotedText, form]);

  const onSubmit = async (values: ReplyFormValues) => {
    if (!currentUser) {
      toast({
        title: 'Giriş Gerekli',
        description: 'Cevap yazmak için giriş yapmalısınız.',
        variant: 'destructive',
      });
      return;
    }
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Cevap gönderildi:', { topicId, userId: currentUser.id, ...values });
    
    toast({
      title: 'Cevap Gönderildi (Mock)',
      description: 'Cevabınız başarıyla gönderildi.',
    });
    form.reset({ content: '' }); // Reset form with empty content
    setIsSubmitting(false);
    onReplySubmitted?.(); // Notify parent to clear the quote state
    // In a real app, you would revalidate the posts data here
  };

  if (!currentUser) {
    return (
      <div className="p-6 bg-card rounded-lg shadow text-center">
        <p className="text-muted-foreground">Lütfen cevap yazmak için <a href="/login" className="text-primary hover:underline">giriş yapın</a> veya <a href="/signup" className="text-primary hover:underline">kayıt olun</a>.</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-6 bg-card rounded-lg shadow">
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="reply-content" className="sr-only">Cevabınız</FormLabel>
              <FormControl>
                <Textarea
                  id="reply-content"
                  placeholder="Cevabınızı buraya yazın... Saygılı ve yapıcı olun."
                  className="min-h-[150px] bg-background text-base"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                 Temel Markdown desteklenir: **kalın**, *italik*, [bağlantı](url).
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Send className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Gönderiliyor...' : 'Cevap Yaz'}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ReplyForm;
