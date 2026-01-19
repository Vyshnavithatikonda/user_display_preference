import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type TableDensity = 'default' | 'condensed' | 'spacious';

@Injectable({
  providedIn: 'root'
})
export class DisplayPreferencesService {

  private density$ = new BehaviorSubject<TableDensity>('default');

  densityChanges$ = this.density$.asObservable();

  private key(user: string) {
    return `displayPreferences_${user}`;
  }

  load(user: string) {
    const raw = localStorage.getItem(this.key(user));
    const density = raw ? JSON.parse(raw).tableDensity : 'default';
    this.density$.next(density);
  }

  set(user: string, density: TableDensity) {
    localStorage.setItem(this.key(user), JSON.stringify({ tableDensity: density }));
    this.density$.next(density);
  }
}
