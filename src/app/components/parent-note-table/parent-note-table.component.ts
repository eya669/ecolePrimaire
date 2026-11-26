import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { UserService } from 'src/app/services/user.service';


@Component({
  selector: 'app-parent-note-table',
  templateUrl: './parent-note-table.component.html',
  styleUrls: ['./parent-note-table.component.css']
})
export class ParentNoteTableComponent implements OnInit {
  noteTab:any=[];
  token: any;
  telChild:any;
  searchForm!:FormGroup;
  erreur:any;

  constructor(private router:Router, private userService : UserService) { }

  ngOnInit() {
    const token = sessionStorage.getItem('token');
    if (token) {
      const decodedToken: any = jwtDecode(token);
      this.telChild = decodedToken.telChild; 

  }
}
  goToInfo(id:number){
    this.router.navigate([`infoNote/${id}`]);

  }
  searchCourse() {
    this.userService.searchCoursesByChildPhone(this.telChild).subscribe(
      (data) => {
        // Supposons que data.courses contient les cours trouvés
        if (data && data.courses && data.courses.length > 0) {
          this.noteTab = data.courses;
          this.erreur = ''; 
        } else {
          // Si aucun cours n'est trouvé, afficher le message d'erreur
          this.erreur = 'No courses found for this phone number.';
        }
      },
      
    );
  }
  
  }
  
  

