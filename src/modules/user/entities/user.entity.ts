import { ExamNode } from "@src/modules/exam-node/exam-node.entity";
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
  OneToMany,
  Relation,
} from "typeorm";
import { UserTestSeries } from "./user-test-series.entity";
import { User_Status_Enums } from "../enums/user.enums";

export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE",
}


export enum Language {
  English = "English",
  Hindi = "Hindi",
}


@Entity("users")
export default class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ unique: true, length: 10 })
  mobile!: string;

  @Column({ length: 20, nullable: true })
  name!: string;

  @Column({ unique: true, nullable: true })
  email?: string;

  @Column({ nullable: true })
  password?: string;

  @Column({type:"enum",enum:User_Status_Enums,default:User_Status_Enums.ACTIVE})
  status!:User_Status_Enums

  @Column({ nullable: true })
  city?: string;

  @Column({ nullable: true })
  state?: string;

  @Column({ default: "India" })
  country!: string;

  @Column({ type: "enum", enum: Language, nullable: true })
  language?: Language;

  @Column({ type: "enum", enum: Gender, nullable: true })
  gender?: string

  @Column({ default: false })
  is_profile_completed!: boolean;

  @Column({ default: false })
  is_exam_selected!: boolean;

  @ManyToMany(() => ExamNode)
  @JoinTable({ name: "user_exam_nodes" })
  selectedExamNodes!: Relation<ExamNode[]>;

  @OneToMany(() => UserTestSeries, (userTestSeries) => userTestSeries.user)
  testSeries!: Relation<UserTestSeries[]>;

  // FILTERS (not entities)
  @Column({ nullable: true })
  currentClass?: string;

  @CreateDateColumn()
  created_at!: Date;

  @Column({ type: "timestamp", nullable: true })
  forceLogoutAt?: Date;


  @UpdateDateColumn()
  updated_at!: Date;
}
