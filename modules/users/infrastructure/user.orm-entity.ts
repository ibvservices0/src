import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class UserOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column('simple-array')
  roles: string[];

  @Column({ nullable: true, type: 'text', default: null })
  refreshToken: string | null;

  @Column({ nullable: true })
  twoFaSecret?: string;

  @Column({ default: false })
  isTwoFaEnabled: boolean;
}
