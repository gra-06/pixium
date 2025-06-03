
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Send, Paperclip, Smile, Camera } from 'lucide-react'; // Added Paperclip, Smile, Camera
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const replySchema = z.object({
  content: z.string().min(1, { message: "Cevap boş olamaz." }).max(5000), // Min length reduced for quicker replies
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
      const currentContent = form.getValues('content');
      if (!currentContent || currentContent === initialQuotedText.substring(0, currentContent.length)) {
         form.setValue('content', initialQuotedText, { shouldValidate: true });
      } else if (currentContent !== initialQuotedText) {
         form.setValue('content', `${currentContent}\n\n${initialQuotedText}`, { shouldValidate: true });
      }
      const textarea = document.getElementById('reply-content') as HTMLTextAreaElement;
      textarea?.focus();
      textarea?.setSelectionRange(textarea.value.length, textarea.value.length);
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
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Cevap gönderildi:', { topicId, userId: currentUser.id, ...values });
    
    toast({
      title: 'Cevap Gönderildi (Mock)',
      description: 'Cevabınız başarıyla gönderildi.',
    });
    form.reset({ content: '' });
    setIsSubmitting(false);
    onReplySubmitted?.();
  };

  if (!currentUser) {
    return (
      <div className="p-4 sm:p-6 bg-card rounded-lg shadow text-center">
        <p className="text-muted-foreground">Lütfen cevap yazmak için <a href="/login" className="text-primary hover:underline">giriş yapın</a> veya <a href="/signup" className="text-primary hover:underline">kayıt olun</a>.</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 p-3 sm:p-4 bg-card rounded-lg shadow-md">
        <div className="flex items-start space-x-3">
          <Avatar className="h-10 w-10 flex-shrink-0 mt-1">
            <AvatarImage src={currentUser.avatarUrl || `https://placehold.co/40x40.png`} alt={currentUser.username} data-ai-hint={currentUser.dataAiHint || "user avatar"} />
            <AvatarFallback>{currentUser.username.substring(0, 1).toUpperCase()}</AvatarFallback>
          </Avatar>
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel htmlFor="reply-content" className="sr-only">Cevabınız</FormLabel>
                <FormControl>
                  <Textarea
                    id="reply-content"
                    placeholder={`${currentUser.username} olarak cevap yaz...`}
                    className="min-h-[80px] bg-background text-sm sm:text-base border-border focus:border-primary"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
        </div>
        <div className="flex justify-between items-center pl-13"> {/* pl-13 = avatar width (10) + space (3) */}
           <div className="flex items-center space-x-1.5">
            <Button type="button" variant="ghost" size="icon" className="text-muted-foreground hover:text-primary h-8 w-8" onClick={() => toast({title: "Mock: Dosya Ekle", description: "Bu özellik yakında aktif olacaktır."})}>
              <Paperclip className="h-4 w-4" />
              <span className="sr-only">Dosya ekle</span>
            </Button>
            <Button type="button" variant="ghost" size="icon" className="text-muted-foreground hover:text-primary h-8 w-8" onClick={() => toast({title: "Mock: Emoji Ekle", description: "Bu özellik yakında aktif olacaktır."})}>
              <Smile className="h-4 w-4" />
              <span className="sr-only">Emoji ekle</span>
            </Button>
            <Button type="button" variant="ghost" size="icon" className="text-muted-foreground hover:text-primary h-8 w-8" onClick={() => toast({title: "Mock: Resim Ekle", description: "Bu özellik yakında aktif olacaktır."})}>
              <Camera className="h-4 w-4" />
              <span className="sr-only">Resim ekle</span>
            </Button>
          </div>
          <Button type="submit" disabled={isSubmitting} className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 text-sm h-9">
            <Send className="h-4 w-4 mr-1.5" />
            {isSubmitting ? 'Gönderiliyor...' : 'Gönder'}
          </Button>
        </div>
         <FormDescription className="text-xs text-muted-foreground pl-13">
            Temel Markdown desteklenir.
         </FormDescription>
      </form>
    </Form>
  );
};

export default ReplyForm;
