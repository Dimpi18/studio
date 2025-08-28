import { ChatRoom } from '@/components/chat/ChatRoom';
import { MessagesSquare } from 'lucide-react';

export default function ChatPage() {
    return (
        <div className="container mx-auto py-8 px-4 h-[calc(100vh-57px)] flex flex-col">
            <div className="text-center mb-8">
                <MessagesSquare className="mx-auto h-12 w-12 text-primary mb-4" />
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
                    Community Chat
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    Connect with your fellow students in real-time.
                </p>
            </div>
            <ChatRoom />
        </div>
    );
}
