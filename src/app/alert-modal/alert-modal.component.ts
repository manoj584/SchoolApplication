// src/app/alert-modal/alert-modal.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { AlertService, AlertConfig } from '../services/alert.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-alert-modal',
  standalone: true,
  imports: [CommonModule, NgClass],
  templateUrl: './alert-modal.component.html',
  styleUrls: ['./alert-modal.component.css']
})
export class AlertModalComponent implements OnInit, OnDestroy {
  currentAlert: AlertConfig | null = null;
  private alertSubscription!: Subscription;

  constructor(private alertService: AlertService) { }

  ngOnInit() {
    this.alertSubscription = this.alertService.alert$.subscribe(alert => {
      this.currentAlert = alert;
    });
  }

  ngOnDestroy() {
    this.alertSubscription?.unsubscribe();
  }

  confirmAlert() {
    this.alertService.resolveAlert(true);
  }

  cancelAlert() {
    this.alertService.resolveAlert(false);
  }

  getAlertIcon(type: string): string {
    return this.alertService.getAlertIcon(type);
  }
}
