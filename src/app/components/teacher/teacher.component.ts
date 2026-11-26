import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-teacher',
  templateUrl: './teacher.component.html',
  styleUrls: ['./teacher.component.css']
})
export class TeacherComponent implements OnInit {
  teacherTab:any={};
  constructor(private userService:UserService) { }

  ngOnInit(): void {
    this.userService.getAllTeacher().subscribe(
      (data)=>{
        this.teacherTab=data.teacher;
      }
    );
  }

}
