import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';  // Import Router

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, NavbarComponent],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  user = {
    email: '',
    password: ''
  };

  constructor(private http: HttpClient, private router: Router) {}  // Inject Router

  submitSignup() {
    this.http.post('http://localhost:5000/api/signup', this.user)
      .subscribe({
        next: () => {
          alert('✅ Signup successful! Redirecting to login...');
          this.router.navigate(['/login']);  // Navigate to login page
        },
        error: () => alert('❌ Signup failed, try again.')
      });
  }
}
