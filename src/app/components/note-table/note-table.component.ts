import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NoteService } from 'src/app/services/note.service';

@Component({
  selector: 'app-note-table',
  templateUrl: './note-table.component.html',
  styleUrls: ['./note-table.component.css']
})
export class NoteTableComponent implements OnInit {
  noteTab:any=[];
  constructor(private router:Router,private noteService:NoteService) { }

  ngOnInit() {
    this.noteService.getAllNotes().subscribe(
      (data)=>{
        console.log("here all notes",data.notes);
        this.noteTab=data.notes;
      }
      
    );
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
