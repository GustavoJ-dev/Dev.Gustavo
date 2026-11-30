import { Component } from '@angular/core';
import { PROFILE } from '../../core/profile';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {

  readonly profile = PROFILE;
}
