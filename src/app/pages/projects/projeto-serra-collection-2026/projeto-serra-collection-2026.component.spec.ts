import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjetoSerraCollection2026Component } from './projeto-serra-collection-2026.component';

describe('ProjetoSerraCollection2026Component', () => {
  let component: ProjetoSerraCollection2026Component;
  let fixture: ComponentFixture<ProjetoSerraCollection2026Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProjetoSerraCollection2026Component]
    });
    fixture = TestBed.createComponent(ProjetoSerraCollection2026Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
