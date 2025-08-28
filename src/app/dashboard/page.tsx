import { currentUser, allEvents } from '@/lib/data';
import { EventCard } from '@/components/events/EventCard';
import { Countdown } from '@/components/dashboard/Countdown';
import { eventRecommendation } from '@/ai/flows/event-recommendation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Sparkles, Ticket } from 'lucide-react';
import React from 'react';

async function RecommendedEvents() {
  try {
    const recommendations = await eventRecommendation({
      userId: currentUser.userId,
      interests: currentUser.interests,
      pastEvents: currentUser.registeredEvents,
    });

    if (!recommendations || recommendations.recommendations.length === 0) {
      return (
        <div className="text-center text-muted-foreground py-8 border rounded-lg bg-card">
          <p>No recommendations for you at the moment.</p>
          <p className="text-sm">Explore and register for more events to get personalized suggestions!</p>
        </div>
      );
    }

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.recommendations.map((rec) => (
          <Card key={rec.eventId} className="flex flex-col transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                  <CardTitle className="text-lg">{rec.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm line-clamp-3">{rec.description}</p>
              </CardContent>
              <CardFooter>
                  <Button asChild variant="link" className="p-0 h-auto text-primary">
                      <Link href={`/`}>Find Similar Events &rarr;</Link>
                  </Button>
              </CardFooter>
          </Card>
        ))}
      </div>
    );
  } catch (error) {
    console.error("Failed to fetch AI recommendations:", error);
    return (
        <div className="text-center text-destructive-foreground bg-destructive/80 py-8 border border-destructive rounded-lg">
          <p>Could not load recommendations at this time.</p>
          <p className="text-sm">Please try again later.</p>
        </div>
    )
  }
}

export default async function DashboardPage() {
  const user = currentUser;
  const upcomingRegisteredEvents = allEvents.filter(event => 
    user.registeredEvents.includes(event.eventId) && new Date(`${event.date}T${event.time}`) >= new Date()
  );

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-2 font-headline">Welcome, {user.name}!</h1>
      <p className="text-muted-foreground mb-10">Here's your personal event hub.</p>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 border-b pb-2 flex items-center gap-2">
            <Ticket className="text-primary w-6 h-6" />
            Your Upcoming Registered Events
        </h2>
        {upcomingRegisteredEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingRegisteredEvents.map(event => (
              <EventCard key={event.eventId} event={event}>
                <Countdown targetDate={`${event.date}T${event.time}`} />
              </EventCard>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-8 border rounded-lg bg-card">
            <p>You haven't registered for any upcoming events yet.</p>
            <Button asChild variant="link" className="mt-2 text-primary">
              <Link href="/">Explore Events</Link>
            </Button>
          </div>
        )}
      </section>
      
      <section>
        <h2 className="text-2xl font-semibold mb-4 border-b pb-2 flex items-center gap-2">
            <Sparkles className="text-primary w-6 h-6" />
            Recommended For You
        </h2>
        <React.Suspense fallback={<p className="text-muted-foreground">Loading recommendations...</p>}>
         <RecommendedEvents />
        </React.Suspense>
      </section>
    </div>
  );
}
