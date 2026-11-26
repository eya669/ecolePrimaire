import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { CourceService } from 'src/app/services/cource.service';

import { NoteService } from 'src/app/services/note.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-add-note',
  templateUrl: './add-note.component.html',
  styleUrls: ['./add-note.component.css']
})
export class AddNoteComponent implements OnInit {
  notee: any = {};
  noteForm!: FormGroup;
  user: any;
  courses: any[] = []; // Déclaration de la liste des cours
  students: any[] = []; // Déclaration de la liste des étudiants
  token: any;
  teacherId: any;
  constructor(private router: Router, private noteService: NoteService, private userService: UserService, private courceService: CourceService) { }

  ngOnInit() {
    // get  courses teacher
    const token = sessionStorage.getItem('token'); // Assurez-vous que le token est stocké dans sessionStorage
    if (token) {
      const decodedToken: any = jwtDecode(token);
      this.teacherId = decodedToken.id; // Utilisez l'ID décodé
      console.log('Teacher ID received:', this.teacherId); // Vérifiez que l'ID est correct

      this.courceService.getCourseTeacher(this.teacherId).subscribe(
        (data) => {
          this.courses = data.courses; // Assurez-vous que le tableau est correctement peuplé
        }
      );
    }
    //get students teachers
    this.userService.getStudentsByTeacherId(this.teacherId).subscribe(
      (data)=>{

        this.students=data.students
      }
    );

  }
  addNote() {
    this.noteService.addNote(this.notee).subscribe(
      (response) => {
        console.log('Added note:', response);
        this.router.navigate(['/dashbordTeacher']);

      }
    );

  }


}
