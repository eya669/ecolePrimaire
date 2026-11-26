import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CourceService } from 'src/app/services/cource.service';

@Component({
  selector: 'app-course-table',
  templateUrl: './course-table.component.html',
  styleUrls: ['./course-table.component.css']
})
export class CourseTableComponent implements OnInit {
  coursesTab: any = [];

  constructor(private router: Router,
    private courceService: CourceService
  ) { }

  ngOnInit(): void {
    this.courceService.getAllCours().subscribe(
      (response) => {
        this.coursesTab = response.cources;
      }
    );
  }


  goToInfo(id: number) {
    this.router.navigate([`infoCour/${id}`]);
  }
  goToEdit(id: number) {
    this.router.navigate([`editCource/${id}`]);
  }
  delete(id: number) {
  this.courceService.deleteCourById(id).subscribe(
    (response)=>{
      console.log("here response after delete",response);
      this.courceService.getAllCours().subscribe(
        (data)=>{
          this.coursesTab=data.cources;

        }
      );
    }
  );

  }
}
