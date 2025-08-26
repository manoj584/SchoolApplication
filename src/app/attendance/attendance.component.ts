import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertService, AlertConfig } from '../services/alert.service';
import { Subscription } from 'rxjs';

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  initials: string;
  courseIds: string[];
}

interface Subject {
  id: string;
  name: string;
  schedule: string;
}

interface AttendanceEntry {
  studentId: string;
  studentFirstName: string;
  studentLastName: string;
  studentInitials: string;
  status: 'present' | 'absent' | 'late';
  notes: string;
}

interface Period {
  id: string;
  time: string;
}

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance.component.html',
  styleUrls: ['./attendance.component.css']
})
export class AttendanceComponent implements OnInit, OnDestroy {
  currentAlert: AlertConfig | null = null;
  private alertSub!: Subscription;

  constructor(private alertService: AlertService) { }

  allStudents: Student[] = [
    { id: 'STU001', firstName: 'Alex', lastName: 'Johnson', initials: 'AJ', courseIds: ['MATH-401', 'ENG-301'] },
    { id: 'STU002', firstName: 'Sarah', lastName: 'Brown', initials: 'SB', courseIds: ['MATH-401'] },
    { id: 'STU003', firstName: 'David', lastName: 'Lee', initials: 'DL', courseIds: ['CHEM-201', 'ENG-301'] },
    { id: 'STU004', firstName: 'Emily', lastName: 'White', initials: 'EW', courseIds: ['MATH-401', 'CHEM-201'] },
    { id: 'STU005', firstName: 'Chris', lastName: 'Green', initials: 'CG', courseIds: ['ENG-301'] }
  ];

  allSubjects: Subject[] = [
    { id: 'MATH-401', name: 'Advanced Mathematics', schedule: 'Mon, Wed, Fri - 9:00 AM' },
    { id: 'ENG-301', name: 'English Literature', schedule: 'Tue, Thu - 10:30 AM' },
    { id: 'CHEM-201', name: 'Chemistry Lab', schedule: 'Mon, Wed - 2:00 PM' }
  ];

  availablePeriods: Period[] = [
    { id: 'P1', time: 'Period 1 (9:00 AM)' },
    { id: 'P2', time: 'Period 2 (10:30 AM)' },
    { id: 'P3', time: 'Period 3 (2:00 PM)' }
  ];

  selectedDate: string = new Date().toISOString().substring(0, 10);
  selectedCourseId: string = '';
  selectedPeriod: string = '';
  attendanceRecords: AttendanceEntry[] = [];
  currentAttendanceDate: string = '';
  currentAttendanceCourseName: string = '';
  currentAttendancePeriodName: string = '';

  ngOnInit() {
    if (this.allSubjects.length > 0) {
      this.selectedCourseId = this.allSubjects[0].id;
    }
    if (this.availablePeriods.length > 0) {
      this.selectedPeriod = this.availablePeriods[0].id;
    }

    this.alertSub = this.alertService.alert$.subscribe(alert => {
      this.currentAlert = alert;
    });
  }

  ngOnDestroy(): void {
    this.alertService.clearAlert();
    this.alertSub.unsubscribe();
  }

  loadAttendance() {
    if (!this.selectedDate || !this.selectedCourseId || !this.selectedPeriod) {
      this.alertService.error('Incomplete Selection', 'Please select Date, Course, and Period.');
      return;
    }

    this.currentAttendanceDate = this.formatDateForDisplay(this.selectedDate);
    this.currentAttendanceCourseName = this.allSubjects.find(s => s.id === this.selectedCourseId)?.name || 'N/A';
    this.currentAttendancePeriodName = this.availablePeriods.find(p => p.id === this.selectedPeriod)?.time || 'N/A';

    const studentsInSelectedCourse = this.allStudents.filter(student =>
      student.courseIds.includes(this.selectedCourseId)
    );

    this.attendanceRecords = studentsInSelectedCourse.map(student => ({
      studentId: student.id,
      studentFirstName: student.firstName,
      studentLastName: student.lastName,
      studentInitials: student.initials,
      status: 'present',
      notes: ''
    }));

    if (this.attendanceRecords.length === 0) {
      this.alertService.info('No Students', 'No students found for the selected course and period.');
    }
  }

  saveAttendance() {
    if (this.attendanceRecords.length === 0) {
      this.alertService.error('No Data', 'Please load attendance before saving.');
      return;
    }

    console.log('Saving attendance for:', {
      date: this.selectedDate,
      courseId: this.selectedCourseId,
      period: this.selectedPeriod,
      records: this.attendanceRecords
    });

    this.alertService.success('Success', 'Attendance saved successfully!');
  }

  confirmAlert() {
    this.alertService.resolveAlert(true);
  }

  cancelAlert() {
    this.alertService.resolveAlert(false);
  }

  getStudentInitials(studentName: string): string {
    return studentName.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  getInitialsBgColor(studentId: string): string {
    const colors = ['bg-blue-100', 'bg-purple-100', 'bg-green-100', 'bg-yellow-100', 'bg-red-100'];
    const hashCode = studentId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hashCode % colors.length];
  }

  getTextColorClass(studentId: string): string {
    const colors = ['text-blue-600', 'text-purple-600', 'text-green-600', 'text-yellow-600', 'text-red-600'];
    const hashCode = studentId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hashCode % colors.length];
  }

  formatDateForDisplay(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  }
}
