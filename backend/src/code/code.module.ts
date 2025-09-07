import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CodeSession } from './code-session.entity';
import { CodeGateway } from './code.gateway';
import { CodeService } from './code.service';

@Module({
  imports: [TypeOrmModule.forFeature([CodeSession])],
  providers: [CodeGateway, CodeService],
})
export class CodeModule {}