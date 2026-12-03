import { Injectable } from '@nestjs/common';
import { timestamp } from 'rxjs';

@Injectable()
export class HealthService {
    check() {
        return {status: 'ok hehe', timestamp: new Date().toISOString}
    }
}
