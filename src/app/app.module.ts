import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EmployeeRegisterComponent } from './employee-register/employee-register.component';
import { DepartmentComponent } from './department/department.component';
import { SkillsComponent } from './skills/skills.component';
import { EmployeeCodePipe } from './pipe/employee-code.pipe';


@NgModule({
  declarations: [
    AppComponent,
    EmployeeRegisterComponent,
    DepartmentComponent,
    SkillsComponent,
    EmployeeCodePipe,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
