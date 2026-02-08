import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Producto } from '../productos/productos.entity';
import { Usuario } from '../usuarios/usuarios.entity';

@Entity('solicitudes')
export class Solicitud {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Producto)
  producto: Producto;

  @ManyToOne(() => Usuario)
  usuarioCreador: Usuario;

  @Column()
  cantidad: number;

  @Column()
  envasado: string;

  @Column({ type: 'date' })
  fechaRequerida: Date;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @Column()
  estado: string;

  @Column({ type: 'text', nullable: true })
  justificacionRechazo: string;

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;
}
