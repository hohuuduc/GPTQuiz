import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Result } from '../models/quiz.model';

@Injectable({
  providedIn: 'root'
})
export class ResultService {
  private result: Result | undefined;

  constructor(private http: HttpClient) {}

  setResult(result: Result) {
    this.result = result;
  }

  getResult(): Result | undefined {
    return this.result;
  }

  saveResult(result: Result): Observable<any> {
    return this.http.post('/api/result', result);
  }
}
