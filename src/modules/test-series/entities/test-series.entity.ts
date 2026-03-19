import { Column, Entity, Index, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from "typeorm";
import { Test } from "@src/modules/tests/entities/test.entity";
import { TestSeriesDetails } from "./test-series-details.entity";
import { Course } from "@src/modules/courses/entities/Course.entity";
import { TestSeriesInclude } from "./test-series-includes.entity";
import { TestSeriesFAQs } from "./test-series-faqs.entity";
import { UserTestSeries } from "@src/modules/user/entities/user-test-series.entity";
import { Batch } from "@src/modules/batch/entities/batch.entity";
import { ExamNode } from "@src/modules/exam-node/exam-node.entity";

@Index(['title', 'exam'], { unique: true })
@Entity('test_series')
export class TestSeries {

    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    title!: string;

    @Column({ type: "int" })
    originalPrice!: number;

    @Column({ type: "int" })
    sellingPrice!: number;

    @Column({ type: "int", nullable: true })
    discountPercent!: number;

    @Column({ nullable: true })
    thumbnail!: string;

    @Column({ default: false })
    status!: boolean;

    @Column({ default: false })
    isNew!: boolean;

    @Column()
    validityDays!: number;

    @OneToMany(() => Test, test => test.testSeries, { cascade: true })
    tests!: Relation<Test[]>;

    @ManyToOne(() => ExamNode, exam => exam.testSeries, { nullable: true,onDelete:"CASCADE" })
    exam!: Relation<ExamNode>;

    @ManyToOne(() => Batch, batch => batch.testSeries, { nullable: true })
    batch!: Relation<Batch | null>;

    @OneToMany(() => TestSeriesInclude, include => include.testSeries, { cascade: true })
    includes!: Relation<TestSeriesInclude[]>;

    @OneToMany(() => TestSeriesDetails, det => det.testSeries, { cascade: true })
    details!: Relation<TestSeriesDetails[]>;

    @OneToMany(() => TestSeriesFAQs, faq => faq.testSeries, { cascade: true })
    faqs!: Relation<TestSeriesFAQs[]>;

    @OneToMany(() => UserTestSeries, u => u.testSeries)
    userTestSeries!: Relation<UserTestSeries>


}
