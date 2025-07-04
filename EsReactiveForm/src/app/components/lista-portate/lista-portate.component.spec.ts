import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaPortateComponent } from './lista-portate.component';

describe('ListaPortateComponent', () => {
  let component: ListaPortateComponent;
  let fixture: ComponentFixture<ListaPortateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListaPortateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaPortateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
