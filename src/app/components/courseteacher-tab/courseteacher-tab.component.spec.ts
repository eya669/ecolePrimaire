import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseteacherTabComponent } from './courseteacher-tab.component';

describe('CourseteacherTabComponent', () => {
  let component: CourseteacherTabComponent;
  let fixture: ComponentFixture<CourseteacherTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CourseteacherTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseteacherTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
