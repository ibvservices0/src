import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { PacienteOrmEntity } from '../../pacientes/infrastructure/paciente.orm-entity';
import { CorseOrmEntity } from '../../corses/infrastructure/corse.orm-entity';

@Entity('sesiones')
export class SesionOrmEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'sesion_id' })
  sesion_id!: string;

  @Column({
    type: 'integer',
    unique: true,
    generated: 'increment',
    name: 'sesion_cod',
  })
  sesion_cod: number;

  @Column({ type: 'varchar', length: 120, name: 'sesion_alias' })
  sesion_alias: string;

  @Column({ type: 'bigint', name: 'sesion_timestamp' })
  sesion_timestamp: number;

  @Column({ type: 'integer', name: 'sesion_paciente_cod' })
  sesion_paciente_cod: number;

  @Column({ type: 'integer', name: 'sesion_corse_cod' })
  sesion_corse_cod: number;

  @ManyToOne(() => PacienteOrmEntity)
  @JoinColumn({
    name: 'sesion_paciente_cod',
    referencedColumnName: 'paciente_cod',
  })
  paciente: PacienteOrmEntity;

  @ManyToOne(() => CorseOrmEntity)
  @JoinColumn({ name: 'sesion_corse_cod', referencedColumnName: 'corse_cod' })
  corse: CorseOrmEntity;
}
