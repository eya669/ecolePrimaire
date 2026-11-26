import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';
import { jwtDecode } from 'jwt-decode';
import { CourceService } from 'src/app/services/cource.service';


@Component({
  selector: 'app-student-cource-tab',
  templateUrl: './student-cource-tab.component.html',
  styleUrls: ['./student-cource-tab.component.css']
})
export class StudentCourceTabComponent implements OnInit {
  coursesTab:any=[];
  studentId: any;

  constructor(private courceService:CourceService, private router:Router) { }

  ngOnInit(): void {
    const token = sessionStorage.getItem('token'); // Assurez-vous que le token est stocké dans sessionStorage
    if (token) {
      const decodedToken: any = jwtDecode(token);
      this.studentId = decodedToken.id; // Utilisez l'ID décodé 
  }

  this.courceService.getCourseStudent(this.studentId).subscribe(
    (data) => {
      this.coursesTab = data.courses;// Assurez-vous que le tableau est correctement peuplé

      console.log('Courses for student:', this.coursesTab); // Vérifie si les données sont récupérées

    }
   
  );
}
  goToInfo(id:number){
    this.router.navigate([`infoCour/${id}`]);
  }
  
 
   

}
