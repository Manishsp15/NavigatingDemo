import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pipesdemo } from './pipesdemo';

describe('Pipesdemo', () => {
  let component: Pipesdemo;
  let fixture: ComponentFixture<Pipesdemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Pipesdemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pipesdemo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
