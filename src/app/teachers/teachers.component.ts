import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Teacher } from '../models/interfaces';
import { AlertService } from '../services/alert.service';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teachers.component.html',
  styleUrls: ['./teachers.component.css']
})
export class TeachersComponent {
  teachers: Teacher[] = [
    {
      id: 'TCH001',
      firstName: 'Dr. John',
      lastName: 'Davis',
      email: 'john.davis@school.edu',
      phone: '(555) 111-2222',
      subject: 'Mathematics',
      experience: 12,
      classes: ['Algebra', 'Calculus'],
      initials: 'JD'
    },
    {
      id: 'TCH002',
      firstName: 'Ms. Maria',
      lastName: 'Smith',
      email: 'maria.smith@school.edu',
      phone: '(555) 333-4444',
      subject: 'English Literature',
      experience: 8,
      classes: ['Literature', 'Writing'],
      initials: 'MS'
    },
    {
      id: 'TCH003',
      firstName: 'Prof. Robert',
      lastName: 'Wilson',
      email: 'robert.wilson@school.edu',
      phone: '(555) 555-6666',
      subject: 'Chemistry',
      experience: 15,
      classes: ['Chemistry', 'Lab'],
      initials: 'RW'
    }
  ];

  showModal = false;
  newTeacher: Partial<Teacher> = {};
  showEditModal = false;
  selectedTeacher: Teacher | null = null;

  constructor(private alertService: AlertService) { }

  openModal() {
    this.newTeacher = {};
    this.showModal = true;
  }

  closeModal() {
    this.newTeacher = {};
    this.showModal = false;
  }

  addTeacher() {
    if (
      this.newTeacher.firstName &&
      this.newTeacher.lastName &&
      this.newTeacher.email &&
      this.newTeacher.phone &&
      this.newTeacher.subject &&
      this.newTeacher.experience !== undefined
    ) {
      const newId = 'TCH' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
      const teacher: Teacher = {
        id: newId,
        firstName: this.newTeacher.firstName,
        lastName: this.newTeacher.lastName,
        email: this.newTeacher.email,
        phone: this.newTeacher.phone,
        subject: this.newTeacher.subject,
        experience: this.newTeacher.experience,
        classes: this.newTeacher.classes ?? [this.newTeacher.subject],
        initials: this.newTeacher.firstName.charAt(0).toUpperCase() +
          this.newTeacher.lastName.charAt(0).toUpperCase()
      };

      this.teachers.push(teacher);
      this.closeModal();
      this.alertService.success('Added', 'Teacher added successfully!');
    } else {
      this.alertService.error('Incomplete', 'Please fill in all required fields.');
    }
  }

  editTeacher(teacher: Teacher) {
    this.selectedTeacher = { ...teacher };
    this.showEditModal = true;
  }

  saveTeacherEdits() {
    if (!this.selectedTeacher) return;

    const index = this.teachers.findIndex(t => t.id === this.selectedTeacher!.id);
    if (index !== -1) {
      this.teachers[index] = { ...this.selectedTeacher };
      this.alertService.success('Updated', 'Teacher updated successfully!');
    }
    this.showEditModal = false;
  }

  async deleteTeacher(id: string) {
    const teacher = this.teachers.find(t => t.id === id);
    if (!teacher) return;

    const confirmed = await this.alertService.confirm({
      type: 'warning',
      title: 'Delete Teacher',
      message: `Are you sure you want to delete ${teacher.firstName} ${teacher.lastName}? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel'
    });

    if (confirmed) {
      this.teachers = this.teachers.filter(t => t.id !== id);
      this.alertService.success('Deleted', 'Teacher has been removed.');
    }
  }
}
