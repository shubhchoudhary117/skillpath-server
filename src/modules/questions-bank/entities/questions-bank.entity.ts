import { Test } from "@src/modules/tests/entities/test.entity";
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    Index,
    OneToMany,
    ManyToMany,
    Relation,
} from "typeorm";
import { Option } from "../options/option.entity";
import { TestQuestion } from "@src/modules/tests/entities/test-questions.entity";

export enum QuestionType {
    MCQ = "MCQ",
    MSQ = "MSQ",
    NUMERIC = "NUMERIC",
    TRUE_FALSE = "TRUE_FALSE",
}

export enum QuestionDifficulty {
    EASY = "EASY",
    MEDIUM = "MEDIUM",
    HARD = "HARD",
}

export enum QuestionStatus {
    DRAFT = "DRAFT",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
}

export enum QuestionSource {
    MANUAL = "MANUAL",
    BULK = "BULK",
    AI = "AI",
}

export enum QuestionLanguage {
    HINDI = "HINDI",
    ENGLISH = "ENGLISH"
}

@Entity({ name: "questions" })
@Index(["subjectId", "topicId"])
export class Question {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "text" })
    questionText!: string;

    @OneToMany(() => Option, o => o.question)
    options!: Option[]

    @Column({ type: "text", nullable: true })
    explanation?: string;

    @Column({
        type: "enum",
        enum: QuestionType,
    })
    type!: QuestionType;

    @Column({ type: "uuid" })
    subjectId!: string;

    @Column({ type: "uuid" })
    topicId!: string;

    @Column({ type: "uuid", nullable: true })
    subjectTopicId?: string;

    @Column({
        type: "enum",
        enum: QuestionDifficulty,
    })
    difficulty!: QuestionDifficulty;

    @Column({ type: "int" })
    marks!: number;

    @Column({
        type: "decimal",
        precision: 5,
        scale: 2,
        nullable: true,
        default: 0
    })
    negativeMarks?: number;

    @Column({ enum: QuestionLanguage, default: QuestionLanguage.ENGLISH })
    language!: QuestionLanguage;

    @Column({
        type: "enum",
        enum: QuestionStatus,
        default: QuestionStatus.DRAFT,
    })
    status!: QuestionStatus;

    @Column({
        type: "enum",
        enum: QuestionSource,
    })
    source!: QuestionSource;

    @Column({ type: "uuid" })
    createdBy!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @Column({ type: "boolean", default: false })
    isDeleted!: boolean;

    @OneToMany(() => TestQuestion, tq => tq.question)
    testQuestions!: Relation<TestQuestion[]>;
}