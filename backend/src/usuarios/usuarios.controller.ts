import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { Usuario } from './usuarios.entity';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly service: UsuariosService) {}

  @Post()
  crear(@Body() data: Partial<Usuario>) {
    return this.service.crear(data);
  }

  @Get()
  listar() {
    return this.service.listar();
  }

  @Get(':id')
  buscar(@Param('id') id: number) {
    return this.service.buscarPorId(Number(id));
  }

  @Put(':id')
  actualizar(@Param('id') id: number, @Body() data: Partial<Usuario>) {
    return this.service.actualizar(Number(id), data);
  }

  @Delete(':id')
  eliminar(@Param('id') id: number) {
    return this.service.eliminar(Number(id));
  }
}
