import { Component } from '@angular/core';

import { Hero } from '../../sections/hero/hero';
import { About } from '../../sections/about/about';
import { Certificates } from '../../sections/certificates/certificates';
import { Projects } from '../../sections/projects/projects';
import { Contact } from '../../sections/contact/contact';


@Component({
  selector: 'app-home',
  imports: [Hero, About, Certificates, Projects, Contact],
  template: '<app-hero /><app-about /><app-certificates /><app-projects /><app-contact />',
})
export class Home {}
