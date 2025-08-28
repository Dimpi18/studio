"use client";

import { useState } from 'react';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, addDoc, serverTimestamp, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { currentUser } from '@/lib/data';
import type { ChatMessage } from '@/lib/types';

const MESSAGES_COLLECTION = 'messages';

export function useChat() {
    const [messagesCollection, loading, error] = useCollection(
        query(collection(db, MESSAGES_COLLECTION), orderBy('timestamp', 'asc'), limit(50))
    );

    const messages = messagesCollection?.docs.map(doc => ({ id: doc.id, ...doc.data() } as ChatMessage)) || [];
    
    const sendMessage = async (text: string) => {
        if (!text.trim()) return;

        try {
            await addDoc(collection(db, MESSAGES_COLLECTION), {
                text,
                user: {
                    id: currentUser.userId,
                    name: currentUser.name,
                    avatar: `https://api.dicebear.com/8.x/pixel-art/svg?seed=${currentUser.userId}`
                },
                timestamp: serverTimestamp(),
            });
        } catch (e) {
            console.error("Error sending message: ", e);
            // Optionally, set an error state to show in the UI
        }
    };

    return {
        messages,
        sendMessage,
        loading,
        error: error?.message,
    };
}
