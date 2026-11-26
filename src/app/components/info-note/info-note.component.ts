import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NoteService } from 'src/app/services/note.service';

@Component({
  selector: 'app-info-note',
  templateUrl: './info-note.component.html',
  styleUrls: ['./info-note.component.css']
})
export class InfoNoteComponent implements OnInit {
notee:any=[];
noteId:any;
  constructor( private noteService:NoteService,private activatedRoute:ActivatedRoute) { }

  ngOnInit() {
  this.noteId=this.activatedRoute.snapshot.params['id'];
  this.noteService.getNoteById(this.noteId).subscribe(
    (data)=>{
      this.notee=data.note;
    }
  );
  }

}
