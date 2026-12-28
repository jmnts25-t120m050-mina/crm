import { EventEmitter, inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { tap } from 'rxjs';
import { AuthResponse } from '../models/auth-response';
import { Router } from '@angular/router';

@Service()
export class AuthService {
  public token = "";

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiKey = environment.apiKey;
  public onLoginEvent = new EventEmitter();

  constructor() {
    const token = localStorage.getItem("token");
    if (token) {
      this.token = JSON.parse(token);
    }
  }

  public loggedIn() : boolean {
    return this.token != "";
  }

  private onLogin() {
    localStorage.setItem("token", JSON.stringify(this.token));
    this.onLoginEvent.emit();
  }

  public auth(email: string, password: string, login: boolean = true) {
    return this.http.post<AuthResponse>(
      `https://identitytoolkit.googleapis.com/v1/accounts:${ login ? "signInWithPassword" : "signUp" }?key=` + this.apiKey,
      {
        email: email,
        password: password,
        returnSecureToken: true
      }
    ).pipe(
      tap((data) => {
        this.token = data.idToken;
        this.onLogin();
      })
    );
  }

  public logout() {
    localStorage.removeItem("token");
    this.token = "";
    this.router.navigate(['/auth']).then(_ => {});
  }
}
