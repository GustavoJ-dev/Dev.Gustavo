import { Injectable } from "@angular/core";
import {

  Observable,
  auditTime,
  distinctUntilChanged,
  fromEvent,
  map,
  merge,
  shareReplay,
  startWith,
} from 'rxjs';

/** Informa (via RxJS) qual seção está visível na tela. */
@Injectable({ providedIn: 'root' })
export class ScrollSpy {

  private readonly ids = ['inicio', 'sobre', 'projetos', 'contato'];

  readonly active$: Observable<string> = merge(
    fromEvent(window, 'scroll', { passive: true }),
    fromEvent(window, 'resize'),
  ).pipe(
    startWith(null),
    auditTime(80),
    map(() => this.current()),
    distinctUntilChanged(),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  current(): string {
    const y = window.scrollY + window.innerHeight * 0.35;
    let active = this.ids[0];

    for (const id of this.ids) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= y) {
        active = id;
      }
    }

    return active;
  }
}

