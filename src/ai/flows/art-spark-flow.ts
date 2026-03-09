'use server';
/**
 * @fileOverview Art Spark AI - Generates creative drawing inspiration for students.
 *
 * - getArtSpark - A function that generates art ideas, color palettes, and challenges.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArtSparkInputSchema = z.object({
  theme: z.string().optional().describe('An optional theme like "Space", "Nature", or "Futuristic"'),
});
export type ArtSparkInput = z.infer<typeof ArtSparkInputSchema>;

const ArtSparkOutputSchema = z.object({
  title: z.string().describe('A catchy title for the art mission.'),
  description: z.string().describe('A detailed description of what to draw.'),
  suggestedColors: z.array(z.string()).describe('A list of 3-4 hex colors that fit the theme.'),
  challenge: z.string().describe('A specific challenge to complete within the artwork.'),
});
export type ArtSparkOutput = z.infer<typeof ArtSparkOutputSchema>;

export async function getArtSpark(input: ArtSparkInput): Promise<ArtSparkOutput> {
  return getArtSparkFlow(input);
}

const prompt = ai.definePrompt({
  name: 'artSparkPrompt',
  input: {schema: ArtSparkInputSchema},
  output: {schema: ArtSparkOutputSchema},
  prompt: `You are the EduVenture AI Art Mentor. Your goal is to inspire students aged 12-16 to create digital art.

{{#if theme}}
The student is interested in: {{{theme}}}.
{{else}}
Pick a random, exciting educational theme like "Microscopic World", "Mars Base", "Deep Sea Life", or "Quantum Energy".
{{/if}}

Please provide:
1. A creative title for this drawing mission.
2. A description that encourages using different shapes and colors.
3. 3 hex colors that would look great together.
4. A specific "Art Quest" (e.g., "Hide a small robot somewhere in the background").

Format your response as the specified JSON output.`,
});

const getArtSparkFlow = ai.defineFlow(
  {
    name: 'getArtSparkFlow',
    inputSchema: ArtSparkInputSchema,
    outputSchema: ArtSparkOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
