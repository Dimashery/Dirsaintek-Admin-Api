import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { timestamp } from 'rxjs';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class HealthService {
    constructor(private readonly prisma: PrismaService) {}
    
    check() {
        return {status: 'ok hehe', timestamp: new Date().toISOString}
    }

    async checkDatabase(){
        try {
            await this.prisma.$queryRaw`SELECT 1`;
            return({status: 'ok bang', database: 'up'});
        } catch {
            throw new ServiceUnavailableException({status: 'error', database:'down'});
        }
    }
}
