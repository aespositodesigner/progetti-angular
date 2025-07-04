import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreaPortataComponent } from './crea-portata.component';

describe('CreaPortataComponent', () => {
  let component: CreaPortataComponent;
  let fixture: ComponentFixture<CreaPortataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreaPortataComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreaPortataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
