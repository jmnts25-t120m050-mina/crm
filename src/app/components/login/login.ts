import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { consts } from '../../consts';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  public email: string | null = null;
  public password: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  public onAuth(login: boolean = true) {
    if (this.email && this.password) {
      const resp = () => {
        this.router.navigate(['/']).then(_ => {});
      };
      const error = (err : any) => {
        const msg_id : string = err.error.error.message;
        if (msg_id == "EMAIL_NOT_FOUND") {
          this.onAuth(false);
        }
        else if (msg_id == "EMAIL_EXISTS") {
          this.onAuth();
        }
        else {
          alert(msg_id == "INVALID_LOGIN_CREDENTIALS" ? consts.INVALID_PASSWORD_ERROR : consts.GENERIC_AUTH_ERROR);
        }
      }
      this.authService.auth(this.email, this.password, login).subscribe({
        next: resp,
        error: error
      });
    }
  }
}
