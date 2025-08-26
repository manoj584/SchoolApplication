import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertService } from '../services/alert.service';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
  darkMode: boolean;
}

interface SecuritySettings {
  currentPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {

  userProfile: UserProfile = {
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@school.edu',
    phone: '(555) 123-4567',
    role: 'Administrator',
    emailNotifications: true,
    smsNotifications: false,
    darkMode: false
  };

  securitySettings: SecuritySettings = {
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: ''
  };

  roles: string[] = ['Administrator', 'Teacher', 'Staff', 'Student', 'Parent'];

  constructor(private router: Router, private alertService: AlertService) { }

  async updateProfile() {
    const result = await this.alertService.confirm({
      type: 'info',
      title: 'Update Profile',
      message: 'Are you sure you want to update your profile?',
      confirmText: 'Update',
      cancelText: 'Cancel'
    });

    if (result) {
      console.log('Updating profile:', this.userProfile);
      await this.alertService.success('Success', 'Profile updated successfully!');
    }
  }

  async changePassword() {
    const { currentPassword, newPassword, confirmNewPassword } = this.securitySettings;

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      await this.alertService.error('Error', 'Please fill in all password fields.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      await this.alertService.warning('Mismatch', 'New password and confirm password do not match.');
      return;
    }

    const result = await this.alertService.confirm({
      type: 'warning',
      title: 'Change Password',
      message: 'Are you sure you want to change your password?',
      confirmText: 'Change',
      cancelText: 'Cancel'
    });

    if (result) {
      console.log('Changing password...');
      await this.alertService.success('Success', 'Password changed successfully!');
      this.securitySettings = {
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
      };
    }
  }

  toggleEmailNotifications() {
    this.userProfile.emailNotifications = !this.userProfile.emailNotifications;
    console.log('Email notifications:', this.userProfile.emailNotifications);
  }

  toggleSmsNotifications() {
    this.userProfile.smsNotifications = !this.userProfile.smsNotifications;
    console.log('SMS notifications:', this.userProfile.smsNotifications);
  }

  toggleDarkMode() {
    this.userProfile.darkMode = !this.userProfile.darkMode;
    console.log('Dark Mode:', this.userProfile.darkMode);
    if (this.userProfile.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  getInitials(): string {
    const firstInitial = this.userProfile.firstName?.charAt(0).toUpperCase() || '';
    const lastInitial = this.userProfile.lastName?.charAt(0).toUpperCase() || '';
    return firstInitial + lastInitial;
  }

  logout() {
    this.router.navigate(['/login']);
  }
}