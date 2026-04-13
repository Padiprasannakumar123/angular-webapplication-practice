import { Component, inject } from '@angular/core';
import { InvestmentResultService } from './investment-result.service';

@Component({
  selector: 'app-investment-results',
  standalone: false,
  templateUrl: './investment-results.html',
  styleUrl: './investment-results.css',
})
export class InvestmentResults {
  investmentResults = inject(InvestmentResultService);
  results = this.investmentResults.investmentResults.asReadonly();
}
