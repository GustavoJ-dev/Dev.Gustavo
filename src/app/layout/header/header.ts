import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { filter, fromEvent, merge } from 'rxjs';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Menu, X, Coffee } from 'lucide-angular';
import { ScrollSpy } from '../../core/scroll-spy';

@Component({
  selector: 'app-header',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly active = toSignal(
    inject(ScrollSpy).active$,
    { initialValue: 'inicio' }
  );

  readonly Coffee = Coffee;
  readonly open = signal(false);
  readonly Menu = Menu;
  readonly X = X;

  readonly links = [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'qualificacoes', label: 'Qualificações' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'contato', label: 'Contato' },
  ];

  constructor() {
    merge(
      fromEvent<KeyboardEvent>(document, 'keydown').pipe(
        filter((e) => e.key === 'Escape')
      ),
      fromEvent(document, 'click').pipe(
        filter((e) => !(e.target as Element).closest('.nav'))
      ),
      fromEvent(window, 'resize').pipe(
        filter(() => window.innerWidth > 720)
      ),
    )
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.open.set(false));
  }
}
