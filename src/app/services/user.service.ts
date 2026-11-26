import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  userUrl: string = "http://localhost:3000/users";

  constructor(private httpClient: HttpClient) { }

  //adduser(signup)
  //user{fn,ln,email,pwd,tel,role}

  addUser(obj: any, photo: File) {
    let fData = new FormData();
    fData.append("firstName", obj.firstName);
    fData.append("lastName", obj.lastName);
    fData.append("email", obj.email);
    fData.append("password", obj.password);
    fData.append("role", obj.role);
    fData.append("adresse", obj.adresse);
    fData.append("tel", obj.tel);
    fData.append("img", photo);
    return this.httpClient.post<{ isAdded: boolean, msg: string }>(this.userUrl + "/signupStudent", fData);
  }
  addTeacher(obj: any, pdf: File) {
    let fData = new FormData();
    fData.append("firstName", obj.firstName);
    fData.append("lastName", obj.lastName);
    fData.append("email", obj.email);
    fData.append("password", obj.password);
    fData.append("role", obj.role);
    fData.append("adresse", obj.adresse);
    fData.append("tel", obj.tel);
    fData.append("speciality", obj.speciality);
    fData.append("pdf", pdf);
    return this.httpClient.post<{ isAdded: boolean, msg: string }>(this.userUrl + "/signupTeacher", fData);
  }
  addParent(obj: any, photo: File) {
    let fData = new FormData();
    fData.append("firstName", obj.firstName);
    fData.append("lastName", obj.lastName);
    fData.append("email", obj.email);
    fData.append("password", obj.password);
    fData.append("role", obj.role);
    fData.append("adresse", obj.adresse);
    fData.append("tel", obj.tel);
    fData.append("telChild", obj.telChild);
    fData.append("img", photo);

    return this.httpClient.post<{ isAdded: boolean, msg: string }>(this.userUrl + "/signupParent", fData);
  }


  getAllTeacher() {
    return this.httpClient.get<{ teacher: any }>(this.userUrl + "/teacher");

  }
  getAllStudent() {
    return this.httpClient.get<{ students: any }>(this.userUrl);
  }
  getUserById(id: any) {
    return this.httpClient.get<{ user: any }>(`${this.userUrl}/${id}`);
  }

  login(user: any) {
    return this.httpClient.post<{ msg: string, user: string }>(this.userUrl, user);
  }
  deleteStudentById(id: any) {
    return this.httpClient.delete<{ isDeleted: boolean }>(`${this.userUrl}/${id}`);
  }
  deleteTeacherById(id: any) {
    return this.httpClient.delete<{ isDeleted: boolean }>(`${this.userUrl + "/teacher"}/${id}`);
  }
  editTeacher(teacher: any) {
    return this.httpClient.put<{ msg: string }>(this.userUrl + "/teacher", teacher);
  }
  editStudent(student: any) {
    return this.httpClient.put<{ msg: string }>(this.userUrl, student);
  }
  validateTeacher(id: any) {
    return this.httpClient.put<{ msg: string; user: any }>(`${this.userUrl}/validate/${id}`, { isActive: true });
  }


  getStudentsByTeacherId(teacherId: string) {
    return this.httpClient.get<{ students: any }>(`${this.userUrl}/students/teacher/${teacherId}`);
  }
  searchTeacher(obj: any) {
    return this.httpClient.post<{ search: any }>(`${this.userUrl}/searchTeacher`, obj);
  }


searchCoursesByChildPhone(telChild: string) {
  return this.httpClient.get<{ courses: any[]}>(`${this.userUrl}/searchCoursesByChild/${telChild}`);
}

  
}

