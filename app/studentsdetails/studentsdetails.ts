import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-studentsdetails',
  standalone: false,
  templateUrl: './studentsdetails.html',
  styleUrl: './studentsdetails.css',
})
export class Studentsdetails implements OnInit {
  studentid!: string | null;
  name!: string | null;
  score!:string|null;
  constructor(private route: ActivatedRoute) {

  }
  ngOnInit(): void {
    this.route.paramMap.subscribe(p => (this.studentid = p.get('id')));
    this.route.queryParamMap.subscribe(p => { 
      this.name = p.get('name');
      //console.log(this.name);
       this.score = p.get('marks');
      //console.log(this.score);
    });
  }
}
