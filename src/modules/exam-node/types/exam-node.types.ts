import { ExamNodeCategory, ExamNodeType } from "../enums/ExamNodeType.enum";
import { ExamNode } from "../exam-node.entity";

export interface ExamNodeTree {
  id: string;
  name: string;
  type: ExamNodeType;
  key?: string | null;
  value?: string | null;
  hasChild: boolean;
  isRoot: boolean;
  isOptional: boolean;
  isMultiSelect: boolean;
  uiType?: string | null;
  displayOrder: number;
  icon?: string | null;
  title?: string | null;
  description?: string | null;
  meta?: string | null;
  metaData?: Record<string, any> | null;
  status: 'ACTIVE' | 'INACTIVE';
  parentId?: string | null;
  children: ExamNodeTree[];
  category:ExamNodeCategory
}

export interface GetSubExamsResponse {
    children: ExamNode[];
    parentExam: ExamNode | null;
}
