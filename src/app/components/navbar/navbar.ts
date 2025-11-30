import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Theme } from '../../services/theme';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MatSlideToggleModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class Navbar implements OnInit {
  darkMode = false;

  constructor(private theme: Theme) {}

  ngOnInit() {
    this.theme.isDarkTheme$.subscribe(value => {
      this.darkMode = value;
    });
  }

  toggleTheme() {
    this.theme.toggleTheme();
  }
}
