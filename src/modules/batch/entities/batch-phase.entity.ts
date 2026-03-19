import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from "typeorm";
import  { BatchPhasePoint } from "./batch-phase-points.entity";
import  { Batch } from "./batch.entity";


@Entity()
export class BatchPhase {
  @PrimaryGeneratedColumn("uuid")
  id!: number;

  @Column()
  title!: string;     

  @Column()
  startDate!: Date;

  @Column()
  endDate!: Date;


  @ManyToOne(() => Batch, (batch:any) => batch.phases)
  batch!:Relation<Batch>;

  @OneToMany(() => BatchPhasePoint, (p:BatchPhasePoint) => p.phase)
  points!: Relation<BatchPhasePoint[]>;

}
