import { CommonModule, Location } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { Review } from '../../core/model';
import { AuthService } from '../../security/auth.service';
import { ReviewService } from '../../review/review.service';
import { BooksService, type BookList } from '../books.service';

@Component({
  selector: 'app-book-info',
  imports: [CommonModule, RouterLink],
  templateUrl: './book-info.component.html',
  styleUrl: './book-info.component.css'
})
export class BookInfoComponent {
  book: BookList | null = null;
  userReview: Review | null = null;
  userReviewLoading = false;
  userReviewErrorMessage = '';
  loading = true;
  errorMessage = '';

  constructor(
    private booksService: BooksService,
    private reviewService: ReviewService,
    private auth: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private title: Title
  ) { }

  ngOnInit(): void {
    this.title.setTitle('Informações do livro');

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isInteger(id) || id < 1) {
      this.loading = false;
      this.errorMessage = 'Livro não encontrado.';
      return;
    }

    this.loadBook(id);
  }

  async loadBook(id: number): Promise<void> {
    try {
      this.book = await this.booksService.findById(id);
      this.title.setTitle(this.book.name);
      await this.loadUserReview(id);
    } catch (error: unknown) {
      if (error instanceof HttpErrorResponse && (error.status === 401 || error.status === 403)) {
        this.router.navigate(['/login']);
        return;
      }

      console.error('Não foi possível carregar as informações do livro.', error);
      this.errorMessage = error instanceof HttpErrorResponse && error.status === 404
        ? 'Livro não encontrado.'
        : 'Não foi possível carregar as informações do livro. Tente novamente.';
    } finally {
      this.loading = false;
    }
  }

  private async loadUserReview(bookId: number): Promise<void> {
    if (!this.auth.jwtPayload?.sub) {
      return;
    }

    this.userReviewLoading = true;
    try {
      const reviews = await this.reviewService.listByUser();
      this.userReview = reviews.find(review => Number(review.book?.id) === bookId) ?? null;
    } catch (error: unknown) {
      if (error instanceof HttpErrorResponse && (error.status === 401 || error.status === 403)) {
        this.router.navigate(['/login']);
      }

      console.error('Não foi possível verificar a review do usuário para este livro.', error);
      this.userReviewErrorMessage = 'Não foi possível verificar sua review.';
    } finally {
      this.userReviewLoading = false;
    }
  }

  coverUrl(cover: string): string {
    return `/CapasLibControl/${encodeURIComponent(cover)}`;
  }

  goBack(): void {
    this.location.back();
  }
}
