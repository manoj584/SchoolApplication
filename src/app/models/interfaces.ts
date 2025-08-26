export interface Student {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    grade: string;
    status: 'Active' | 'Inactive';
    initials: string;
}

export interface Teacher {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    subject: string;
    experience: number;
    classes: string[];
    initials: string;
}

export interface Subject {
    id: string;
    name: string;
    code: string;
    instructor: string;
    grade: string;
    students: number;
    schedule: string;
    duration: string;
}

export interface Announcement {
    id: string;
    title: string;
    content: string;
    author: string;
    date: string;
    priority: 'General' | 'Important' | 'Urgent';
    views: number;
    dueDate?: string;
}

export interface AttendanceRecord {
    studentId: string;
    studentFirstName: string;
    studentLastName: string;
    initials: string;
    status: 'present' | 'absent' | 'late';
    notes?: string;
}

export interface Result {
    studentId: string;
    studentFirstName: string;
    studentLastName: string;
    initials: string;
    score: number;
    grade: string;
    comments: string;
}

export interface Class {
    id: string;
    grade: string;
    section: string;
    classTeacher: string;
    students: number;
    maxCapacity: number;
    subjects: string[];
    academicYear: string;
    status: 'Active' | 'Inactive';
    classroom: string;
}