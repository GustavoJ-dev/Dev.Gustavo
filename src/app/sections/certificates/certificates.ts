
import { afterNextRender, Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { ChevronDown, ChevronUp, LucideAngularModule } from 'lucide-angular';
import { CERTIFICATES } from '../../data/certificates';

type Tab = 'certificado' | 'trajetoria';

@Component({
  selector: 'app-certificates',
  imports: [LucideAngularModule],
  templateUrl: './certificates.html',
  styleUrl: './certificates.scss',
})
export class Certificates {
  readonly certs = CERTIFICATES;
  readonly index = signal(0);
  readonly tab = signal<Tab>('certificado');
  readonly cert = computed(() => this.certs[this.index()]);

  readonly ChevronUp = ChevronUp;
  readonly ChevronDown = ChevronDown;
  private readonly scroller = viewChild.required<ElementRef<HTMLElement>>('scroller');

  /** Indicadores de rolagem: há itens acima / abaixo da área visível? */
  readonly canUp = signal(false);
  readonly canDown = signal(false);

  /** Posição da barra de rolagem (0–100%) e tamanho do "polegar" (%). */
  readonly thumbTop = signal(0);
  readonly thumbSize = signal(100);

  constructor() {
    afterNextRender(() => this.update());
  }

  update(): void {
    const el = this.scroller().nativeElement;
    const max = el.scrollHeight - el.clientHeight;

    this.canUp.set(el.scrollTop > 2);
    this.canDown.set(el.scrollTop < max - 2);

    const size = el.scrollHeight
      ? (el.clientHeight / el.scrollHeight) * 100
      : 100;

    this.thumbSize.set(Math.min(100, size));
    this.thumbTop.set(max > 0 ? (el.scrollTop / max) * (100 - size) : 0);
  }

  scrollList(dir: 1 | -1): void {
    const el = this.scroller().nativeElement;

    el.scrollBy({
      top: dir * el.clientHeight * 0.7,
      behavior: 'smooth',
    });
  }

  select(i: number): void {
    this.index.set(i);
  }

  setTab(t: Tab): void {
    this.tab.set(t);
  }

  /** Navegação por setas entre as abas (padrão WAI-ARIA tabs). */
  onTabKey(e: KeyboardEvent): void {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      this.tab.set(
        this.tab() === 'certificado' ? 'trajetoria' : 'certificado'
      );

      (e.currentTarget as HTMLElement)
        .parentElement
        ?.querySelector<HTMLElement>('[aria-selected="false"]')
        ?.focus();
    }
  }
}
