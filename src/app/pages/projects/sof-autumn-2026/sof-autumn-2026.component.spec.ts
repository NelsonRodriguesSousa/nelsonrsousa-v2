import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SofAutumn2026Component } from './sof-autumn-2026.component';

describe('SofAutumn2026Component', () => {
  let component: SofAutumn2026Component;
  let fixture: ComponentFixture<SofAutumn2026Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SofAutumn2026Component]
    });
    fixture = TestBed.createComponent(SofAutumn2026Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
