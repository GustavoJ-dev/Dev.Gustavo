import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, fromEvent } from 'rxjs';
import { ChevronLeft, ChevronRight, LucideAngularModule } from 'lucide-angular';
import { PROJECTS } from '../../data/projects';
import { ScrollSpy } from '../../core/scroll-spy';

type Pos = 'active' | 'left' | 'right' | 'hide';

@Component({
  selector: 'app-projects',
  imports: [LucideAngularModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private readonly spy = inject(ScrollSpy);
  readonly projects = PROJECTS;
  readonly index = signal(0);
  readonly expanded = signal(false);
  readonly project = computed(() => this.projects[this.index()]);
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;
  private startX = 0;

  constructor() {
    // Setas do teclado só funcionam enquanto a seção está na tela.
    fromEvent<KeyboardEvent>(document, 'keydown')
      .pipe(
        filter(() => this.spy.current() === 'projetos'),
        takeUntilDestroyed(),
      )
      .subscribe((e) => {
        if (e.key === 'ArrowLeft') this.go(-1);
        if (e.key === 'ArrowRight') this.go(1);
      });
  }

  go(step: number): void {
    this.select(this.index() + step);
  }

  select(i: number): void {
    const n = this.projects.length;
    this.index.set(((i % n) + n) % n);
    this.expanded.set(false);
  }

  pos(i: number): Pos {
    const n = this.projects.length;
    const half = Math.floor(n / 2);
    const off = ((i - this.index() + n + half) % n) - half;
    return off === 0 ? 'active' : off === -1 ? 'left' : off === 1 ? 'right' : 'hide';
  }

  down(e: PointerEvent): void {
    this.startX = e.clientX;
  }

  up(e: PointerEvent): void {
    const dx = e.clientX - this.startX;
    if (Math.abs(dx) > 50) this.go(dx < 0 ? 1 : -1);
  }
}
