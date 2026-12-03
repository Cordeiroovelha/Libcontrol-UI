import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

export interface BookOption {
  id: number;
  name: string;
}

export interface BookList extends BookOption {
  author: string;
  release_date: number;
  category: string;
  rated: number;
  cover: string;
}

@Injectable({
  providedIn: 'root'
})
export class BooksService {

  booksUrl = `${environment.apiUrl}/books`;

  constructor(private http: HttpClient) { }

  async list(): Promise<BookList[]> {
    return await firstValueFrom(this.http.get<BookList[]>(this.booksUrl));
  }

  async findById(id: number): Promise<BookList> {
    return await firstValueFrom(this.http.get<BookList>(`${this.booksUrl}/${id}`));
  }
  
}