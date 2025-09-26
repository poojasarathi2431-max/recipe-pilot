'use server';
/**
 * @fileOverview A flow that converts recipe text into well-structured HTML with step-by-step instructions.
 *
 * - breakdownRecipeIntoSteps - A function that takes recipe text as input and returns HTML with step-by-step instructions.
 * - BreakdownRecipeIntoStepsInput - The input type for the breakdownRecipeIntoSteps function.
 * - BreakdownRecipeIntoStepsOutput - The return type for the breakdownRecipeIntoSteps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BreakdownRecipeIntoStepsInputSchema = z.object({
  recipeText: z
    .string()
    .describe('The recipe text to be converted into step-by-step HTML instructions.'),
});
export type BreakdownRecipeIntoStepsInput = z.infer<
  typeof BreakdownRecipeIntoStepsInputSchema
>;

const BreakdownRecipeIntoStepsOutputSchema = z.object({
  stepByStepHtml: z
    .string()
    .describe('The recipe converted into well-structured HTML with step-by-step instructions.'),
});
export type BreakdownRecipeIntoStepsOutput = z.infer<
  typeof BreakdownRecipeIntoStepsOutputSchema
>;

export async function breakdownRecipeIntoSteps(
  input: BreakdownRecipeIntoStepsInput
): Promise<BreakdownRecipeIntoStepsOutput> {
  return breakdownRecipeIntoStepsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'breakdownRecipeIntoStepsPrompt',
  input: {schema: BreakdownRecipeIntoStepsInputSchema},
  output: {schema: BreakdownRecipeIntoStepsOutputSchema},
  prompt: `You are an expert chef and technical writer. Your task is to convert a recipe text into well-structured HTML with step-by-step instructions, focusing on the most complex sections of the text.

  Here is the recipe text:
  {{recipeText}}

  Ensure the generated HTML is valid and well-formatted.
  `, // end prompt
});

const breakdownRecipeIntoStepsFlow = ai.defineFlow(
  {
    name: 'breakdownRecipeIntoStepsFlow',
    inputSchema: BreakdownRecipeIntoStepsInputSchema,
    outputSchema: BreakdownRecipeIntoStepsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
