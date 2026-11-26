import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-signup-parent',
  templateUrl: './signup-parent.component.html',
  styleUrls: ['./signup-parent.component.css']
})
export class SignupParentComponent implements OnInit {
  signupForm!: FormGroup;
  erreur!: string;
  path!: string;
  photos: any;

  constructor(private formBuilder: FormBuilder, private userService: UserService,
    private router: Router
  ) { }

  ngOnInit() {
    this.signupForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10)]],
      adresse: ['', [Validators.required, Validators.minLength(5)]],
      tel: ['', [Validators.required, Validators.maxLength(8), Validators.minLength(8)]],
      telChild: ['', [Validators.required, Validators.maxLength(8), Validators.minLength(8)]],
      role: ['parent']
    });
  }
  selectFile(event: any) {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement && inputElement.files && inputElement.files.length > 0) {
      this.photos = inputElement.files[0];


    }
  }
  Signup() {
    this.userService.addParent(this.signupForm.value, this.photos).subscribe(
      (response) => {
        console.log("here response after adding parent", response);
        if (response.isAdded == true) {
          this.router.navigate(['login']);

        }
        else {
          //display error msg
          this.erreur = response.msg;
        }

      }
    );


  }

}
