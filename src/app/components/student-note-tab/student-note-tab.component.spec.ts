import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentNoteTabComponent } from './student-note-tab.component';

describe('StudentNoteTabComponent', () => {
  let component: StudentNoteTabComponent;
  let fixture: ComponentFixture<StudentNoteTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentNoteTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentNoteTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
