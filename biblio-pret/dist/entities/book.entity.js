var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, } from 'typeorm';
let Book = class Book {
    id;
    title;
    author;
    isbn;
    totalCopies;
    availableCopies;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Book.prototype, "id", void 0);
__decorate([
    Column({ length: 150 }),
    __metadata("design:type", String)
], Book.prototype, "title", void 0);
__decorate([
    Column({ length: 100 }),
    __metadata("design:type", String)
], Book.prototype, "author", void 0);
__decorate([
    Column({ length: 13, unique: true }),
    __metadata("design:type", String)
], Book.prototype, "isbn", void 0);
__decorate([
    Column({ type: 'int' }),
    __metadata("design:type", Number)
], Book.prototype, "totalCopies", void 0);
__decorate([
    Column({ type: 'int' }),
    __metadata("design:type", Number)
], Book.prototype, "availableCopies", void 0);
Book = __decorate([
    Entity('books')
], Book);
export { Book };
//# sourceMappingURL=book.entity.js.map