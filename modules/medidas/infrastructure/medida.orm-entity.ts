import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { SesionOrmEntity } from '../../sesiones/infrastructure/sesion.orm-entity';

@Entity('medidas')
export class MedidaOrmEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'medida_id' })
  medida_id!: string;

  @Column({ type: 'integer', name: 'medida_sesion_cod' })
  medida_sesion_cod: number;

  @ManyToOne(() => SesionOrmEntity)
  @JoinColumn({ name: 'medida_sesion_cod', referencedColumnName: 'sesion_cod' })
  sesion: SesionOrmEntity;

  @Column({ type: 'bigint', name: 'medida_timestamp' })
  medida_timestamp: number;

  @Column({ type: 'integer', nullable: true, name: 'medida_valor' })
  medida_valor?: number;

  @Column({ type: 'integer', nullable: true, name: 'medida_sensor1' })
  medida_sensor1?: number;

  @Column({ type: 'integer', nullable: true, name: 'medida_sensor2' })
  medida_sensor2?: number;

  @Column({ type: 'integer', nullable: true, name: 'medida_sensor3' })
  medida_sensor3?: number;
}
