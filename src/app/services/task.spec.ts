import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TaskService] 
    });
    service = TestBed.inject(TaskService); 
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return initial tasks', () => {
    const tasks = service.getTasks();
    expect(tasks.length).toBe(3);
  });
});