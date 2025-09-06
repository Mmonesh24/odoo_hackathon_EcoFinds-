import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'Register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register-page.component.html',
  styleUrls: ['./register-page.component.css']
})
export class RegisterPageComponent {
  username: string = '';
  email: string = '';
  password: string = '';

  onRegister(form: NgForm) {
    if (form.valid) {
      console.log('Form submitted!');
      console.log('Username:', this.username);
      console.log('Email:', this.email);
      console.log('Password:', this.password);

      // TODO: Call backend API for signup
      alert('Account created successfully!');
    } else {
      alert('Please fill out all fields correctly.');
    }
  }
}
