// src/auth/auth.controller.ts

import { Controller, Get, UseGuards, Req, Res } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import type { Response } from 'express'; // 1. Corregimos la importación para 'Response'

@Controller('auth/google')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  @UseGuards(AuthGuard('google'))
  async googleAuth(@Req() req) {}

  @Get('redirect')
  @UseGuards(AuthGuard('google'))
  async googleAuthRedirect(@Req() req, @Res() res: Response) {
    try {
      // 2. Llama al servicio de autenticación y espera el resultado.
      const loginResult = await this.authService.googleLogin(req);

      // 3. Verificamos explícitamente si el resultado no es nulo antes de usarlo.
      if (!loginResult || !loginResult.accessToken) {
        throw new Error('Error al obtener el token de acceso.');
      }
      
      // 4. Redirige al frontend con el token en la URL.
      // Reemplaza 'http://localhost:5173' con la URL de tu frontend.
      res.redirect(`http://localhost:5173/auth/google/callback?token=${loginResult.accessToken}`);

    } catch (error) {
      // 5. En caso de error, redirige al login con un mensaje de error.
      console.error('Error durante la autenticación de Google:', error.message);
      res.redirect('http://localhost:5173/?error=auth_failed');
    }
  }
}
