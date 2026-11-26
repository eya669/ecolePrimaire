import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCourceComponent } from './edit-cource.component';

describe('EditCourceComponent', () => {
  let component: EditCourceComponent;
  let fixture: ComponentFixture<EditCourceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditCourceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditCourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
