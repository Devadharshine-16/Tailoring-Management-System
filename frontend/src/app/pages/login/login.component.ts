import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  loginSuccess: boolean = false;

  constructor(private http: HttpClient) {}

  onSubmit() {
    const loginData = {
      email: this.email,
      password: this.password
    };

    this.http.post('http://localhost:5000/api/login', loginData).subscribe({
      next: (res) => {
        this.loginSuccess = true;
        alert('✅ Login data sent and saved to MongoDB!');
      },
      error: (err) => {
        console.error('❌ Error sending login data:', err);
        alert('Login failed. Check backend connection.');
      }
    });
  }
}
