import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { CourseComponent } from './components/course/course.component';
import { TeacherComponent } from './components/teacher/teacher.component';
import { BlogComponent } from './components/blog/blog.component';
import { EventComponent } from './components/event/event.component';
import { NewsComponent } from './components/news/news.component';
import { SuccesComponent } from './components/succes/succes.component';
import { AddTeacherComponent } from './components/add-teacher/add-teacher.component';
import { AddCourseComponent } from './components/add-course/add-course.component';
import { AdminComponent } from './components/admin/admin.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SignupStudentComponent } from './components/signup-student/signup-student.component';
import { SignupParentComponent } from './components/signup-parent/signup-parent.component';
import { CourseTableComponent } from './components/course-table/course-table.component';
import { StudentsTableComponent } from './components/students-table/students-table.component';
import { HttpClientModule } from "@angular/common/http";
import { AddNoteComponent } from './components/add-note/add-note.component';
import { EditCourceComponent } from './components/edit-cource/edit-cource.component';
import { EditNoteComponent } from './components/edit-note/edit-note.component';
import { SearchCourceComponent } from './components/search-cource/search-cource.component';
import { InfoCourceComponent } from './components/info-cource/info-cource.component';
import { NoteTableComponent } from './components/note-table/note-table.component';
import { TeacherTableComponent } from './components/teacher-table/teacher-table.component';
import { InfoTeacherComponent } from './components/info-teacher/info-teacher.component';
import { InfoStudentComponent } from './components/info-student/info-student.component';
import { InfoNoteComponent } from './components/info-note/info-note.component';
import { EditTeacherComponent } from './components/edit-teacher/edit-teacher.component';
import { EditStudentComponent } from './components/edit-student/edit-student.component';
import { DashbordTeacherComponent } from './components/dashbord-teacher/dashbord-teacher.component';
import { DashbordStudentComponent } from './components/dashbord-student/dashbord-student.component';
import { DashbordParentComponent } from './components/dashbord-parent/dashbord-parent.component';
import { CourseteacherTabComponent } from './components/courseteacher-tab/courseteacher-tab.component';
import { StudentTeacherTabComponent } from './components/student-teacher-tab/student-teacher-tab.component';
import { StudentCourceTabComponent } from './components/student-cource-tab/student-cource-tab.component';
import { StudentNoteTabComponent } from './components/student-note-tab/student-note-tab.component';
import { ParentNoteTableComponent } from './components/parent-note-table/parent-note-table.component';
import { SearchNoteComponent } from './components/search-note/search-note.component';
import { TeacherNoteTabComponent } from './components/teacher-note-tab/teacher-note-tab.component';
import { CourseAffecteComponent } from './components/course-affecte/course-affecte.component';
import { ValidateStudentTabComponent } from './components/validate-student-tab/validate-student-tab.component';
import { AllCoursesComponent } from './components/all-courses/all-courses.component';



@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    SignupComponent,
    HeaderComponent,
    FooterComponent,
    CourseComponent,
    TeacherComponent,
    BlogComponent,
    EventComponent,
    NewsComponent,
    SuccesComponent,
    AddTeacherComponent,
    AddCourseComponent,
    AdminComponent,
    SignupStudentComponent,
    SignupParentComponent,
    CourseTableComponent,
    StudentsTableComponent,
    AddNoteComponent,
    EditCourceComponent,
    EditNoteComponent,
    SearchCourceComponent,
    InfoCourceComponent,
    NoteTableComponent,
    TeacherTableComponent,
    InfoTeacherComponent,
    InfoStudentComponent,
    InfoNoteComponent,
    EditTeacherComponent,
    EditStudentComponent,
    DashbordTeacherComponent,
    DashbordStudentComponent,
    DashbordParentComponent,
    CourseteacherTabComponent,
    StudentTeacherTabComponent,
    StudentCourceTabComponent,
    StudentNoteTabComponent,
    ParentNoteTableComponent,
    SearchNoteComponent,
    TeacherNoteTabComponent,
    CourseAffecteComponent,
    ValidateStudentTabComponent,
    AllCoursesComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
