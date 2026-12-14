import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { GITHUB_USER } from '../data/profile';

interface GithubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
}

export interface RepoSummary {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
}

@Injectable({ providedIn: 'root' })
export class GithubService {
  private readonly api = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`;

  constructor(private http: HttpClient) {}

  /** Repositórios públicos (sem forks), excluindo os nomes informados. Falha silenciosa → lista vazia. */
  otherRepos(exclude: string[]): Observable<RepoSummary[]> {
    const skip = new Set([...exclude, GITHUB_USER, `${GITHUB_USER}.github.io`, 'portifolio'].map((n) => n.toLowerCase()));
    return this.http.get<GithubRepo[]>(this.api).pipe(
      map((repos) =>
        repos
          .filter((r) => !r.fork && !r.archived && !skip.has(r.name.toLowerCase()))
          .map((r) => ({
            name: r.name,
            description: r.description,
            url: r.html_url,
            homepage: r.homepage || null,
            language: r.language,
          }))
      ),
      catchError(() => of([]))
    );
  }
}
