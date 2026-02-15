import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Project {
  title: string;
  description: string;
  stack: string[];
  link: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly name = 'Fort Polio';

  readonly projects: Project[] = [
    {
      title: 'Design System Kit',
      description: 'A reusable UI kit with themed Angular components and accessibility-first patterns.',
      stack: ['Angular', 'TypeScript', 'Storybook'],
      link: '#'
    },
    {
      title: 'Analytics Dashboard',
      description: 'Live KPI dashboard with responsive charts and role-based access controls.',
      stack: ['Angular', 'RxJS', 'Node.js'],
      link: '#'
    },
    {
      title: 'E-commerce Frontend',
      description: 'Storefront experience with optimized product pages and checkout flow.',
      stack: ['Angular', 'NgRx', 'Stripe'],
      link: '#'
    }
  ];
}
