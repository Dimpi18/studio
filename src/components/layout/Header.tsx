import Link from "next/link";
import { School, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const navLinks = [
    { href: "/", label: "Events" },
    { href: "/dashboard", label: "My Dashboard" },
    { href: "/organizer", label: "Organizer Hub" },
    { href: "/chat", label: "Community Chat" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <School className="h-6 w-6 text-primary" />
            <span className={cn("hidden font-bold sm:inline-block", "font-headline")}>
              CampusConnect
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="flex flex-1 items-center justify-end md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
                <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
                    <School className="h-6 w-6 text-primary" />
                    <span className={cn("font-bold", "font-headline")}>
                    CampusConnect
                    </span>
                </Link>
              <nav className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="p-2 rounded-md text-lg font-medium hover:bg-accent"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

         <Link href="/" className="flex items-center space-x-2 md:hidden">
            <School className="h-6 w-6 text-primary" />
             <span className="font-bold">CampusConnect</span>
          </Link>
      </div>
    </header>
  );
}
