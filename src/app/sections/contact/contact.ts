import { Component } from '@angular/core';
import { Github, Linkedin, LucideAngularModule, Mail, MessageCircle } from 'lucide-angular';
import { PROFILE } from '../../core/profile';

@Component({
  selector: 'app-contact',
  imports: [LucideAngularModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  readonly profile = PROFILE;
  readonly Github = Github;
  readonly Linkedin = Linkedin;
  readonly Mail = Mail;
  readonly WhatsApp = MessageCircle;
}
