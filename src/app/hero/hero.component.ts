import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  name = 'TETE Ekue Patrice';
  title = 'Full-Stack Developer';
  tagline = 'Building Robust Backend Systems & Modern Frontend Experiences';
  
  // Call to action buttons
  ctaPrimary = 'View Projects';
  ctaSecondary = 'Contact Me';
  
  // Social links
  linkedin = 'https://www.linkedin.com/in/patrice-ekue-tete-b59ab433b/';
  github = 'https://github.com/Tepitech';
}
