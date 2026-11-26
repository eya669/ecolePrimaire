import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidateStudentTabComponent } from './validate-student-tab.component';

describe('ValidateStudentTabComponent', () => {
  let component: ValidateStudentTabComponent;
  let fixture: ComponentFixture<ValidateStudentTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ValidateStudentTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidateStudentTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
