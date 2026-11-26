import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-edit-student',
  templateUrl: './edit-student.component.html',
  styleUrls: ['./edit-student.component.css']
})
export class EditStudentComponent implements OnInit {
userId:any;
student:any={};
signupForm!:FormGroup;
  constructor(private router:Router,private userService:UserService,
   private activatedRoute:ActivatedRoute,private formBuilder:FormBuilder
  ) { }
  
  ngOnInit() {
    this.signupForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(5)]]
     
    });
  this.userId=this.activatedRoute.snapshot.params['id'];
  this.userService.getUserById(this.userId).subscribe(
    (data)=>{
      this.student=data.user;
       // Remplir le formulaire avec les données de l'enseignant
       this.signupForm.patchValue({
        firstName: this.student.firstName,
        lastName: this.student.lastName
      });
    }
  );
  }


  editStudent(){
    const updatedTeacher = {
      firstName: this.signupForm.get('firstName')?.value,
      lastName: this.signupForm.get('lastName')?.value,

      _id: this.userId  // Ajout de l'ID
    };
    this.userService.editStudent( updatedTeacher).subscribe(
     (data)=>{
      console.log("here after update",data.msg);
      this.router.navigate(['admin']);

     }
    );
    }
}
