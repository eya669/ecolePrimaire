import { Component, OnInit } from '@angular/core';
import { CourceService } from 'src/app/services/cource.service';

@Component({
  selector: 'app-all-courses',
  templateUrl: './all-courses.component.html',
  styleUrls: ['./all-courses.component.css']
})
export class AllCoursesComponent implements OnInit {
coursesTab:any=[];
  constructor(private courseService:CourceService) { }

  ngOnInit() {
    this.courseService.getAllCours().subscribe(
      (data)=>{
        this.coursesTab=data.cources;
      }
    );
  }

}
