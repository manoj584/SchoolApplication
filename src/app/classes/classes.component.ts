import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertService, AlertConfig } from '../services/alert.service';
import { Class } from '../models/interfaces';

@Component({
  selector: 'app-classes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './classes.component.html',
  styleUrl: './classes.component.css'
})
export class ClassesComponent {
  currentAlert: AlertConfig | null = null;

  constructor(private alertService: AlertService) { }


  classes: Class[] = [
    {
      id: 'CLS-001',
      grade: '6th Class',
      section: 'A',
      classTeacher: 'Ms. Priya Sharma',
      students: 35,
      maxCapacity: 40,
      subjects: ['Telugu', 'Hindi', 'English', 'Mathematics', 'General Science', 'Social Studies'],
      academicYear: '2024-25',
      status: 'Active',
      classroom: 'Room 101'
    },
    {
      id: 'CLS-002',
      grade: '6th Class',
      section: 'B',
      classTeacher: 'Mr. Rajesh Kumar',
      students: 38,
      maxCapacity: 40,
      subjects: ['Telugu', 'Hindi', 'English', 'Mathematics', 'General Science', 'Social Studies'],
      academicYear: '2024-25',
      status: 'Active',
      classroom: 'Room 102'
    },
    {
      id: 'CLS-003',
      grade: '7th Class',
      section: 'A',
      classTeacher: 'Ms. Lakshmi Devi',
      students: 32,
      maxCapacity: 35,
      subjects: ['Telugu', 'Hindi', 'English', 'Mathematics', 'General Science', 'Social Studies'],
      academicYear: '2024-25',
      status: 'Active',
      classroom: 'Room 201'
    },
    {
      id: 'CLS-004',
      grade: '8th Class',
      section: 'A',
      classTeacher: 'Mr. Suresh Reddy',
      students: 30,
      maxCapacity: 35,
      subjects: ['Telugu', 'Hindi', 'English', 'Mathematics', 'General Science', 'Social Studies'],
      academicYear: '2024-25',
      status: 'Active',
      classroom: 'Room 202'
    },
    {
      id: 'CLS-005',
      grade: '9th Class',
      section: 'A',
      classTeacher: 'Ms. Kavitha Rao',
      students: 28,
      maxCapacity: 30,
      subjects: ['Telugu', 'Hindi', 'English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Social Studies'],
      academicYear: '2024-25',
      status: 'Active',
      classroom: 'Room 301'
    },
    {
      id: 'CLS-006',
      grade: '10th Class',
      section: 'A',
      classTeacher: 'Mr. Venkat Rao',
      students: 25,
      maxCapacity: 30,
      subjects: ['Telugu', 'Hindi', 'English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Social Studies'],
      academicYear: '2024-25',
      status: 'Active',
      classroom: 'Room 302'
    }
  ];

  showModal = false;
  // Initialize with default values for required fields
  newClass: Partial<Class> = {
    grade: '',
    section: '',
    classTeacher: '',
    classroom: '',
    students: 0,
    maxCapacity: 35,
    subjects: [],
    academicYear: '2024-25',
    status: 'Active'
  };
  showEditModal = false;
  selectedClass: Partial<Class> = {};

  openModal() {
    // Reset newClass for a fresh form
    this.newClass = {
      grade: '',
      section: '',
      classTeacher: '',
      classroom: '',
      students: 0,
      maxCapacity: 35,
      subjects: [], // Subjects will be set based on grade
      academicYear: '2024-25',
      status: 'Active'
    };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.newClass = {}; // Clear newClass data after closing
  }

  // This method will be triggered by ngModelChange on the grade input
  onGradeChange(grade: string) {
    // Automatically set subjects based on the selected grade
    this.newClass.subjects = this.getSubjectsForGrade(grade);
  }

