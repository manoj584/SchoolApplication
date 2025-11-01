import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlertService } from '../services/alert.service';

type AnnouncementCategory = 'Important' | 'General' | 'Urgent' | 'Event' | 'Academic';

interface Announcement {
  id: string;
  title: string;
  content: string;
  postedBy: string;
  postDate: Date;
  category: AnnouncementCategory;
  views: number;
  dueDate?: Date;
}

@Component({
  selector: 'app-announcements',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './announcements.component.html',
  styleUrls: ['./announcements.component.css']
})
export class AnnouncementsComponent {
  constructor(private alertService: AlertService) { }

  announcements: Announcement[] = [
    {
      id: 'anc001',
      title: 'Parent-Teacher Conference',
      content: 'Dear parents and guardians, we are pleased to announce that our annual parent-teacher conference will be held on March 25-26, 2024. Please schedule your appointments through the school portal or contact the main office.',
      postedBy: 'Admin',
      postDate: new Date('2024-03-15'),
      category: 'Important',
      views: 245,
      dueDate: new Date('2024-03-20')
    },
    {
      id: 'anc002',
      title: 'New Library Books Available',
      content: 'We have added 150 new books to our library collection...',
      postedBy: 'Librarian',
      postDate: new Date('2024-03-12'),
      category: 'General',
      views: 89
    },
    {
      id: 'anc003',
      title: 'Schedule Change - Chemistry Lab',
      content: 'Due to equipment maintenance, all Chemistry Lab sessions on March 15th will move to March 16th...',
      postedBy: 'Prof. Wilson',
      postDate: new Date('2024-03-10'),
      category: 'Urgent',
      views: 156,
      dueDate: new Date('2024-03-15')
    }
  ];

  showAddAnnouncementModal = false;
  newAnnouncement: Partial<Announcement> = {
    category: 'General',
    postedBy: 'Admin',
    views: 0
  };
  showEditModal = false;
  selectedAnnouncement: any = {};

  categories: AnnouncementCategory[] = ['Important', 'General', 'Urgent', 'Event', 'Academic'];

  openAddAnnouncementModal() {
    this.showAddAnnouncementModal = true;
    this.newAnnouncement = {
      category: 'General',
      postedBy: 'Admin',
      views: 0,
      postDate: new Date()
    };
  }

  closeAddAnnouncementModal() {
    this.showAddAnnouncementModal = false;
    this.newAnnouncement = {};
  }

  async createAnnouncement() {
    if (this.newAnnouncement.title && this.newAnnouncement.content && this.newAnnouncement.category && this.newAnnouncement.postedBy) {
      const newId = 'anc' + (this.announcements.length + 1).toString().padStart(3, '0');
      const announcement: Announcement = {
        id: newId,
        title: this.newAnnouncement.title,
        content: this.newAnnouncement.content,
        postedBy: this.newAnnouncement.postedBy,
        postDate: new Date(),
        category: this.newAnnouncement.category,
        views: 0,
        dueDate: this.newAnnouncement.dueDate ? new Date(this.newAnnouncement.dueDate) : undefined
      };
      this.announcements.unshift(announcement);
      this.closeAddAnnouncementModal();
      await this.alertService.success('Success', 'Announcement created successfully!');
    } else {
      await this.alertService.error('Missing Fields', 'Please fill in all required fields.');
    }
  }

  editAnnouncement(announcement: Announcement) {
    this.selectedAnnouncement = { ...announcement };
    this.showEditModal = true;
  }

  async saveAnnouncementEdits() {
    const result = await this.alertService.confirm({
      type: 'info',
      title: 'Update Announcement',
      message: `Are you sure you want to save changes to "${this.selectedAnnouncement.title}"?`,
      confirmText: 'Update',
      cancelText: 'Cancel'
    });

    if (result) {
      const idx = this.announcements.findIndex(a => a.id === this.selectedAnnouncement.id);
      if (idx > -1) {
        this.announcements[idx] = { ...this.selectedAnnouncement };
        this.showEditModal = false;
        await this.alertService.success('Updated', 'Announcement updated successfully.');
      }
    }
  }

  async deleteAnnouncement(id: string) {
    const announcementToDelete = this.announcements.find(a => a.id === id);
    const result = await this.alertService.confirm({
      type: 'warning',
      title: 'Delete Announcement',
      message: `Are you sure you want to delete "${announcementToDelete?.title}"? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel'
    });

    if (result) {
      this.announcements = this.announcements.filter(a => a.id !== id);
      await this.alertService.success('Deleted', 'Announcement deleted successfully.');
    }
  }

  getCategoryClasses(category: AnnouncementCategory): { bg: string, text: string } {
    switch (category) {
      case 'Important': return { bg: 'bg-red-100', text: 'text-red-800' };
      case 'Urgent': return { bg: 'bg-yellow-100', text: 'text-yellow-800' };
      case 'General': return { bg: 'bg-blue-100', text: 'text-blue-800' };
      case 'Event': return { bg: 'bg-purple-100', text: 'text-purple-800' };
      case 'Academic': return { bg: 'bg-green-100', text: 'text-green-800' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-800' };
    }
  }

  getCategoryIcon(category: AnnouncementCategory): string {
    switch (category) {
      case 'Important': return 'bi-exclamation-triangle-fill';
      case 'General': return 'bi-info-circle-fill';
      case 'Urgent': return 'bi-exclamation-circle-fill';
      case 'Event': return 'bi-calendar-event-fill';
      case 'Academic': return 'bi-mortarboard-fill';
      default: return 'bi-info-circle';
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
