import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Studentlist } from './studentlist/studentlist';
import { Studentsdetails } from './studentsdetails/studentsdetails';

const routes: Routes = [
  {path:'students',component:Studentlist},
  {path:'students/:id',component:Studentsdetails}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
