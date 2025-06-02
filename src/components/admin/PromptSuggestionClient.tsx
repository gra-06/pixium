'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { suggestPrompts, type SuggestPromptsInput, type SuggestPromptsOutput } from '@/ai/flows/suggest-prompts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2, ListChecks } from 'lucide-react';

const suggestionSchema = z.object({
  trendingTopics: z.string().min(5, { message: "Please enter some trending topics." }),
  userInterests: z.string().min(5, { message: "Please enter some user interests." }),
});

type SuggestionFormValues = z.infer<typeof suggestionSchema>;

const PromptSuggestionClient = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedPrompts, setSuggestedPrompts] = useState<string[]>([]);

  const form = useForm<SuggestionFormValues>({
    resolver: zodResolver(suggestionSchema),
    defaultValues: {
      trendingTopics: '',
      userInterests: '',
    },
  });

  const onSubmit = async (values: SuggestionFormValues) => {
    setIsLoading(true);
    setSuggestedPrompts([]);
    try {
      const input: SuggestPromptsInput = {
        trendingTopics: values.trendingTopics,
        userInterests: values.userInterests,
      };
      const result: SuggestPromptsOutput = await suggestPrompts(input);
      setSuggestedPrompts(result.prompts);
      toast({
        title: 'Prompts Generated!',
        description: 'AI has suggested some engaging prompts for your forum.',
      });
    } catch (error) {
      console.error('Error generating prompts:', error);
      toast({
        title: 'Error Generating Prompts',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="trendingTopics"
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="trendingTopics" className="font-headline text-lg">Trending Topics</FormLabel>
                <FormControl>
                  <Textarea
                    id="trendingTopics"
                    placeholder="e.g., new game releases, e-sports tournaments, popular streamers"
                    className="min-h-[100px] bg-background"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="userInterests"
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor="userInterests" className="font-headline text-lg">User Interests</FormLabel>
                <FormControl>
                  <Textarea
                    id="userInterests"
                    placeholder="e.g., RPGs, strategy games, retro gaming, game development"
                    className="min-h-[100px] bg-background"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-3">
            {isLoading ? (
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
            ) : (
              <Sparkles className="h-5 w-5 mr-2" />
            )}
            {isLoading ? 'Generating...' : 'Generate Prompts'}
          </Button>
        </form>
      </Form>

      {suggestedPrompts.length > 0 && (
        <Card className="mt-8 bg-background border-border shadow-md">
          <CardHeader>
            <CardTitle className="font-headline text-2xl text-accent flex items-center">
              <ListChecks className="h-6 w-6 mr-2" />
              Suggested Prompts
            </CardTitle>
            <CardDescription>Here are some AI-generated prompts to spark discussions:</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 list-disc list-inside text-foreground/90">
              {suggestedPrompts.map((prompt, index) => (
                <li key={index} className="p-3 bg-card rounded-md border border-border/50 shadow-sm hover:bg-card/80 transition-colors">
                  {prompt}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PromptSuggestionClient;
