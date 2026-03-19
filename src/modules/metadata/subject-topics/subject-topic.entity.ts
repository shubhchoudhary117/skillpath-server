import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Topic } from "../topics/entities/topic.entity";
import { Subject } from "../subjects/entities/subject.entity";


@Entity({ name: "subject_topics" })
export class SubjectTopic {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Subject, { onDelete: "CASCADE" })
  @JoinColumn({ name: "subject_id" })
  subject!: Subject;

  @ManyToOne(() => Topic, { onDelete: "CASCADE" })
  @JoinColumn({ name: "topic_id" })
  topic!: Topic;
}