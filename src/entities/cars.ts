
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Category } from "./categories.js";

@Entity("cars") 
export class Car {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 50 })
  make!: string;

  @Column({ length: 100 })
  model!: string;

  @Column()
  category_id!: number;

  // Relation → Many cars belong to one category
  @ManyToOne(() => Category, (category) => category.cars)
  @JoinColumn({ name: "category_id" }) // 👈 foreign key column
  category!: Category;
}
