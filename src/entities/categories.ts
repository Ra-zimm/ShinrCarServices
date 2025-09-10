// src/entities/Category.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Car } from "./cars.js";

@Entity("categories") // 👈 existing table name
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  name!: string;

  // Relation → One category has many cars
  @OneToMany(() => Car, (car) => car.category)
  cars!: Car[];
}
