import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task.service';
import { Task } from '../models/task.model';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonProgressBar, IonList, IonItem, IonLabel, IonIcon, IonBadge, IonRow, IonGrid, IonCol, IonListHeader } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCol,
    IonRow,
    IonCardContent,
    IonGrid,
    IonCard,
    IonProgressBar,
    IonCardTitle,
    IonCardSubtitle,
    IonCardHeader,
    IonContent,
    IonToolbar,
    IonTitle,
    IonHeader
],
})
export class Tab1Page implements OnInit {
  tareasUrgentes: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    // Obtenemos solo las de prioridad 'alta'
    this.tareasUrgentes = this.taskService.getTasksByPriority('alta');
  }
}