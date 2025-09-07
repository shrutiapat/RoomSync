import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { UserStatus } from '../users/user.entity';

@Injectable()
export class PresenceService {
  private connectedUsers = new Map<string, string>(); // socketId -> userId

  async userConnected(socketId: string, userId: string): Promise<void> {
    this.connectedUsers.set(socketId, userId);
    await this.usersService.updateStatus(userId, UserStatus.ONLINE);
  }

  async userDisconnected(socketId: string): Promise<void> {
    const userId = this.connectedUsers.get(socketId);
    if (userId) {
      this.connectedUsers.delete(socketId);
      await this.usersService.updateStatus(userId, UserStatus.OFFLINE);
    }
  }

  getConnectedUsers(): string[] {
    return Array.from(this.connectedUsers.values());
  }

  constructor(private usersService: UsersService) {}
}