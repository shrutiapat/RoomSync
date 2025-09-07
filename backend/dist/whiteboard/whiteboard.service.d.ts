import { Repository } from 'typeorm';
import { Whiteboard } from './whiteboard.entity';
export declare class WhiteboardService {
    private whiteboardRepository;
    constructor(whiteboardRepository: Repository<Whiteboard>);
    getWhiteboard(sessionId: string): Promise<Whiteboard | null>;
    updateWhiteboard(sessionId: string, content: any): Promise<Whiteboard>;
}
