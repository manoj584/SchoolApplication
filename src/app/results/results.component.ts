import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertService } from '../services/alert.service';


// Interfaces for data structure
interface Student {
  id: string;
  firstName: string;
  lastName: string;
  initials: string;
  courseIds: string[]; // Courses the student is enrolled in
}

interface Subject {
  id: string;
  name: string;
}

interface Assessment {
  id: string;
  subjectId: string; // The subject this assessment belongs to
  name: string;
  totalPoints: number;
}

interface ResultEntry {
  studentId: string;
  studentFirstName: string;
  studentLastName: string;
  studentInitials: string;
  score: number | null; // Can be null if not yet graded
  grade: string;
  comments: string;
}

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule, FormsModule], // Add FormsModule
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.css']
})
export class ResultsComponent implements OnInit {

  // Sample Data (replace with actual data service/API calls)
  allStudents: Student[] = [
    { id: 'STU001', firstName: 'Alex', lastName: 'Johnson', initials: 'AJ', courseIds: ['MATH-401', 'ENG-301'] },
    { id: 'STU002', firstName: 'Sarah', lastName: 'Brown', initials: 'SB', courseIds: ['MATH-401'] },
    { id: 'STU003', firstName: 'David', lastName: 'Lee', initials: 'DL', courseIds: ['CHEM-201', 'ENG-301'] },
    { id: 'STU004', firstName: 'Emily', lastName: 'White', initials: 'EW', courseIds: ['MATH-401', 'CHEM-201'] },
    { id: 'STU005', firstName: 'Chris', lastName: 'Green', initials: 'CG', courseIds: ['ENG-301'] }
  ];

  allSubjects: Subject[] = [
    { id: 'MATH-401', name: 'Advanced Mathematics' },
    { id: 'ENG-301', name: 'English Literature' },
    { id: 'CHEM-201', name: 'Chemistry Lab' }
  ];

  allAssessments: Assessment[] = [
    { id: 'MATH-MIDTERM-1', subjectId: 'MATH-401', name: 'Midterm Exam', totalPoints: 100 },
    { id: 'MATH-QUIZ-1', subjectId: 'MATH-401', name: 'Quiz 1', totalPoints: 20 },
    { id: 'ENG-FINAL-PROJ', subjectId: 'ENG-301', name: 'Final Project', totalPoints: 150 },
    { id: 'CHEM-LAB-REP1', subjectId: 'CHEM-201', name: 'Lab Report 1', totalPoints: 50 }
  ];

  // Simulating stored results. In a real app, this would be fetched from a DB.
  // Structure: { assessmentId: { studentId: { score: number, comments: string } } }
  private storedResults: { [assessmentId: string]: { [studentId: string]: { score: number, comments: string } } } = {
    'MATH-MIDTERM-1': {
      'STU001': { score: 92, comments: 'Excellent work' },
      'STU002': { score: 88, comments: 'Good understanding' },
      'STU004': { score: 75, comments: 'Needs more practice with calculus' }
    },
    'ENG-FINAL-PROJ': {
      'STU001': { score: 130, comments: 'Creative and well-structured' },
      'STU003': { score: 145, comments: 'Outstanding analysis' },
      'STU005': { score: 110, comments: 'Good effort, check grammar' }
    }
  };

  // Component State
  selectedSubjectId: string = '';
  selectedAssessmentId: string = '';
  filteredAssessments: Assessment[] = [];

  resultsData: ResultEntry[] = [];
  currentSubjectName: string = '';
  currentAssessmentName: string = '';
  totalPoints: number = 0;
  averageScore: number | null = null;

  showAddAssessmentModal: boolean = false;
  newAssessment: Partial<Assessment> = {}; // For adding new assessment

  constructor(private alertService: AlertService) { }

  ngOnInit() {
    // Initialize dropdowns
    if (this.allSubjects.length > 0) {
      this.selectedSubjectId = this.allSubjects[0].id;
      this.filterAssessmentsBySubject();
      if (this.filteredAssessments.length > 0) {
        this.selectedAssessmentId = this.filteredAssessments[0].id;
      }
    }
  }

  filterAssessmentsBySubject() {
    this.filteredAssessments = this.allAssessments.filter(
      assessment => assessment.subjectId === this.selectedSubjectId
    );
    // Reset selected assessment if the current one doesn't belong to the new subject
    if (!this.filteredAssessments.some(a => a.id === this.selectedAssessmentId)) {
      this.selectedAssessmentId = this.filteredAssessments.length > 0 ? this.filteredAssessments[0].id : '';
    }
  }

