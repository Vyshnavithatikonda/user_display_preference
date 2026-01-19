import { TestBed } from '@angular/core/testing';

import { LayoutPreferencesService } from './layout-preferences.service';

describe('LayoutPreferencesService', () => {
  let service: LayoutPreferencesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LayoutPreferencesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
