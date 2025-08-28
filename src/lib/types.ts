import type { Timestamp } from 'firebase/firestore';

export interface Event {
  eventId: string;
  title: string;
  description: string;
  category: 'Technical' | 'Cultural' | 'Sports' | 'Workshop' | 'Seminar';
  date: string; // Format: "YYYY-MM-DD"
  time: string; // Format: "HH:MM"
  venue: string;
  posterUrl: string;
  registrationLink: string;
}

export interface User {
  userId: string;
  name: string;
  email: string;
  department: string;
  year: string;
  interests: string[];
  registeredEvents: string[]; // Array of eventIds
}

export interface ChatMessage {
  id?: string;
  text: string;
  user: {
    id: string;
    name: string;
    avatar: string;
  };
  timestamp: Timestamp | Date;
}
