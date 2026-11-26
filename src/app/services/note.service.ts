import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NoteService {
noteUrl="http://localhost:3000/notes";
  constructor(private http:HttpClient) { }
  addNote(obj:any){
    return this.http.post<{isAdded:boolean,msg:string}>(this.noteUrl,obj);
  }
  editNote(obj:any){
    return this.http.put<{msg:string}>(this.noteUrl,obj);
  }
  
  getAllNotes(){
    return this.http.get<{notes:any}>(this.noteUrl);
  }
  getAllNotesTeacher(id:any){
    return this.http.get<{notes:any}>(`${this.noteUrl}/teacher/${id}`);
  }
  getAllNotesStudent(id:any){
    return this.http.get<{notes:any}>(`${this.noteUrl}/student/${id}`);
  }
  
  getNoteById(id:any){
    return this.http.get<{note:any}>(`${this.noteUrl}/${id}`);
  }
  
  deleteNoteById(id:any){
    return this.http.delete<{ isDeleted: boolean }>(`${this.noteUrl}/${id}`);
  }
  searchCNote(obj:any){
    return this.http.post<{search:any}>(this.noteUrl+"/searchNote",obj);
  }









}
