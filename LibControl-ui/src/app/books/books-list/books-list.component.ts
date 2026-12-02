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
  selectedRated: number | null = null;

  get categories(): string[] {
    return [...new Set(this.Livros.map(livro => livro.category))].sort();
  }

  get ratings(): number[] {
    return [...new Set(this.Livros.map(livro => livro.rated))]
      .sort((a, b) => b - a);
  }

  get filteredBooks(): BookList[] {
    return this.Livros.filter(livro =>
      (!this.selectedCategory || livro.category === this.selectedCategory) &&
      (this.selectedRated === null || livro.rated === this.selectedRated)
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
