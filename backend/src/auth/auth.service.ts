import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsuariosService } from '../usuarios/usuarios.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly jwtService: JwtService,
  ) {}

  async login(correo: string, contrasena: string) {
    const usuario = await this.usuariosService.buscarPorCorreo(correo);

    if (!usuario) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    if (!usuario.estado || usuario.bloqueado) {
      throw new ForbiddenException('Usuario bloqueado o inactivo');
    }

    const passwordOk = await bcrypt.compare(
      contrasena,
      usuario.contrasena,
    );

    if (!passwordOk) {
      usuario.intentosFallidos++;

      if (usuario.intentosFallidos >= 5) {
        usuario.bloqueado = true;
      }

      await this.usuariosService.actualizar(usuario.id, {
        intentosFallidos: usuario.intentosFallidos,
        bloqueado: usuario.bloqueado,
      });

      throw new UnauthorizedException('Credenciales inválidas');
    }

    // ✔️ Login correcto
    await this.usuariosService.actualizar(usuario.id, {
      intentosFallidos: 0,
      bloqueado: false,
    });

    const payload = {
      sub: usuario.id,
      rol: usuario.rol,
      nivel: usuario.nivel,
    };

    const token = this.jwtService.sign(payload);

    await this.usuariosService.actualizar(usuario.id, {
      tokenSesion: token,
    });

    return { access_token: token };
  }
}
