import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";
import { TestSeries } from "./test-series.entity";


@Entity("test_series_includes")
export class TestSeriesInclude {
  @PrimaryGeneratedColumn("uuid")
  id!: number;


  @Column()
  title!: string;

  @ManyToOne(() => TestSeries, testSeries => testSeries.includes, { onDelete: "CASCADE" })
  testSeries!: Relation<TestSeries>;

}
