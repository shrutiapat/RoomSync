import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { WhiteboardService } from './whiteboard.service';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:3000',
    credentials: true,
  },
})
export class WhiteboardGateway {
  constructor(private whiteboardService: WhiteboardService) {}

  @SubscribeMessage('joinWhiteboard')
  async handleJoinWhiteboard(
    @MessageBody() data: { sessionId: string },
    @ConnectedSocket() client: Socket,
  ) {
    await client.join(`whiteboard-${data.sessionId}`);
    const whiteboard = await this.whiteboardService.getWhiteboard(data.sessionId);
    client.emit('whiteboardState', whiteboard?.content || {});
  }

  @SubscribeMessage('whiteboardUpdate')
  async handleWhiteboardUpdate(
    @MessageBody() data: { sessionId: string; content: any },
    @ConnectedSocket() client: Socket,
  ) {
    await this.whiteboardService.updateWhiteboard(data.sessionId, data.content);
    client.to(`whiteboard-${data.sessionId}`).emit('whiteboardUpdate', data.content);
  }
}