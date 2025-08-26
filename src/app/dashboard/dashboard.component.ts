import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  stats = [
    { title: 'Total Students', value: '1,234', icon: '👥', bgColor: 'bg-blue-100', textColor: 'text-blue-600' },
    { title: 'Total Teachers', value: '89', icon: '👨‍🏫', bgColor: 'bg-green-100', textColor: 'text-green-600' },
    { title: 'Total Classes', value: '45', icon: '🏫', bgColor: 'bg-purple-100', textColor: 'text-purple-600' },
    { title: 'Total Subjects', value: '23', icon: '📚', bgColor: 'bg-orange-100', textColor: 'text-orange-600' }
  ];

  quickActions = [
    { title: 'Add New Student', icon: '👤', color: 'text-blue-600', route: '/students' },
    { title: 'Add New Teacher', icon: '👨‍🏫', color: 'text-green-600', route: '/teachers' },
    { title: 'Create Class', icon: '🏫', color: 'text-purple-600', route: '/classes' },
    { title: 'Add Subject', icon: '📚', color: 'text-orange-600', route: '/subjects' }
  ];

  recentActivities = [
    { title: 'New student enrolled', subtitle: 'John Doe - Grade 10', icon: '👤', color: 'text-blue-600' },
    { title: 'Teacher assigned', subtitle: 'Ms. Smith - Mathematics', icon: '👨‍🏫', color: 'text-green-600' },
    { title: 'Exam scheduled', subtitle: 'Physics - Next Monday', icon: '📝', color: 'text-red-600' },
    { title: 'Result published', subtitle: 'Grade 9 - English', icon: '📊', color: 'text-purple-600' }
  ];

  constructor(private router: Router) { }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}