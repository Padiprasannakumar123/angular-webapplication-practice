import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { App } from "./app.component";
import { InvestmentResults } from "./components/investment-results/investment-results";
import { UserInput } from "./components/user-input/user-input";
import { Header } from "./components/header/header";
import { FormsModule } from "@angular/forms";
import { CurrencyPipe } from "@angular/common";


@NgModule({
    declarations: [App, Header, UserInput, InvestmentResults],
    imports: [BrowserModule,FormsModule, CurrencyPipe],
    bootstrap: [App],
})
export class AppModule{

};