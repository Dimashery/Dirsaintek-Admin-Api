import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDTO } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly auth: AuthService){}

    @Post('login')
    @HttpCode(HttpStatus.OK)
    login(@Body() dto: LoginDTO){
        return this.auth.login(dto.email, dto.password);
    }
}
