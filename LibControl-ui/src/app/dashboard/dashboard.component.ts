
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import { ChartModule } from 'primeng/chart';

import { ReviewService } from './../review/review.service';
import { ErrorHandlerService } from '../core/error-handler.service';
import { Review, ReviewRateStatistic, ReviewStatistics } from '../core/model';
import { AuthService } from '../security/auth.service';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    RouterLink,
    ChartModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  reviews: Review[] = [];

  statistics: ReviewStatistics = {
    totalReviews: 0,
    byCategory: [],
    byRate: []
  };

  typeLabels: Record<string, string> = {
    NACIONAL: 'Nacional',
    INTERNACIONAL: 'Internacional',
    GASTRONOMIA: 'Gastronomia',
    TERROR: 'Terror',
    FILOSOFIA: 'Filosofia',
    AVENTURA: 'Aventura'
  };

  chartData: any;

  chartOptions = {
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  constructor(
    private ReviewService : ReviewService,
    private errorHandler: ErrorHandlerService,
    private title: Title,
    public auth: AuthService
  ) { }

  ngOnInit(): void {
    this.title.setTitle('Dashboard');
    this.loadStatistics();
    this.loadReviews();
  }

  loadStatistics() : void {
    this.ReviewService.statistics()
      .then(statistics => {
        this.statistics = statistics;
        this.buildChart();
      })
      .catch(error => this.errorHandler.handle(error));
  }

  loadReviews(): void {
    this.ReviewService.listByUser()
      .then(reviews => {
        this.reviews = reviews;
      })
      .catch(error => {
        if (error.status === 404) {
          this.reviews = [];
          return;
        }
        this.errorHandler.handle(error);
      });
  }

  buildChart(): void {
    this.chartData = {
      labels: this.statistics.byCategory.map(item => this.typeLabels[item.category]),
      datasets: [
        {
          data: this.statistics.byCategory.map(item => item.total),
          backgroundColor: [
            '#00E054', 
            '#FF8000', 
            '#40BCF4', 
            '#dc3545', 
            '#7700ff', 
            '#ff075a'],
        }
      ]
    };
  }

  get recentReviews(): Review[] {
    return [...this.reviews]
      .sort((a, b) => this.reviewTimestamp(b) - this.reviewTimestamp(a))
      .slice(0, 2);
  }

  get averageRating(): number | null {
    const ratings = this.statistics.byRate;
    const totalReviews = ratings.reduce((total, item) => total + item.total, 0);
    if (totalReviews === 0) {
      return null;
    }

    const totalRating = ratings.reduce((total, item) => total + item.rate * item.total, 0);
    return totalRating / totalReviews;
  }

  get ratingDistribution(): ReviewRateStatistic[] {
    return [...this.statistics.byRate].sort((a, b) => b.rate - a.rate);
  }

  get maxRatingCount(): number {
    return Math.max(1, ...this.statistics.byRate.map(item => item.total));
  }

  ratingPercentage(total: number): number {
    return (total / this.maxRatingCount) * 100;
  }

  coverUrl(cover: string): string {
    return `/CapasLibControl/${encodeURIComponent(cover)}`;
  }

  private reviewTimestamp(review: Review): number {
    if (review.date instanceof Date) {
      return review.date.getTime();
    }

    const date = String(review.date);
    const parts = date.split('/').map(Number);
    if (parts.length === 3) {
      return new Date(parts[2], parts[1] - 1, parts[0]).getTime() || 0;
    }

    return Date.parse(date) || 0;
  }
}
