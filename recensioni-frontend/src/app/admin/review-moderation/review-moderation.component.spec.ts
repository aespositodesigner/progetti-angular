import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RewiewModerationComponent } from './review-moderation.component';

describe('RewiewModerationComponent', () => {
  let component: RewiewModerationComponent;
  let fixture: ComponentFixture<RewiewModerationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RewiewModerationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RewiewModerationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
