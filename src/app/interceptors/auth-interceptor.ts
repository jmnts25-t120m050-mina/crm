import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  if (auth.loggedIn()) {
    const token = auth.token;
    const authRequest = req.clone({
      setParams: {
        auth: token
      }
    });
    return next(authRequest);
  }

  return next(req);
};
