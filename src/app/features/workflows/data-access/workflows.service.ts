import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { WorkflowItem } from './workflows.models';

@Injectable({
  providedIn: 'root',
})
export class WorkflowsService {
  getWorkflows(): Observable<WorkflowItem[]> {
    const items: WorkflowItem[] = [
      {
        id: 'WF-1042',
        title: 'API Delay Investigation',
        owner: 'Edina',
        priority: 'High',
        status: 'Open',
        dueDate: '2026-04-28',
        description:
          'Investigating delayed API responses and their impact on multiple user-facing workflows.',
      },
      {
        id: 'WF-1043',
        title: 'UI Refactor Planning',
        owner: 'John',
        priority: 'Medium',
        status: 'In Review',
        dueDate: '2026-05-02',
        description:
          'Preparing refactor plan for reusable components and shared layout improvements.',
      },
      {
        id: 'WF-1044',
        title: 'Permissions Update',
        owner: 'Anna',
        priority: 'Low',
        status: 'Completed',
        dueDate: '2026-04-20',
        description:
          'Updated permission matrix and aligned role-based UI visibility rules.',
      },
      {
        id: 'WF-1045',
        title: 'Release Blocker Analysis',
        owner: 'Peter',
        priority: 'High',
        status: 'Blocked',
        dueDate: '2026-04-30',
        description:
          'Analyzing blocker affecting the next release milestone and cross-team dependencies.',
      },
      {
        id: 'WF-1046',
        title: 'Workflow Audit',
        owner: 'Edina',
        priority: 'Medium',
        status: 'Open',
        dueDate: '2026-05-05',
        description:
          'Reviewing current workflow states and identifying opportunities for simplification.',
      },
    ];

    return of(items).pipe(delay(500));
  }
}