import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AlertService } from '../services/alert.service'; // Import AlertService
import { AlertModalComponent } from '../alert-modal/alert-modal.component'; // Import AlertModalComponent

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, AlertModalComponent], // Add AlertModalComponent to imports
  templateUrl: './login.component.html'
})
export class LoginComponent {
  showPassword = false;

  public user = {
    email: '',
    password: ''
  };

  // Inject AlertService
  constructor(private router: Router, private alertService: AlertService) { }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

  login() {
    // This is a simulated login for demonstration purposes.
    // In a real application, you would uncomment your loginService call.
    if (this.user.email === 'manojbhaskar01234@gmail.com' && this.user.password === 'Manoj@8351') {
      this.alertService.success('Login Successful', 'You have been logged in successfully!');
      setTimeout(() => {
        this.router.navigate(['/dashboard']);
      }, 1500); // Navigate after showing alert for a short period
    } else {
      this.alertService.error('Login Failed', 'Invalid email or password. Please try again.');
    }

  }
}