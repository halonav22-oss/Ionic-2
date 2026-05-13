import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonicModule, NavController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class TaskDetailPage implements OnInit {
  task: any;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
    private navCtrl: NavController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTaskById(id);
    if (!this.task) this.navCtrl.back();
  }

  // Añadida para corregir error TS2339
  toggleComplete() {
    this.task.completed = !this.task.completed;
    this.taskService.updateTask(this.task);
  }

  async editTitle() {
    const alert = await this.alertCtrl.create({
      header: 'Editar Título',
      inputs: [{ name: 'title', value: this.task.title, type: 'text' }],
      buttons: [
        { text: 'Cancelar' },
        {
          text: 'Guardar',
          handler: (data) => {
            this.task.title = data.title;
            this.taskService.updateTask(this.task);
          }
        }
      ]
    });
    await alert.present();
  }

  deleteTask() {
    this.taskService.deleteTask(this.task.id);
    this.navCtrl.back();
  }
}