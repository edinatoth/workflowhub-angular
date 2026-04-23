import { createAction, props } from '@ngrx/store';
import { WorkflowItem, WorkflowStatus } from './workflows.models';

export const loadWorkflows = createAction('[Workflows] Load Workflows');

export const loadWorkflowsSuccess = createAction(
  '[Workflows] Load Workflows Success',
  props<{ items: WorkflowItem[] }>()
);

export const loadWorkflowsFailure = createAction(
  '[Workflows] Load Workflows Failure'
);

export const setSearch = createAction(
  '[Workflows] Set Search',
  props<{ search: string }>()
);

export const setStatus = createAction(
  '[Workflows] Set Status',
  props<{ status: 'All' | WorkflowStatus }>()
);

export const selectWorkflow = createAction(
  '[Workflows] Select Workflow',
  props<{ id: string }>()
);