import { notFound } from "next/navigation";
import { registries } from "@/lib/data";
import type { Registry } from "@/lib/types";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Share2, Gift, Calendar } from "lucide-react";
import { RegistryGrid } from "@/components/RegistryGrid";
import { GiftSuggestionButton } from "@/components/GiftSuggestionButton";

export default function RegistryPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { view?: string };
}) {
  const registry = registries.find((r) => r.id === params.id) as Registry | undefined;

  if (!registry) {
    notFound();
  }

  const isGuestView = searchParams.view === "guest";
  const isOwnerView = !isGuestView;
  const eventDate = new Date(registry.date);
  const eventHasPassed = new Date() > eventDate;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold font-headline">{registry.name}</h1>
              <div className="flex items-center gap-4 text-muted-foreground mt-2">
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4" />
                  <span>{registry.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{eventDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share Registry
              </Button>
              {isGuestView && (
                <GiftSuggestionButton
                  registryItems={registry.items.map(item => item.name).join(', ')}
                  eventType={registry.type}
                />
              )}
            </div>
          </div>

          <RegistryGrid 
            initialItems={registry.items} 
            isGuestView={isGuestView} 
            eventHasPassed={eventHasPassed}
          />
        </div>
      </main>
    </div>
  );
}
