import { Routes } from '@angular/router';

import { BooksListComponent } from './books/books-list/books-list.component';
import { BookInfoComponent } from './books/book-info/book-info.component';

import { LoginFormComponent } from './security/login-form/login-form.component';
import { authGuard } from './security/auth.guard';

import { ReviewListComponent } from './review/review-list/review-list.component';
import { ReviewRegisterComponent } from './review/review-register/review-register.component'
import { UserRegisterComponent } from './users/user-register/user-register.component';
import { PageNotFoundComponent } from './core/page-not-found.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
    { path: '', redirectTo: '/books', pathMatch: 'full' },
    { path: 'dashboard', 
        component: DashboardComponent,
        canActivate: [authGuard] 
    },
    { path: 'books', 
        component: BooksListComponent,
        canActivate: [authGuard]
    },
    { path: 'users/new', component: UserRegisterComponent },

    { path: 'login', component: LoginFormComponent },

    { path: 'reviews', 
        component: ReviewListComponent,
        canActivate: [authGuard]
    },
    { path: 'reviews/new', 
        component: ReviewRegisterComponent,
        canActivate: [authGuard]
    },
    { path: 'reviews/:id', 
        component: ReviewRegisterComponent,
        canActivate: [authGuard]
    },
    { path: 'books/:id', 
        component: BookInfoComponent,
        canActivate: [authGuard] 
    },
    { path: 'page-not-found', component: PageNotFoundComponent },
    { path: '**', redirectTo: 'page-not-found'} // importante que seja a última rota
];
