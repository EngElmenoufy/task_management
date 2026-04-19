import { AuthService } from 'src/app/core/services/auth.service';
import { Injectable, OnInit } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthHeaderInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}
  private token: string | null = null;

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    this.token = this.authService.getToken();

    const authUrls: string[] = ['Tasks', 'User'];

    const isInclude = authUrls.some((endpoint) =>
      request.url.includes(endpoint),
    );

    if (isInclude && this.token) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${this.token}`,
        },
      });
    }

    return next.handle(request);
  }
}
