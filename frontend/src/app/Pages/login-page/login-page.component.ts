import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  standalone: true,
  imports: [FormsModule],
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {
  username: string = '';
  password: string = '';
  showPassword: boolean = false;

  constructor(private router: Router) {}

  onLogin() {
    console.log('Username:', this.username, 'Password:', this.password);

    // Example login check (replace with real backend call later)
    if (this.username === 'test' && this.password === '1234') {
      // Navigate to dashboard or home
      this.router.navigate(['/dashboard']);
    } else {
      alert('Invalid credentials!');
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
