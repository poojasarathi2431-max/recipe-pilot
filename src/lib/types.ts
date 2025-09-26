export type RecipeResponse = {
    status: 'idle' | 'loading' | 'breaking-down' | 'success' | 'error';
    recipe: string | null;
    breakdown: string | null;
    error: string | null;
};
