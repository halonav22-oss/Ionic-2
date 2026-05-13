import { Component, OnInit, Input } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-task-modal',
  templateUrl: './add-task-modal.component.html',
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class AddTaskModalComponent implements OnInit {
  @Input() isEdit: boolean = false;
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() priority: string = 'media';
  @Input() category: string = 'personal';
  @Input() dueDate: string | null = null;

  taskForm!: FormGroup;

  constructor(private fb: FormBuilder, private modalCtrl: ModalController) {}

  ngOnInit() {
    this.taskForm = this.fb.group({
      title: [this.title, [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      description: [this.description, Validators.maxLength(500)],
      priority: [this.priority, Validators.required],
      category: [this.category],
      dueDate: [this.dueDate, this.dueDateValidator]
    });
  }

  get titleError(): string {
    const ctrl = this.taskForm.get('title');
    if (ctrl?.hasError('required')) return 'El título es obligatorio';
    if (ctrl?.hasError('minlength')) return 'Mínimo 3 caracteres';
    if (ctrl?.hasError('maxlength')) return 'Máximo 100 caracteres';
    return '';
  }

  get dueDateError(): string {
    const ctrl = this.taskForm.get('dueDate');
    if (ctrl?.hasError('dateInPast')) return 'La fecha límite no puede ser anterior a hoy';
    return '';
  }

  dueDateValidator(control: any) {
    if (!control.value) {
      return null;
    }

    const selected = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selected.setHours(0, 0, 0, 0);

    return selected < today ? { dateInPast: true } : null;
  }

  cancel() {
    this.modalCtrl.dismiss();
  }

  save() {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }
    this.modalCtrl.dismiss(this.taskForm.value);
  }
}