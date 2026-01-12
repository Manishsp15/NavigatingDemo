import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-studentlist',
  standalone: false,
  templateUrl: './studentlist.html',
  styleUrl: './studentlist.css',
})
export class Studentlist {
  students = [
    { id: 101, name: "Jack",score:99 },
    { id: 102, name: "Adam",score:78 },
    { id: 103, name: "Ana",score:90},
    

  ];
  constructor(private route: Router) {

  }
  viewDetails(studentid: number) {
    //const data=this.students.find(s => s.id === studentid);
    // this.route.navigate(['/students', studentid], { queryParams: { source:data } })
  
//   const users = [
//     { id: 1, name: 'Alice', email: 'alice@example.com' },
//     { id: 2, name: 'Bob', email: 'bob@example.com' },
//     { id: 3, name: 'Charlie', email: 'charlie@example.com' }
// ];
// const userIdToFind = 2;
 
 
const foundUser = this.students.find(s => s.id === studentid);
 
//console.log(foundUser);
this.route.navigate(['/students', studentid], { queryParams: { name:foundUser?.name,marks:foundUser?.score } })
}
}
