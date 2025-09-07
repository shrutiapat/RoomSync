import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn } from 'typeorm';

@Entity('whiteboards')
export class Whiteboard {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  sessionId: string;

  @Column('text')
  content: string; // JSON string of drawing objects

  @UpdateDateColumn()
  lastUpdated: Date;
}