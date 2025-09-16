import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';  // Import RouterModule
import { NavbarComponent } from './navbar/navbar.component';  // Import NavbarComponent
import { routes } from './app.routes'; // Import your routes

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, RouterModule],  // Import RouterModule directly without .forRoot()
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
