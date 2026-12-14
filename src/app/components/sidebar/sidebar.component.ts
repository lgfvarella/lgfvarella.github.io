import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from '../../core/theme.service';
import { PROFILE, SECTIONS, SOCIALS } from '../../data/profile';

@Component({
    selector: 'app-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class SidebarComponent {
  @Input() active = '';

  readonly profile = PROFILE;
  readonly sections = SECTIONS;
  readonly socials = SOCIALS;

  constructor(public theme: ThemeService) {}

  scrollTo(event: Event, id: string): void {
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
  }
}
