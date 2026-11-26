import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CourceService } from 'src/app/services/cource.service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-courseteacher-tab',
  templateUrl: './courseteacher-tab.component.html',
  styleUrls: ['./courseteacher-tab.component.css']
})
export class CourseteacherTabComponent implements OnInit {
  coursesTab: any = [];
  constructor(private router: Router,
    private courceService: CourceService) { }
  user: any;
  token: any;
  teacherId: any;
  ngOnInit() {
    const token = sessionStorage.getItem('token'); // Assurez-vous que le token est stocké dans sessionStorage
    if (token) {
      const decodedToken: any = jwtDecode(token);
      this.teacherId = decodedToken.id; // Utilisez l'ID décodé
      console.log('Teacher ID received:', this.teacherId); // Vérifiez que l'ID est correct

    this.courceService.getCourseTeacher(this.teacherId).subscribe(
      (data) => {
        this.coursesTab = data.courses; // Assurez-vous que le tableau est correctement peuplé
      }
    );
    }
    //
  }
  

  
  goToInfo(id: number) {
    this.router.navigate([`infoCour/${id}`]);
  }
  goToEdit(id: number) {
    this.router.navigate([`editCource/${id}`]);
  }
  delete(id: number) {
  this.courceService.deleteCourById(id).subscribe(
    (response)=>{
      console.log("here response after delete",response);
      this.courceService.getAllCours().subscribe(
        (data)=>{
          this.coursesTab=data.cources;

        }
      );
    }
  );

  }
 

}
