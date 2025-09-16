import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = { email: '', password: '' };

  constructor(private auth: AuthService, private router: Router) { }

  login() {
    this.auth.login(this.credentials).subscribe((res) => {
      this.auth.saveToken(res.token);
      this.router.navigate(['/tasks']);
    });
  }
}
