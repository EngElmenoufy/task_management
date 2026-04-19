import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { RegisterPayload } from '../models/register';
import { LoginPayload } from '../models/login';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private readonly cookieService = inject(CookieService);

  register(body: RegisterPayload): Observable<any> {
    return this.http.post(environment.authApi + 'register', body);
  }

  login(body: LoginPayload): Observable<any> {
    return this.http.post(environment.authApi + 'login', body);
  }

  saveToken(token: string): void {
    this.cookieService.set('token', token);
  }

  getToken(): string {
    return this.cookieService.get('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  removeToken(): void {
    this.cookieService.delete('token');
  }
}
