import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { HospitalOrmEntity } from '../../hospitales/infrastructure/hospital.orm-entity';
import { TipoCorseOrmEntity } from '../../tipos-corse/infrastructure/tipoCorse.orm-entity';

@Entity('corses')
export class CorseOrmEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'corse_id' })
  corse_id!: string;

  @Column({
    type: 'integer',
    unique: true,
    generated: 'increment',
    name: 'corse_cod',
  })
  corse_cod: number;

  @Column({ type: 'varchar', length: 100, name: 'corse_alias' })
  corse_alias: string;

  @Column({ type: 'integer', name: 'corse_hospital_cod' })
  corse_hospital_cod: number;

  @Column({ type: 'integer', name: 'corse_tipo_cod' })
  corse_tipo_cod: number;

  @ManyToOne(() => HospitalOrmEntity)
  @JoinColumn({
    name: 'corse_hospital_cod',
    referencedColumnName: 'hospital_cod',
  })
  hospital: HospitalOrmEntity;

  @ManyToOne(() => TipoCorseOrmEntity)
  @JoinColumn({ name: 'corse_tipo_cod', referencedColumnName: 'tipo_cod' })
  tipo: TipoCorseOrmEntity;
}
