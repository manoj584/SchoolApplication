import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertService } from '../services/alert.service'; // Import AlertService
import { AlertModalComponent } from '../alert-modal/alert-modal.component'; // Import AlertModalComponent

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule, AlertModalComponent], // Add AlertModalComponent to imports
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  showPassword = false;
  showConfirmPassword = false;

  user = {
    firstName: '',
    lastName: '',
    email: '',
    dob: '',
    password: '',
    confirmPassword: '',
    pincode: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    district: '',
    state: '',
    country: '', // This field is not in HTML but is in component state
    aadharCard: null,
    contactNumber: ''
  }

  // Inject AlertService
  constructor(private router: Router, private alertService: AlertService) { }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  register() {
    if (this.user.password !== this.user.confirmPassword) {
      this.alertService.error('Registration Error', 'Passwords do not match!');
      return;
    }

    // Simulate successful registration for demonstration
    this.alertService.success('Registration Started', 'Attempting to register your account...');

    // In a real application, you would uncomment your service call.
    // Assuming registration is always successful for this demo if passwords match.
    setTimeout(() => {
      const { confirmPassword, ...userToSend } = {
        ...this.user,
        pincode: Number(this.user.pincode),
        aadharCard: Number(this.user.aadharCard),
        contactNumber: Number(this.user.contactNumber)
      };

      console.log('User to send:', userToSend);
      this.alertService.success('Registration Successful', 'Your account has been created successfully!');
      this.router.navigate(['/login']);
    }, 1500); // Simulate network delay and show success after that

  }
}