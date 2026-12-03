
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

import { ReviewService } from './../review/review.service';
import { ErrorHandlerService } from '../core/error-handler.service';
import { ReviewStatistics } from '../core/model';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  statistics: ReviewStatistics = {
    totalReviews: 0,
    byCategory: [],
    byRate: []
  };

  typeLabels: any = {
    NACIONAL: 'Nacional',
    INTERNACIONAL: 'Internacional',
    CULTURA: 'Cultura',
    TERROR: 'Terror',
    FILOSOFIA: 'Filosofia',
    AVENTURA: 'Aventura'
  };

  constructor(
    private ReviewService : ReviewService,
    private errorHandler: ErrorHandlerService,
    private title: Title
  ) { }

  ngOnInit(): void {
    this.title.setTitle('Dashboard');
    this.loadStatistics();
  }

  loadStatistics() : void {
    this.ReviewService.statistics()
      .then(statistics => {
        this.statistics = statistics;
      })
      .catch(error => this.errorHandler.handle(error));
  }
}
