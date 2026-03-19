import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation, Unique } from "typeorm";
import { Course } from "../../courses/entities/Course.entity";
import { BatchInclude } from "./batch-includes.entity";
import { BatchPhase } from "./batch-phase.entity";
import { BatchFAQ } from "./batch-faqs.entity";
import { BatchDetail } from "./batch-details.entity";
import { ExamNodeValue } from "@src/modules/exam-node/enums/ExamNodeType.enum";
import { ExamNode } from "@src/modules/exam-node/exam-node.entity";
import { Language } from "@src/modules/user/entities/user.entity";
import { BatchFeatures } from "./batch-features.entity";
import { TestSeries } from "@src/modules/test-series/entities/test-series.entity";

@Entity()
@Unique(["name", "validityDate"])
export class Batch {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  name!: string;

  @Column()
  title!: string;

  @Column()
  description!: string;


  @Column()
  targetYear?: number;

  @Column({ type: "timestamp", nullable: true })
  startDate!: Date | null;

  @Column({ type: "timestamp", nullable: true })
  endDate!: Date | null;

  @Column({ type: "timestamp", nullable: true })
  validityDate!: Date | null;

  @Column({ default: false })
  status!: boolean;

  @Column({ nullable: true })
  thumbnail?: string;

  @Column({ type: "int" })
  originalPrice!: number;

  @Column({ type: "int" })
  sellingPrice!: number;

  @Column({ type: "int", nullable: true })
  discountPercent!: number;

  @ManyToOne(() => ExamNode, { nullable: false,onDelete:"CASCADE" })
  exam!: Relation<ExamNode>;

  @OneToMany(() => TestSeries, ts => ts.batch)
  testSeries!: Relation<TestSeries[]>;

  @OneToMany(() => BatchInclude, i => i.batch, { cascade: true })
  includes!: Relation<BatchInclude>[];


  @OneToMany(() => BatchPhase, p => p.batch, { cascade: true })
  phases!: Relation<BatchPhase[]>;


  @OneToMany(() => BatchFAQ, f => f.batch, { cascade: true })
  faqs!: Relation<BatchFAQ[]>;

  @Column({ type: "enum", enum: Language })
  language!: Language


  @OneToMany(() => BatchDetail, d => d.batch, { cascade: true })
  details!: Relation<BatchDetail[]>;

  @OneToMany(() => BatchFeatures, f => f.batch, { cascade: true })
  features!: Relation<BatchFeatures[]>
}
