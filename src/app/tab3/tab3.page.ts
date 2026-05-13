import { Component } from '@angular/core';
import { IonicModule, AlertController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/task.service';
import { AddTaskModalComponent } from '../components/add-task-modal/add-task-modal.component';

@Component({
  selector: 'app-tab3',
  templateUrl: './tab3.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class Tab3Page {
  completedTasks: any[] = [];
  stats = { total: 0, completed: 0, pending: 0 };
  userProfile = {
    name: 'Developer',
    email: 'developer@taskmate.app',
    role: 'Usuario activo'
  };

  constructor(
    private taskService: TaskService,
    private alertCtrl: AlertController,
    private modalCtrl: ModalController
  ) {}

  ionViewWillEnter() {
    this.updateProfile();
  }

  updateProfile() {
    const allStats = this.taskService.getStats();
    this.stats = allStats;
    this.completedTasks = this.taskService.getTasks().filter(t => t.completed);
  }

  doRefresh(event: any) {
    this.updateProfile();
    event.target.complete();
  }

  trackById(index: number, item: any) {
    return item.id;
  }

  getPriorityColor(priority: string) {
    switch(priority) {
      case 'alta': return 'danger';
      case 'media': return 'warning';
      default: return 'success';
    }
  }

  undoComplete(task: any) {
    task.completed = false;
    this.taskService.updateTask(task);
    this.updateProfile();
  }

  async openEditModal(task: any) {
    const modal = await this.modalCtrl.create({
      component: AddTaskModalComponent,
      componentProps: {
        title: task.title,
        description: task.description,
        priority: task.priority,
        category: task.category,
        dueDate: task.dueDate,
        isEdit: true
      }
    });

    await modal.present();
    const { data } = await modal.onWillDismiss();

    if (data) {
      const updatedTask = { ...task, ...data };
      this.taskService.updateTask(updatedTask);
      this.updateProfile();
    }
  }

  async confirmDelete(task: any) {
    const alert = await this.alertCtrl.create({
      header: 'Borrar permanentemente',
      message: '¿Eliminar esta tarea del historial?',
      buttons: [
        { text: 'No' },
        { 
          text: 'Sí, borrar', 
          handler: () => {
            this.taskService.deleteTask(task.id);
            this.updateProfile();
          } 
        }
      ]
    });
    await alert.present();
  }

  async confirmClearAll() {
    const alert = await this.alertCtrl.create({
      header: 'Vaciar historial',
      message: '¿Quieres borrar TODAS las tareas completadas?',
      buttons: [
        { text: 'Cancelar' },
        { 
          text: 'Vaciar', 
          handler: () => {
            this.taskService.clearAll(); // Asegúrate que clearAll esté en el servicio
            this.updateProfile();
          } 
        }
      ]
    });
    await alert.present();
  }
}