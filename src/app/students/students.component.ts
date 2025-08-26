import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../models/interfaces';
import { AlertService } from '../services/alert.service';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent {
  students: Student[] = [
    {
      id: 'STU001',
      firstName: 'Alex',
      lastName: 'Johnson',
      email: 'alex.johnson@email.com',
      phone: '(555) 123-4567',
      grade: 'Grade 10',
      status: 'Active',
      initials: 'AJ'
    },
    {
      id: 'STU002',
      firstName: 'Sarah',
      lastName: 'Brown',
      email: 'sarah.brown@email.com',
      phone: '(555) 987-6543',
      grade: 'Grade 11',
      status: 'Active',
      initials: 'SB'
    },
    {
      id: 'STU003',
      firstName: 'Michael',
      lastName: 'Davis',
      email: 'michael.davis@email.com',
      phone: '(555) 456-7890',
      grade: 'Grade 9',
      status: 'Active',
      initials: 'MD'
    }
  ];

  showModal = false;
  newStudent: Partial<Student> = {};

  selectedStudent: any = null;
  showEditModal: boolean = false;

  constructor(private alertService: AlertService) { }

  openModal() {
    this.showModal = true;
    this.newStudent = {};
  }

  closeModal() {
    this.showModal = false;
    this.newStudent = {};
  }

  addStudent() {
    if (this.newStudent.firstName && this.newStudent.lastName && this.newStudent.email && this.newStudent.phone && this.newStudent.grade) {
      const student: Student = {
        id: 'STU' + String(Math.floor(Math.random() * 1000)).padStart(3, '0'),
        firstName: this.newStudent.firstName,
        lastName: this.newStudent.lastName,
        email: this.newStudent.email,
        phone: this.newStudent.phone,
        grade: `Grade ${this.newStudent.grade}`,
        status: 'Active',
        initials: this.newStudent.firstName.charAt(0).toUpperCase() + this.newStudent.lastName?.charAt(0).toUpperCase()
      };

      this.students.push(student);
      this.closeModal();
    }
  }

  editStudent(student: any) {
    this.selectedStudent = { ...student };
    this.showEditModal = true;
  }

  async saveStudentEdits() {
    const result = await this.alertService.confirm({
      type: 'info',
      title: 'Confirm Update',
      message: `Are you sure you want to update ${this.selectedStudent.name}'s information?`,
      confirmText: 'Update',
      cancelText: 'Cancel'
    });

    if (result) {
      this.selectedStudent.grade = `Grade ${this.selectedStudent.grade}`;
      const idx = this.students.findIndex(s => s.id === this.selectedStudent.id);
      if (idx > -1) {
        this.students[idx] = { ...this.selectedStudent };
      }
      this.showEditModal = false;
      await this.alertService.success('Updated', 'Student updated successfully!');
    }
  }

  async deleteStudent(id: string) {
    const studentToDelete = this.students.find(s => s.id === id);
    const result = await this.alertService.confirm({
      type: 'warning',
      title: 'Delete Student',
      message: `Are you sure you want to delete ${studentToDelete?.firstName + ' ' + studentToDelete?.lastName}? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel'
    });

    if (result) {
      this.students = this.students.filter(student => student.id !== id);
      await this.alertService.success('Success', 'Student deleted successfully!');
    }
  }
}
