"use client";

import React, { useState } from "react";
import type { RegistryItem, Contribution } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, Gift } from "lucide-react";

type RegistryGridProps = {
  initialItems: RegistryItem[];
  isGuestView: boolean;
  eventHasPassed: boolean;
};

export function RegistryGrid({ initialItems, isGuestView, eventHasPassed }: RegistryGridProps) {
  const [items, setItems] = useState<RegistryItem[]>(initialItems);
  const { toast } = useToast();

  const handlePurchase = (itemId: string, quantity: number) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId
          ? { ...item, purchasedCount: item.purchasedCount + quantity }
          : item
      )
    );
    toast({
      title: "Thank you!",
      description: "Your purchase has been marked.",
    });
  };

  const handleContribution = (itemId: string, guestName: string, amount: number) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === itemId) {
          const newContribution: Contribution = {
            id: `contrib-${Date.now()}`,
            guestName,
            amount,
          };
          return {
            ...item,
            contributions: [...item.contributions, newContribution],
          };
        }
        return item;
      })
    );
    toast({
      title: "Thank you for your contribution!",
      description: `You've contributed $${amount.toFixed(2)}.`,
    });
  };

  const handleThankYouToggle = (itemId: string) => {
    // In a real app, this would update a 'thankYouSent' property
    console.log("Toggled thank you for", itemId);
    toast({ title: "Status Updated", description: "Thank you note status has been saved." });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => {
        const totalContributions = item.contributions.reduce((acc, c) => acc + c.amount, 0);
        const isFullyFunded = item.isGroupGift && totalContributions >= item.price;
        const remainingToPurchase = item.quantity - item.purchasedCount;
        const isSoldOut = !item.isGroupGift && remainingToPurchase <= 0;
        const isUnavailable = isSoldOut || isFullyFunded;

        return (
          <Card key={item.id} className={`flex flex-col transition-all duration-300 ${isUnavailable && isGuestView ? "opacity-60" : ""}`}>
            <CardHeader>
              <CardTitle>{item.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image src={item.imageUrl} alt={item.name} fill style={{ objectFit: 'cover' }} data-ai-hint="product photo" />
                {isUnavailable && isGuestView && (
                  <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
                    <span className="text-lg font-bold text-foreground flex items-center gap-2">
                      <CheckCircle/> {item.isGroupGift ? "Fully Funded" : "Purchased"}
                    </span>
                  </div>
                )}
              </div>
              <p className="text-muted-foreground text-sm">{item.description}</p>
              <div className="text-lg font-bold">${item.price.toFixed(2)}</div>
              {item.isGroupGift ? (
                <div>
                  <Label>Group Gift Progress</Label>
                  <Progress value={(totalContributions / item.price) * 100} className="mt-1" />
                  <p className="text-sm text-muted-foreground mt-1">${totalContributions.toFixed(2)} of ${item.price.toFixed(2)} funded</p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">{remainingToPurchase} of {item.quantity} remaining</p>
              )}

              {eventHasPassed && !isGuestView && (
                <div className="p-4 bg-accent rounded-md mt-4">
                  <h4 className="font-semibold">Post-Event Tracking</h4>
                  {item.purchasedCount > 0 && <p className="text-sm">Purchased: {item.purchasedCount} unit(s)</p>}
                  {item.contributions.length > 0 && (
                    <div className="text-sm">
                      <p>{item.contributions.length} contribution(s) made:</p>
                      <ul className="list-disc pl-5">
                        {item.contributions.map(c => <li key={c.id}>{c.guestName}: ${c.amount.toFixed(2)}</li>)}
                      </ul>
                    </div>
                  )}
                   {(item.purchasedCount > 0 || item.contributions.length > 0) && (
                     <div className="flex items-center space-x-2 mt-2">
                        <Checkbox id={`thank-you-${item.id}`} onCheckedChange={() => handleThankYouToggle(item.id)} />
                        <label htmlFor={`thank-you-${item.id}`} className="text-sm font-medium leading-none">
                            Thank You Note Sent
                        </label>
                    </div>
                   )}
                </div>
              )}

            </CardContent>
            {isGuestView && !isUnavailable && (
              <CardFooter>
                <PurchaseDialog
                  item={item}
                  onPurchase={handlePurchase}
                  onContribute={handleContribution}
                >
                  <Button className="w-full">
                    <Gift className="mr-2 h-4 w-4" />
                    {item.isGroupGift ? "Contribute" : "Mark as Purchased"}
                  </Button>
                </PurchaseDialog>
              </CardFooter>
            )}
          </Card>
        );
      })}
    </div>
  );
}

function PurchaseDialog({
  item,
  onPurchase,
  onContribute,
  children,
}: {
  item: RegistryItem;
  onPurchase: (itemId: string, quantity: number) => void;
  onContribute: (itemId: string, guestName: string, amount: number) => void;
  children: React.ReactNode;
}) {
  const [guestName, setGuestName] = useState("");
  const [amount, setAmount] = useState<number | string>("");
  const [quantity, setQuantity] = useState(1);
  const remainingQuantity = item.quantity - item.purchasedCount;

  const handleSubmit = () => {
    if (item.isGroupGift) {
      if (guestName && typeof amount === 'number' && amount > 0) {
        onContribute(item.id, guestName, amount);
      }
    } else {
      if (quantity > 0) {
        onPurchase(item.id, quantity);
      }
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {item.isGroupGift ? "Contribute to " : "Purchase "}
            {item.name}
          </DialogTitle>
          <DialogDescription>
            Thank you for your generosity! Your gift will be marked to avoid duplicates.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {item.isGroupGift ? (
            <>
              <div>
                <Label htmlFor="guestName">Your Name</Label>
                <Input id="guestName" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="John Doe" />
              </div>
              <div>
                <Label htmlFor="amount">Contribution Amount</Label>
                <Input id="amount" type="number" value={amount} onChange={(e) => setAmount(parseFloat(e.target.value) || "")} placeholder="50.00" />
              </div>
            </>
          ) : (
            <div>
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                min={1}
                max={remainingQuantity}
              />
               <p className="text-sm text-muted-foreground mt-1">{remainingQuantity} of {item.quantity} available.</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button onClick={handleSubmit}>Confirm</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
