import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'CLAVE_SUPER_SECRETA_CAMBIAR',
    });
  }

  async validate(payload: any) {
    return {
      userId: payload.sub,
      rol: payload.rol,
      nivel: payload.nivel,
    };
  }
}
