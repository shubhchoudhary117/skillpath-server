import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";
import  { Batch } from "./batch.entity";



@Entity("batch_faqs")
export class BatchFAQ {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  question!: string;

  @Column('text')
  answer!: string;

  // batch-faqs.entity.ts
  @ManyToOne(() => Batch, (batch: any) => batch.faqs,{onDelete:"CASCADE"})
  batch!: Relation<Batch>;

}
