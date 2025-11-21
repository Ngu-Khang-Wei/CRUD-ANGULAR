import { HttpInterceptor } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class HttpIntercepterBasicAuthService implements HttpInterceptor {
  
  intercept(req: any, next: any) {
    const token = sessionStorage.getItem('token');
    if (token) {
      req = req.clone({ setHeaders: { Authorization: token } });
    }
    return next.handle(req);
  }
}
