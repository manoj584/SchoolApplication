// src/app/sidebar/sidebar.component.ts
import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute, NavigationEnd } from '@angular/router'; // Import RouterModule, Router, ActivatedRoute
import { AlertService } from '../services/alert.service';// Import your service

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  @Input() sidebarOpen: boolean = true; // Now an input property from parent
  @Output() closeSidebar = new EventEmitter<void>();

  // These can be removed if they are only for the header, or kept if the sidebar also displays user info
  userInitials = 'AD';
  userName = 'Admin User';
  userType = 'Administrator';

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private alertService: AlertService // ⬅️ Inject AlertService
  ) { }

  ngOnInit(): void {
    // You might want to update the active state when the route changes
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        // Force re-evaluation of isActive on route change
      }
    });
  }

  navigateTo(path: string): void {
    this.router.navigate([path]);
  }

  isActive(path: string): boolean {
    // Use router.url to check the active route
    return this.router.url.includes(path);
  }

  async logout(): Promise<void> {
    const result = await this.alertService.confirm({
      type: 'warning',
      title: 'Confirm Logout',
      message: 'Are you sure you want to logout? Your session will be cleared.',
      confirmText: 'Logout',
      cancelText: 'Cancel'
    });

    if (result) {
      // Clear user session
      localStorage.clear();
      sessionStorage.clear();

      // Redirect to login or home
      this.router.navigate(['/login']); // 🔁 Change to your login route
    }
  }

  // Handle close button click
  onCloseSidebar(): void {
    this.closeSidebar.emit();
  }
}