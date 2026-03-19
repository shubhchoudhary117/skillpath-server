import { ExamNode } from "@src/modules/exam-node/exam-node.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";
import { Subject } from "../../subjects/entities/subject.entity";


@Entity()
export class Topic {

    @PrimaryGeneratedColumn('uuid')
    id!: string

    @Column()
    name!: string

    @Column({ unique: true })
    code!: string

    @Column({ default: true })
    status!: boolean

    @ManyToOne(() => Subject, sub => sub.topics, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'subject_id' })
    subject!: Relation<Subject>
}