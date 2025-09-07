import { UsersService } from '../users/users.service';
export declare class PresenceService {
    private usersService;
    private connectedUsers;
    userConnected(socketId: string, userId: string): Promise<void>;
    userDisconnected(socketId: string): Promise<void>;
    getConnectedUsers(): string[];
    constructor(usersService: UsersService);
}
