// src/app/services/alert.service.ts
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';

export interface AlertConfig {
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  confirmText: string;
  cancelText?: string;
  showCancel?: boolean;
  promiseResolver?: (value: boolean | PromiseLike<boolean>) => void;
}

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private alertSubject = new BehaviorSubject<AlertConfig | null>(null);
  public alert$: Observable<AlertConfig | null> = this.alertSubject.asObservable();

  constructor() { }

  async success(title: string, message: string): Promise<void> {
    await this.showAlert({
      type: 'success',
      title,
      message,
      confirmText: 'OK',
      showCancel: false
    });
  }

  async error(title: string, message: string): Promise<void> {
    await this.showAlert({
      type: 'error',
      title,
      message,
      confirmText: 'OK',
      showCancel: false
    });
  }

  async warning(title: string, message: string): Promise<void> {
    await this.showAlert({
      type: 'warning',
      title,
      message,
      confirmText: 'OK',
      showCancel: false
    });
  }

  async info(title: string, message: string): Promise<void> {
    await this.showAlert({
      type: 'info',
      title,
      message,
      confirmText: 'OK',
      showCancel: false
    });
  }

  confirm(config: Omit<AlertConfig, 'showCancel' | 'promiseResolver'>): Promise<boolean> {
    return this.showAlert({
      ...config,
      type: config.type || 'warning',
      showCancel: true,
      confirmText: config.confirmText || 'Confirm',
      cancelText: config.cancelText || 'Cancel'
    });
  }

  private showAlert(config: AlertConfig): Promise<boolean> {
    return new Promise((resolve) => {
      config.promiseResolver = resolve;
      this.alertSubject.next(config);
    });
  }

  resolveAlert(result: boolean): void {
    const currentAlert = this.alertSubject.value;
    if (currentAlert?.promiseResolver) {
      currentAlert.promiseResolver(result);
      this.alertSubject.next(null);
    }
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

  async showDeleteConfirmation(itemName: string, itemType: string = 'item'): Promise<boolean> {
    return await this.confirm({
      type: 'warning',
      title: `Delete ${itemType}`,
      message: `Are you sure you want to delete ${itemName}? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel'
    });
  }

  // 🔴 NEW METHOD: Clears the current alert manually
  clearAlert(): void {
    this.alertSubject.next(null);
  }
}
