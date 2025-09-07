import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Whiteboard } from './whiteboard.entity';

@Injectable()
export class WhiteboardService {
  constructor(
    @InjectRepository(Whiteboard)
    private whiteboardRepository: Repository<Whiteboard>,
  ) {}

  async getWhiteboard(sessionId: string): Promise<Whiteboard | null> {
    return this.whiteboardRepository.findOne({ where: { sessionId } });
  }

  async updateWhiteboard(sessionId: string, content: any): Promise<Whiteboard> {
    let whiteboard = await this.getWhiteboard(sessionId);
    
    if (!whiteboard) {
      whiteboard = this.whiteboardRepository.create({ sessionId, content });
    } else {
      whiteboard.content = content;
    }
    
    return this.whiteboardRepository.save(whiteboard);
  }
}