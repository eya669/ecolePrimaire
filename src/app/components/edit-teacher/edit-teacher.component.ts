import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-edit-teacher',
  templateUrl: './edit-teacher.component.html',
  styleUrls: ['./edit-teacher.component.css']
})
export class EditTeacherComponent implements OnInit {
  userId:any;
  teacher:any={};
  signupForm!:FormGroup;
  constructor(private router:Router,private userService:UserService,
    private activatedRoute:ActivatedRoute,private formBuilder:FormBuilder) { }

  ngOnInit() {
    this.signupForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(5)]]
     
    });
    this.userId=this.activatedRoute.snapshot.params['id'];
    this.userService.getUserById(this.userId).subscribe(
    (data)=>{
      this.teacher=data.user;
       // Remplir le formulaire avec les données de l'enseignant
       this.signupForm.patchValue({
        firstName: this.teacher.firstName,
        lastName: this.teacher.lastName
      });
    }
  );
  }
  editTeaccher(){
    const updatedTeacher = {
      firstName: this.signupForm.get('firstName')?.value,
      lastName: this.signupForm.get('lastName')?.value,

      _id: this.userId  // Ajout de l'ID
    };
    this.userService.editTeacher(updatedTeacher).subscribe(
     (data)=>{
      console.log("here after update",data.msg);
      this.router.navigate(['admin']);

     }
    );
    }
}
