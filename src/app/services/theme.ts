import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Theme {
  private isDarkTheme = new BehaviorSubject<boolean>(false);
  isDarkTheme$ = this.isDarkTheme.asObservable();

  constructor() {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem('darkMode');
      if (saved !== null) {
        const isDark = saved === 'true';
        this.isDarkTheme.next(isDark);
        this.applyTheme(isDark);
      }
    }
  }

  toggleTheme() {
    const newValue = !this.isDarkTheme.value;
    this.isDarkTheme.next(newValue);
    this.applyTheme(newValue);

    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('darkMode', String(newValue));
    }
  }

  private applyTheme(isDark: boolean) {
    if (typeof document !== 'undefined') {
      document.body.classList.remove('dark-mode', 'light-mode');
      document.body.classList.add(isDark ? 'dark-mode' : 'light-mode');
    }
  }
}
