import { Repository } from 'typeorm';
import { Conversation, ConversationType } from './entities/conversation.entity';
import { Message } from './entities/message.entity';
export declare class ChatService {
    private conversationRepository;
    private messageRepository;
    constructor(conversationRepository: Repository<Conversation>, messageRepository: Repository<Message>);
    createConversation(type: ConversationType, participants: string[], name?: string): Promise<Conversation>;
    getConversationsByUser(userId: string): Promise<Conversation[]>;
    createMessage(conversationId: string, senderId: string, content: string): Promise<Message>;
    getMessages(conversationId: string): Promise<Message[]>;
}
