import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule, AlertController } from '@ionic/angular';
import { TaskService, Task } from '../../services/task.service';
import { addIcons } from 'ionicons';
import { trash, refresh, checkmark, createOutline } from 'ionicons/icons';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class TaskDetailPage implements OnInit {
  task: Task | undefined;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
    private router: Router,
    private alertCtrl: AlertController
  ) {
    // Registramos los iconos necesarios
    addIcons({ trash, refresh, checkmark, createOutline });
  }

  ngOnInit() {
    // Obtenemos el ID de la URL y cargamos la tarea
    const id = parseInt(this.route.snapshot.paramMap.get('id') || '0');
    this.task = this.taskService.getTaskById(id);
  }

  toggleComplete() {
    if (this.task) {
      this.taskService.toggleComplete(this.task.id);
      // Refrescamos la referencia para que Angular detecte el cambio
      this.task = this.taskService.getTaskById(this.task.id);
    }
  }

  // RETO BONUS: Editar título con AlertController
  async editTitle() {
    if (!this.task) return;

    const alert = await this.alertCtrl.create({
      header: 'Editar Título',
      inputs: [
        {
          name: 'title',
          type: 'text',
          value: this.task.title,
          placeholder: 'Título de la tarea'
        }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            if (this.task && data.title) {
              this.task.title = data.title;
            }
          }
        }
      ]
    });
    await alert.present();
  }

  async deleteTask() {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar tarea',
      message: '¿Estás seguro? Esta acción no se puede deshacer.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { 
          text: 'Eliminar', 
          role: 'destructive', 
          handler: () => {
            if (this.task) {
              this.taskService.deleteTask(this.task.id);
              this.router.navigate(['/tabs/tab2']); // Volvemos a la lista
            }
          }
        }
      ]
    });
    await alert.present();
  }
}