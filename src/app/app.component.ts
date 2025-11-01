import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { HeaderComponent } from './header/header.component';
import { AlertModalComponent } from './alert-modal/alert-modal.component';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent, AlertModalComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'school-app';
  sidebarOpen: boolean = true;
  isDarkMode: boolean = false;
  showLayout: boolean = true;
  currentYear = new Date().getFullYear();

  constructor(private router: Router) { }

  ngOnInit() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects;
        this.showLayout = !['/login', '/register'].includes(url);
      }
    });

    const saved = localStorage.getItem('darkMode');
    this.isDarkMode = saved === 'true';
    this.updateHtmlClass();
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('darkMode', String(this.isDarkMode));
    this.updateHtmlClass();
  }

  updateHtmlClass(): void {
    document.documentElement.classList.toggle('dark', this.isDarkMode);
  }
}
