import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { PresenceService } from './presence.service';
export declare class PresenceGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private presenceService;
    constructor(presenceService: PresenceService);
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(client: Socket): Promise<void>;
    handleUserOnline(data: {
        userId: string;
    }, client: Socket): Promise<void>;
}
