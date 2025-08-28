"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '@/hooks/use-chat';
import { currentUser } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function Message({ msg }: { msg: ChatMessage }) {
    const isCurrentUser = msg.user.id === currentUser.userId;
    const date = msg.timestamp && 'toDate' in msg.timestamp ? msg.timestamp.toDate() : new Date();

    return (
        <div className={cn("flex items-start gap-3 my-4", isCurrentUser && "flex-row-reverse")}>
            <Avatar className="h-8 w-8">
                <AvatarImage src={msg.user.avatar} alt={msg.user.name} />
                <AvatarFallback>{msg.user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className={cn("max-w-xs md:max-w-md lg:max-w-lg", isCurrentUser ? "text-right" : "text-left")}>
                <div className={cn(
                    "px-4 py-2 rounded-xl",
                    isCurrentUser
                        ? "bg-primary text-primary-foreground rounded-br-none"
                        : "bg-muted rounded-bl-none"
                )}>
                    <p className="text-sm">{msg.text}</p>
                </div>
                <p className="text-xs text-muted-foreground mt-1 px-1">
                    {msg.user.name} &bull; {format(date, 'p')}
                </p>
            </div>
        </div>
    );
}

function ChatSkeleton() {
    return (
        <div className="space-y-6 p-4">
            {[...Array(5)].map((_, i) => (
                 <div key={i} className={cn("flex items-start gap-3", i % 2 === 0 ? "" : "flex-row-reverse")}>
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <div className="flex-1 space-y-2">
                        <Skeleton className={cn("h-12 rounded-xl", i % 2 === 0 ? "w-4/5" : "w-3/5 ml-auto")} />
                    </div>
                </div>
            ))}
        </div>
    )
}

export function ChatRoom() {
    const { messages, sendMessage, loading, error } = useChat();
    const [newMessage, setNewMessage] = useState('');
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
        }
    }, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim()) {
            sendMessage(newMessage);
            setNewMessage('');
        }
    };

    return (
        <div className="flex-1 flex flex-col border rounded-lg shadow-sm bg-card overflow-hidden">
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                {loading && <ChatSkeleton />}
                {!loading && messages.map(msg => <Message key={msg.id} msg={msg} />)}
                {error && <p className="text-center text-destructive">{error}</p>}
                {!loading && messages.length === 0 && <p className="text-center text-muted-foreground">No messages yet. Start the conversation!</p>}
            </ScrollArea>
            <div className="border-t p-4 bg-background">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1"
                        autoComplete="off"
                    />
                    <Button type="submit" size="icon" disabled={!newMessage.trim()}>
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </form>
            </div>
        </div>
    );
}