  async addClass() {
    // Basic validation for required fields
    if (!this.newClass.grade || !this.newClass.section || !this.newClass.classTeacher || !this.newClass.classroom || this.newClass.students === undefined || this.newClass.maxCapacity === undefined) {
      await this.alertService.error('Missing Information', 'Please fill in all required fields: Grade, Section, Class Teacher, Classroom, Students, and Max Capacity.');
      return;
    }

    const newClassItem: Class = {
      id: 'CLS-' + String(this.classes.length + 1).padStart(3, '0'),
      grade: this.newClass.grade,
      section: this.newClass.section,
      classTeacher: this.newClass.classTeacher,
      students: this.newClass.students,
      maxCapacity: this.newClass.maxCapacity,
      subjects: this.newClass.subjects || this.getSubjectsForGrade(this.newClass.grade), // Ensure subjects are set
      academicYear: this.newClass.academicYear || '2024-25',
      status: this.newClass.status || 'Active',
      classroom: this.newClass.classroom
    };
    this.classes.push(newClassItem);
    this.closeModal();
    await this.alertService.success('Success', `${newClassItem.grade} - Section ${newClassItem.section} has been added successfully!`);
  }

  editClass(classItem: Class) {
    this.selectedClass = { ...classItem }; // Create a copy to avoid direct mutation
    this.showEditModal = true;
  }

  closeEditModal() {
    this.showEditModal = false;
    this.selectedClass = {}; // Clear selectedClass data after closing
  }

  async updateClass() {
    // Basic validation for required fields in edit mode
    if (!this.selectedClass.id || !this.selectedClass.grade || !this.selectedClass.section || !this.selectedClass.classTeacher || !this.selectedClass.classroom || this.selectedClass.students === undefined || this.selectedClass.maxCapacity === undefined) {
      await this.alertService.error('Missing Information', 'Please fill in all required fields for the class update.');
      return;
    }

    const index = this.classes.findIndex(c => c.id === this.selectedClass.id);
    if (index !== -1) {

      this.classes[index] = { ...this.selectedClass } as Class;
      this.closeEditModal();
      await this.alertService.success('Success', `${this.classes[index].grade} - Section ${this.classes[index].section} has been updated successfully!`);
    } else {
      await this.alertService.error('Error', 'Class not found for update.');
    }
  }

  async deleteClass(id: string) {
    const classToDelete = this.classes.find(c => c.id === id);
    const result = await this.alertService.confirm({
      type: 'warning',
      title: 'Delete Class',
      message: `Are you sure you want to delete ${classToDelete?.grade} - Section ${classToDelete?.section}? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel'
    });

    if (result) {
      this.classes = this.classes.filter(c => c.id !== id);
      await this.alertService.success('Success', 'Class deleted successfully!');
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Inactive': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Cancelled': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  }

  getCapacityColor(students: number, maxCapacity: number): string {
    const percentage = (students / maxCapacity) * 100;
    if (percentage >= 90) return 'text-red-600 dark:text-red-400';
    if (percentage >= 75) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-green-600 dark:text-green-400';
  }

  getColorClass(index: number): string {
    const colors = ['bg-blue-100', 'bg-green-100', 'bg-purple-100', 'bg-yellow-100', 'bg-pink-100', 'bg-indigo-100'];
    return colors[index % colors.length];
  }

  getTextColorClass(index: number): string {
    const colors = ['text-blue-800', 'text-green-800', 'text-purple-800', 'text-yellow-800', 'text-pink-800', 'text-indigo-800'];
    return colors[index % colors.length];
  }

  getSubjectsForGrade(grade: string): string[] {
    switch (grade) {
      case '6th Class':
      case '7th Class':
      case '8th Class':
        return ['Telugu', 'Hindi', 'English', 'Mathematics', 'General Science', 'Social Studies'];
      case '9th Class':
      case '10th Class':
        return ['Telugu', 'Hindi', 'English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Social Studies'];
      default:
        return ['General Studies']; // Default for unhandled grades
    }
  }

  confirmAlert() {
    this.alertService.resolveAlert(true);
  }

  cancelAlert() {
    this.alertService.resolveAlert(false);
  }

  getAlertIcon(type: string): string {
    switch (type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '❓';
    }
  }
}