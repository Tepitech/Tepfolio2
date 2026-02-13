import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  contactInfo = {
    email: 'tepitechbuild@gmail.com',
    phone: '+228 79803856',
    location: 'Adidogomé Boukarou, Lome Togo',
    linkedin: 'https://www.linkedin.com/in/patrice-ekue-tete-b59ab433b/',
    github: 'https://github.com/Tepitech'
  };

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  submitSuccess = false;

  onSubmit() {
    // Validate form data
    if (!this.formData.name || !this.formData.email || !this.formData.subject || !this.formData.message) {
      alert('Veuillez remplir tous les champs du formulaire.');
      return;
    }

    // Create mailto: link with form data
    const recipient = this.contactInfo.email;
    const subject = encodeURIComponent(this.formData.subject);
    const body = encodeURIComponent(
      `Nom: ${this.formData.name}\n` +
      `Email: ${this.formData.email}\n\n` +
      `Message:\n${this.formData.message}`
    );

    // Open email client with pre-filled data
    const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;

    // Show success message
    this.submitSuccess = true;
    alert('Votre client email va s\'ouvrir. Envoyez le message depuis votre boîte email.');

    // Reset form
    this.formData = { name: '', email: '', subject: '', message: '' };
  }
}
