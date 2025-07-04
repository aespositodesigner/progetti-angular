import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrimoProgettoComponent } from './primo-progetto.component';

describe('PrimoProgettoComponent', () => {
  let component: PrimoProgettoComponent;
  let fixture: ComponentFixture<PrimoProgettoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrimoProgettoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrimoProgettoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
