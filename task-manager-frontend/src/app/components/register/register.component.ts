import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user = { username: '', email: '', password: '' };

  constructor(private auth: AuthService, private router: Router) { }

  register() {
    this.auth.register(this.user).subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
