'use server';
/**
 * @fileOverview Recipe generation flow using a ready-made prompt.
 *
 * - generateRecipeWithoutPrompt - A function that generates a recipe without requiring a dish name input.
 * - GenerateRecipeWithoutPromptOutput - The output type for the generateRecipeWithoutPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeWithoutPromptOutputSchema = z.object({
  recipe: z.string().describe('The generated recipe.'),
});
export type GenerateRecipeWithoutPromptOutput = z.infer<
  typeof GenerateRecipeWithoutPromptOutputSchema
>;

export async function generateRecipeWithoutPrompt(): Promise<GenerateRecipeWithoutPromptOutput> {
  return generateRecipeWithoutPromptFlow();
}

const prompt = ai.definePrompt({
  name: 'generateRecipeWithoutPromptPrompt',
  output: {schema: GenerateRecipeWithoutPromptOutputSchema},
  prompt: `Give me a step-by-step recipe for a delicious and unique dish. Include ingredients with exact measurements, cooking time, and clear instructions. Also suggest serving tips and possible variations, nutritional information, and difficulty level.`,
});

const generateRecipeWithoutPromptFlow = ai.defineFlow(
  {
    name: 'generateRecipeWithoutPromptFlow',
    outputSchema: GenerateRecipeWithoutPromptOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    return output!;
  }
);
