import { Component } from '@angular/core';

import { Hero } from '../../sections/hero/hero';
import { About } from '../../sections/about/about';
import { Projects } from '../../sections/projects/projects';
import { Contact } from '../../sections/contact/contact';


@Component({
  selector: 'app-home',
  imports: [Hero, About, Projects, Contact],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
