import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

/**
 * All supported layouts in the application
 * (existing + newly added)
 */
 export type LayoutType =
  | 'grid-1'
  | 'grid-2'
  | 'grid-3'
  | 'horizontal-1'
  | 'horizontal-2'
  | 'vertical-1'
  | 'vertical-2'
  | 'three-column'
  | 'header-two-column'
  | 'sidebar-left'
  | 'sidebar-right'
  | 'header-12-6-6'
  | 'top-1-bottom-2-2'; // ✅ ONLY this one

  

@Injectable({
  providedIn: 'root'
})
export class LayoutPreferencesService {

  private subjects = new Map<string, BehaviorSubject<LayoutType>>();

  private key(user: string) {
    return `layout_${user}`;
  }

  layout$(user: string) {
    if (!this.subjects.has(user)) {
      const saved =
        (localStorage.getItem(this.key(user)) as LayoutType) || 'grid-1';

      this.subjects.set(user, new BehaviorSubject<LayoutType>(saved));
    }
    return this.subjects.get(user)!.asObservable();
  }

  setLayout(user: string, layout: LayoutType) {
    localStorage.setItem(this.key(user), layout);
    this.subjects.get(user)?.next(layout);
  }

  getLayout(user: string): LayoutType {
    return (
      (localStorage.getItem(this.key(user)) as LayoutType) || 'grid-1'
    );
  }
}
