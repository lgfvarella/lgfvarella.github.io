import { Component, ChangeDetectionStrategy } from '@angular/core';
import { PROFILE } from '../../data/profile';

@Component({
    selector: 'app-about',
    templateUrl: './about.component.html',
    styleUrls: ['./about.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AboutComponent {
  readonly name = PROFILE.name;
  readonly avatar = PROFILE.avatar;
}
