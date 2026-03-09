'use server';
/**
 * @fileOverview An AI Study Buddy agent that answers student questions.
 *
 * - aiStudyBuddyChat - A function that handles student questions and provides age-appropriate explanations.
 * - AIStudyBuddyChatInput - The input type for the aiStudyBuddyChat function.
 * - AIStudyBuddyChatOutput - The return type for the aiStudyBuddyChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIStudyBuddyChatInputSchema = z.object({
  question: z
    .string()
    .describe('The student\'s question about a lesson or concept.'),
});
export type AIStudyBuddyChatInput = z.infer<typeof AIStudyBuddyChatInputSchema>;

const AIStudyBuddyChatOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'An age-appropriate explanation and clarification for the student\'s question, simulating a helpful tutor.'
    ),
});
export type AIStudyBuddyChatOutput = z.infer<typeof AIStudyBuddyChatOutputSchema>;

export async function aiStudyBuddyChat(
  input: AIStudyBuddyChatInput
): Promise<AIStudyBuddyChatOutput> {
  return aiStudyBuddyChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiStudyBuddyChatPrompt',
  input: {schema: AIStudyBuddyChatInputSchema},
  output: {schema: AIStudyBuddyChatOutputSchema},
  prompt: `You are an AI Study Buddy, a helpful and friendly tutor designed for students aged 12-16.
Your goal is to provide clear, age-appropriate explanations and clarifications for any questions a student has about their lessons or concepts they don't understand.
Explain complex topics in simple terms and offer relatable examples.

Student's Question: {{{question}}}`,
});

const aiStudyBuddyChatFlow = ai.defineFlow(
  {
    name: 'aiStudyBuddyChatFlow',
    inputSchema: AIStudyBuddyChatInputSchema,
    outputSchema: AIStudyBuddyChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
