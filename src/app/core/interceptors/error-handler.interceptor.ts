import { inject, Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class ErrorHandlerInterceptor implements HttpInterceptor {
  private readonly toastr = inject(ToastrService);

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((err: HttpErrorResponse) => {
        let errorMessage = 'An unexpected error occurred. Please try again.';

        // Handle readable API error response
        if (err.error?.msg) {
          errorMessage = err.error.msg;
        } else if (err.error?.message) {
          errorMessage = err.error.message;
        } else {
          // Fallback by status code
          switch (err.status) {
            case 0:
              errorMessage = 'Network error: Please check your connection.';
              break;

            case 400:
              errorMessage = 'Bad Request: Please verify your inputs.';
              break;

            case 401:
              errorMessage =
                'Unauthorized: Your session may have expired. Please log in again.';
              break;

            case 403:
              errorMessage =
                'Forbidden: You do not have permission to perform this action.';
              break;

            case 404:
              if (request.url.includes('forgotPasswords')) {
                errorMessage =
                  'No user found with this email address. Please double-check.';
              } else {
                errorMessage =
                  'Not Found: The requested resource does not exist.';
              }
              break;

            case 500:
              errorMessage =
                'Server Error: Something went wrong on the server. Please try again later.';
              break;

            case 503:
              errorMessage =
                'Service Unavailable: The server is temporarily unavailable.';
              break;

            default:
              const status = err.status.toString();
              errorMessage = `Unexpected server error (${status}).`;
              break;
          }
        }

        // Log full error for debugging
        console.error('HTTP Error', {
          status: err.status,
          message: err.message,
          backendMessage: err.error?.message || err.error?.msg,
          url: request.url,
        });

        // Show toast
        this.toastr.error(errorMessage);

        // Return a readable error to subscribers
        return throwError(() => new Error(errorMessage));
      }),
    );
  }
}
