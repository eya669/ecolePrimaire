import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentCourceTabComponent } from './student-cource-tab.component';

describe('StudentCourceTabComponent', () => {
  let component: StudentCourceTabComponent;
  let fixture: ComponentFixture<StudentCourceTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentCourceTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentCourceTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
