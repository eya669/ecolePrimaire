import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import { jwtDecode } from 'jwt-decode';


@Component({
  selector: 'app-student-teacher-tab',
  templateUrl: './student-teacher-tab.component.html',
  styleUrls: ['./student-teacher-tab.component.css']
})
export class StudentTeacherTabComponent implements OnInit {
  studentsTab:any=[];
  user: any;
  token: any;
  teacherId: any;
  constructor(private router: Router,
    private userService: UserService) { }

  ngOnInit() {
    const token = sessionStorage.getItem('token');
    if (token) {
      const decodedToken: any = jwtDecode(token);
      this.teacherId = decodedToken.id; 
      this.userService.getStudentsByTeacherId(this.teacherId).subscribe(
        (data)=>{

          this.studentsTab=data.students
        }
      );

  }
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