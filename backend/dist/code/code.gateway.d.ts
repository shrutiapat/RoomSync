import { Socket } from 'socket.io';
import { CodeService } from './code.service';
export declare class CodeGateway {
    private codeService;
    constructor(codeService: CodeService);
    handleJoinCodeSession(data: {
        sessionId: string;
    }, client: Socket): Promise<void>;
    handleCodeChange(data: {
        sessionId: string;
        content: string;
        userId: string;
        language: string;
    }, client: Socket): Promise<void>;
    handleCursorPosition(data: {
        sessionId: string;
        userId: string;
        position: any;
    }, client: Socket): Promise<void>;
}
