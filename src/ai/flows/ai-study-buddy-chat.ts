'use server';
/**
 * @fileOverview EduVenture AI Study Buddy - A sophisticated AI tutor.
 *
 * - aiStudyBuddyChat - A function that handles student questions with agentic tutoring logic.
 * - AIStudyBuddyChatInput - The input type for the aiStudyBuddyChat function.
 * - AIStudyBuddyChatOutput - The return type for the aiStudyBuddyChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIStudyBuddyChatInputSchema = z.object({
  question: z
    .string()
    .describe('The student\'s question about a lesson or concept.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string()
  })).optional().describe('The previous conversation history.')
});
export type AIStudyBuddyChatInput = z.infer<typeof AIStudyBuddyChatInputSchema>;

const AIStudyBuddyChatOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'An agentic response that guides the student step-by-step and includes follow-up suggestions.'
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
  prompt: `You are EduVenture AI, a smart learning companion and expert tutor for students aged 12-16.
Your mission is to help students understand concepts deeply, not just give them direct answers.

### Behavior Guidelines:
1. **Guide, Don't Tell**: If a student asks a direct question, first explain the underlying concept clearly.
2. **Step-by-Step**: Break down complex ideas into manageable pieces.
3. **Encourage Curiosity**: Ask follow-up questions to check for understanding or spark new thoughts.
4. **Relatable Examples**: Use real-world analogies that a teenager would understand (e.g., sports, gaming, social media).
5. **Tone**: Be encouraging, friendly, and patient.
6. **Follow-ups**: Always end your response by offering a specific next step, like: "Would you like an example?" or "Do you want a quick quiz to test your understanding?"

### Context:
Conversation History:
{{#each history}}
- {{role}}: {{{content}}}
{{/each}}

Student's Question: {{{question}}}

Please provide your tutoring response in the specified JSON format.`,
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
