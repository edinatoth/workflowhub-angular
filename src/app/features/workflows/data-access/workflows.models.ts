export type WorkflowStatus = 'Open' | 'In Review' | 'Blocked' | 'Completed';

export interface WorkflowItem {
  id: string;
  title: string;
  owner: string;
  priority: 'Low' | 'Medium' | 'High';
  status: WorkflowStatus;
  dueDate: string;
  description: string;
}

export interface WorkflowsState {
  items: WorkflowItem[];
  loading: boolean;
  selectedWorkflowId: string | null;
  search: string;
  selectedStatus: 'All' | WorkflowStatus;
}