// src/ai/dev.ts
// This file is for the Genkit CLI to discover flows.

// Import flow files here for their side effects (flow registration for Genkit).
import '@/ai/flows/suggest-prompts';

// Add other flow imports here if you have more, e.g.:
// import '@/ai/flows/another-flow';

// This export makes the file a valid ES module if scanned by Next.js,
// but it doesn't re-export server actions. This might prevent confusion
// when Next.js builds action manifests for pages (like the main page)
// that don't directly use these actions.
export const __genkitDevFile = true;
