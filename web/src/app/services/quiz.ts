import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Quiz } from '../models/quiz.model';

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  constructor(private http: HttpClient) {}

  getQuizzes(): Observable<Quiz[]> {
    return this.http.get<Quiz[]>('/api/quiz');
  }

  getQuiz(id: string): Observable<Quiz> {
    return this.http.get<Quiz>('/api/quiz', { params: { uuid: id } });
  }
}
