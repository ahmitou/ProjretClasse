import { Book } from './/book.entity.js';
import { Member } from './/member.entity.js';
export declare class Loan {
    id: number;
    book: Book;
    member: Member;
    borrowedAt: Date;
    dueDate: Date;
    returnedAt: Date | null;
    penalty: number;
}
