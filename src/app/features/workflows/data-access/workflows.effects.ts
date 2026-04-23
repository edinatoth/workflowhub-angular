import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import * as WorkflowsActions from './workflows.actions';
import { WorkflowsService } from './workflows.service';

@Injectable()
export class WorkflowsEffects {
  private actions$ = inject(Actions);
  private workflowsService = inject(WorkflowsService);

  loadWorkflows$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WorkflowsActions.loadWorkflows),
      switchMap(() =>
        this.workflowsService.getWorkflows().pipe(
          map((items) => WorkflowsActions.loadWorkflowsSuccess({ items })),
          catchError(() => of(WorkflowsActions.loadWorkflowsFailure()))
        )
      )
    )
  );
}