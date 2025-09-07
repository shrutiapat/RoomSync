import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Conversation, ConversationType } from './entities/conversation.entity';
import { Message } from './entities/message.entity';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(Conversation)
    private conversationRepository: Repository<Conversation>,
    @InjectRepository(Message)
    private messageRepository: Repository<Message>,
  ) {}

  async createConversation(
    type: ConversationType,
    participants: string[],
    name?: string,
  ): Promise<Conversation> {
    const conversation = this.conversationRepository.create({
      type,
      participants: JSON.stringify(participants),
      name,
    });
    return this.conversationRepository.save(conversation);
  }

  async getConversationsByUser(userId: string): Promise<Conversation[]> {
    return this.conversationRepository.find({
      where: {
        participants: userId as any, // TypeORM array contains
      },
      relations: ['messages'],
      order: { createdAt: 'DESC' },
    });
  }

  async createMessage(
    conversationId: string,
    senderId: string,
    content: string,
  ): Promise<Message> {
    const message = this.messageRepository.create({
      conversationId,
      senderId,
      content,
    });
    return this.messageRepository.save(message);
  }

  async getMessages(conversationId: string): Promise<Message[]> {
    return this.messageRepository.find({
      where: { conversationId },
      order: { createdAt: 'ASC' },
    });
  }
}