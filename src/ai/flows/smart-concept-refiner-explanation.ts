'use server';
/**
 * @fileOverview A Genkit flow for the Smart Concept Refiner.
 *
 * - smartConceptRefinerExplanation - A function that simplifies complex academic topics.
 * - SmartConceptRefinerExplanationInput - The input type for the smartConceptRefinerExplanation function.
 * - SmartConceptRefinerExplanationOutput - The return type for the smartConceptRefinerExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartConceptRefinerExplanationInputSchema = z.object({
  topic: z.string().describe('The complex academic topic to explain.'),
  gradeLevel: z.number().int().min(1).max(12).describe('The target grade level for the explanation (e.g., 7 for middle school).'),
  studentInterests: z.array(z.string()).optional().describe('Optional list of student interests to make examples more relatable.'),
});
export type SmartConceptRefinerExplanationInput = z.infer<typeof SmartConceptRefinerExplanationInputSchema>;

const SmartConceptRefinerExplanationOutputSchema = z.object({
  simplifiedExplanation: z.string().describe('A simplified explanation of the topic, tailored for the specified grade level.'),
  relatableExamples: z.array(z.string()).describe('A list of relatable examples to help understand the topic, considering student interests if provided.'),
});
export type SmartConceptRefinerExplanationOutput = z.infer<typeof SmartConceptRefinerExplanationOutputSchema>;

export async function smartConceptRefinerExplanation(input: SmartConceptRefinerExplanationInput): Promise<SmartConceptRefinerExplanationOutput> {
  return smartConceptRefinerExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartConceptRefinerExplanationPrompt',
  input: {schema: SmartConceptRefinerExplanationInputSchema},
  output: {schema: SmartConceptRefinerExplanationOutputSchema},
  prompt: `You are an AI assistant designed to simplify complex academic topics for students.
Your goal is to explain the given topic in a way that a student in grade {{{gradeLevel}}} can easily understand, using age-appropriate language and providing highly relatable examples.

If student interests are provided, try to incorporate them into the examples to make them even more engaging.

Topic: {{{topic}}}

{{#if studentInterests}}
Student Interests: {{#each studentInterests}}- {{{this}}}
{{/each}}
{{/if}}

Please provide a simplified explanation and a list of relatable examples in the specified JSON format.`,
});

const smartConceptRefinerExplanationFlow = ai.defineFlow(
  {
    name: 'smartConceptRefinerExplanationFlow',
    inputSchema: SmartConceptRefinerExplanationInputSchema,
    outputSchema: SmartConceptRefinerExplanationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
