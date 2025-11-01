import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject } from '../models/interfaces';
import { AlertService } from '../services/alert.service';

@Component({
  selector: 'app-subjects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './subjects.component.html',
  styleUrl: './subjects.component.css'
})
export class SubjectsComponent {
  constructor(private alertService: AlertService) { }

  subjects: Subject[] = [
    {
      id: 'SUB-001',
      name: 'Telugu',
      code: 'TEL',
      instructor: 'Ms. Lakshmi Devi',
      grade: '6-10',
      students: 180,
      schedule: 'Mon, Wed, Fri - 9:00 AM',
      duration: '45 minutes'
    },
    {
      id: 'SUB-002',
      name: 'Hindi',
      code: 'HIN',
      instructor: 'Mr. Rajesh Kumar',
      grade: '6-10',
      students: 180,
      schedule: 'Tue, Thu, Sat - 10:00 AM',
      duration: '45 minutes'
    },
    {
      id: 'SUB-003',
      name: 'English',
      code: 'ENG',
      instructor: 'Dr. Priya Sharma',
      grade: '6-12',
      students: 200,
      schedule: 'Mon, Wed, Fri - 11:00 AM',
      duration: '60 minutes'
    },
    {
      id: 'SUB-004',
      name: 'Mathematics',
      code: 'MTH',
      instructor: 'Mr. Anand Rao',
      grade: '6-12',
      students: 220,
      schedule: 'Tue, Thu, Sat - 9:00 AM',
      duration: '60 minutes'
    },
    {
      id: 'SUB-005',
      name: 'Science',
      code: 'SCI',
      instructor: 'Ms. Meera Gupta',
      grade: '6-10',
      students: 190,
      schedule: 'Mon, Wed, Fri - 2:00 PM',
      duration: '90 minutes'
    },
    {
      id: 'SUB-006',
      name: 'Social',
      code: 'SCL',
      instructor: 'Ms. Neha Singh',
      grade: '6-10',
      students: 170,
      schedule: 'Tue, Thu, Sat - 12:00 PM',
      duration: '90 minutes'
    }
  ];

  showModal = false;
  newSubject: Partial<Subject> = {};
  selectedSubject: any = null;
  showEditModal: boolean = false;

  openModal() {
    this.showModal = true;
    this.newSubject = {};
  }

  closeModal() {
    this.showModal = false;
    this.newSubject = {};
  }

  addSubject() {
    if (this.newSubject.name && this.newSubject.code && this.newSubject.instructor) {
      const subject: Subject = {
        id: 'SUB-' + String(Math.floor(Math.random() * 1000)).padStart(3, '0'),
        name: this.newSubject.name,
        code: this.newSubject.code,
        instructor: this.newSubject.instructor,
        grade: this.newSubject.grade || 'N/A',
        students: this.newSubject.students || 0,
        schedule: this.newSubject.schedule || 'To be announced',
        duration: this.newSubject.duration || 'N/A'
      };

      this.subjects.push(subject);
      this.closeModal();
      this.alertService.success('Subject Added', `Successfully added ${subject.name}`);
    }
  }

  editSubject(subject: any) {
    this.selectedSubject = { ...subject };
    this.showEditModal = true;
  }

  closeEditModal() {
    this.showEditModal = false;
    this.selectedSubject = null;
  }



  saveSubjectEdits() {
    const index = this.subjects.findIndex(s => s.id === this.selectedSubject.id);
    if (index !== -1) {
      this.subjects[index] = { ...this.selectedSubject };
      this.closeEditModal();
      this.alertService.success('Subject Updated', `${this.subjects[index].name} updated successfully.`);
    }
  }

  async deleteSubject(id: string) {
    const subjectToDelete = this.subjects.find(s => s.id === id);
    const result = await this.alertService.confirm({
      type: 'warning',
      title: 'Delete Subject',
      message: `Are you sure you want to delete ${subjectToDelete?.name}? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel'
    });

    if (result) {
      this.subjects = this.subjects.filter(s => s.id !== id);
      await this.alertService.success('Deleted', 'Subject deleted successfully.');
    }
  }

  getSubjectIcon(name: string): string {
    const iconMap: {[key: string]: string} = {
      'telugu': 'bi-translate',
      'hindi': 'bi-translate',
      'english': 'bi-translate',
      'mathematics': 'bi-calculator',
      'math': 'bi-calculator',
      'science': 'bi-egg-fried',
      'social': 'bi-globe',
      'physics': 'bi-rocket',
      'chemistry': 'bi-flask',
      'biology': 'bi-flower1',
      'history': 'bi-hourglass-split',
      'geography': 'bi-globe-americas',
      'civics': 'bi-building',
      'computer': 'bi-laptop'
    };

    const lowerName = name.toLowerCase();
    const foundIcon = Object.keys(iconMap).find(key => lowerName.includes(key));
    return foundIcon ? iconMap[foundIcon] : 'bi-book';
  }

  getColorClass(index: number): string {
    const colors = ['bg-blue-100', 'bg-green-100', 'bg-purple-100', 'bg-yellow-100', 'bg-pink-100', 'bg-indigo-100', 'bg-red-100', 'bg-orange-100'];
    return colors[index % colors.length];
  }

  getTextColorClass(index: number): string {
    const colors = ['text-blue-800', 'text-green-800', 'text-purple-800', 'text-yellow-800', 'text-pink-800', 'text-indigo-800', 'text-red-800', 'text-orange-800'];
    return colors[index % colors.length];
  }
}
