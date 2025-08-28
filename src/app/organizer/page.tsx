import { CreateEventForm } from '@/components/organizer/CreateEventForm';
import { FilePlus2 } from 'lucide-react';

export default function OrganizerPage() {
    return (
        <div className="container max-w-3xl py-8">
            <div className="mb-8 text-center">
                <FilePlus2 className="mx-auto h-12 w-12 text-primary mb-4" />
                <h1 className="text-4xl font-bold font-headline">Organizer Hub</h1>
                <p className="text-muted-foreground mt-2">Create and manage your events with ease.</p>
            </div>
            <CreateEventForm />
        </div>
    );
}
