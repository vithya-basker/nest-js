import { Entity,PrimaryGeneratedColumn,Column } from "typeorm";


@Entity("product_stock")  //table name
export class ProductStock {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({nullable:false})
  productName: string; //products table name

  @Column({nullable:false})
  variety: string;

  @Column()
  small: number;

  @Column()
  medium: number;

  @Column()
  big: number;

  @Column()
  total: number;
   @Column()
  userId: number; // Logged-in user id save panrathukku.

}