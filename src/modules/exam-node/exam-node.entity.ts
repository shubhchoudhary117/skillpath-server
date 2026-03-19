import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Tree,
  TreeChildren,
  TreeParent,
  OneToMany,
  Relation,
  DeleteDateColumn,
} from 'typeorm';
import {
  ExamNodeCategory,
  ExamNodeKey,
  ExamNodeType,
  ExamNodeUIType,
  ExamNodeValue,
} from './enums/ExamNodeType.enum';
import { TestSeries } from '../test-series/entities/test-series.entity';
import { Subject } from '../metadata/subjects/entities/subject.entity';

@Entity('exam_nodes')
@Tree('closure-table')
export class ExamNode {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ type: 'enum', enum: ExamNodeType })
  type!: ExamNodeType;

  @Column({ type: 'enum', enum: ExamNodeKey, nullable: true })
  key!: ExamNodeKey | null;

  @Column({ type: 'enum', enum: ExamNodeValue, nullable: true })
  value!: ExamNodeValue | null;

  @Column({ name: 'has_child', default: false })
  hasChild!: boolean;

  @Column({ name: 'is_root', default: false })
  isRoot!: boolean;

  @Column({ name: 'is_optional', default: false })
  isOptional!: boolean;

  @Column({ name: 'is_multi_select', default: false })
  isMultiSelect!: boolean;

  @Column({ name: 'ui_type', type: 'enum', enum: ExamNodeUIType, nullable: true })
  uiType!: ExamNodeUIType | null;

  @Column({ name: 'display_orderz', type: 'int', default: 0 })
  displayOrder!: number;

  @Column({ type: 'varchar', nullable: true })
  icon!: string | null;

  @Column({ type: 'varchar', nullable: true })
  title!: string | null;

  @Column({ type: 'varchar', nullable: true })
  description!: string | null;

  @Column({ type: 'varchar', nullable: true })
  meta!: string | null;

  @Column({ name: 'meta_data', type: 'jsonb', nullable: true })
  metaData!: Record<string, any> | null;

  @Column({ default: 'ACTIVE' })
  status!: 'ACTIVE' | 'INACTIVE';


  @TreeParent({onDelete:"CASCADE"})
  parent!: ExamNode | null;

  @TreeChildren()
  children!: ExamNode[];

  @OneToMany(() => TestSeries, (t) => t.exam, { cascade: true })
  testSeries!: TestSeries[];


  @Column({ type: 'enum', enum: ExamNodeCategory, default: ExamNodeCategory.ALL_EXAM })
  category!: ExamNodeCategory;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @OneToMany(() => Subject, s => s.exam, { cascade: true })
  subjects!: Relation<Subject[]>

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt?: Date;
}
