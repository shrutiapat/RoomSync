import { Socket } from 'socket.io';
import { WhiteboardService } from './whiteboard.service';
export declare class WhiteboardGateway {
    private whiteboardService;
    constructor(whiteboardService: WhiteboardService);
    handleJoinWhiteboard(data: {
        sessionId: string;
    }, client: Socket): Promise<void>;
    handleWhiteboardUpdate(data: {
        sessionId: string;
        content: any;
    }, client: Socket): Promise<void>;
}
