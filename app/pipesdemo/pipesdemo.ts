import { Component } from '@angular/core';

@Component({
  selector: 'app-pipesdemo',
  standalone: false,
  templateUrl: './pipesdemo.html',
  styleUrl: './pipesdemo.css',
})
export class Pipesdemo {
birthday:Date=new Date(1998,8,13,1,20,30);
studentname:string="Ana";
salary:number=34000;
num:number=456.789966;
score:number=89;
}
