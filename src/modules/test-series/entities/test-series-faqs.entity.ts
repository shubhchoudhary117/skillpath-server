import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";
import { TestSeries } from "./test-series.entity";


@Entity("test_series_faqs")
export class TestSeriesFAQs {

    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    question!: string;

    @Column()
    answer!: string;

    @ManyToOne(() => TestSeries, ts => ts.faqs, { onDelete: "CASCADE" })
    testSeries!: Relation<TestSeries>;
}