import { Repository } from 'typeorm';
import { CodeSession } from './code-session.entity';
export declare class CodeService {
    private codeSessionRepository;
    constructor(codeSessionRepository: Repository<CodeSession>);
    getCodeSession(sessionId: string): Promise<CodeSession | null>;
    updateCodeSession(sessionId: string, content: string, userId: string, language: string): Promise<CodeSession>;
}
