import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-teacher-table',
  templateUrl: './teacher-table.component.html',
  styleUrls: ['./teacher-table.component.css']
})
export class TeacherTableComponent implements OnInit {
  teacherTab: any = {};

  isButtonDisabled: boolean = false; // Le bouton est actif au début
  constructor(private router: Router, private userService: UserService) { }

  ngOnInit() {
    this.userService.getAllTeacher().subscribe(
      (data) => {
        this.teacherTab = data.teacher;

      }
    );
  }
  goToInfo(id: number) {

    this.router.navigate([`infoTeacher/${id}`]);


  }
  goToEdit(id: number) {
    this.router.navigate([`editTeacher/${id}`]);

  }
  delete(id: number) {
    this.userService.deleteTeacherById(id).subscribe(
      (response) => {
        console.log("here response after delete", response);
        this.userService.getAllTeacher().subscribe(
          (data) => {
            this.teacherTab = data.teacher;

          }
        );
      }
    );

  }
  validate(id: string) {
    this.userService.validateTeacher(id).subscribe(
      (data) => {
        // Vérifiez si data.user existe avant de l'afficher
        if (data && data.user) {
          console.log('teacher valide:', data.msg);
          console.log('info teacher:', data.user);
           // Mettre à jour l'état de validation dans le tableau local
        const teacher = this.teacherTab.find((t: any) => t._id === id);
        if (teacher) {
          teacher.isActive = true; // Marque l'enseignant comme validé
        }
          // Trouver l'enseignant avec l'ID correspondant
          
        } 
      },

    );
    this.ngOnInit();
  }
}
