import { allEvents } from '@/lib/data';
import { EventListings } from '@/components/events/EventListings';

export default function Home() {
  // In a real application, you would fetch this data from a database or API.
  const events = allEvents;

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
          Discover Your Next Experience
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your central hub for all college events. Never miss out again.
        </p>
      </div>
      <EventListings events={events} />
    </div>
  );
}
