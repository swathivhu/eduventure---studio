'use server';
/**
 * @fileOverview A Smart Translator AI agent for students.
 *
 * - translateText - A function that translates student content into a target language.
 * - TranslateTextInput - The input type for the translateText function.
 * - TranslateTextOutput - The return type for the translateText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateTextInputSchema = z.object({
  text: z.string().describe('The text or lesson content to translate.'),
  targetLanguage: z.string().describe('The language to translate the content into (e.g., Spanish, French, Japanese).'),
});
export type TranslateTextInput = z.infer<typeof TranslateTextInputSchema>;

const TranslateTextOutputSchema = z.object({
  translatedText: z.string().describe('The translated version of the input text.'),
  detectedLanguage: z.string().describe('The language detected from the source text.'),
});
export type TranslateTextOutput = z.infer<typeof TranslateTextOutputSchema>;

export async function translateText(input: TranslateTextInput): Promise<TranslateTextOutput> {
  return translateTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateTextPrompt',
  input: {schema: TranslateTextInputSchema},
  output: {schema: TranslateTextOutputSchema},
  prompt: `You are an expert translator specializing in educational content for students.
Your goal is to translate the following text into {{{targetLanguage}}}. 
Ensure the translation is accurate but also easy for a student to understand. 
Identify the source language and include it in your output.

Text to translate:
{{{text}}}`,
});

const translateTextFlow = ai.defineFlow(
  {
    name: 'translateTextFlow',
    inputSchema: TranslateTextInputSchema,
    outputSchema: TranslateTextOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
