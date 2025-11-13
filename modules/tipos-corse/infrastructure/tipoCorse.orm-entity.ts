import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tipos_corse')
export class TipoCorseOrmEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'tipo_id' })
  tipo_id!: string;

  @Column({
    type: 'integer',
    unique: true,
    generated: 'increment',
    name: 'tipo_cod',
  })
  tipo_cod: number;

  @Column({ type: 'varchar', length: 255, name: 'tipo_desc' })
  tipo_desc: string;

  @Column({ type: 'varchar', length: 100, nullable: true, name: 'tipo_alias' })
  tipo_alias?: string;
}
