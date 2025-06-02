// src/ai/dev.ts
// This file is for the Genkit CLI to discover flows.

// Import flow files here for their side effects (flow registration for Genkit).
import '@/ai/flows/suggest-prompts';

// Add other flow imports here if you have more, e.g.:
// import '@/ai/flows/another-flow';

/**
 * This function is exported to ensure this file is treated as a valid ES module.
 * It is not a server action and is not intended to be called by the application.
 * Its primary purpose is to satisfy bundler expectations if this file is scanned.
 */
export function _genkitDevEntryPoint() {
  // This function is intentionally empty.
}
