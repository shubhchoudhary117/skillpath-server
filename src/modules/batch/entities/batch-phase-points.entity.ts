import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";
import   { BatchPhase } from "./batch-phase.entity";

@Entity()
export class BatchPhasePoint {
  @PrimaryGeneratedColumn("uuid")
  id!: string;   

   @Column()
  description!: string;


@ManyToOne(() => BatchPhase, (phase:any) => phase.points,{onDelete:"CASCADE"})
phase!: Relation<BatchPhase>;

  
}
