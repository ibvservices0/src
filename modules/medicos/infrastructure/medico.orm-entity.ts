import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { HospitalOrmEntity } from '../../hospitales/infrastructure/hospital.orm-entity';
import { UserOrmEntity } from '../../users/infrastructure/user.orm-entity';

@Entity('medicos')
export class MedicoOrmEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'medico_id' })
  medico_id!: string;

  @Column({
    type: 'integer',
    unique: true,
    generated: 'increment',
    name: 'medico_cod',
  })
  medico_cod: number;

  @Column({ type: 'varchar', length: 100, name: 'medico_alias' })
  medico_alias: string;

  @Column({
    type: 'varchar',
    length: 120,
    nullable: true,
    name: 'medico_email',
  })
  medico_email?: string;

  @Column({
    type: 'varchar',
    length: 80,
    nullable: true,
    name: 'medico_nombre',
  })
  medico_nombre?: string;

  @Column({
    type: 'varchar',
    length: 80,
    nullable: true,
    name: 'medico_apellido1',
  })
  medico_apellido1?: string;

  @Column({
    type: 'varchar',
    length: 80,
    nullable: true,
    name: 'medico_apellido2',
  })
  medico_apellido2?: string;

  @Column({ type: 'integer', name: 'medico_hospital_cod' })
  medico_hospital_cod: number;

  @Column({ type: 'uuid', nullable: true, name: 'user_id' })
  user_id?: string;

  @ManyToOne(() => HospitalOrmEntity)
  @JoinColumn({
    name: 'medico_hospital_cod',
    referencedColumnName: 'hospital_cod',
  })
  hospital: HospitalOrmEntity;

  @OneToOne(() => UserOrmEntity, { eager: true })
  @JoinColumn({
    name: 'user_id',
    referencedColumnName: 'id',
  })
  user?: UserOrmEntity;
}
