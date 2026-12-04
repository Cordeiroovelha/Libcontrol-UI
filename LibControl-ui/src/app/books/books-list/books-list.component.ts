import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { BooksService, type BookList } from '../books.service';


@Component({
  selector: 'app-books-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  providers:[
    Title
  ],
  templateUrl: './books-list.component.html',
  styleUrl: './books-list.component.css'
})
export class BooksListComponent {
  Livros: BookList[] = [];
  showFilters = false;
  selectedCategory = '';
  minimumRated = 0;
  maximumRated = 5;

  get categories(): string[] {
    return [...new Set(this.Livros.map(livro => livro.category))].sort();
  }

  get filteredBooks(): BookList[] {
    return this.Livros.filter(livro =>
      (!this.selectedCategory || livro.category === this.selectedCategory) &&
      livro.rated >= this.minimumRated &&
      livro.rated <= this.maximumRated
    );
  }

  constructor(
    private booksService: BooksService,
    private title: Title,
    private router: Router
  ){ }

  ngOnInit(): void {
    this.title.setTitle('Livros disponiveis');
    this.list();
  }

  list(): void {
    this.booksService.list()
      .then(result => {
        this.Livros = result;
      })
      .catch(error => {
        if (error.status === 401 || error.status === 403) {
            this.router.navigate(['/login']);
        }
      });
  }

  coverUrl(cover: string): string {
    return `/CapasLibControl/${encodeURIComponent(cover)}`;
  }
}
