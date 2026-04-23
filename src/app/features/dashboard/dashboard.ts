import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})

export class Dashboard {
  stats = [
    { label: 'Open Cases', value: '128' },
    { label: 'Completed', value: '43' },
    { label: 'Overdue', value: '12' },
    { label: 'Team Users', value: '7' },
  ];

  activities = [
    'Case #1042 updated',
    'New workflow assigned',
    'Dashboard filter improved',
    'User role changed',
  ];

  cases = [
    { id: '1042', title: 'API Delay', status: 'Open', priority: 'High', owner: 'Edina' },
    { id: '1043', title: 'UI Refactor', status: 'In Review', priority: 'Medium', owner: 'John' },
    { id: '1044', title: 'Login Issue', status: 'Closed', priority: 'High', owner: 'Anna' },
    { id: '1045', title: 'Workflow Update', status: 'Open', priority: 'Low', owner: 'Peter' },
  ];
}