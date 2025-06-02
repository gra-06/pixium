// src/ai/flows/suggest-prompts.ts
'use server';

/**
 * @fileOverview Flow that suggests engaging prompts for the forum.
 *
 * - suggestPrompts - A function that suggests prompts.
 * - SuggestPromptsInput - The input type for suggestPrompts.
 * - SuggestPromptsOutput - The return type for suggestPrompts.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const SuggestPromptsInputSchema = z.object({
  trendingTopics: z
    .string()
    .describe('Comma-separated list of trending topics in the gaming community.'),
  userInterests: z
    .string()
    .describe('Comma-separated list of user interests in the forum.'),
});
export type SuggestPromptsInput = z.infer<typeof SuggestPromptsInputSchema>;

const SuggestPromptsOutputSchema = z.object({
  prompts: z
    .array(z.string())
    .describe('An array of engaging prompt suggestions for the forum.'),
});
export type SuggestPromptsOutput = z.infer<typeof SuggestPromptsOutputSchema>;

export async function suggestPrompts(input: SuggestPromptsInput): Promise<SuggestPromptsOutput> {
  return suggestPromptsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPromptsPrompt',
  input: {schema: SuggestPromptsInputSchema},
  output: {schema: SuggestPromptsOutputSchema},
  prompt: `You are a forum assistant. Based on trending topics and user interests, suggest engaging prompts.

Trending Topics: {{{trendingTopics}}}
User Interests: {{{userInterests}}}

Suggest 5 prompts to encourage forum participation:

-`, // Enforce a list format.
});

const suggestPromptsFlow = ai.defineFlow(
  {
    name: 'suggestPromptsFlow',
    inputSchema: SuggestPromptsInputSchema,
    outputSchema: SuggestPromptsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
