import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ConversationType } from './entities/conversation.entity';

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Get('conversations')
  async getConversations(@Request() req) {
    return this.chatService.getConversationsByUser(req.user.userId);
  }

  @Post('conversations')
  async createConversation(
    @Body() body: { type: ConversationType; participants: string[]; name?: string },
  ) {
    return this.chatService.createConversation(body.type, body.participants, body.name);
  }

  @Get('conversations/:id/messages')
  async getMessages(@Param('id') conversationId: string) {
    return this.chatService.getMessages(conversationId);
  }
}