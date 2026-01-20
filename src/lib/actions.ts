"use server";

import { suggestGifts, type GiftSuggestionInput, type GiftSuggestionOutput } from "@/ai/flows/gift-suggestion-for-guests";

export async function getGiftSuggestions(
  input: GiftSuggestionInput
): Promise<GiftSuggestionOutput> {
  try {
    const output = await suggestGifts(input);
    return output;
  } catch (error) {
    console.error("Error getting gift suggestions:", error);
    return { suggestions: "Sorry, I couldn't come up with any suggestions right now. Please try again later." };
  }
}
