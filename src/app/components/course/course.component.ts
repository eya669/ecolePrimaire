import { Component, Input, OnInit } from '@angular/core';
import { CourceService } from 'src/app/services/cource.service';
import { jwtDecode } from 'jwt-decode';


@Component({
  selector: 'app-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.css']
})
export class CourseComponent implements OnInit {
  courTab:any=[];
  @Input() obj:any;
  constructor(private courceService:CourceService) { }

  ngOnInit(){
    this.courceService.getAllCours().subscribe(
      (data)=>{
        console.log("here data cour",data);
        this.courTab=data.cources;
      }
    );
  }
  getStudentIdFromToken() {
    const token = sessionStorage.getItem('token');
    if (token) {
      const decodedToken: any = jwtDecode(token);
      return decodedToken.id; // Assurez-vous que 'id' est présent dans le token
    }
    return null;
  }

  subscribeToCourse(courseId: string) {
    const studentId = this.getStudentIdFromToken();

    if (studentId) {
      const subscriptionData = {
        courseId: courseId,
        studentId: studentId,
      };

      this.courceService.subscribeStudent(subscriptionData).subscribe(
        (response) => {
          console.log('Inscription en attente', response);
          alert('Your enrollment request is pending validation');
        },
        
      );
    } else {
      alert('You must be logged in to enroll in a course.');
    }
  }



}
