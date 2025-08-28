"use client";

import { useState, useMemo } from 'react';
import type { Event } from '@/lib/types';
import { EventCard } from '@/components/events/EventCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, Search, X, Filter } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { AnimatePresence, motion } from 'framer-motion';

export function EventListings({ events }: { events: Event[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [date, setDate] = useState<Date | undefined>();

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const searchLower = searchTerm.toLowerCase();
      const matchSearch = 
        event.title.toLowerCase().includes(searchLower) || 
        event.description.toLowerCase().includes(searchLower);
      
      const matchCategory = category === 'all' || event.category === category;
      
      const matchDate = !date || new Date(event.date).toDateString() === date.toDateString();

      return matchSearch && matchCategory && matchDate;
    });
  }, [events, searchTerm, category, date]);

  const clearFilters = () => {
    setSearchTerm('');
    setCategory('all');
    setDate(undefined);
  };
  
  const categories = ['all', ...Array.from(new Set(events.map(e => e.category)))];

  return (
    <div>
      <div className="mb-8 rounded-lg border bg-card p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 items-end">
          <div className="lg:col-span-2">
            <label htmlFor="search" className="text-sm font-medium">Search Events</label>
            <div className="relative mt-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Search by title or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div>
            <label htmlFor="category" className="text-sm font-medium">Category</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category" className="mt-1">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat} className="capitalize">{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor="date" className="text-sm font-medium">Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button id="date" variant="outline" className="w-full justify-start text-left font-normal mt-1">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, 'PPP') : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
              </PopoverContent>
            </Popover>
          </div>
        </div>
         {(searchTerm || category !== 'all' || date) && (
            <Button variant="ghost" onClick={clearFilters} className="mt-4 text-sm text-muted-foreground">
              <X className="mr-2 h-4 w-4" /> Clear Filters
            </Button>
         )}
      </div>

      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event, i) => (
                <EventCard key={event.eventId} event={event} />
            ))}
        </div>
      ) : (
        <div className="py-16 text-center text-muted-foreground">
            <Filter className="mx-auto h-12 w-12 mb-4" />
          <h3 className="text-xl font-semibold">No Events Found</h3>
          <p>Try adjusting your filters or check back later!</p>
        </div>
      )}
    </div>
  );
}
