// import { Question } from "@src/modules/questions-bank/entities/questions-bank.entity";
// import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Relation, JoinColumn } from "typeorm";

// @Entity("options")
// export class Option {
//   @PrimaryGeneratedColumn("uuid")
//   id!: string;

//   @Column()
//   text!: string;

//   @Column({ default: false })
//   isCorrect!: boolean;

//   @ManyToOne(() => Question, q => q.options, { onDelete: 'CASCADE' })
//   @JoinColumn({ name: 'question_id' })
//   question!: Relation<Question>
// }
