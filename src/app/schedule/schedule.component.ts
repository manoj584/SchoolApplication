import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AlertConfig, AlertService } from '../services/alert.service';
interface Subject {
  id: string;
  name: string;
}

interface Instructor {
  id: string;
  name: string;
}

interface Room {
  id: string;
  name: string;
}

interface ClassScheduleEntry {
  timeSlotId: string;
  dayId: string;
  subjectId: string;
  instructorId: string;
  roomId: string;
}

interface ScheduleGridCell {
  subjectName?: string;
  instructorName?: string;
  roomName?: string;
  colorClass?: string; // Tailwind class for background color
  textColorClass?: string; // Tailwind class for text color
}

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.css']
})
export class ScheduleComponent implements OnInit {
  currentAlert: AlertConfig | null = null;

  constructor(private alertService: AlertService) {
    this.alertService.alert$.subscribe(alert => {
      this.currentAlert = alert;
    });
  }

  // Sample Data
  timeSlots: { id: string, display: string }[] = [
    { id: 'T900', display: '9:00 AM' },
    { id: 'T1030', display: '10:30 AM' },
    { id: 'T1200', display: '12:00 PM' },
    { id: 'T1400', display: '2:00 PM' },
    { id: 'T1530', display: '3:30 PM' }
  ];

  daysOfWeek: { id: string, display: string }[] = [
    { id: 'MON', display: 'Monday' },
    { id: 'TUE', display: 'Tuesday' },
    { id: 'WED', display: 'Wednesday' },
    { id: 'THU', display: 'Thursday' },
    { id: 'FRI', display: 'Friday' }
  ];

  allSubjects: Subject[] = [
    { id: 'MATH-401', name: 'Advanced Mathematics' },
    { id: 'ENG-301', name: 'English Literature' },
    { id: 'CHEM-201', name: 'Chemistry Lab' },
    { id: 'PHY-205', name: 'Physics Fundamentals' },
    { id: 'HIST-101', name: 'World History' }
  ];

  allInstructors: Instructor[] = [
    { id: 'INST-DAVIS', name: 'Dr. Davis' },
    { id: 'INST-SMITH', name: 'Ms. Smith' },
    { id: 'INST-WILSON', name: 'Prof. Wilson' },
    { id: 'INST-JONES', name: 'Mr. Jones' }
  ];

  allRooms: Room[] = [
    { id: 'ROOM-101', name: 'Room 101' },
    { id: 'ROOM-203', name: 'Room 203' },
    { id: 'LAB-1', name: 'Lab 1' },
    { id: 'AUD-A', name: 'Auditorium A' }
  ];

  // This data would typically come from a backend/database
  initialScheduleData: ClassScheduleEntry[] = [
    { timeSlotId: 'T900', dayId: 'MON', subjectId: 'MATH-401', instructorId: 'INST-DAVIS', roomId: 'ROOM-101' },
    { timeSlotId: 'T900', dayId: 'TUE', subjectId: 'ENG-301', instructorId: 'INST-SMITH', roomId: 'ROOM-203' },
    { timeSlotId: 'T900', dayId: 'WED', subjectId: 'MATH-401', instructorId: 'INST-DAVIS', roomId: 'ROOM-101' },
    { timeSlotId: 'T900', dayId: 'THU', subjectId: 'ENG-301', instructorId: 'INST-SMITH', roomId: 'ROOM-203' },
    { timeSlotId: 'T900', dayId: 'FRI', subjectId: 'MATH-401', instructorId: 'INST-DAVIS', roomId: 'ROOM-101' },

    { timeSlotId: 'T1030', dayId: 'TUE', subjectId: 'CHEM-201', instructorId: 'INST-WILSON', roomId: 'LAB-1' },
    { timeSlotId: 'T1030', dayId: 'THU', subjectId: 'CHEM-201', instructorId: 'INST-WILSON', roomId: 'LAB-1' },
    { timeSlotId: 'T1030', dayId: 'MON', subjectId: 'PHY-205', instructorId: 'INST-JONES', roomId: 'ROOM-101' },
    { timeSlotId: 'T1030', dayId: 'WED', subjectId: 'PHY-205', instructorId: 'INST-JONES', roomId: 'ROOM-101' },

    { timeSlotId: 'T1400', dayId: 'MON', subjectId: 'CHEM-201', instructorId: 'INST-WILSON', roomId: 'LAB-1' },
    { timeSlotId: 'T1400', dayId: 'WED', subjectId: 'CHEM-201', instructorId: 'INST-WILSON', roomId: 'LAB-1' },
    { timeSlotId: 'T1400', dayId: 'FRI', subjectId: 'HIST-101', instructorId: 'INST-SMITH', roomId: 'ROOM-203' }
  ];

  // This will be the 2D array representing the schedule grid for the template
  scheduleGrid: ScheduleGridCell[][] = [];

  ngOnInit() {
    this.generateScheduleGrid();
  }

  generateScheduleGrid() {
    this.scheduleGrid = this.timeSlots.map(timeSlot => {
      return this.daysOfWeek.map(day => {
        const classEntry = this.initialScheduleData.find(entry =>
          entry.timeSlotId === timeSlot.id && entry.dayId === day.id
        );

        if (classEntry) {
          const subject = this.allSubjects.find(s => s.id === classEntry.subjectId);
          const instructor = this.allInstructors.find(i => i.id === classEntry.instructorId);
          const room = this.allRooms.find(r => r.id === classEntry.roomId);

          const colorClasses = this.getClassColorClass(classEntry.subjectId);

          return {
            subjectName: subject?.name,
            instructorName: instructor?.name,
            roomName: room?.name,
            colorClass: colorClasses.bg,
            textColorClass: colorClasses.text
          };
        } else {
          return {}; // Empty cell
        }
      });
    });
  }

  getClassColorClass(subjectId: string): { bg: string, text: string } {
    const bgColors = ['bg-blue-100', 'bg-green-100', 'bg-purple-100', 'bg-yellow-100', 'bg-pink-100', 'bg-indigo-100'];
    const textColors = ['text-blue-800', 'text-green-800', 'text-purple-800', 'text-yellow-800', 'text-pink-800', 'text-indigo-800'];

    // Simple hash to pick a color based on subjectId for consistency
    let hash = 0;
    for (let i = 0; i < subjectId.length; i++) {
      hash = subjectId.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash % bgColors.length);

    return {
      bg: bgColors[index],
      text: textColors[index]
    };
  }

  confirmAlert() {
    this.alertService.resolveAlert(true);
  }

  cancelAlert() {
    this.alertService.resolveAlert(false);
  }
}