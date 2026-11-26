import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoCourceComponent } from './info-cource.component';

describe('InfoCourceComponent', () => {
  let component: InfoCourceComponent;
  let fixture: ComponentFixture<InfoCourceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InfoCourceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoCourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
