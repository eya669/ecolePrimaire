import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CourceService {
courceUrl:string="http://localhost:3000/cources";
  constructor(private httpClient:HttpClient) { }

  addCour(obj:any){
    return this.httpClient.post<{msg:string}>(this.courceUrl,obj);
  }
  editCour(obj:any){
    return this.httpClient.put<{msg:string}>(this.courceUrl,obj);
  }
  
  getAllCours(){
    return this.httpClient.get<{cources:any}>(this.courceUrl);
  }
  getCourseTeacher(teacherId: string) {
    return this.httpClient.get<{ courses: any }>(`${this.courceUrl}/teacher/${teacherId}`);
}
  getCourseStudent(studentId: string) {
    return this.httpClient.get<{ courses: any }>(`${this.courceUrl}/student/${studentId}`);
}
  getCourById(id:any){
    return this.httpClient.get<{cource:any}>(`${this.courceUrl}/${id}`);
  }
  
  deleteCourById(id:any){
    return this.httpClient.delete<{ isDeleted: boolean }>(`${this.courceUrl}/${id}`);
  }
  
 
  // Méthode pour l'étudiant pour s'inscrire (ajout à pendingStudents)
  subscribeStudent(subscriptionData: { courseId: string; studentId: string }) {
    return this.httpClient.post(`${this.courceUrl}/subscribe`, subscriptionData);
  }

  // Méthode pour l'admin peut approuver ou rejeter une inscription
  approveSubscription(approvalData: { courseId: string; studentId: string; action: string }) {
    return this.httpClient.post(`${this.courceUrl}/approve`, approvalData);
  }
  assignTeacherAndStudents(assignData: { courseId: string, teacherId: string, studentIds: string[] }) {
    return this.httpClient.post(this.courceUrl + '/assign', assignData);
  } 
  getCoursesForTeacher(teacherId: string) {
    return this.httpClient.get<{courses: any}>(`${this.courceUrl}/admin/${teacherId}`);
  }
// Récupérer les cours avec les étudiants en attente
getCoursesWithPendingStudents() {
  return this.httpClient.get<{ courses: any }>(`${this.courceUrl}/students/pending`);
}
}


