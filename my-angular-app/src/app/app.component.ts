import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  investmentResults = signal<{
    year: number;
    investmentValue: number;
    interest: number;
    totalInterest: number;
    investedCapital: number;
  }[]>([]);


}
