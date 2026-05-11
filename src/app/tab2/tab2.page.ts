import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

// Servicios y Modelos
import { TaskService, Task } from '../services/task.service';
import { AddTaskModalComponent } from '../components/add-task-modal/add-task-modal.component';

// Iconos
import { addIcons } from 'ionicons';
import { add, clipboardOutline } from 'ionicons/icons';

@Component({ 
  selector: 'app-tab2', 
  templateUrl: 'tab2.page.html',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule]
})
export class Tab2Page {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  selectedFilter: string = 'all';
  searchQuery: string = '';

  constructor(
    private taskService: TaskService, 
    private router: Router,
    private modalCtrl: ModalController,
    private toastCtrl: ToastController
  ) {
    addIcons({ add, clipboardOutline });
  }

  ionViewWillEnter() {
    this.tasks = this.taskService.getTasks();
    this.applyFilter(); // Usamos el nombre que tienes en el HTML
  }

  // Este es el método que llama tu HTML en (ionChange)="applyFilter()"
  applyFilter() {
    this.filteredTasks = this.tasks.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(this.searchQuery.toLowerCase());
      let matchesSegment = true;
      
      if (this.selectedFilter === 'pending') matchesSegment = !t.completed;
      else if (this.selectedFilter === 'done') matchesSegment = t.completed;
      
      return matchesSearch && matchesSegment;
    });
  }

  filterTasks(event: any) {
    this.searchQuery = event.target.value || '';
    this.applyFilter();
  }

  onToggle(task: Task) { 
    this.taskService.toggleComplete(task.id);
    this.applyFilter(); 
  }

  goToDetail(id: number) { 
    this.router.navigate(['/pages/task-detail', id]); 
  }

  async openAddModal() {
    const modal = await this.modalCtrl.create({
      component: AddTaskModalComponent
    });
    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data) {
      this.taskService.addTask({ ...data, completed: false });
      this.tasks = this.taskService.getTasks();
      this.applyFilter();

      const toast = await this.toastCtrl.create({
        message: '✅ Tarea creada correctamente',
        duration: 2000,
        color: 'success'
      });
      await toast.present();
    }
  }
}