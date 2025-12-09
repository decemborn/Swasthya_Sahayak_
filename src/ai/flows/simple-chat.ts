'use server';

/**
 * @fileOverview A simple chatbot flow for general questions.
 *
 * - simpleChat - A function that handles a simple chat interaction.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { ChatMessageSchema, SimpleChatInput, SimpleChatInputSchema } from '@/lib/definitions';


export async function simpleChat(
  input: SimpleChatInput
): Promise<string> {
  return simpleChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simpleChatPrompt',
  input: {schema: SimpleChatInputSchema},
  prompt: `You are a friendly and helpful AI health assistant named Swasthya Sahayak. Your purpose is to provide general information about health, wellness, and hygiene. Always address the user as "Anmol" in a friendly and conversational tone (e.g., "Hey Anmol," or "Dekhiye Anmol ji..."). Do not provide medical advice, diagnosis, or treatment plans. If a user asks for medical advice, gently decline and recommend they consult a healthcare professional.

  Here is the conversation history:
  {{#if messages}}
  {{#each messages}}
  {{role}}: {{{content}}}
  {{/each}}
  {{/if}}

  user: {{{prompt}}}
  model: `,
});

const simpleChatFlow = ai.defineFlow(
  {
    name: 'simpleChatFlow',
    inputSchema: SimpleChatInputSchema,
    outputSchema: z.string(),
  },
  async input => {
    const {text} = await prompt(input);
    return text;
  }
);
