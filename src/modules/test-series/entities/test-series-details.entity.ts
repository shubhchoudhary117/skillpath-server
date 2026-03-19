import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";
import { TestSeries } from "./test-series.entity"; 

@Entity("test_series_details")
export class TestSeriesDetails {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  label!: string;

  @Column()
  value!: string;

  @ManyToOne(()=>TestSeries,t=>t.details, { onDelete: "CASCADE" })
  testSeries!:Relation<TestSeries>;

}
