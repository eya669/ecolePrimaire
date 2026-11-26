import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashbord-student',
  templateUrl: './dashbord-student.component.html',
  styleUrls: ['./dashbord-student.component.css']
})
export class DashbordStudentComponent implements OnInit {
  activeTab: string = 'home';
  constructor() { }

  ngOnInit(): void {
  }
  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
}
