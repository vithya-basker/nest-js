import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('farmers')
export class Farmer {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({unique:true})
  mobile: string;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

 @Column({ default: 'user' })
  role: string;
 
}