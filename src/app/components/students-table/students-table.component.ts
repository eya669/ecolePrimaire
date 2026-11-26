import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-students-table',
  templateUrl: './students-table.component.html',
  styleUrls: ['./students-table.component.css']
})
export class StudentsTableComponent implements OnInit {
studentsTab:any=[];
  constructor(private router:Router,private userService:UserService) { }

  ngOnInit(): void {
  this.userService.getAllStudent().subscribe(
    (data)=>{
      this.studentsTab=data.students;
    }
  );
  }
  goToInfo(id:number){
    this.router.navigate([`infoStudent/${id}`]);
  }
  goToEdit(id:number){
    this.router.navigate([`editStudent/${id}`]);
  }
  delete(id:number){
    this.userService.deleteStudentById(id).subscribe(
      (response)=>{
        console.log("here response after delete",response);
        this.userService.getAllStudent().subscribe(
          (data)=>{
            this.studentsTab=data.students;
  
          }
        );
      }
    ); 

  }

}
