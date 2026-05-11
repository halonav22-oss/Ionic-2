import { Component } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-task-modal',
  templateUrl: './add-task-modal.component.html',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class AddTaskModalComponent {
  title = '';
  description = '';
  priority: 'alta' | 'media' | 'baja' = 'media';

  constructor(private modalCtrl: ModalController) {}

  dismiss() {
    this.modalCtrl.dismiss();
  }

  save() {
    if (this.title.trim()) {
      this.modalCtrl.dismiss({
        title: this.title,
        description: this.description,
        priority: this.priority
      });
    }
  }
}