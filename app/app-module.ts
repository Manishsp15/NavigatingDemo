import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Studentlist } from './studentlist/studentlist';
import { Studentsdetails } from './studentsdetails/studentsdetails';
import { Pipesdemo } from './pipesdemo/pipesdemo';

@NgModule({
  declarations: [
    App,
    Studentlist,
    Studentsdetails,
    Pipesdemo
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [Pipesdemo]
})
export class AppModule { }
