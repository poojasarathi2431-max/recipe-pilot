import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChefHat } from "lucide-react";

export default function Loading() {
  return (
    <div className="container mx-auto max-w-4xl py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      <header className="flex flex-col items-center text-center mb-12">
        <div className="mb-4 flex items-center gap-3">
          <ChefHat className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
            Recipe Pilot
          </h1>
        </div>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Your AI-powered culinary assistant.
        </p>
      </header>

      <main className="space-y-12">
        <Card className="shadow-lg">
          <CardHeader>
            <Skeleton className="h-8 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-8">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-6 w-40" />
            </div>
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-12 w-48" />
          </CardContent>
        </Card>

        <Card className="min-h-[300px] shadow-lg">
          <CardHeader>
            <Skeleton className="h-8 w-1/3" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[90%]" />
            <Skeleton className="h-4 w-[95%]" />
            <Skeleton className="h-4 w-[80%]" />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
