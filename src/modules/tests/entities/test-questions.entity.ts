import { Test } from "./test.entity";
import { Question } from "@src/modules/questions-bank/entities/questions-bank.entity";
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  Index,
  Relation,
} from "typeorm";

export enum TestQuestionSource {
  MANUAL = "MANUAL",
  AUTO = "AUTO",
  AI = "AI",
}

@Entity("test_questions")
@Index(["test", "order"])
export class TestQuestion {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Test, t => t.testQuestions, { onDelete: "CASCADE" })
  test!: Relation<Test>;

  @ManyToOne(() => Question, { onDelete: "CASCADE" })
  question!: Relation<Question>;

  @Column({ type: "int" })
  marks!: number;

  @Column({
    type: "decimal",
    precision: 5,
    scale: 2,
    default: 0
  })
  negativeMarks!: number;

  @Column({ type: "int" })
  order!: number;


  @Column({ default: true })
  isActive!: boolean;

  @CreateDateColumn()
  createdAt!: Date;
}