import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LavradaComponent } from './lavrada.component';

describe('LavradaComponent', () => {
  let component: LavradaComponent;
  let fixture: ComponentFixture<LavradaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LavradaComponent]
    });
    fixture = TestBed.createComponent(LavradaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
