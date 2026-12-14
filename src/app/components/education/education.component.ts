import { Component, ChangeDetectionStrategy } from '@angular/core';
import { EDUCATION } from '../../data/profile';

@Component({
    selector: 'app-education',
    templateUrl: './education.component.html',
    styleUrls: ['./education.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class EducationComponent {
  readonly education = EDUCATION;
}
