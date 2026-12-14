import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { FeaturedProject, GITHUB_USER } from '../../data/profile';

@Component({
    selector: 'app-project-card',
    templateUrl: './project-card.component.html',
    styleUrls: ['./project-card.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: FeaturedProject;
  imageFailed = false;

  get repoUrl(): string {
    return `https://github.com/${GITHUB_USER}/${this.project.repo}`;
  }

  /** Link principal do card: o site no ar, ou o repositório se não houver demo. */
  get mainUrl(): string {
    return this.project.demo || this.repoUrl;
  }
}
