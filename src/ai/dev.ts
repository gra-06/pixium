// import { config } from 'dotenv'; // Removed
// config(); // Removed

import { suggestPrompts, type SuggestPromptsInput, type SuggestPromptsOutput } from '@/ai/flows/suggest-prompts.ts';

// Re-export to make this module conform to expectations if it's scanned as part of the server action graph.
// This ensures the module has clear ESM exports that the bundler can recognize.
export { suggestPrompts, type SuggestPromptsInput, type SuggestPromptsOutput };
