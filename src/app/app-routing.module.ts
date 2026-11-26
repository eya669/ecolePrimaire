import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AdminComponent } from './components/admin/admin.component';
import { CourseComponent } from './components/course/course.component';
import { TeacherComponent } from './components/teacher/teacher.component';
import { AddCourseComponent } from './components/add-course/add-course.component';
import { AddTeacherComponent } from './components/add-teacher/add-teacher.component';
import { SignupComponent } from './components/signup/signup.component';
import { LoginComponent } from './components/login/login.component';
import { SignupParentComponent } from './components/signup-parent/signup-parent.component';
import { SignupStudentComponent } from './components/signup-student/signup-student.component';
import { AddNoteComponent } from './components/add-note/add-note.component';
import { SearchCourceComponent } from './components/search-cource/search-cource.component';
import { EditCourceComponent } from './components/edit-cource/edit-cource.component';
import { InfoCourceComponent } from './components/info-cource/info-cource.component';
import { BlogComponent } from './components/blog/blog.component';
import { EventComponent } from './components/event/event.component';
import { InfoStudentComponent } from './components/info-student/info-student.component';
import { EditStudentComponent } from './components/edit-student/edit-student.component';
import { EditTeacherComponent } from './components/edit-teacher/edit-teacher.component';
import { EditNoteComponent } from './components/edit-note/edit-note.component';
import { InfoNoteComponent } from './components/info-note/info-note.component';
import { InfoTeacherComponent } from './components/info-teacher/info-teacher.component';
import { DashbordTeacherComponent } from './components/dashbord-teacher/dashbord-teacher.component';
import { DashbordParentComponent } from './components/dashbord-parent/dashbord-parent.component';
import { DashbordStudentComponent } from './components/dashbord-student/dashbord-student.component';
import { AllCoursesComponent } from './components/all-courses/all-courses.component';

const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'dashbordTeacher', component: DashbordTeacherComponent },
  { path: 'dashbordStudent', component: DashbordStudentComponent },
  { path: 'dashbordParent', component: DashbordParentComponent },
  { path: 'signupTeacher', component: SignupComponent },
  { path: 'signupAdmin', component: SignupStudentComponent },
  { path: 'signupParent', component: SignupParentComponent },
  { path: 'signupStudent', component: SignupStudentComponent },
  { path: 'login', component: LoginComponent },
  { path: 'course', component: CourseComponent },
  { path: 'allCourses', component: AllCoursesComponent },
  { path: 'blogs', component: BlogComponent },
  { path: 'events', component: EventComponent },
  { path: 'teacher', component: TeacherComponent },
  { path: 'addCourse', component: AddCourseComponent },
  { path: 'addNote', component: AddNoteComponent },
  { path: 'searchTeacher', component: SearchCourceComponent },
  { path: 'editCource/:id', component: EditCourceComponent },
  { path: 'infoCour/:id', component: InfoCourceComponent },
  { path: 'infoTeacher/:id', component: InfoTeacherComponent },
  { path: 'infoStudent/:id', component: InfoStudentComponent },
  { path: 'editStudent/:id', component: EditStudentComponent },
  { path: 'editTeacher/:id', component: EditTeacherComponent },
  { path: 'editNote/:id', component: EditNoteComponent },
  { path: 'infoNote/:id', component: InfoNoteComponent }



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
