import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { AboutComponent } from './pages/about/about.component';
import { MeasurementComponent } from './pages/measurement/measurement.component';
import { HomeComponent } from './pages/home/home.component';
import { SignupComponent } from './pages/signup/signup.component';  // Import SignupComponent

export const routes: Routes = [
  { path: '', component: HomeComponent }, // Default route is home
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },  // Add Signup route
  { path: 'about', component: AboutComponent },
  { path: 'measurement', component: MeasurementComponent },
  { path: '**', redirectTo: '' }  // Wildcard route for invalid URLs
];
