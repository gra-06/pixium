'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { PlusCircle, Send } from 'lucide-react';

const topicSchema = z.object({
  title: z.string().min(5, { message: "Title must be at least 5 characters." }).max(100),
  categoryId: z.string({ required_error: "Please select a category." }),
  content: z.string().min(20, { message: "Content must be at least 20 characters." }).max(10000),
  tags: z.string().optional().transform(val => val ? val.split(',').map(tag => tag.trim()).filter(tag => tag) : []),
});

type TopicFormValues = z.infer<typeof topicSchema>;

interface CreateTopicFormProps {
  categories: { id: string; name: string; depth: number }[];
  initialCategoryId?: string;
}

const CreateTopicForm = ({ categories, initialCategoryId }: CreateTopicFormProps) => {
  const { toast } = useToast();
  const router = useRouter();
  const currentUser = useCurrentUser();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<TopicFormValues>({
    resolver: zodResolver(topicSchema),
    defaultValues: {
      title: '',
      categoryId: initialCategoryId || '',
      content: '',
      tags: [],
    },
  });

  const onSubmit = async (values: TopicFormValues) => {
     if (!currentUser) {
      toast({
        title: 'Authentication Required',
        description: 'You must be logged in to create a topic.',
        variant: 'destructive',
      });
      router.push('/login');
      return;
    }
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newTopicId = `topic${Math.floor(Math.random() * 1000)}`; // Mock ID
    console.log('Topic created (mock):', { ...values, topicId: newTopicId, authorId: currentUser.id });
    
    toast({
      title: 'Topic Created (Mock)',
      description: 'Your new topic has been successfully created.',
    });
    router.push(`/topic/${newTopicId}`); // Navigate to the new topic (mock)
    setIsSubmitting(false);
  };

  if (!currentUser) {
    return (
      <div className="p-6 bg-card rounded-lg shadow text-center">
        <p className="text-muted-foreground">Please <a href="/login" className="text-primary hover:underline">log in</a> or <a href="/signup" className="text-primary hover:underline">sign up</a> to create a topic.</p>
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
              <FormLabel htmlFor="title" className="font-headline text-lg">Topic Title</FormLabel>
              <FormControl>
                <Input id="title" placeholder="Enter a clear and concise title" {...field} className="text-base"/>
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
              <FormLabel htmlFor="category" className="font-headline text-lg">Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger id="category" className="text-base">
                    <SelectValue placeholder="Select a category for your topic" />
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
              <FormLabel htmlFor="content" className="font-headline text-lg">Content</FormLabel>
              <FormControl>
                <Textarea
                  id="content"
                  placeholder="Elaborate on your topic here. You can use basic formatting."
                  className="min-h-[200px] text-base"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="tags"
          render={({ field : { onChange, ...rest } }) => ( // Destructure to pass only necessary props
            <FormItem>
              <FormLabel htmlFor="tags" className="font-headline text-lg">Tags (Optional)</FormLabel>
              <FormControl>
                <Input 
                  id="tags" 
                  placeholder="e.g., guide, discussion, bug (comma-separated)" 
                  onChange={e => onChange(e.target.value)} // RHF expects string here due to transform
                  {...rest} // Pass other field props like value, onBlur, name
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
            {isSubmitting ? 'Submitting...' : 'Create Topic'}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default CreateTopicForm;
