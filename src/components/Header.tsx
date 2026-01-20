import Link from "next/link";
import { Gift } from "lucide-react";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center bg-card/80 backdrop-blur-sm border-b sticky top-0 z-50">
      <Link
        href="/"
        className="flex items-center justify-center"
        prefetch={false}
      >
        <Gift className="h-6 w-6 text-primary" />
        <span className="ml-2 text-lg font-semibold font-headline">GiftVerse</span>
      </Link>
    </header>
  );
}
