var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, } from 'typeorm';
import { Book } from './/book.entity.js';
import { Member } from './/member.entity.js';
let Loan = class Loan {
    id;
    book;
    member;
    borrowedAt;
    dueDate;
    returnedAt;
    penalty;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Loan.prototype, "id", void 0);
__decorate([
    ManyToOne(() => Book, { nullable: false }),
    JoinColumn({ name: 'bookId' }),
    __metadata("design:type", Book)
], Loan.prototype, "book", void 0);
__decorate([
    ManyToOne(() => Member, { nullable: false }),
    JoinColumn({ name: 'memberId' }),
    __metadata("design:type", Member)
], Loan.prototype, "member", void 0);
__decorate([
    Column({ type: 'datetime' }),
    __metadata("design:type", Date)
], Loan.prototype, "borrowedAt", void 0);
__decorate([
    Column({ type: 'datetime' }),
    __metadata("design:type", Date)
], Loan.prototype, "dueDate", void 0);
__decorate([
    Column({ type: 'datetime', nullable: true, default: null }),
    __metadata("design:type", Object)
], Loan.prototype, "returnedAt", void 0);
__decorate([
    Column({
        type: 'decimal',
        precision: 6,
        scale: 2,
        default: 0,
    }),
    __metadata("design:type", Number)
], Loan.prototype, "penalty", void 0);
Loan = __decorate([
    Entity('loans')
], Loan);
export { Loan };
//# sourceMappingURL=loan.entity.js.map