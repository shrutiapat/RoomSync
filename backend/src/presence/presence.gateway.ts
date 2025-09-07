import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';
import { PresenceService } from './presence.service';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:3000',
    credentials: true,
  },
})
export class PresenceGateway implements OnGatewayConnection, OnGatewayDisconnect {
  constructor(private presenceService: PresenceService) {}

  async handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  async handleDisconnect(client: Socket) {
    await this.presenceService.userDisconnected(client.id);
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('userOnline')
  async handleUserOnline(
    @MessageBody() data: { userId: string },
    @ConnectedSocket() client: Socket,
  ) {
    await this.presenceService.userConnected(client.id, data.userId);
    client.broadcast.emit('userStatusChanged', {
      userId: data.userId,
      status: 'online',
    });
  }
}