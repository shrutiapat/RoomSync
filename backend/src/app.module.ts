import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ChatModule } from './chat/chat.module';
import { WhiteboardModule } from './whiteboard/whiteboard.module';
import { CodeModule } from './code/code.module';
import { PresenceModule } from './presence/presence.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'roomsync.db',
      autoLoadEntities: true,
      synchronize: true, // Only for development
    }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'your-secret-key',
      signOptions: { expiresIn: '24h' },
    }),
    AuthModule,
    UsersModule,
    ChatModule,
    WhiteboardModule,
    CodeModule,
    PresenceModule,
  ],
})
export class AppModule {}