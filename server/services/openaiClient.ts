import OpenAI from "openai";

let client: OpenAI | null = null;

// Keep the SDK client lazy so the server can start even when local dev has no key yet.
export function getOpenAIClient(): OpenAI {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  client ??= new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return client;
}
