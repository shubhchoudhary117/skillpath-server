import { Question } from "@src/modules/questions-bank/entities/questions-bank.entity";
import { TestSeries } from "@src/modules/test-series/entities/test-series.entity";
import { Column, Entity, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, Relation } from "typeorm";
import { TestQuestion } from "./test-questions.entity";
import { TestInstructions } from "../TestInstructions/TestInstructions.entity";

@Entity("tests")
export class Test {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  title!: string;


  @Column({ default: 0 })
  totalQuestions!: number;

  @Column()
  totalMarks!: number;

  @Column()
  durationMinutes!: number;

  @Column({ type: "timestamptz" })
  startTime!: Date;

  @Column({ type: "timestamptz" })
  endTime!: Date;

  @Column({ default: false, nullable: false })
  isActive!: boolean;


  @Column({ default: true })
  isLocked!: boolean;

  @Column({ default: 1 })
  maxAttempts!: number;

  @ManyToOne(() => TestSeries, ts => ts.tests, { onDelete: "CASCADE" })
  testSeries!: Relation<TestSeries>;

  @OneToMany(() => TestQuestion, tq => tq.test)
  testQuestions!: Relation<TestQuestion[]>;

  @OneToOne(
    () => TestInstructions,
    instructions => instructions.test,
    { cascade: true }
  )
  instructions!: Relation<TestInstructions>;

}

