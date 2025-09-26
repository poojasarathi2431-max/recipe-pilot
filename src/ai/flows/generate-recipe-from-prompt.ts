'use server';
/**
 * @fileOverview Generates a recipe from a user-provided dish name.
 *
 * - generateRecipeFromPrompt - A function that generates a recipe based on the provided dish name.
 * - GenerateRecipeFromPromptInput - The input type for the generateRecipeFromPrompt function.
 * - GenerateRecipeFromPromptOutput - The return type for the generateRecipeFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeFromPromptInputSchema = z.object({
  dishName: z.string().describe('The name of the dish to generate a recipe for.'),
});
export type GenerateRecipeFromPromptInput = z.infer<
  typeof GenerateRecipeFromPromptInputSchema
>;

const GenerateRecipeFromPromptOutputSchema = z.object({
  recipe: z.string().describe('The generated recipe.'),
});
export type GenerateRecipeFromPromptOutput = z.infer<
  typeof GenerateRecipeFromPromptOutputSchema
>;

export async function generateRecipeFromPrompt(
  input: GenerateRecipeFromPromptInput
): Promise<GenerateRecipeFromPromptOutput> {
  return generateRecipeFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipeFromPromptPrompt',
  input: {schema: GenerateRecipeFromPromptInputSchema},
  output: {schema: GenerateRecipeFromPromptOutputSchema},
  prompt: `Give me a step-by-step recipe for {{dishName}}. Include ingredients with exact measurements, cooking time, and clear instructions. Also suggest serving tips and possible variations. Include nutritional info and difficulty when provided in the result.`,
});

const generateRecipeFromPromptFlow = ai.defineFlow(
  {
    name: 'generateRecipeFromPromptFlow',
    inputSchema: GenerateRecipeFromPromptInputSchema,
    outputSchema: GenerateRecipeFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
