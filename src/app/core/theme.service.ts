import { Injectable } from '@angular/core';

export type Theme = 'dark' | 'light';
const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  theme: Theme = (document.documentElement.dataset['theme'] as Theme) || 'dark';

  toggle(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset['theme'] = this.theme;
    try {
      localStorage.setItem(STORAGE_KEY, this.theme);
    } catch {
      /* storage indisponível: o tema vale só para esta visita */
    }
  }
}
