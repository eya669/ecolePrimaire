import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CourceService } from 'src/app/services/cource.service';

@Component({
  selector: 'app-edit-cource',
  templateUrl: './edit-cource.component.html',
  styleUrls: ['./edit-cource.component.css']
})
export class EditCourceComponent implements OnInit {
  cource:any={};
  courseForm!:FormGroup;
  courceId:any;
  constructor( private activatedRoute:ActivatedRoute,private router:Router,
    private courceService:CourceService
  ) { }

  ngOnInit() {
  this.courceId=this.activatedRoute.snapshot.params['id'];
  this.courceService.getCourById(this.courceId).subscribe(
    (data)=>{
      console.log("Here data from BE",data);
      this.cource=data.cource;
    }
  );
  }


  editCour(){
  this.courceService.editCour(this.cource).subscribe(
   (data)=>{
    console.log("here after update",data.msg);
    
   }
  );
  this.router.navigate(['admin']);
  }
}
