import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-info-teacher',
  templateUrl: './info-teacher.component.html',
  styleUrls: ['./info-teacher.component.css']
})
export class InfoTeacherComponent implements OnInit {
teacher:any=[];
teacherId:any;
  constructor( private router:Router,private userService:UserService,
    private activatedRoute:ActivatedRoute
  ) { }

  ngOnInit(){
    this.teacherId=this.activatedRoute.snapshot.params['id'];
    this.userService.getUserById(this.teacherId).subscribe(
      (data)=>{
        this.teacher=data.user;
      }
    );
  }

}
