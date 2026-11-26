import { Component, OnInit } from '@angular/core';
import { CourceService } from 'src/app/services/cource.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-validate-student-tab',
  templateUrl: './validate-student-tab.component.html',
  styleUrls: ['./validate-student-tab.component.css']
})
export class ValidateStudentTabComponent implements OnInit {
  coursesWithPending: any=[]; 
  constructor(private userService:UserService,private courceService:CourceService){ }

  ngOnInit(){
    this.courceService.getCoursesWithPendingStudents().subscribe(
      (data)=>{
        this.coursesWithPending=data.courses;
        console.log(data.courses);

      }
    );
  }
  approveSubscription(courseId: string, studentId: string) {
    const approvalData = { courseId, studentId, action: 'approve' };
    this.courceService.approveSubscription(approvalData).subscribe(
      (res) => {
        alert('Inscription approuvée avec succès !');
        this.ngOnInit(); // Rafraîchir la liste
      },
     
    );
  }

  rejectSubscription(courseId: string, studentId: string) {
    const rejectionData = { courseId, studentId, action: 'reject' };
    this.courceService.approveSubscription(rejectionData).subscribe(
      (res) => {
        alert('Inscription rejetée.');
        this.ngOnInit(); // Rafraîchir la liste
      },
     
    );
  }
}

