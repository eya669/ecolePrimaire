import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NoteService } from 'src/app/services/note.service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-teacher-note-tab',
  templateUrl: './teacher-note-tab.component.html',
  styleUrls: ['./teacher-note-tab.component.css']
})
export class TeacherNoteTabComponent implements OnInit {
  noteTab:any=[];
  token: any;
  teacherId: any;
  constructor(private router:Router,private noteService:NoteService) { }

  ngOnInit(){
    const token = sessionStorage.getItem('token'); 
    if (token) {
      const decodedToken: any = jwtDecode(token);
      this.teacherId = decodedToken.id; 
      this.noteService.getAllNotesTeacher(this.teacherId).subscribe(
        (data)=>{
          this.noteTab=data.notes;
        }
      );
      
  }
    
  }
  goToInfo(id:number){
    this.router.navigate([`infoNote/${id}`]);

  }
goToEdit(id:number){
  this.router.navigate([`editNote/${id}`]);

}
delete(id:number){
  this.noteService.deleteNoteById(id).subscribe(
    (response)=>{
      console.log("here response after delete",response);
      this.noteService.getAllNotes().subscribe(
        (data)=>{
          this.noteTab=data.notes;

        }
      );
    }
  );  
}
}
