import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario } from './usuarios.entity';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly repo: Repository<Usuario>,
  ) {}

  async crear(data: Partial<Usuario>) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.contrasena!, salt)

    const usuario = this.repo.create(data);
    return this.repo.save(usuario);
  }

  async buscarPorCorreo(correo: string) {
    return this.repo.findOne({ where: { correo } });
  }

  async buscarPorId(id: number) {
    const usuario = await this.repo.findOne({ where: { id } });
    if (!usuario) throw new NotFoundException('Usuario no encontrado');
    return usuario;
  }

  async listar() {
    return this.repo.find();
  }

  async actualizar(id: number, data: Partial<Usuario>) {
    if (data.contrasena) {
      const salt = await bcrypt.genSalt(10);
      data.contrasena = await bcrypt.hash(data.contrasena, salt);
    }
    await this.repo.update(id, data);
    return this.buscarPorId(id);
  }

  async eliminar(id: number) {
    const usuario = await this.buscarPorId(id);
    await this.repo.remove(usuario);
    return { mensaje: 'Usuario eliminado' };
  }
}
