import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  name = 'Patrice TETE';
  title = 'Full-Stack Developer';
  
  bio = `Je suis un développeur Full-Stack passionné avec une expertise solide en conception d'architectures logicielles robustes et modernes. 
  Spécialisé dans le développement backend avec Express.js et Spring Boot, je crée également des expériences frontend élégante avec Angular.
  Je suis particulièrement passionné par la domotique appliquée à l'IA et l'entrepreneuriat, cherchant toujours à innover dans ce domaine en plein essor.`;
  
  // Professional highlights
  highlights = [
    {
      icon: 'fa-server',
      title: 'Backend Expertise',
      description: 'Express.js, Spring Boot, API RESTful, Microservices'
    },
    {
      icon: 'fa-laptop-code',
      title: 'Frontend Development',
      description: 'Angular, TypeScript, Material UI, Responsive Design'
    },
    {
      icon: 'fa-database',
      title: 'Database Management',
      description: 'MySQL, MongoDB, Conception de schémas, Optimisation'
    },
    {
      icon: 'fa-architecture',
      title: 'Software Architecture',
      description: 'Clean Code, SOLID, Design Patterns, CI/CD'
    }
  ];
  
  // Interests
  interests = [
    { name: 'E-commerce', icon: 'fa-shopping-cart' },
    { name: 'Management Apps', icon: 'fa-tasks' },
    { name: 'Intelligence Artificielle', icon: 'fa-brain' },
    { name: 'Domotique', icon: 'fa-home' },
    { name: 'Création d\'entreprise', icon: 'fa-briefcase' }
  ];
}
