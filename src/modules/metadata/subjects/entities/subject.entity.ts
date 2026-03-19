import { ExamNode } from "@src/modules/exam-node/exam-node.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from "typeorm";
import { Topic } from "../../topics/entities/topic.entity";


@Entity()
export class Subject {

    @PrimaryGeneratedColumn('uuid')
    id!: string

    @Column()
    name!: string

    @Column({ unique: true })
    code!: string

    @Column({ default: true })
    status!: boolean

    @ManyToOne(() => ExamNode, exam => exam.subjects, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'exam_id' })
    exam!: Relation<ExamNode>


    @OneToMany(() => Topic, topic => topic.subject, { onDelete: 'CASCADE' })
    topics!: Relation<Topic>


}