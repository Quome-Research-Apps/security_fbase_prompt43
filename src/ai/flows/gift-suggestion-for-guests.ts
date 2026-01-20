'use server';

/**
 * @fileOverview Provides gift suggestions to guests based on registry items and event type.
 *
 * - suggestGifts - A function that takes registry items and event type and returns gift suggestions.
 * - GiftSuggestionInput - The input type for the suggestGifts function.
 * - GiftSuggestionOutput - The return type for the suggestGifts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GiftSuggestionInputSchema = z.object({
  registryItems: z.string().describe('List of items in the registry.'),
  eventType: z.string().describe('Type of event (e.g., wedding, baby shower).'),
});
export type GiftSuggestionInput = z.infer<typeof GiftSuggestionInputSchema>;

const GiftSuggestionOutputSchema = z.object({
  suggestions: z.string().describe('Gift suggestions based on registry items and event type.'),
});
export type GiftSuggestionOutput = z.infer<typeof GiftSuggestionOutputSchema>;

export async function suggestGifts(input: GiftSuggestionInput): Promise<GiftSuggestionOutput> {
  return suggestGiftsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'giftSuggestionPrompt',
  input: {schema: GiftSuggestionInputSchema},
  output: {schema: GiftSuggestionOutputSchema},
  prompt: `You are a gift suggestion expert. Based on the list of registry items and the type of event, suggest some suitable gifts.

Registry Items: {{{registryItems}}}
Event Type: {{{eventType}}}

Suggestions:`,
});

const suggestGiftsFlow = ai.defineFlow(
  {
    name: 'suggestGiftsFlow',
    inputSchema: GiftSuggestionInputSchema,
    outputSchema: GiftSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
