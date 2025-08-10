// src/auth/jwt.strategy.ts

import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET')!,
    });
  }

  async validate(payload: any) {
    if (!payload.email) {
      throw new UnauthorizedException();
    }
    // En un proyecto real, aquí buscarías al usuario en la base de datos
    // y devolverías el objeto de usuario completo.
    return {
      email: payload.email,
      firstName: payload.firstName,
      lastName: payload.lastName,
    };
  }
}