  loadResults() {
    if (!this.selectedSubjectId || !this.selectedAssessmentId) {
      alert('Please select a Subject and an Assessment to load results.');
      this.resultsData = [];
      return;
    }

    const selectedSubject = this.allSubjects.find(s => s.id === this.selectedSubjectId);
    const selectedAssessment = this.allAssessments.find(a => a.id === this.selectedAssessmentId);

    if (!selectedSubject || !selectedAssessment) {
      alert('Selected subject or assessment not found.');
      this.resultsData = [];
      return;
    }

    this.currentSubjectName = selectedSubject.name;
    this.currentAssessmentName = selectedAssessment.name;
    this.totalPoints = selectedAssessment.totalPoints;

    // Get students enrolled in the selected subject
    const studentsInSubject = this.allStudents.filter(student =>
      student.courseIds.includes(this.selectedSubjectId)
    );

    this.resultsData = studentsInSubject.map(student => {
      const storedResult = this.storedResults[selectedAssessment.id]?.[student.id];
      const score = storedResult?.score ?? null;
      const comments = storedResult?.comments ?? '';
      const grade = score !== null ? this.calculateGrade(score, this.totalPoints) : 'N/A';

      return {
        studentId: student.id,
        studentFirstName: student.firstName,
        studentLastName: student.lastName,
        studentInitials: student.initials,
        score: score,
        grade: grade,
        comments: comments
      };
    });

    this.calculateAverageScore();
  }

  calculateAverageScore() {
    const scoredResults = this.resultsData.filter(r => r.score !== null && r.score >= 0);
    if (scoredResults.length > 0) {
      const sumScores = scoredResults.reduce((sum, r) => sum + (r.score || 0), 0);
      this.averageScore = parseFloat((sumScores / scoredResults.length).toFixed(1));
    } else {
      this.averageScore = null;
    }
  }

  saveResult(record: ResultEntry) {
    if (this.selectedAssessmentId && record.studentId) {
      if (!this.storedResults[this.selectedAssessmentId]) {
        this.storedResults[this.selectedAssessmentId] = {};
      }
      this.storedResults[this.selectedAssessmentId][record.studentId] = {
        score: record.score !== null ? record.score : 0, // Ensure score is a number when saving
        comments: record.comments
      };
      record.grade = record.score !== null ? this.calculateGrade(record.score, this.totalPoints) : 'N/A';
      this.calculateAverageScore();
      console.log(`Saved result for ${record.studentFirstName} ${record.studentLastName}}:`, record);
      this.alertService.success('', `Result for ${record.studentFirstName} ${record.studentLastName}} updated!`);
    }
  }

  // Grade calculation logic
  calculateGrade(score: number, total: number): string {
    if (total === 0) return 'N/A';
    const percentage = (score / total) * 100;
    if (percentage >= 90) return 'A+';
    if (percentage >= 80 && percentage < 90) return 'A';
    if (percentage >= 70 && percentage < 80) return 'B';
    if (percentage >= 60 && percentage < 70) return 'C';
    if (percentage >= 50 && percentage < 60) return 'D';
    if (percentage >= 35 && percentage < 50) return 'E';
    return 'F';
  }

  getGradeColorClass(grade: string): string {
    switch (grade.charAt(0)) {
      case 'A': return 'bg-green-100 text-green-800';
      case 'B': return 'bg-blue-100 text-blue-800';
      case 'C': return 'bg-yellow-100 text-yellow-800';
      case 'D': return 'bg-orange-100 text-orange-800';
      case 'F': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800'; // For 'N/A'
    }
  }

  // Helper functions for student initials and colors (reused from attendance)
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

  // Modal functions for Add New Assessment
  openAddAssessmentModal() {
    this.showAddAssessmentModal = true;
    this.newAssessment = { subjectId: this.selectedSubjectId, totalPoints: 100 }; // Pre-fill subject if one is selected
  }

  closeAddAssessmentModal() {
    this.showAddAssessmentModal = false;
    this.newAssessment = {}; // Clear the form
  }

  addNewAssessment() {
    if (this.newAssessment.name && this.newAssessment.subjectId && this.newAssessment.totalPoints !== undefined) {
      const newId = (this.newAssessment.name?.replace(/\s/g, '-').toUpperCase() || 'ASSESS') + '-' + Date.now();
      const assessment: Assessment = {
        id: newId,
        name: this.newAssessment.name,
        subjectId: this.newAssessment.subjectId,
        totalPoints: this.newAssessment.totalPoints
      };
      this.allAssessments.push(assessment);
      this.closeAddAssessmentModal();
      this.selectedAssessmentId = assessment.id; // Select the newly added assessment
      this.filterAssessmentsBySubject(); // Re-filter assessments to include the new one
      this.loadResults(); // Load results for the new assessment
      this.alertService.success('', 'New assessment added successfully!');
    } else {
      this.alertService.error('', 'Please fill in all fields for the new assessment.');
    }
  }
}