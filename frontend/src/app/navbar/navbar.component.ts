import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Import RouterModule here

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],  // Add RouterModule in imports array
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']  
})
export class NavbarComponent {}
