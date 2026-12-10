import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { UsersService } from '../users/users.service.js';


@Injectable()
export class AuthService {
    private readonly dummyHash = argon2.hash('password-tidak-dipakai');

    constructor(
        private readonly users: UsersService,
        private readonly jwt: JwtService,
    ) {}

    async login(email:string, password:string) {
        const user = await this.users.findByEmail(email);

        const hashToCheck = user?.passwordHash ?? (await this.dummyHash);

        const passwordOk = await argon2.verify(hashToCheck, password);

        if(!user || !passwordOk || !user.isActive) {
            throw new UnauthorizedException('Email atau Password Salah')
        }

        const accessToken =  await this.jwt.signAsync({
            sub: user.id,
            role: user.role
        });

        return{
            accessToken,
            user: {id: user.id, name: user.name, email: user.email, role: user.role}
        };
    }
}
