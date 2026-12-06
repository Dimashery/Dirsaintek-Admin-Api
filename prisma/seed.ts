import 'dotenv/config'
import * as argon2 from 'argon2';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { error } from 'console';


async function main() {
    const connectionString = process.env.DATABASE_URL;
    const email = process.env.SEED_ADMIN_EMAIL;
    const passwd = process.env.SEED_ADMIN_PASSWORD;
    const name = process.env.SEED_ADMIN_NAME ?? 'Administrator';

    if(!connectionString || !email || !passwd){
        throw new Error(
            'DATABASE_URL, SEED_ADMIN_EMAIL, dan SEED_ADMIN_PASSWORD wajib diisi di .env'
        )
    }

    const prisma = new PrismaClient({
        adapter: new PrismaPg({connectionString})
    });

    try {
        const passwordHash = await argon2.hash(passwd);

        await prisma.user.upsert ({
            where: {email},
            update: {},
            create: {name, email, passwordHash, role: 'ADMIN'}
        });
        
        console.log(`Admin siap: ${email}` )
    } finally {
        await prisma.$disconnect();
    }
}

main().catch((err) => {
    console.error('seed gagal:*', err);
    process.exit(1);
})