"use client";

import * as React from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { ChefHat, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import {
  generateUniversalRecipe,
  generateRandomRecipe,
  breakdownRecipe,
} from "./actions";
import { RecipeDisplay } from "@/components/recipe/recipe-display";
import type { RecipeResponse } from "@/lib/types";

const FormSchema = z.object({
  promptType: z.enum(["universal", "generator"], {
    required_error: "You need to select a prompt type.",
  }),
  dishName: z.string().optional(),
}).refine(data => {
    if (data.promptType === 'universal') {
        return !!data.dishName && data.dishName.trim().length > 0;
    }
    return true;
}, {
    message: "Dish name is required for universal prompt.",
    path: ["dishName"],
});

type PromptType = "universal" | "generator";

export default function RecipePilotPage() {
  const [recipeState, setRecipeState] = React.useState<RecipeResponse>({
    status: 'idle',
    recipe: null,
    breakdown: null,
    error: null,
  });
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      promptType: "universal",
      dishName: "",
    },
  });

  const promptType = form.watch("promptType") as PromptType;

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setRecipeState({ status: 'loading', recipe: null, breakdown: null, error: null });

    try {
      let generatedRecipe: string | null = null;
      if (data.promptType === "universal") {
        generatedRecipe = await generateUniversalRecipe(data.dishName!);
      } else {
        generatedRecipe = await generateRandomRecipe();
      }
      setRecipeState(prevState => ({ ...prevState, status: 'success', recipe: generatedRecipe }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setRecipeState({ status: 'error', recipe: null, breakdown: null, error: errorMessage });
      toast({
        variant: "destructive",
        title: "Error Generating Recipe",
        description: errorMessage,
      });
    }
  }

  const handleBreakdown = async () => {
    if (!recipeState.recipe) return;

    setRecipeState(prevState => ({ ...prevState, status: 'breaking-down' }));
    try {
      const breakdownHtml = await breakdownRecipe(recipeState.recipe);
      setRecipeState(prevState => ({ ...prevState, status: 'success', breakdown: breakdownHtml }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setRecipeState(prevState => ({ ...prevState, status: 'error', error: errorMessage }));
      toast({
        variant: "destructive",
        title: "Error Breaking Down Recipe",
        description: errorMessage,
      });
    }
  };

  const isLoading = recipeState.status === 'loading';

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      <header className="flex flex-col items-center text-center mb-12">
        <div className="mb-4 flex items-center gap-3 text-primary">
          <ChefHat className="h-8 w-8" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Recipe Pilot
          </h1>
        </div>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Your AI-powered culinary assistant for delicious, step-by-step recipes.
        </p>
      </header>

      <main className="space-y-12">
        <Card className="shadow-lg border-2 border-primary/10 overflow-hidden">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Create Your Recipe</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="promptType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel className="text-base">Choose your recipe style...</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-8"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="universal" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Specific Dish Recipe
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="generator" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Random Recipe Idea
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {promptType === "universal" && (
                  <FormField
                    control={form.control}
                    name="dishName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Dish Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g., Paneer Butter Masala"
                            {...field}
                            disabled={isLoading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={isLoading}
                  className="w-full sm:w-auto"
                >
                  {isLoading ? (
                    "Generating..."
                  ) : (
                    <>
                      <Sparkles className="mr-2" />
                      {promptType === "universal"
                        ? "Generate Recipe"
                        : "Inspire Me!"}
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <RecipeDisplay state={recipeState} onBreakdown={handleBreakdown} />

      </main>

      <footer className="text-center mt-16 text-muted-foreground text-sm">
        <p>Powered by AI. Always cook responsibly.</p>
      </footer>
    </div>
  );
}
