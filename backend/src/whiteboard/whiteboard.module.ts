import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Whiteboard } from './whiteboard.entity';
import { WhiteboardGateway } from './whiteboard.gateway';
import { WhiteboardService } from './whiteboard.service';

@Module({
  imports: [TypeOrmModule.forFeature([Whiteboard])],
  providers: [WhiteboardGateway, WhiteboardService],
})
export class WhiteboardModule {}