import { Component, OnInit } from '@angular/core';
import { CourceService } from 'src/app/services/cource.service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-course-affecte',
  templateUrl: './course-affecte.component.html',
  styleUrls: ['./course-affecte.component.css']
})
export class CourseAffecteComponent implements OnInit {
  courses:any={};
  teacherId:any;
  token:any;
  constructor( private courceService:CourceService) { }
  
  ngOnInit() {
    const token = sessionStorage.getItem('token'); // Assurez-vous que le token est stocké dans sessionStorage
    if (token) {
      const decodedToken: any = jwtDecode(token);
      this.teacherId = decodedToken.id; // Utilisez l'ID décodé

    this.courceService.getCoursesForTeacher(this.teacherId).subscribe(
      (response) => {
        this.courses = response.courses; // Mettez à jour la liste des cours dans le composant
      },
     
    );
  }
  }
}
