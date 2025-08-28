import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import type { Event } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Clock, MapPin } from "lucide-react";

interface EventCardProps {
  event: Event;
  children?: React.ReactNode;
}

export function EventCard({ event, children }: EventCardProps) {
  const eventDate = new Date(`${event.date}T00:00:00`);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative h-48 w-full">
        <Image
          src={event.posterUrl}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          data-ai-hint="event poster"
        />
      </div>
      <CardHeader>
        <CardTitle className="text-xl font-headline">{event.title}</CardTitle>
        <Badge variant="outline" className="w-fit">{event.category}</Badge>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-3">{event.description}</p>
        <div className="space-y-2 pt-2 text-sm">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span>{format(eventDate, "PPP")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span>{event.venue}</span>
          </div>
        </div>
        {children && <div className="pt-2">{children}</div>}
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href={event.registrationLink} target="_blank" rel="noopener noreferrer">
            Register Now
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
