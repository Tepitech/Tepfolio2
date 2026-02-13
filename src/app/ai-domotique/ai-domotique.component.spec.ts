import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiDomotiqueComponent } from './ai-domotique.component';

describe('AiDomotiqueComponent', () => {
  let component: AiDomotiqueComponent;
  let fixture: ComponentFixture<AiDomotiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiDomotiqueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiDomotiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
