"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { RecipeResponse } from "@/lib/types";
import { AlertTriangle, BookOpen, ChefHat, Sparkles } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface RecipeDisplayProps {
  state: RecipeResponse;
  onBreakdown: () => void;
}

export function RecipeDisplay({ state, onBreakdown }: RecipeDisplayProps) {
  const { status, recipe, breakdown, error } = state;

  if (status === "loading") {
    return <LoadingSkeleton />;
  }

  if (status === 'error') {
    return (
        <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
                {error || 'An unexpected error occurred. Please try again.'}
            </AlertDescription>
        </Alert>
    );
  }

  if (status === "idle" || !recipe) {
    const heroImage = PlaceHolderImages.find(img => img.id === 'recipe-hero');
    return (
        <Card className="shadow-lg border-2 border-accent/10 overflow-hidden">
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <BookOpen className="text-accent" />
                    Your Recipe Awaits
                </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground">
                    Your generated recipe will appear here. Choose an option above to get started!
                </p>
                {heroImage && (
                    <div className="rounded-lg overflow-hidden border-4 border-background aspect-video relative mt-6">
                        <Image
                            src={heroImage.imageUrl}
                            alt={heroImage.description}
                            data-ai-hint={heroImage.imageHint}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}
            </CardContent>
        </Card>
    );
  }

  const isBreakingDown = status === 'breaking-down';

  return (
    <Card className="shadow-lg border-2 border-accent/10">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <ChefHat className="text-accent" />
            Generated Recipe
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {breakdown ? (
          <div
            className="recipe-prose"
            dangerouslySetInnerHTML={{ __html: breakdown }}
          />
        ) : (
          <div>
            <div className="whitespace-pre-wrap font-body bg-muted/50 p-4 rounded-md">
              {recipe}
            </div>
            <Button
              onClick={onBreakdown}
              disabled={isBreakingDown}
              className="mt-6"
              variant="secondary"
            >
              {isBreakingDown ? (
                "Processing..."
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Breakdown Steps with AI
                </>
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function LoadingSkeleton() {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <Skeleton className="h-8 w-1/3" />
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[90%]" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[95%]" />
        <Skeleton className="h-4 w-[80%]" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[85%]" />
      </CardContent>
    </Card>
  );
}
