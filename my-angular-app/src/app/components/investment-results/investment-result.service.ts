import { Injectable, signal } from "@angular/core";
import { InvestmentInputModel } from "../../shared/models/investment-input.model";

@Injectable({
    providedIn: 'root'
})
export class InvestmentResultService {
    investmentResults = signal<{
        year: number;
        investmentValue: number;
        interest: number;
        totalInterest: number;
        investedCapital: number;
    }[] | undefined>(undefined);

    calculateInvestmentResults(payload: InvestmentInputModel) {
        const { initialInvestment, annualInvestment, expectedReturn, duration } = payload;
    
        const annualData: {
          year: number;
          investmentValue: number;
          interest: number;
          totalInterest: number;
          investedCapital: number;
        }[] = [];
        let investmentValue = initialInvestment;
    
        for (let i = 0; i < duration; i++) {
          const year = i + 1;
          const interestEarnedInYear = investmentValue * (expectedReturn / 100);
          investmentValue += interestEarnedInYear + annualInvestment;
          const totalInterest =
            investmentValue - annualInvestment * year - initialInvestment;
          annualData.push({
            year,
            investmentValue,
            interest: interestEarnedInYear,
            totalInterest,
            investedCapital: initialInvestment + annualInvestment * year,
          });
        }
        this.investmentResults.set(annualData);
      }
    
}