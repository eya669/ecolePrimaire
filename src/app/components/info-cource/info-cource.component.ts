import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CourceService } from 'src/app/services/cource.service';

@Component({
  selector: 'app-info-cource',
  templateUrl: './info-cource.component.html',
  styleUrls: ['./info-cource.component.css']
})
export class InfoCourceComponent implements OnInit {
courceId :any;
cource:any={};
  constructor(private activatedRoute:ActivatedRoute,private courService:CourceService) { }

  ngOnInit() {
    this.courceId=this.activatedRoute.snapshot.params['id'];
    this.courService.getCourById(this.courceId).subscribe(
      (data)=>{
        console.log("Here match from BE", data);
        this.cource=data.cource;
      }
    );
  }

}
