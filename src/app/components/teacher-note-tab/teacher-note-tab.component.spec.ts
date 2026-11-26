import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeacherNoteTabComponent } from './teacher-note-tab.component';

describe('TeacherNoteTabComponent', () => {
  let component: TeacherNoteTabComponent;
  let fixture: ComponentFixture<TeacherNoteTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TeacherNoteTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeacherNoteTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
