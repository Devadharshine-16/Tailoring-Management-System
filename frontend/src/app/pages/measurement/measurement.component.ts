// src/app/pages/measurement/measurement.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-measurement',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, NavbarComponent],
  templateUrl: './measurement.component.html',
  styleUrls: ['./measurement.component.css']
})
export class MeasurementComponent {
  measurement = {
    customerName: '',
    chest: null,
    waist: null,
    hip: null,
    sleeveLength: null,
    pantLength: null
  };

  constructor(private http: HttpClient) {}

  submitMeasurement() {
    this.http.post('http://localhost:5000/api/measurements', this.measurement)
      .subscribe({
        next: () => alert('✅ Measurement saved!'),
        error: () => alert('❌ Failed to save measurement.')
      });
  }
}
