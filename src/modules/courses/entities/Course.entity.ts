import { Batch } from "@src/modules/batch/entities/batch.entity";
import { ExamNode } from "@src/modules/exam-node/exam-node.entity";
import { TestSeries } from "@src/modules/test-series/entities/test-series.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from "typeorm";


@Entity()
export class Course {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!:string;

  @Column()
  title!: string;

  @Column({ type: "text", nullable: true })
  description?: string;


  @ManyToOne(() => ExamNode, { eager: true })
  exam!: ExamNode;

  @ManyToOne(() => ExamNode, { nullable: true, eager: true })
  level!: ExamNode;

  @ManyToOne(() => ExamNode, { nullable: true, eager: true })
  mode!: ExamNode;

  @ManyToOne(() => ExamNode, { nullable: true, eager: true })
  subExam!: ExamNode;


  @Column()
  targetYear!: number;

  @Column()
  language!: string;

  @Column({ type: 'varchar', nullable: true })
  thumbnail!: string;

  @Column({ default: true })
  isActive!: boolean;

  // @OneToMany(() => Batch, batch => batch.course)
  // batches!: Relation<Batch[]>;

 
}
