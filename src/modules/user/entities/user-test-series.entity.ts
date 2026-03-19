import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
  Relation,
  JoinColumn,
} from "typeorm";
import { TestSeries } from "../../test-series/entities/test-series.entity";
import User from "./user.entity";
@Entity("user_test_series")
@Index(["user", "testSeries"], { unique: true })
@Index(["user", "testSeries", "isActive"])
export class UserTestSeries {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => User, user => user.testSeries, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "user_id" })
  user!: Relation<User>;

  @ManyToOne(() => TestSeries, series => series.userTestSeries, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "test_series_id" })
  testSeries!: Relation<TestSeries>;

  @CreateDateColumn()
  purchasedAt!: Date;

  @Column({ type: "timestamp" })
  validTill!: Date;

  @Column({ default: true })
  isActive!: boolean;
}