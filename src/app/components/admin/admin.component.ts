import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CourceService } from 'src/app/services/cource.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  activeTab: string = 'home';
  assignForm!:FormGroup;
  assignData = {
    courseId: '',    // L'identifiant du cours
    teacherId: '',   // L'identifiant de l'enseignant
    studentId: []    // Un seul identifiant étudiant à la fois
  };
  courses:any;
  teachers:any;
  students:any;
  constructor( private userService:UserService, private courceService:CourceService) { }

  ngOnInit() {
    this.userService.getAllTeacher().subscribe(
      (data)=>{
        console.log("here data",data.teacher);

        this.teachers=data.teacher
      }
    );
    this.userService.getAllStudent().subscribe(
      (data)=>{
        console.log("here data",data.students);

        this.students=data.students;
      }
    );
    this.courceService.getAllCours().subscribe(
      (data)=>{
        console.log("here data",data.cources);

        this.courses=data.cources;
      }
    );
  }
  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
  assignStudentToTeacher(form: any) {
    if (form.valid) { // Vérifie que le formulaire est valide
      const assignDataToSend = {
        courseId: this.assignData.courseId,
        teacherId: this.assignData.teacherId,
        studentIds: this.assignData.studentId  // studentId contient la liste des étudiants sélectionnés
      };
  
      this.courceService.assignTeacherAndStudents(assignDataToSend).subscribe(
        (response) => {
          console.log('Affectation réussie', response);
          this.assignData = { courseId: '', teacherId: '', studentId: [] }; // Réinitialiser les données après affectation
          form.reset(); // Réinitialiser le formulaire
        },
        (error) => {
          console.error('Erreur lors de l\'affectation:', error);
        }
      );
    } else {
      console.error('Formulaire non valide');
    }
  }
  
 
  
}
  

