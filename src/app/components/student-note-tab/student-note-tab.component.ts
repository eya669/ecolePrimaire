import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NoteService } from 'src/app/services/note.service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-student-note-tab',
  templateUrl: './student-note-tab.component.html',
  styleUrls: ['./student-note-tab.component.css']
})
export class StudentNoteTabComponent implements OnInit {
  noteTab:any=[];
  token: any;
 studentId: any;
  constructor(private router:Router,private noteService:NoteService) { }

  ngOnInit(){
    const token = sessionStorage.getItem('token');
    if (token) {
      const decodedToken: any = jwtDecode(token);
      this.studentId = decodedToken.id; 
      this.noteService.getAllNotesStudent(this.studentId).subscribe(
        (data)=>{
          this.noteTab=data.notes;
        }
      );
      
  }
}
  
  goToInfo(id:number){
    this.router.navigate([`infoNote/${id}`]);

  }

}
