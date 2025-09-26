import { config } from 'dotenv';
config();

import '@/ai/flows/generate-recipe-without-prompt.ts';
import '@/ai/flows/generate-recipe-from-prompt.ts';
import '@/ai/flows/breakdown-recipe-into-steps.ts';