import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Book } from './entities/book.entity.js';
import { Member } from './entities/member.entity.js';
import { Loan } from './entities/loan.entity.js';
export default new DataSource({
    type: 'mysql',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [Book, Member, Loan],
    migrations: ['src/migrations/*.ts'],
    synchronize: false,
});
//# sourceMappingURL=data-source.js.map