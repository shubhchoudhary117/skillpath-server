interface ExamNodeTree {
  id: string;
  name: string;
  type: string;
  key: string | null;
  value: string | null;
  hasChild: boolean;
  isRoot: boolean;
  isOptional: boolean;
  isMultiSelect: boolean;
  uiType: string | null;
  displayOrder: number;
  icon: string | null;
  title: string | null;
  description: string | null;
  meta: string | null;
  metaData: Record<string, any> | null;
  status: string;
  parentId: string | null;
  children: ExamNodeTree[];
}