'use server';

/**
 * @fileOverview AI-powered admin UI generation tool.
 *
 * - generateAdminUI - A function that handles the generation of the admin UI.
 * - GenerateAdminUIInput - The input type for the generateAdminUI function.
 * - GenerateAdminUIOutput - The return type for the generateAdminUI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAdminUIInputSchema = z.object({
  drinkName: z.string().describe('The name of the drink.'),
  drinkDescription: z.string().describe('The description of the drink.'),
  themeColor: z.string().describe('The theme color of the website.'),
  parallaxImageSequencePath: z.string().describe('The path to the parallax image sequence.'),
});

export type GenerateAdminUIInput = z.infer<typeof GenerateAdminUIInputSchema>;

const GenerateAdminUIOutputSchema = z.object({
  adminUiCode: z.string().describe('The generated code for the admin UI.'),
});

export type GenerateAdminUIOutput = z.infer<typeof GenerateAdminUIOutputSchema>;

export async function generateAdminUI(input: GenerateAdminUIInput): Promise<GenerateAdminUIOutput> {
  return generateAdminUIFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdminUIPrompt',
  input: {schema: GenerateAdminUIInputSchema},
  output: {schema: GenerateAdminUIOutputSchema},
  prompt: `You are an expert UI developer specializing in generating admin UIs for websites.

  Given the following information about the website, generate the code for an admin UI that allows non-technical users to update the drink description, theme color, and parallax scrolling animation paths in real-time.

  Drink Name: {{{drinkName}}}
  Drink Description: {{{drinkDescription}}}
  Theme Color: {{{themeColor}}}
  Parallax Image Sequence Path: {{{parallaxImageSequencePath}}}

  The admin UI should be easy to use and intuitive. It should include input fields for each of the parameters mentioned above, as well as a button to save the changes.
  Return the code as a string.
`,
});

const generateAdminUIFlow = ai.defineFlow(
  {
    name: 'generateAdminUIFlow',
    inputSchema: GenerateAdminUIInputSchema,
    outputSchema: GenerateAdminUIOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
