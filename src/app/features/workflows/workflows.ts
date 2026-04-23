import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';

import { RouterLink } from '@angular/router';
import * as WorkflowsActions from './data-access/workflows.actions';
import { WorkflowStatus } from './data-access/workflows.models';
import * as WorkflowsSelectors from './data-access/workflows.selectors';

@Component({
  selector: 'app-workflows',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './workflows.html',
  styleUrl: './workflows.scss',
})
export class Workflows {
  private store = inject(Store);

  loading$ = this.store.select(WorkflowsSelectors.selectWorkflowsLoading);
  search$ = this.store.select(WorkflowsSelectors.selectSearch);
  selectedStatus$ = this.store.select(WorkflowsSelectors.selectSelectedStatus);
  filteredWorkflows$ = this.store.select(
    WorkflowsSelectors.selectFilteredWorkflows
  );
  selectedWorkflow$ = this.store.select(
    WorkflowsSelectors.selectSelectedWorkflow
  );
  selectedWorkflowId$ = this.store.select(
    WorkflowsSelectors.selectSelectedWorkflowId
  );

  constructor() {
    this.store.dispatch(WorkflowsActions.loadWorkflows());
  }

  setSearch(search: string) {
    this.store.dispatch(WorkflowsActions.setSearch({ search }));
  }

  setStatus(status: 'All' | WorkflowStatus) {
    this.store.dispatch(WorkflowsActions.setStatus({ status }));
  }

  selectWorkflow(id: string) {
    this.store.dispatch(WorkflowsActions.selectWorkflow({ id }));
  }
}