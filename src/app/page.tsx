import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Gift } from "lucide-react";
import { registries } from "@/lib/data";
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-headline">
                  GiftVerse
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Celebrate life's moments. Create and share beautiful gift registries with ease.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-accent/50">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-center font-headline mb-12">
              Explore Registries
            </h2>
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {registries.map((registry) => (
                <Card key={registry.id} className="flex flex-col">
                  <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                      <Gift className="text-primary" />
                      {registry.name}
                    </CardTitle>
                    <CardDescription>
                      A {registry.type} registry for {new Date(registry.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">{registry.items.length} items in this registry.</p>
                  </CardContent>
                  <CardFooter>
                    <Link href={`/registries/${registry.id}`} className="w-full">
                      <Button className="w-full">
                        View Registry <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex items-center justify-center w-full h-24 border-t">
        <p className="text-muted-foreground">© {new Date().getFullYear()} GiftVerse</p>
      </footer>
    </div>
  );
}
