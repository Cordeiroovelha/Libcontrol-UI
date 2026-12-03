import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';

import { AuthService } from '../security/auth.service';
import { ErrorHandlerService } from '../core/error-handler.service';
import { ReviewService } from '../review/review.service';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        {
          provide: ReviewService,
          useValue: {
            statistics: () => Promise.resolve({ totalReviews: 0, byCategory: [], byRate: [] }),
            listByUser: () => Promise.resolve([])
          }
        },
        { provide: ErrorHandlerService, useValue: { handle: () => undefined } },
        { provide: Title, useValue: { setTitle: () => undefined } },
        { provide: AuthService, useValue: { jwtPayload: {} } }
      ]
    }).compileComponents();
  });

  it('calculates the average rating weighted by reviews per rating', () => {
    const component = TestBed.createComponent(DashboardComponent).componentInstance;
    component.statistics = {
      totalReviews: 3,
      byCategory: [],
      byRate: [
        { rate: 4.5, total: 1 },
        { rate: 2.5, total: 2 }
      ]
    };

    expect(component.averageRating).toBeCloseTo(3.17, 2);
  });

  it('returns no average when there are no ratings', () => {
    const component = TestBed.createComponent(DashboardComponent).componentInstance;

    expect(component.averageRating).toBeNull();
  });
});
