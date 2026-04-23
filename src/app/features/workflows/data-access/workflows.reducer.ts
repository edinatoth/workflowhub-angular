import { createReducer, on } from '@ngrx/store';
import { WorkflowsState } from './workflows.models';
import * as WorkflowsActions from './workflows.actions';

export const workflowsFeatureKey = 'workflows';

export const initialState: WorkflowsState = {
  items: [],
  loading: false,
  selectedWorkflowId: null,
  search: '',
  selectedStatus: 'All',
};

export const workflowsReducer = createReducer(
  initialState,

  on(WorkflowsActions.loadWorkflows, (state) => ({
    ...state,
    loading: true,
  })),

  on(WorkflowsActions.loadWorkflowsSuccess, (state, { items }) => ({
    ...state,
    items,
    loading: false,
    selectedWorkflowId: items[0]?.id ?? null,
  })),

  on(WorkflowsActions.loadWorkflowsFailure, (state) => ({
    ...state,
    loading: false,
  })),

  on(WorkflowsActions.setSearch, (state, { search }) => ({
    ...state,
    search,
  })),

  on(WorkflowsActions.setStatus, (state, { status }) => ({
    ...state,
    selectedStatus: status,
  })),

  on(WorkflowsActions.selectWorkflow, (state, { id }) => ({
    ...state,
    selectedWorkflowId: id,
  }))
);