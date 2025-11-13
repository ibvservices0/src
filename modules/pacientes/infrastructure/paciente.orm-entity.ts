import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { HospitalOrmEntity } from '../../hospitales/infrastructure/hospital.orm-entity';

@Entity('pacientes')
export class PacienteOrmEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'paciente_id' })
  paciente_id!: string;

  @Column({
    type: 'integer',
    unique: true,
    generated: 'increment',
    name: 'paciente_cod',
  })
  paciente_cod: number;

  @Column({ type: 'varchar', length: 100, name: 'paciente_alias' })
  paciente_alias: string;

  @Column({
    type: 'varchar',
    length: 80,
    nullable: true,
    name: 'paciente_vd_idu',
  })
  paciente_vd_idu?: string;

  @Column({
    type: 'varchar',
    length: 120,
    nullable: true,
    name: 'paciente_vd_email',
  })
  paciente_vd_email?: string;

  @Column({ type: 'date', nullable: true, name: 'paciente_vd_birthday' })
  paciente_vd_birthday?: Date;

  @Column({
    type: 'varchar',
    length: 80,
    nullable: true,
    name: 'paciente_vd_nombre',
  })
  paciente_vd_nombre?: string;

  @Column({
    type: 'varchar',
    length: 80,
    nullable: true,
    name: 'paciente_vd_apellido1',
  })
  paciente_vd_apellido1?: string;

  @Column({
    type: 'varchar',
    length: 80,
    nullable: true,
    name: 'paciente_vd_apellido2',
  })
  paciente_vd_apellido2?: string;

  @Column({
    type: 'varchar',
    length: 20,
    nullable: true,
    name: 'paciente_vd_genero',
  })
  paciente_vd_genero?: string;

  @Column({ type: 'integer', name: 'paciente_hospital_cod' })
  paciente_hospital_cod: number;

  @ManyToOne(() => HospitalOrmEntity)
  @JoinColumn({
    name: 'paciente_hospital_cod',
    referencedColumnName: 'hospital_cod',
  })
  hospital: HospitalOrmEntity;
}
