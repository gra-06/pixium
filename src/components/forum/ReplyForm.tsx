'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import { useCurrentUser } from '@/hooks/useCurrentUser'; // For checking if user is logged in

const replySchema = z.object({
  content: z.string().min(10, { message: "Reply must be at least 10 characters long." }).max(5000),
});

type ReplyFormValues = z.infer<typeof replySchema>;

interface ReplyFormProps {
  topicId: string;
}

const ReplyForm = ({ topicId }: ReplyFormProps) => {
  const { toast } = useToast();
  const currentUser = useCurrentUser();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ReplyFormValues>({
    resolver: zodResolver(replySchema),
    defaultValues: {
      content: '',
    },
  });

  const onSubmit = async (values: ReplyFormValues) => {
    if (!currentUser) {
      toast({
        title: 'Authentication Required',
        description: 'You must be logged in to post a reply.',
        variant: 'destructive',
      });
      return;
    }
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Reply submitted:', { topicId, userId: currentUser.id, ...values });
    
    toast({
      title: 'Reply Posted (Mock)',
      description: 'Your reply has been successfully posted.',
    });
    form.reset();
    setIsSubmitting(false);
    // In a real app, you would revalidate the posts data here
  };

  if (!currentUser) {
    return (
      <div className="p-6 bg-card rounded-lg shadow text-center">
        <p className="text-muted-foreground">Please <a href="/login" className="text-primary hover:underline">log in</a> or <a href="/signup" className="text-primary hover:underline">sign up</a> to post a reply.</p>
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
              <FormLabel htmlFor="reply-content" className="sr-only">Your Reply</FormLabel>
              <FormControl>
                <Textarea
                  id="reply-content"
                  placeholder="Write your reply here... Be respectful and constructive."
                  className="min-h-[150px] bg-background text-base"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Send className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Submitting...' : 'Post Reply'}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ReplyForm;
