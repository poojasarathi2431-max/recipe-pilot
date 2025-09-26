"use server";

import { generateRecipeFromPrompt } from "@/ai/flows/generate-recipe-from-prompt";
import { generateRecipeWithoutPrompt } from "@/ai/flows/generate-recipe-without-prompt";
import { breakdownRecipeIntoSteps } from "@/ai/flows/breakdown-recipe-into-steps";
import { z } from "zod";

const DishNameSchema = z.string().min(3, "Dish name must be at least 3 characters long.");
const RecipeTextSchema = z.string().min(20, "Recipe text is too short to process.");

export async function generateUniversalRecipe(dishName: string): Promise<string> {
    try {
        const validatedDishName = DishNameSchema.parse(dishName);
        const result = await generateRecipeFromPrompt({ dishName: validatedDishName });
        if (!result || !result.recipe) {
            throw new Error("AI model did not return a recipe.");
        }
        return result.recipe;
    } catch (error) {
        console.error("Error in generateUniversalRecipe:", error);
        if (error instanceof z.ZodError) {
            throw new Error(error.errors[0].message);
        }
        throw new Error("Failed to generate recipe from prompt.");
    }
}

export async function generateRandomRecipe(): Promise<string> {
    try {
        const result = await generateRecipeWithoutPrompt();
        if (!result || !result.recipe) {
            throw new Error("AI model did not return a recipe.");
        }
        return result.recipe;
    } catch (error) {
        console.error("Error in generateRandomRecipe:", error);
        throw new Error("Failed to generate random recipe.");
    }
}

export async function breakdownRecipe(recipeText: string): Promise<string> {
    try {
        const validatedRecipeText = RecipeTextSchema.parse(recipeText);
        const result = await breakdownRecipeIntoSteps({ recipeText: validatedRecipeText });
        if (!result || !result.stepByStepHtml) {
            throw new Error("AI model did not return a breakdown.");
        }
        return result.stepByStepHtml;
    } catch (error) {
        console.error("Error in breakdownRecipe:", error);
        if (error instanceof z.ZodError) {
            throw new Error(error.errors[0].message);
        }
        throw new Error("Failed to break down recipe.");
    }
}
