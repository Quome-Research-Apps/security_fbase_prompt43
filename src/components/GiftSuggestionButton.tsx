"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Lightbulb, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { getGiftSuggestions } from "@/lib/actions";

type GiftSuggestionButtonProps = {
  registryItems: string;
  eventType: string;
};

export function GiftSuggestionButton({
  registryItems,
  eventType,
}: GiftSuggestionButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    startTransition(async () => {
      setIsOpen(true);
      const result = await getGiftSuggestions({ registryItems, eventType });
      setSuggestions(result.suggestions);
    });
  };

  return (
    <>
      <Button onClick={handleClick} disabled={isPending}>
        {isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Lightbulb className="mr-2 h-4 w-4" />
        )}
        Get Gift Ideas
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Gift Suggestions</DialogTitle>
            <DialogDescription>
              Here are some AI-powered gift ideas based on the registry.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {suggestions ? (
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{suggestions}</p>
            ) : (
              <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
