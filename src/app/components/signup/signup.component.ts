import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CourceService } from 'src/app/services/cource.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
signupForm!:FormGroup;
file:any;
erreur!: string;
path!: string;

  constructor( private formBuilder:FormBuilder, private userService:UserService,
    private router:Router
  ) { }

  ngOnInit() {
    this.signupForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10)]],
      adresse:['', [Validators.required, Validators.minLength(5)]],
      tel: ['', [Validators.required, Validators.maxLength(8), Validators.minLength(8)]],
      speciality: ['', [Validators.required, Validators.maxLength(4)]],
      role:['teacher']
    });
  }


  Signup(){
    this.userService.addTeacher(this.signupForm.value,this.file).subscribe(
      (response) => {
        console.log("here response after adding teacher", response);
        if (response.isAdded == true) {
          this.router.navigate(['login']);
          
        }
        else {
          //display error msg
          this.erreur = response.msg
        }

      }
    );
  
  


  }

  selectFile(event: any) {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement && inputElement.files && inputElement.files.length> 0) {
     const file = inputElement.files[0];
     if (file.type === 'application/pdf') {
      // Traitez le fichier PDF ici
      //console.log('Fichier PDF sélectionné:', file);
  } else {
      alert('Please select a PDF file.');
  }

    }

  }

}
