import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgrxCounter } from './ngrx-counter';

describe('NgrxCounter', () => {
  let component: NgrxCounter;
  let fixture: ComponentFixture<NgrxCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NgrxCounter],
    }).compileComponents();

    fixture = TestBed.createComponent(NgrxCounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
