import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Theme } from './services/theme';
import { Navbar } from "./components/navbar/navbar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly themeWord = signal('CLARO');

  constructor(private themeService: Theme) {
    this.themeService.isDarkTheme$.subscribe(isDark => {
      this.themeWord.set(isDark ? 'OSCURO' : 'CLARO');
    });
  }
}
