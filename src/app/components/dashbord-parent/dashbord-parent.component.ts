import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashbord-parent',
  templateUrl: './dashbord-parent.component.html',
  styleUrls: ['./dashbord-parent.component.css']
})
export class DashbordParentComponent implements OnInit {
  activeTab: string = 'home';

  constructor() { }

  ngOnInit(): void {
  }
  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
}
