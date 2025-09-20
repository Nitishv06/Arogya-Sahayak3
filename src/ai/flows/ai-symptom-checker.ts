'use server';
/**
 * @fileOverview This file implements the AI Symptom Checker flow.
 *
 * - aiSymptomChecker - A function that takes user symptoms as input and returns possible ailments and
 *   recommends whether to seek live consultation.
 * - AISymptomCheckerInput - The input type for the aiSymptomChecker function.
 * - AISymptomCheckerOutput - The return type for the aiSymptomChecker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISymptomCheckerInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A description of the symptoms the user is experiencing.'),
});
export type AISymptomCheckerInput = z.infer<typeof AISymptomCheckerInputSchema>;

const AISymptomCheckerOutputSchema = z.object({
  possibleAilments: z
    .string()
    .describe('A list of possible ailments based on the symptoms provided.'),
  shouldSeekLiveConsultation: z
    .boolean()
    .describe(
      'A recommendation on whether the user should seek a live consultation based on the symptoms. If there is conflicting information, recommend a live consultation.'
    ),
  reasoning: z
    .string()
    .describe('Explanation of the reasoning for possible ailments and live consultation recommendation')
});
export type AISymptomCheckerOutput = z.infer<typeof AISymptomCheckerOutputSchema>;

export async function aiSymptomChecker(input: AISymptomCheckerInput): Promise<AISymptomCheckerOutput> {
  return aiSymptomCheckerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSymptomCheckerPrompt',
  input: {schema: AISymptomCheckerInputSchema},
  output: {schema: AISymptomCheckerOutputSchema},
  prompt: `You are an AI-powered symptom checker designed to provide preliminary information to users in low-bandwidth environments.

  Based on the symptoms provided, suggest possible ailments and recommend whether the user should seek a live consultation.
  If there is conflicting information or uncertainty, always recommend a live consultation.

  Symptoms: {{{symptoms}}}

  Respond in a format matching the output schema.
  Include the reasoning in the reasoning field.
`,
});

const aiSymptomCheckerFlow = ai.defineFlow(
  {
    name: 'aiSymptomCheckerFlow',
    inputSchema: AISymptomCheckerInputSchema,
    outputSchema: AISymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
