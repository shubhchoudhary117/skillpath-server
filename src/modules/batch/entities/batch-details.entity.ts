import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Relation, Unique } from "typeorm";
import { Batch } from "./batch.entity";


@Entity("batch_details")
export class BatchDetail {
  @PrimaryGeneratedColumn("uuid")
  id!: number;

  @Column()
  label!: string;

  @Column()
  value!: string;


  @ManyToOne(() => Batch, (batch: Batch) => batch.details, { onDelete: "CASCADE" })
  batch!: Relation<Batch>;
}
