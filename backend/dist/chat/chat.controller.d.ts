import { ChatService } from './chat.service';
import { ConversationType } from './entities/conversation.entity';
export declare class ChatController {
    private chatService;
    constructor(chatService: ChatService);
    getConversations(req: any): Promise<import("./entities/conversation.entity").Conversation[]>;
    createConversation(body: {
        type: ConversationType;
        participants: string[];
        name?: string;
    }): Promise<import("./entities/conversation.entity").Conversation>;
    getMessages(conversationId: string): Promise<import("./entities/message.entity").Message[]>;
}
