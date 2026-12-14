import { Component, ChangeDetectionStrategy } from '@angular/core';
import { GithubService } from '../../core/github.service';
import { FEATURED_PROJECTS, GITHUB_USER } from '../../data/profile';

@Component({
    selector: 'app-projects',
    templateUrl: './projects.component.html',
    styleUrls: ['./projects.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ProjectsComponent {
  readonly featured = FEATURED_PROJECTS;
  readonly githubUrl = `https://github.com/${GITHUB_USER}`;
  /** Outros repositórios públicos, carregados da API do GitHub. */
  readonly others$ = this.github.otherRepos(FEATURED_PROJECTS.map((p) => p.repo));

  constructor(private github: GithubService) {}
}
