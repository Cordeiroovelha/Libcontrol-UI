import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

import { User } from '../core/model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  userUrl = `${environment.apiUrl}/user`;

  constructor(private http: HttpClient) { }

  async add(user: User): Promise<User> {
      const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      const body = User.toJson(user);
      return await firstValueFrom(this.http.post<User>(this.userUrl, body, { headers }));
    }
}
