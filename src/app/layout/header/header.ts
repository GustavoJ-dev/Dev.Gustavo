import { Component, signal } from '@angular/core';
import { LucideAngularModule, Menu, X } from 'lucide-angular';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  readonly open = signal(false);
  readonly Menu = Menu;
  readonly X = X;
}
