import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentTeacherTabComponent } from './student-teacher-tab.component';

describe('StudentTeacherTabComponent', () => {
  let component: StudentTeacherTabComponent;
  let fixture: ComponentFixture<StudentTeacherTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentTeacherTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentTeacherTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
