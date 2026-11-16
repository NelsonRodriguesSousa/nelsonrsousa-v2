import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjetoserraComponent } from './projetoserra.component';

describe('ProjetoserraComponent', () => {
  let component: ProjetoserraComponent;
  let fixture: ComponentFixture<ProjetoserraComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProjetoserraComponent]
    });
    fixture = TestBed.createComponent(ProjetoserraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
