import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";
import  { Batch } from "./batch.entity";
import { Exclude } from "class-transformer";



@Entity("batch_includes")
export class BatchInclude {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  title!: string;

  @ManyToOne(() => Batch, batch => batch.includes,{onDelete:"CASCADE"})
  @Exclude()
  batch!: Relation<Batch>;
}

