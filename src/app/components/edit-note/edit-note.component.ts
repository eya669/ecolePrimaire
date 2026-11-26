import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NoteService } from 'src/app/services/note.service';

@Component({
  selector: 'app-edit-note',
  templateUrl: './edit-note.component.html',
  styleUrls: ['./edit-note.component.css']
})
export class EditNoteComponent implements OnInit {
  notee:any=[];
  noteForm!:FormGroup;
  noteId:any;
  constructor(private router:Router,private noteService :NoteService,
    private activatedRoute:ActivatedRoute
  ) { }

  ngOnInit() {
   this.noteId=this.activatedRoute.snapshot.params['id'];
   this.noteService.getNoteById(this.noteId).subscribe(
   (data)=>{
    this.notee=data.note;
   }
   );
  }
editNote(){
 this.noteService.editNote(this.notee).subscribe(
  (data)=>{
    console.log("here after update",data.msg);
 
  }
 );
 this.router.navigate(['admin']);
}
}
