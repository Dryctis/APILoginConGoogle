// src/app.controller.ts

import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  
  @UseGuards(AuthGuard('jwt')) // <-- Usa el guardián de JWT para proteger esta ruta
  @Get('profile')
  getProfile(@Req() req) {
    // Si llegas a esta línea, significa que el token es válido.
    // req.user contiene la información que devolvió el validate() de JwtStrategy.
    return req.user;
  }
}