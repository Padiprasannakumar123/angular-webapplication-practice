import { Component, inject, output, signal } from '@angular/core';
import { InvestmentResultService } from '../investment-results/investment-result.service';

@Component({
  selector: 'app-user-input',
  standalone: false,
  templateUrl: './user-input.html',
  styleUrl: './user-input.css',
})
export class UserInput {
  initialInvestment = signal("0");
  yearlyContribution = signal("0");
  expectedReturn = signal("5");
  duration =  signal("10");
  calculateInvestmentResults = inject(InvestmentResultService);

  onCalculate(): void {
    this.calculateInvestmentResults.calculateInvestmentResults({
      initialInvestment: +this.initialInvestment(),
      annualInvestment: +this.yearlyContribution(),
      expectedReturn: +this.expectedReturn(),
      duration: +this.duration(),
    });
    this.initialInvestment.set("0");
    this.yearlyContribution.set("0");
    this.expectedReturn.set("5");
    this.duration.set("10");
  }
}
