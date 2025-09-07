import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { ChatService } from './chat.service';
export declare class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private chatService;
    constructor(chatService: ChatService);
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleJoinRoom(data: {
        conversationId: string;
        userId: string;
    }, client: Socket): Promise<void>;
    handleMessage(data: {
        conversationId: string;
        senderId: string;
        content: string;
    }, client: Socket): Promise<import("./entities/message.entity").Message>;
    handleTyping(data: {
        conversationId: string;
        userId: string;
        isTyping: boolean;
    }, client: Socket): Promise<void>;
}
