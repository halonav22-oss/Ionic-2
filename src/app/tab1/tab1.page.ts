import { Component } from '@angular/core';
import { IonicModule, NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class Tab1Page {
  stats = { total: 0, completed: 0, pending: 0 };
  urgentTasks: any[] = [];
  
  // Añadimos estas dos variables que pide el error TS2339
  progressPercent: number = 0;
  progressValue: number = 0;

  constructor(
    private taskService: TaskService,
    private navCtrl: NavController
  ) {}

  ionViewWillEnter() {
    this.updateDashboard();
  }

  updateDashboard() {
    this.stats = this.taskService.getStats();
    this.urgentTasks = this.taskService.getTasksByPriority('alta').slice(0, 3);
    
    // Calculamos el progreso para que no de error el HTML (T03)
    if (this.stats.total > 0) {
      this.progressValue = this.stats.completed / this.stats.total;
      this.progressPercent = Math.round(this.progressValue * 100);
    } else {
      this.progressValue = 0;
      this.progressPercent = 0;
    }
  }

  goToTasks() {
    this.navCtrl.navigateForward('/tabs/tab2');
  }
}