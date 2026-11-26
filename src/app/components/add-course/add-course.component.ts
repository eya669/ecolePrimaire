import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { response } from 'express';
import { CourceService } from 'src/app/services/cource.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.component.html',
  styleUrls: ['./add-course.component.css']
})
export class AddCourseComponent implements OnInit {
course:any={};
users:any={};
courseForm!:FormGroup;
  constructor( private router:Router, private courService:CourceService,
    private userService:UserService
  ) { }
                 
  ngOnInit(): void {
    this.userService.getAllTeacher().subscribe(
      (data)=>{
        console.log("here data",data.teacher);

        this.users=data.teacher
      }
    );
  }
  addCourse(){
    
   this.courService.addCour(this.course).subscribe(
    (response)=>{
      this.router.navigate(['/']);
    }
   );

  }

}
