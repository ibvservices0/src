import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('hospitales')
export class HospitalOrmEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'hospital_id' })
  hospital_id!: string;

  @Column({
    type: 'integer',
    unique: true,
    generated: 'increment',
    name: 'hospital_cod',
  })
  hospital_cod: number;

  @Column({ type: 'varchar', length: 255, name: 'hospital_desc' })
  hospital_desc: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
    name: 'hospital_alias',
  })
  hospital_alias?: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
    name: 'hospital_ciudad',
  })
  hospital_ciudad?: string;
}
