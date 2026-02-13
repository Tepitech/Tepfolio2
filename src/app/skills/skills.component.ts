import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  icon: string;
  level: number; // 1-100 for progress bar
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  skillCategories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: 'fas fa-code',
      skills: [
        { name: 'JavaScript', icon: 'fab fa-js', level: 60 },
        { name: 'TypeScript', icon: 'fab fa-ts', level: 65 },
        { name: 'Python', icon: 'fab fa-python', level: 40 },
        { name: 'Java', icon: 'fab fa-java', level: 70 },
        // { name: 'C++', icon: 'fas fa-copyright', level: 65 }
      ]
    },
    {
      title: 'Web Technologies',
      icon: 'fas fa-globe',
      skills: [
        { name: 'Angular', icon: 'fab fa-angular', level: 85 },
        // { name: 'React', icon: 'fab fa-react', level: 75 },
        { name: 'Node.js', icon: 'fab fa-node', level: 80 },
        { name: 'HTML/CSS', icon: 'fab fa-html5', level: 90 },
        { name: 'REST API', icon: 'fas fa-server', level: 85 }
      ]
    },
    {
      title: 'Tools & Platforms',
      icon: 'fas fa-tools',
      skills: [
        { name: 'Git', icon: 'fab fa-git', level: 70 },
        { name: 'Docker', icon: 'fab fa-docker', level: 70 },
        { name: 'Firebase', icon: 'fab fa-firebase', level: 65 },
        { name: 'AWS', icon: 'fab fa-aws', level: 45 },
        { name: 'Linux', icon: 'fab fa-linux', level: 30 }
      ]
    },
    {
      title: 'Soft Skills',
      icon: 'fas fa-users',
      skills: [
        { name: 'Problem Solving', icon: 'fas fa-lightbulb', level: 90 },
        { name: 'Teamwork', icon: 'fas fa-handshake', level: 85 },
        { name: 'Communication', icon: 'fas fa-comments', level: 80 },
        { name: 'Adaptability', icon: 'fas fa-sync-alt', level: 85 },
        { name: 'Time Management', icon: 'fas fa-clock', level: 80 }
      ]
    }
  ];
}
