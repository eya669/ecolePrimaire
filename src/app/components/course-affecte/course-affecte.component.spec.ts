import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseAffecteComponent } from './course-affecte.component';

describe('CourseAffecteComponent', () => {
  let component: CourseAffecteComponent;
  let fixture: ComponentFixture<CourseAffecteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CourseAffecteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseAffecteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
