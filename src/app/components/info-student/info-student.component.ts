import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-info-student',
  templateUrl: './info-student.component.html',
  styleUrls: ['./info-student.component.css']
})
export class InfoStudentComponent implements OnInit {
student:any=[];
studentId:any
  constructor(private router:Router,private userService:UserService,
    private activatedRoute:ActivatedRoute) { }

  ngOnInit(): void {
    this.studentId=this.activatedRoute.snapshot.params['id'];
    this.userService.getUserById(this.studentId).subscribe(
      (data)=>{
        this.student=data.user;
      }
    );
  }

}
