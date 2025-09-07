import { Message } from './message.entity';
export declare enum ConversationType {
    PRIVATE = "private",
    GROUP = "group"
}
export declare class Conversation {
    id: string;
    type: ConversationType;
    name: string;
    participants: string;
    messages: Message[];
    createdAt: Date;
}
