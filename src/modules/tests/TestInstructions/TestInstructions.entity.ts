
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToOne,
    JoinColumn,
    CreateDateColumn,
    UpdateDateColumn,
    Relation,
} from "typeorm";
import { Test } from "../entities/test.entity";

@Entity("test_instructions")
export class TestInstructions {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @OneToOne(() => Test, test => test.instructions, {
        onDelete: "CASCADE",
    })
    @JoinColumn({ name: "test_id" })
    test!: Relation<Test>;


    @Column("text")
    generalInstructionsEn!: string;

    @Column("text", { nullable: true })
    generalInstructionsHi!: string;


    @Column("text", { nullable: true })
    testInstructionsEn!: string;

    @Column("text", { nullable: true })
    testInstructionsHi!: string;


    @Column("text", { nullable: true })
    syllabusEn!: string;

    @Column("text", { nullable: true })
    syllabusHi!: string;


    @Column({ default: false })
    isScientificCalculatorEnabled!: boolean;

    @Column({ default: false })
    enableBasicCalculator!: boolean;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}