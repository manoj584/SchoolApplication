// src/app/header/header.component.ts
import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router'; // Import Router for navigation context if needed

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css' // Ensure this path is correct
})
export class HeaderComponent {
  // Input and Output properties
  @Input() isSidebarOpen: boolean = false;
  @Input() isDarkMode: boolean = false;
  @Output() sidebarToggle = new EventEmitter<void>();
  @Output() toggleDarkMode = new EventEmitter<void>();

  userInitials = 'AD';
  userName = 'Admin User';
  userType = 'Administrator';

  // @Input() pageTitle: string = 'Dashboard'; // If you want to receive page title from parent

  constructor(private router: Router) {
    // You might want to get the initial page title from the router on load
    this.router.events.subscribe(() => {
      // Logic to set pageTitle based on current route
      // This is a simplified example, you'd likely use ActivatedRoute data
      const currentUrl = this.router.url;
      this.pageTitle = this.getPageTitleFromUrl(currentUrl);
    });
  }

  // Local state for the page title display in the header
  pageTitle: string = 'Dashboard'; // Default or initial value

  // Method to emit the toggle event
  onToggleSidebar(): void {
    this.sidebarToggle.emit();
  }

  onToggleTheme() {
    this.toggleDarkMode.emit();
  }

  // Helper to determine page title from URL (simplified)
  private getPageTitleFromUrl(url: string): string {
    if (url.includes('/dashboard')) return 'Dashboard';
    if (url.includes('/students')) return 'Students';
    if (url.includes('/teachers')) return 'Teachers';
    if (url.includes('/classes')) return 'Classes';
    if (url.includes('/subjects')) return 'Subjects';
    if (url.includes('/results')) return 'Results';
    if (url.includes('/exams')) return 'Exams & Results';
    if (url.includes('/attendance')) return 'Attendance';
    if (url.includes('/announcements')) return 'Announcements';
    if (url.includes('/profile')) return 'Profile Settings';
    return 'School Management';
  }
}