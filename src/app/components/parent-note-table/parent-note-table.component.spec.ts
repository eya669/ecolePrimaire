import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentNoteTableComponent } from './parent-note-table.component';

describe('ParentNoteTableComponent', () => {
  let component: ParentNoteTableComponent;
  let fixture: ComponentFixture<ParentNoteTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParentNoteTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParentNoteTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
