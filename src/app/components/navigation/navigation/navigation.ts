import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth-service';

@Component({
  imports: [RouterModule],
  selector: 'app-navigation',
  styleUrl: './navigation.css',
  templateUrl: './navigation.html',
})
export class Navigation {
  public isLogin = signal(true);

  constructor(private auth: AuthService) {
    this.setLogin();
    auth.onLoginEvent.subscribe(() => {
      this.setLogin();
    })
  }

  public onLogout() {
    this.auth.logout();
    this.setLogin();
  }

  private setLogin() {
    this.isLogin.set(!this.auth.loggedIn());
  }
}
