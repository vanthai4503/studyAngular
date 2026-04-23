import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ServicesApi } from '../services-api';
import { signal } from '@angular/core';


@Component({
  selector: 'app-api-component',
  imports: [],
  templateUrl: './api-component.html',
  styleUrl: './api-component.scss',
})
export class ApiComponent {
  private dataService = inject(ServicesApi);

  // Khởi tạo một signal để chứa dữ liệu
  todos = signal<any[]>([]);

  ngOnInit() {
    this.dataService.getTodos() // hàm này trả về 1 Observable- dòng chảy dữ liệu
      .subscribe({ // đăng ký nhận dữ liệu
      next: (data) => { //server phản hồi thành công thì trả về data (giống thg res trong axios)
        this.todos.set(data); // Cập nhật signal
      },
      error: (err) => console.error('Lỗi rồi:', err)
    });
  }

  addTodo() {
  const newTask = { content: 'Học Angular 19', completed: false };

  this.dataService.addTodos(newTask).subscribe((response) => {
    // Cập nhật Signal: Lấy danh sách cũ + item mới từ server trả về
    this.todos.update(oldTodos => [response, ...oldTodos]);
  });
  }

  deleteTodo(id: number) {
  this.dataService.deleteTodo(id).subscribe(() => {
    // Cập nhật Signal: Lọc bỏ item vừa xóa
    this.todos.update(oldTodos => oldTodos.filter(t => t.id !== id));
  });
  }

  toggleComplete(todo: any) {
  const updatedData = { ...todo, completed: !todo.completed}; //completed: !todo.completed

  this.dataService.updateTodo(todo.id, updatedData).subscribe((response) => {
    // Cập nhật Signal: Tìm item đó và thay thế bằng dữ liệu mới
    this.todos.update(oldTodos =>
      oldTodos.map(t => t.id === todo.id ? response : t)
    );
  });
  }

  renameTodo(todo: any, newName: string) {
  // Tạo bản sao và chỉ đổi name
  const updatedData = { ...todo, content: newName };

  this.dataService.updateTodo(todo.id, updatedData).subscribe((response) => {
    // Cập nhật giao diện
    this.todos.update(oldTodos =>
      oldTodos.map(t => t.id === todo.id ? response : t)
    );
  });
}
}
