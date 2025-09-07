import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { CodeService } from './code.service';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:3000',
    credentials: true,
  },
})
export class CodeGateway {
  constructor(private codeService: CodeService) {}

  @SubscribeMessage('joinCodeSession')
  async handleJoinCodeSession(
    @MessageBody() data: { sessionId: string },
    @ConnectedSocket() client: Socket,
  ) {
    await client.join(`code-${data.sessionId}`);
    const session = await this.codeService.getCodeSession(data.sessionId);
    client.emit('codeSessionState', session);
  }

  @SubscribeMessage('codeChange')
  async handleCodeChange(
    @MessageBody() data: { sessionId: string; content: string; userId: string; language: string },
    @ConnectedSocket() client: Socket,
  ) {
    await this.codeService.updateCodeSession(
      data.sessionId,
      data.content,
      data.userId,
      data.language,
    );
    client.to(`code-${data.sessionId}`).emit('codeChange', {
      content: data.content,
      userId: data.userId,
    });
  }

  @SubscribeMessage('cursorPosition')
  async handleCursorPosition(
    @MessageBody() data: { sessionId: string; userId: string; position: any },
    @ConnectedSocket() client: Socket,
  ) {
    client.to(`code-${data.sessionId}`).emit('cursorPosition', {
      userId: data.userId,
      position: data.position,
    });
  }
}