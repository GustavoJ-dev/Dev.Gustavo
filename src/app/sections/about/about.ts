import { Component, computed, signal } from '@angular/core';
import { TECHS } from '../../data/techs';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {

  readonly techs = TECHS;

  // -1 representa a apresentação "Sobre mim".
  readonly active = signal(-1);

  // Tecnologia atualmente selecionada.
  readonly current = computed(() => {
    const index = this.active();
    return index >= 0 ? this.techs[index] : null;
  });

  // Imagem exibida na seção.
  readonly photo = computed(() => {
    return `url("${this.current()?.image ?? 'img/sobre-mim.webp'}")`;
  });

  // Seleciona uma tecnologia ou retorna à apresentação inicial.
  toggle(index: number): void {
    this.active.update(current => current === index ? -1 : index);
  }
}
