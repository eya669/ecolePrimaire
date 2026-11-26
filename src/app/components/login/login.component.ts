import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { UserService } from 'src/app/services/user.service';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  user: any = {};
  msgEror!: string;
  constructor( private userService:UserService, private router : Router) { }

  ngOnInit(): void {
  }
  login() {
    console.log("here object", this.user);
    this.userService.login(this.user).subscribe(
      (data) => {
        console.log("here data after login", data.msg);
        console.log("here data after login", data.user);
        // success login
        if (data.msg === "Account not validated. Please wait for admin approval.") {
          this.msgEror = "Your account is not yet validated by the admin.";
        } else if (data.user) {
          let decoded: any = jwtDecode(data.user);
          // token contains encoded user object, must decode it
          sessionStorage.setItem("token", data.user);
  
          if (decoded.role === "student") {
            this.router.navigate(['/dashbordStudent']);
          } else if (decoded.role === "teacher") {
            this.router.navigate(['/dashbordTeacher']);
          } else if (decoded.role === "parent") {
            this.router.navigate(['/dashbordParent']);
          } else if (decoded.role === "admin") {
            this.router.navigate(['/admin']);
          } else {
            // Optional: Handle unexpected roles
            this.router.navigate(['/']);
          }
        } else {
          this.msgEror = "Please check Tel/Password";
        }
      }
    );
  }
  
}

