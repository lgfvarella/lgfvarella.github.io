import { Component, ChangeDetectionStrategy } from '@angular/core';
import { SKILLS } from '../../data/profile';

@Component({
    selector: 'app-skills',
    templateUrl: './skills.component.html',
    styleUrls: ['./skills.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class SkillsComponent {
  readonly skills = SKILLS;
}
