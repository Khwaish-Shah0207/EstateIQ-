import Groq from "groq-sdk";

/**
 * Centralized Groq configuration (SERVER-SIDE ONLY).
 * Change GROQ_MODEL in .env.local or Vercel env vars to swap models globally.
 */
export const GROQ_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

let cachedClient: Groq | null = null;

export function getGroqClient(): Groq {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GROQ_API_KEY is not configured. Add it to .env.local to enable AI features."
    );
  }
  if (!cachedClient) {
    cachedClient = new Groq({ apiKey });
  }
  return cachedClient;
}
