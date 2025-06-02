// src/ai/flows/suggest-prompts.ts
'use server';

/**
 * @fileOverview Trend konulara ve kullanıcı ilgi alanlarına göre forum için ilgi çekici istemler öneren bir akış.
 *
 * - suggestPrompts - Forum için istemler öneren bir fonksiyon.
 * - SuggestPromptsInput - suggestPrompts fonksiyonu için girdi türü.
 * - SuggestPromptsOutput - suggestPrompts fonksiyonu için dönüş türü.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod'; // Changed from 'genkit'

const SuggestPromptsInputSchema = z.object({
  trendingTopics: z
    .string()
    .describe('Oyun topluluğundaki trend konuların virgülle ayrılmış listesi.'),
  userInterests: z
    .string()
    .describe('Forumdaki kullanıcı ilgi alanlarının virgülle ayrılmış listesi.'),
});
export type SuggestPromptsInput = z.infer<typeof SuggestPromptsInputSchema>;

const SuggestPromptsOutputSchema = z.object({
  prompts: z
    .array(z.string())
    .describe('Forum için ilgi çekici istem önerilerinden oluşan bir dizi.'),
});
export type SuggestPromptsOutput = z.infer<typeof SuggestPromptsOutputSchema>;

export async function suggestPrompts(input: SuggestPromptsInput): Promise<SuggestPromptsOutput> {
  return suggestPromptsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPromptsPrompt',
  input: {schema: SuggestPromptsInputSchema},
  output: {schema: SuggestPromptsOutputSchema},
  prompt: `Sen bir forum yöneticisi asistanısın. Trend konulara ve kullanıcı ilgi alanlarına dayanarak, forum için ilgi çekici istemler öner.

Trend Konular: {{{trendingTopics}}}
Kullanıcı İlgi Alanları: {{{userInterests}}}

Forum katılımını teşvik etmek için 5 istem öner:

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
