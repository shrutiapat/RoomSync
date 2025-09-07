import { Conversation } from './conversation.entity';
export declare class Message {
    id: string;
    conversationId: string;
    senderId: string;
    content: string;
    readBy: string;
    conversation: Conversation;
    createdAt: Date;
}
