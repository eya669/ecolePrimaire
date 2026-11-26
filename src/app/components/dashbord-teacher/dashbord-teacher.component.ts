import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashbord-teacher',
  templateUrl: './dashbord-teacher.component.html',
  styleUrls: ['./dashbord-teacher.component.css']
})
export class DashbordTeacherComponent implements OnInit {
  activeTab: string = 'home';

  constructor() { }

  ngOnInit(): void {
  }
  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
}
