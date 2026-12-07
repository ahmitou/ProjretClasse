import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Book } from './/book.entity.js';
import { Member } from './/member.entity.js';

@Entity('loans')
export class Loan {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Book, { nullable: false })
  @JoinColumn({ name: 'bookId' })
  book: Book;

  @ManyToOne(() => Member, { nullable: false })
  @JoinColumn({ name: 'memberId' })
  member: Member;

  @Column({ type: 'datetime' })
  borrowedAt: Date;

  @Column({ type: 'datetime' })
  dueDate: Date;

  @Column({ type: 'datetime', nullable: true, default: null })
  returnedAt: Date | null;

  @Column({
    type: 'decimal',
    precision: 6,
    scale: 2,
    default: 0,
  })
  penalty: number;
}