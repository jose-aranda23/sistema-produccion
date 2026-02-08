import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Usuario } from '../usuarios/usuarios.entity';
import { Solicitud } from '../solicitudes/solicitudes.entity';

@Entity('auditoria')
export class Auditoria {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Solicitud)
  solicitud: Solicitud;

  @ManyToOne(() => Usuario)
  usuario: Usuario;

  @Column()
  accion: string;

  @Column({ nullable: true })
  estadoAnterior: string;

  @Column({ nullable: true })
  estadoNuevo: string;

  @Column({ type: 'text', nullable: true })
  detalle: string;

  @CreateDateColumn()
  fecha: Date;
}
