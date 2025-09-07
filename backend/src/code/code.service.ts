import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CodeSession } from './code-session.entity';

@Injectable()
export class CodeService {
  constructor(
    @InjectRepository(CodeSession)
    private codeSessionRepository: Repository<CodeSession>,
  ) {}

  async getCodeSession(sessionId: string): Promise<CodeSession | null> {
    return this.codeSessionRepository.findOne({ where: { sessionId } });
  }

  async updateCodeSession(
    sessionId: string,
    content: string,
    userId: string,
    language: string,
  ): Promise<CodeSession> {
    let session = await this.getCodeSession(sessionId);
    
    if (!session) {
      session = this.codeSessionRepository.create({
        sessionId,
        content,
        lastEditedBy: userId,
        language,
      });
    } else {
      session.content = content;
      session.lastEditedBy = userId;
      session.language = language;
    }
    
    return this.codeSessionRepository.save(session);
  }
}