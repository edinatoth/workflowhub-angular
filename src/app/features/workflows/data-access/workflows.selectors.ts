    import { createFeatureSelector, createSelector } from '@ngrx/store';
import { WorkflowsState } from './workflows.models';
import { workflowsFeatureKey } from './workflows.reducer';

export const selectWorkflowsState =
  createFeatureSelector<WorkflowsState>(workflowsFeatureKey);

export const selectWorkflowItems = createSelector(
  selectWorkflowsState,
  (state) => state.items
);

export const selectWorkflowsLoading = createSelector(
  selectWorkflowsState,
  (state) => state.loading
);

export const selectSearch = createSelector(
  selectWorkflowsState,
  (state) => state.search
);

export const selectSelectedStatus = createSelector(
  selectWorkflowsState,
  (state) => state.selectedStatus
);

export const selectSelectedWorkflowId = createSelector(
  selectWorkflowsState,
  (state) => state.selectedWorkflowId
);

export const selectFilteredWorkflows = createSelector(
  selectWorkflowItems,
  selectSearch,
  selectSelectedStatus,
  (items, search, status) => {
    const query = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.owner.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query);

      const matchesStatus = status === 'All' ? true : item.status === status;

      return matchesSearch && matchesStatus;
    });
  }
);

export const selectSelectedWorkflow = createSelector(
  selectFilteredWorkflows,
  selectSelectedWorkflowId,
  (items, selectedId) =>
    items.find((item) => item.id === selectedId) ?? items[0] ?? null
);