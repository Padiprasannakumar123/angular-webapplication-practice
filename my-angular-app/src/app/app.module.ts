import { NgModule } from "@angular/core";
import { AppComponent } from "./app";
import { BrowserModule } from "@angular/platform-browser";
import { Header } from "./components/header/header";
import { User } from "./components/user/user";
import { SharedModule } from "./shared/shared.module";
import { TasksModule } from "./components/tasks/tasks.module";

@NgModule({
    declarations: [AppComponent,Header, User],
    imports: [BrowserModule,SharedModule, TasksModule],
    bootstrap:[AppComponent]
})
export class AppModule {
}
