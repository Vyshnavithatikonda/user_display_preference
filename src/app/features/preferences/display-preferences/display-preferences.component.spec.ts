import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayPreferencesComponent } from './display-preferences.component';

describe('DisplayPreferencesComponent', () => {
  let component: DisplayPreferencesComponent;
  let fixture: ComponentFixture<DisplayPreferencesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayPreferencesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DisplayPreferencesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
