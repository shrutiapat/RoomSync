import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn } from 'typeorm';

@Entity('code_sessions')
export class CodeSession {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  sessionId: string;

  @Column()
  language: string;

  @Column('text')
  content: string;

  @Column()
  lastEditedBy: string;

  @UpdateDateColumn()
  lastUpdated: Date;
}