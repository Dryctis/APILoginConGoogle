// src/auth/auth.service.ts

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  // Lista de correos electrónicos autorizados (nuestra "base de datos" simulada)
  private readonly allowedEmails = ['aracancojl@miumg.edu.gt'];

  constructor(private jwtService: JwtService) {}

  async googleLogin(req) {
    if (!req.user) {
      return null;
    }

    // 1. Obtener el correo electrónico del usuario desde el objeto de Passport.
    const userEmail = req.user.email;

    // 2. Verificar si el correo electrónico existe en nuestra lista de personal.
    if (!this.allowedEmails.includes(userEmail)) {
      // Si no está autorizado, lanza una excepción.
      throw new UnauthorizedException('El correo no pertenece al personal autorizado.');
    }

    // 3. Si el usuario está autorizado, crea el payload y el token JWT.
    const payload = {
      email: userEmail,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
    };

    return {
      accessToken: this.jwtService.sign(payload),
    };
  }
}