import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface Todo {
  id?: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})


export class ServicesApi {
  private http = inject(HttpClient)
  private apiUrl = 'https://69c9e600ba5984c44bf25d84.mockapi.io/api/work/workitem'

  getTodos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addTodos(newTodo: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, newTodo);
  }
  // PUT: Cập nhật toàn bộ hoặc PATCH: Cập nhật một phần (cần ID và body)
  updateTodo(id: number, changes: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, changes);
  }

  // DELETE: Xóa (chỉ cần ID)
  deleteTodo(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }


  get() : Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl)
  }
}
