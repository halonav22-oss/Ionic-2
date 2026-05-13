import { Component } from '@angular/core';
import { IonicModule, ModalController, NavController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../services/task.service';
import { AddTaskModalComponent } from '../components/add-task-modal/add-task-modal.component';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class Tab2Page {
  searchTerm: string = '';
  selectedPriority: string = 'all';
  filteredTasks: any[] = [];

  constructor(
    public taskService: TaskService,
    private modalCtrl: ModalController,
    private navCtrl: NavController,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    this.applyFilter();
  }

  // Getter para el HTML
  get hasActiveFilters(): boolean {
    return this.searchTerm !== '' || this.selectedPriority !== 'all';
  }

  applyFilter() {
    let tasks = this.taskService.getTasks();
    
    if (this.selectedPriority !== 'all') {
      tasks = tasks.filter(t => t.priority === this.selectedPriority);
    }
    
    if (this.searchTerm) {
      tasks = tasks.filter(t => 
        t.title.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    this.filteredTasks = tasks;
  }

  // Funciones que pedía tu terminal:
  onSearchChange(event: any) {
    this.searchTerm = event.detail.value;
    this.applyFilter();
  }

  onSegmentChange(event: any) {
    this.selectedPriority = event.detail.value;
    this.applyFilter();
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedPriority = 'all';
    this.applyFilter();
  }

  getPriorityColor(priority: string) {
    switch(priority) {
      case 'alta': return 'danger';
      case 'media': return 'warning';
      default: return 'success';
    }
  }

  async confirmDelete(task: any) {
    const alert = await this.alertCtrl.create({
      header: '¿Eliminar tarea?',
      message: `¿Estás seguro de que quieres borrar "${task.title}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { 
          text: 'Eliminar', 
          handler: () => {
            this.taskService.deleteTask(task.id);
            this.applyFilter();
          } 
        }
      ]
    });
    await alert.present();
  }

  doRefresh(event: any) {
    this.applyFilter();
    event.target.complete();
  }

  toggleComplete(task: any) {
    task.completed = !task.completed;
    this.taskService.updateTask(task);
    setTimeout(() => this.applyFilter(), 300);
  }

  async openAddModal() {
    const modal = await this.modalCtrl.create({
      component: AddTaskModalComponent
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data) {
      this.taskService.addTask(data);
      this.applyFilter();
    }
  }

  trackById(index: number, item: any) {
    return item.id;
  }

  goToDetail(id: number) {
    this.navCtrl.navigateForward(`/task-detail/${id}`);
  }
  async openEditModal(task: any) {
    const modal = await this.modalCtrl.create({
      component: AddTaskModalComponent,
      componentProps: {
        // Estos nombres deben coincidir con las variables del Modal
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
      // IMPORTANTE: Mantenemos el ID original de la tarea
      const taskToUpdate = { ...task, ...data };
      this.taskService.updateTask(taskToUpdate);
      this.applyFilter(); // Refresca la lista visualmente
    }
  }
}