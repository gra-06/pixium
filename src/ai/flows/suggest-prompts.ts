// src/ai/flows/suggest-prompts.ts
'use server';

/**
 * @fileOverview A flow that suggests engaging prompts for the forum based on trending topics and user interests.
 *
 * - suggestPrompts - A function that suggests prompts for the forum.
 * - SuggestPromptsInput - The input type for the suggestPrompts function.
 * - SuggestPromptsOutput - The return type for the suggestPrompts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPromptsInputSchema = z.object({
  trendingTopics: z
    .string()
    .describe('A comma-separated list of trending topics in the gaming community.'),
  userInterests: z
    .string()
    .describe('A comma-separated list of user interests in the forum.'),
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
  prompt: `You are a forum administrator assistant. Based on the trending topics and user interests, suggest engaging prompts for the forum.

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
