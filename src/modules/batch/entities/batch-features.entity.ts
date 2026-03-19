import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";
import { Batch } from "./batch.entity";


@Entity("batch_features")
export class BatchFeatures {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    title!: string

    @Column({ nullable: true })
    icon!: string

    @Column({ nullable: true })
    description!: string

    @Column({ default: true })
    isActive!: boolean;

    @Column({ type: "int", default: 0 })
    order!: number;


    @ManyToOne(() => Batch, b => b.features, { onDelete: "CASCADE" })
    batch!: Relation<Batch>

}